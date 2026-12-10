"""Expressive voice via Chatterbox Multilingual (Resemble AI, MIT licence), runs locally on CPU.

    <venv>/python voice_cbx.py <episode_dir>

Needs: pip install chatterbox-tts faster-whisper (model weights from huggingface.co, cached after the first run).
script.json: {"tts": "chatterbox", "lang": "de", "ex": 0.6, "cfg": 0.4, "ref": "optional/voice_prompt.wav", "tries": 3,
              "lines": [[cue, text, pause, {ex, cfg, pre, gain, speed}?], ...]}
  ex   = emotion exaggeration (0.25 calm .. 1.0 very lively), cfg = pacing/guidance (lower = faster, more dramatic)
  pre  = seconds of silence before a line, gain = dB boost for punchlines, speed = time-stretch factor (1.1 = 10 % faster)
  Display overrides like voice.py: "[shown|spoken words]".
Word timings come from faster-whisper (word_timestamps) aligned onto the script words.
Writes build/voice.wav + build/timeline.json (same format as voice.py).
"""
import json, os, re, subprocess, sys, hashlib, difflib
import numpy as np, soundfile as sf, torch

EP = sys.argv[1]; OUT = f"{EP}/build"; os.makedirs(f"{OUT}/cbx_cache", exist_ok=True)
S = json.load(open(f"{EP}/script.json"))
LANG, EX, CFG, REF = S.get("lang", "de"), S.get("ex", 0.6), S.get("cfg", 0.4), S.get("ref")
if REF and not os.path.isabs(REF): REF = os.path.join(os.path.dirname(os.path.abspath(__file__)), REF)
SR_OUT, FPS, LEAD_IN = 24000, 30, 0.25
torch.set_num_threads(os.cpu_count() or 4)


def parse(text):
    spoken, disp = [], []
    for m in re.finditer(r"\[([^|\]]+)\|([^\]]+)\]([^\s]*)|(\S+)", text):
        if m.group(4): disp.append((m.group(4), 1)); spoken.append(m.group(4))
        else:
            words = m.group(2).split(); disp.append((m.group(1) + m.group(3), len(words))); spoken.append(" ".join(words) + m.group(3))
    return " ".join(spoken), disp


norm = lambda s: re.sub(r"[^\w']", "", s.lower())

_tts = _asr = None
def tts():
    global _tts
    if _tts is None:
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        _tts = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    return _tts
def asr():
    global _asr
    if _asr is None:
        from faster_whisper import WhisperModel
        _asr = WhisperModel("small", device="cpu", compute_type="int8")
    return _asr


def synth(text, o):
    """cached per (text, options) so re-runs only synthesize changed lines"""
    key = hashlib.md5(json.dumps([text, o, LANG, EX, CFG, REF]).encode()).hexdigest()[:16]
    path = f"{OUT}/cbx_cache/{key}.wav"
    if not os.path.exists(path):
        m = tts(); kw = dict(language_id=LANG, exaggeration=o.get("ex", EX), cfg_weight=o.get("cfg", CFG))
        if REF: kw["audio_prompt_path"] = REF
        # sampling is random: try up to N takes, keep the one the speech recogniser understands best
        best, best_q = None, -1
        for k in range(S.get("tries", 3)):
            torch.manual_seed(1000 + k)
            w = m.generate(text, **kw).squeeze(0).numpy()
            sf.write(f"{path}.try.wav", w, m.sr)
            heard = " ".join(x[2] for x in words_of(f"{path}.try.wav"))
            q = difflib.SequenceMatcher(None, [norm(x) for x in text.split()], [norm(x) for x in heard.split()]).ratio()
            print(f"    take {k + 1}: {q:.2f}  [{heard}]", flush=True)
            if q > best_q: best, best_q = w, q
            if q >= 0.97: break
        os.remove(f"{path}.try.wav")
        sf.write(f"{path}.raw.wav", best, m.sr)
        sp = o.get("speed", S.get("speed", 1.0))
        flt = f"atempo={sp}," if abs(sp - 1) > 1e-3 else ""
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{path}.raw.wav", "-af", f"{flt}aresample={SR_OUT}", "-ac", "1", path], check=True)
        os.remove(f"{path}.raw.wav")
    a, _ = sf.read(path, dtype="float32"); return a, path


def words_of(path):
    segs, _ = asr().transcribe(path, language=LANG, word_timestamps=True, beam_size=5, vad_filter=False)
    return [(w.start, w.end, w.word.strip()) for s in segs for w in (s.words or [])]


def align(spoken_words, marks, dur):
    out, j = [], 0
    for w in spoken_words:
        nw, hit = norm(w), None
        for k in range(j, min(j + 4, len(marks))):
            mk = norm(marks[k][2])
            if mk == nw or (nw and mk[:4] == nw[:4]): hit = k; break
        if hit is None: out.append(None); continue
        out.append(marks[hit][:2]); j = hit + 1
    # interpolate unmatched words by character length between their known neighbours
    i = 0
    while i < len(out):
        if out[i] is not None: i += 1; continue
        k = i
        while k < len(out) and out[k] is None: k += 1
        t0 = out[i - 1][1] if i else 0.0
        t1 = out[k][0] if k < len(out) else dur
        lens = [max(1, len(spoken_words[q])) for q in range(i, k)]; tot = sum(lens); acc = t0
        for q, L in zip(range(i, k), lens):
            d = (t1 - t0) * L / tot; out[q] = (acc, acc + d); acc += d
        i = k
    return out


track, t, timeline = [np.zeros(int(LEAD_IN * SR_OUT), np.float32)], LEAD_IN, []
for row in S["lines"]:
    cue, text, pause = row[:3]; o = row[3] if len(row) > 3 else {}
    spoken, disp = parse(text)
    audio, path = synth(spoken, o)
    idx = np.where(np.abs(audio) > 0.006)[0]
    a, b = max(0, idx[0] - 240), min(len(audio), idx[-1] + 1600); cut = a / SR_OUT
    marks = words_of(path)
    audio = audio[a:b]
    if o.get("pre"): track.append(np.zeros(int(o["pre"] * SR_OUT), np.float32)); t += o["pre"]
    if o.get("gain"): audio = np.tanh(audio * 10 ** (o["gain"] / 20) / 0.7) * 0.7
    dur = len(audio) / SR_OUT
    times = align(spoken.split(), marks, dur + cut)
    words, i = [], 0
    for w, n in disp:
        grp = times[i:i + n]; i += n
        s, e = grp[0][0] - cut, grp[-1][1] - cut
        words.append({"w": w, "s": round(t + max(0, s), 3), "e": round(t + min(dur, max(e, s + 0.05)), 3)})
    timeline.append({"cue": cue, "text": " ".join(w for w, _ in disp), "s": round(t, 3), "e": round(t + dur, 3), "words": words})
    print(f"{t:6.2f}-{t + dur:6.2f}  {cue:9s} {spoken}   [asr: {' '.join(m[2] for m in marks)}]", flush=True)
    track += [audio.astype(np.float32), np.zeros(int(pause * SR_OUT), np.float32)]
    t += dur + pause

voice = np.concatenate(track); voice = voice / np.abs(voice).max() * 0.89
sf.write(f"{OUT}/voice.wav", voice, SR_OUT)
hop = SR_OUT // FPS; n = int(np.ceil(len(voice) / hop))
rms = np.array([np.sqrt(np.mean(voice[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
rms = np.convolve(rms, [0.25, 0.5, 0.25], "same")
mouth = np.clip((rms - 0.012) / (np.percentile(rms, 95) - 0.012), 0, 1)
json.dump({"fps": FPS, "duration": round(len(voice) / SR_OUT, 3), "lines": timeline, "mouth": [round(float(x), 3) for x in mouth]},
          open(f"{OUT}/timeline.json", "w"), indent=1)
print(f"total {len(voice) / SR_OUT:.2f}s  chatterbox {LANG}")

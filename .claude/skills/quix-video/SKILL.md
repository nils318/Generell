---
name: quix-video
description: Use when making, changing or re-rendering a Quix short video (TikTok/Shorts/Reels, 1080x1920) in shorts/whatif, planning a new episode or topic, changing Quix's voice, subtitles, 3D world or costumes, or when the user gives feedback on a Quix video ("Stimme zu…", "Untertitel…", "Pace…", "zu englisch", views/likes numbers).
---

# Quix-Video

Quix is a 2D comic host who explains surprising facts in a 3D toon world. The audience is **German**.
The goal is viral, monetisable shorts: over 60 s for the TikTok Creator Rewards Program.
The engine lives in `shorts/whatif/engine` and every episode in `shorts/whatif/epNN_name`. The memory is in the Obsidian vault `Quix-Brain/`.

**Talk to Nils in German, and keep visible thinking in German too.**

## The learning loop (do this every time)

1. **Before starting:** read `Quix-Brain/Feedback-Log.md` and `Quix-Brain/Erfolge.md`. Rules there that are newer than this file take precedence.
2. **During production:** follow the rules below.
3. **After every user feedback:** append it to `Quix-Brain/Feedback-Log.md` the same turn, with the date, the verbatim quote, the cause and the fix.
4. **If a lesson applies to every future video:** turn it into a rule in this file (section "Regeln") and mark the log entry `→ Regel`. Then delete or rewrite any old rule that contradicts it.
5. **After delivering:** create or update the note `Quix-Brain/Episoden/EPNN.md` (topic, length, voice, what went well or badly). If the user reports numbers (views, likes), record them in `Quix-Brain/Erfolge.md`.
6. Commit the skill and the vault together with the video.

## Regeln (Stand: siehe Git-Log)

**Thema & Skript**
- Write every year and number in the spoken text as a word, using the display override `[1958|neunzehnhundertachtundfünfzig]`; digits otherwise come out English or garbled.
- German, colloquial, addresses the viewer as "du". A history or car fact that is *wrong in everyone's head* (myth) works best.
- **Hook in the first 2 s:** a provocative statement plus the strongest visual (crash, myth stamp). In the first 3 s, show a preview of the funniest moment.
- 3–4 **roasts** per video, each on its own line: funny, mean but teaching, aimed at the viewer's everyday life (school, phone, little brother). Mild swearing is OK.
- Fast pace, 65–90 s, end with a question for the comments ("Welches … als Nächstes?").
- **Research every fact.** Name the sources in the README, and tell the user what was found where. Write manufacturer estimates as estimates ("Volvo schätzt").

**Sprache/Aussprache**
- No English words, or only unavoidable ones (Bluetooth). Spell out numbers in words and show them as digits with a display override: `[1021|tausendeinundzwanzig]`.
- Short sentences. Exotic words (Laugardagur) get mumbled: set `tries` to 8–10 for that line, or rephrase.
- Compound words with a hyphen ("Crashtest-Dummy") become one word in `WF()`: `crashtestdummy`.

**Stimme**
- `engine/voice_cbx.py` (Chatterbox Multilingual, local) with best-of-N takes checked by whisper. The user found Edge voices boring and robotic.
- The reference voice determines the **accent**. An English reference gives English-sounding German (whisper heard 82–99 % English). Always use the German reference `voices/quix_ref_de.wav` with `ex` 0.7 and `cfg` 0.3 (test: 99–100 % German). Details are in `Quix-Brain/Stimme.md`.
- Punchlines are **lower, not higher**: `ex` 0.8, `pre` 0.4, `gain` +2. A higher pitch felt wrong to the user.
- After generating, read the `[asr: …]` lines in `build/voice_cbx.log`. Rephrase badly recognised sentences or give them more `tries`.

**Bild**
- 2D Quix (`quix()` in `engine/web/quix.js`) in a 3D toon world (`q3d.js`, three.js). One costume per topic: historian, pharaoh, roman, viking, engineer, dummy, plus props (`item`, `belt`).
- Subtitles are karaoke style: thick, coloured, with an outline (core.js). The user found thin subtitles bad.
- Never put cameras inside walls, objects or a tripod in the foreground. Check a contact sheet before the full render.
- Labels and chips must not overlap the hook title at the top of the frame during the first 6–7 s.
- VFX that went down well: slow motion after the impact, a white flash, a comic burst ("KRACH!"), sparks, shards, smoke.

**Ablauf (Befehle)**
```bash
cd shorts/whatif
python3 engine/voice_edge.py epNN_x                       # quick placeholder voice for layout previews
node engine/render.js epNN_x --out <scratch> --at 1,5,9   # single frames → contact sheet with ffmpeg tile
$CBX/bin/python engine/voice_cbx.py epNN_x                # final voice (HF_HUB_OFFLINE=1)
bash engine/compose.sh epNN_x epNN_x/Quix_Name_DE.mp4     # render + mix + −14 LUFS; deletes frames
```
`$CBX` is the venv with chatterbox-tts and faster-whisper. If it is missing, see `Quix-Brain/Technik.md`.

**Liefern**
- Commit and push to the working branch, send the mp4 to the user with SendUserFile, and name the open weak spots honestly.

## Häufige Fehler

| Symptom | Ursache → Fix |
|---|---|
| "Zu englisch" | English reference voice → German reference (see Stimme.md) |
| Word mumbled or swallowed | Exotic word or long sentence → rephrase, increase `tries` |
| `word X not in cue` | Hyphen or compound word → normalised spelling in `WF()` |
| `Cannot read 'L'` | Pose missing from the 2D `POSE` set (e.g. facepalm) → use an existing pose |
| Disk full | Frames ~5 GB/episode → compose.sh deletes them; delete old `build/frames` |
| Container restart kills a job | Restart the background job; the cache in `build/cbx_cache` survives |

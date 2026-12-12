# Technik

- Engine: `shorts/whatif/engine` (Canvas 2D + three.js, Playwright-Render, ffmpeg).
- Befehle: siehe Skill `quix-video`.
- Stimme-venv: `pip install chatterbox-tts faster-whisper "setuptools<81" "av<19"` (Python 3.13, torch 2.6). Modelle von huggingface.co, danach `HF_HUB_OFFLINE=1`.
- Cloud-Umgebung: braucht die Hosts huggingface.co und us.aws.cdn.hf.co (Modelle) sowie speech.platform.bing.com (Edge).
- Frames ~5 GB pro Folge. `compose.sh` löscht sie nach dem Encode.

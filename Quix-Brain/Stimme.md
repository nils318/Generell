# Stimme

**Aktuell:** Chatterbox Multilingual (Resemble AI, MIT), lokal, `engine/voice_cbx.py`.
Jeder Satz wird bis zu N-mal erzeugt (`tries`), von faster-whisper zurück transkribiert, und der beste Take gewinnt.

## Referenzstimme = Akzent
| Referenz | Ergebnis |
|---|---|
| Kokoro am_fenrir (englisch) | Whisper hört 82–99 % Englisch → „zu englisch“ |
| Edge de-DE-Christoph | Test läuft (Dezember 2026) |

## Aussprache-Regeln
- Zahlen ausschreiben: `[1021|tausendeinundzwanzig]`
- Keine englischen Wörter. Exotische Wörter brauchen mehr `tries` oder eine Umformulierung.
- Pointen: `ex` 0.8, `pre` 0.4, `gain` +2 (tiefer und lauter, nicht höher)

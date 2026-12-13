# Feedback-Log

Neueste oben. Format: Datum, Zitat, Ursache, Fix, Status (`→ Regel` = in den Skill übernommen).

## 2026-12-12: „die Stimme ist gut aber es ist zu englisch“
- **Ursache:** Chatterbox übernimmt den Akzent der Referenzstimme. Die war englisch (Kokoro am_fenrir). Whisper erkannte die deutschen Sätze zu 82–99 % als Englisch.
- **Fix:** deutsche Referenz `quix_ref_de.wav`, ex 0.7, cfg 0.3. Test: 99–100 % Deutsch statt 82–99 % Englisch. Römer, Wikinger und Auto neu vertont.
- **Status:** → Regel

## 2026-12-11: „Mach eine viel bessere Stimme, die ist zu langweilig“
- **Ursache:** Edge TTS (Remy) klingt monoton.
- **Fix:** Chatterbox Multilingual mit Best-of-5-Takes und Whisper-Kontrolle.
- **Status:** → Regel

## 2026-12-10: „wenn die Witze kommen ist die Stimmenlage zu hoch … wie bei 3800 … mehr Deutsch die Aussprache“
- **Fix:** Pointen tiefer (pitch −4 Hz, langsamer, lauter, Pause davor). Zahlen als deutsche Wörter, keine englischen Wörter.
- **Status:** → Regel

## 2026-12: „der untertitel ist kacke, mach den dicker mit farbe und umrandung“
- **Fix:** dicke Karaoke-Untertitel mit Farbe und Kontur.
- **Status:** → Regel

## 2026-12: „bennutzt die Stimme eine andere Stimme die ist zu robotisch“
- **Fix:** Stimmvergleich gemacht, Remy gewählt (später Chatterbox).

## 2026-11: „nur 500 Aufrufe … Pace muss schneller … Trend: Charakter sagt Beleidigungen“
- **Fix:** schnelleres Tempo, eigene Roasts (witzig und belehrend), Vorschau der lustigsten Stelle am Anfang, „fuck“ erlaubt, mehr als 60 s.
- **Status:** → Regel

## 2026-11: „Witziger sprechen, Beleidigungen richtig betonen, 3D-Welt“
- **Fix:** Pointe als eigene Zeile mit Pause davor, Rimshot und Plattenkratzer. Ab EP09 3D-Welt mit 2D-Quix.
- **Status:** → Regel

## 2026-12: „die Stimme ist gut aber es ist zu englisch“
- **Ursache:** Die Referenzstimme war englisch (Kokoro Fenrir). Chatterbox übernimmt den Akzent der Referenz.
- **Fix:** deutsche Referenz `voices/quix_ref_de.wav` (Edge Christoph), ex 0.7, cfg 0.3. Test: Whisper erkennt 99–100 % Deutsch statt 2 %.
- **Status:** → Regel (im Skill)

## 2026-12: „Du sprichst immer noch nicht Deutsch“
- **Fix:** Antworten UND sichtbares Denken immer auf Deutsch.
- **Status:** → Regel

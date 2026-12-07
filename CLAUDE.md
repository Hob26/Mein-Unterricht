# Mein Unterricht – Anleitung für Claude

Homepage mit digitalen Unterrichtsinhalten einer Lehrkraft (Mittelschule Bayern).
Statisches HTML, CSS und JavaScript ohne Build-Schritt, ausgeliefert über GitHub Pages:
https://hob26.github.io/Mein-Unterricht/

Sprache der Seite und der Antworten: Deutsch, knapp und direkt.

## Aufbau

| Datei / Ordner | Zweck |
|---|---|
| `inhalte.js` | Zentrale Liste: Klassen, Fächer, Themen, Übungen |
| `index.html`, `start.js` | Startseite, Klassen-Kacheln entstehen aus `inhalte.js` |
| `klasse.html`, `klasse.js` | Eine gemeinsame Seite für alle Klassen (`klasse.html?k=9`) |
| `thema.html`, `thema.js` | Themenseite: Übungen eines Themas als Kacheln (`thema.html?k=5&fach=gpg&t=2`) |
| `style.css` | Gestaltung |
| `bilder/` | Kachelbilder |
| `uebungen/klasseN/fach/` | Je Übung eine eigenständige HTML-Datei |

Fachordner: `mathe`, `deutsch`, `nt`, `gpg`, `informatik` (Feld `ordner` in `inhalte.js`).

## Neue Übung einfügen

1. Zuerst den aktuellen Stand holen.
2. Datei nach `uebungen/klasseN/fach/` legen. Dateiname: nur Kleinbuchstaben, Ziffern
   und Bindestriche, keine Umlaute oder Leerzeichen.
3. Keine vorhandene Datei ohne Rückfrage überschreiben.
4. In `inhalte.js` beim passenden Thema eintragen:
   `{ titel: "Kunststoffe", uebungen: [ ["Name des Links", "dateiname.html"], ] }`
   Vorhandene Einträge bleiben erhalten. Im Eintrag steht nur der Dateiname, kein Pfad.
   Optional Symbol und Kennung für die Kachel: `["Kompass-Kapitän", "2-4-kompass-kapitaen.html", "🧭", "2.4"]`.
   Eine Übung sperren (Kachel bleibt sichtbar, ist aber nicht anklickbar): als 5. Eintrag `"gesperrt"`.
5. Vor `</body>` der Übung diese Zeile einfügen, damit die Knöpfe zurück zum Fach und
   zur Startseite erscheinen (`uebungen/zurueck.js`):
   `<script src="../../zurueck.js"></script>`
6. Fehlt das Thema oder ist die Zuordnung unklar: nachfragen.
7. `LIESMICH.txt` ist nur ein Platzhalter für leere Ordner.

## Ändern

- Eine Übung ändern: nur diese Datei bearbeiten, Dateiname beibehalten.
- Themen werden in der Reihenfolge der Liste angezeigt und automatisch nummeriert.
- Themen, Fächer und Klassen legt die Lehrkraft fest. Nichts selbst ergänzen.
- Neue Klasse: Block in `KLASSEN` ergänzen (`bild`, `farbe`, `faecher`),
  Kachelbild in `bilder/` ablegen und die Übungsordner anlegen.

## Gestaltung

- Dunkler, stilvoller Look. Fächer als Bildkacheln, Themen klappen erst beim Anklicken auf.
- Jedes Thema führt zur Übungsübersicht `thema.html` im hellen Original-Look (`thema.css`,
  creme, Cinzel, goldener Strich). Optionales Themenbild: Feld `bild` beim Thema.
- Kachelbilder: Makrofoto-Stil, dunkel, mit Seitenlicht, passend zu Fach und Jahrgang.
  Jede Kachel hat ein eigenes Bild.
- Keine Google Fonts oder andere extern geladene Schriften.

## Leistungsnachweise und Lehrertools

Beides darf hochgeladen werden. Die Lehrkraft arbeitet damit anonym, höchstens mit
Vornamen, und wertet nur lokal im Browser ohne echte Namen aus.

- Die Dateien selbst enthalten keine Schülerdaten. Eingaben und Ergebnisse werden nie
  ins Repository geschrieben.
- Vor dem Hochladen prüfen, ob die Datei Eingaben an einen Server oder fremden Dienst
  sendet oder externe Skripte lädt. Falls ja: nicht hochladen, sondern erst nachfragen.
- Leistungsnachweis: darauf hinweisen, dass Aufgaben und eingebaute Lösungen mit dem
  Hochladen öffentlich sind, auch ohne Link auf der Homepage. Eine Sperre oder ein
  Code in der Datei ist nur ein Sichtschutz.
- Nachfragen, ob und wann die Datei auf der Klassenseite verlinkt werden soll.
  Lehrertools nur verlinken, wenn die Lehrkraft das ausdrücklich möchte.

## Wichtig

- Das Repository ist öffentlich. Alle Dateien samt eingebauten Lösungen kann jeder lesen.
- Keine ausgefüllten Schülerdaten ins Repository: keine Namen (auch keine Vornamen),
  Antworten, Ergebnisse, Noten, Exporte oder Sicherungsdateien. Auch nicht als
  Beispiel- oder Testdaten im Code.
- Passwörter und Lehrercodes nie im Klartext in diese Datei, in Commit-Nachrichten
  oder neu in den Code schreiben.
- Die Passwortabfrage der Klassen ist derzeit ausgeschaltet. Nur auf Wunsch der Lehrkraft
  wieder einschalten: bei der Klasse in `inhalte.js` `pruefwert` ergänzen (SHA-256-Wert von
  `unterricht|Klasse|Passwort`). Sie ist nur ein Sichtschutz.
- Nur hochladen (commit und push auf `main`), wenn die Lehrkraft darum bittet.
- Nach Änderungen prüfen, dass `inhalte.js` fehlerfrei lädt und die Pfade stimmen.

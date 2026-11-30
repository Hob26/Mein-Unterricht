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
5. Vor `</body>` der Übung diese Zeile einfügen, damit die Knöpfe zurück zum Fach und
   zur Startseite erscheinen (`uebungen/zurueck.js`):
   `<script src="../../zurueck.js"></script>`
6. Fehlt das Thema oder ist die Zuordnung unklar: nachfragen.
7. `LIESMICH.txt` ist nur ein Platzhalter für leere Ordner.

## Ändern

- Eine Übung ändern: nur diese Datei bearbeiten, Dateiname beibehalten.
- Themen werden in der Reihenfolge der Liste angezeigt und automatisch nummeriert.
- Themen, Fächer und Klassen legt die Lehrkraft fest. Nichts selbst ergänzen.
- Neue Klasse: Block in `KLASSEN` ergänzen (`bild`, `farbe`, `pruefwert`, `faecher`),
  Kachelbild in `bilder/` ablegen und die Übungsordner anlegen.

## Gestaltung

- Dunkler, stilvoller Look. Fächer als Bildkacheln, Themen klappen erst beim Anklicken auf.
- Kachelbilder: Makrofoto-Stil, dunkel, mit Seitenlicht, passend zu Fach und Jahrgang.
  Jede Kachel hat ein eigenes Bild.
- Keine Google Fonts oder andere extern geladene Schriften.

## Wichtig

- Das Repository ist öffentlich. Keine Schülerdaten, Namen, Noten, Proben oder
  vertraulichen Lösungen hochladen.
- Passwörter und Lehrercodes nie im Klartext in diese Datei, in Commit-Nachrichten
  oder neu in den Code schreiben.
- Die Passwortabfrage ist nur ein Sichtschutz. `pruefwert` ist der SHA-256-Wert von
  `unterricht|Klasse|Passwort`.
- Nur hochladen (commit und push auf `main`), wenn die Lehrkraft darum bittet.
- Nach Änderungen prüfen, dass `inhalte.js` fehlerfrei lädt und die Pfade stimmen.

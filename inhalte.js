/* HIER PFLEGST DU ALLE INHALTE.

   NEUES THEMA (beim passenden Fach zwischen die eckigen Klammern bei "themen"):
     { titel: "Name des Themas", uebungen: [] },

   NEUE ÜBUNG:
     1. HTML-Datei in den Ordner uebungen/klasse5/gpg/ (passende Klasse und Fach) legen.
     2. Beim Thema eintragen:  uebungen: [ ["Name der Übung", "dateiname.html"], ],
        Optional mit Symbol und Kennung für die Kachel:
        ["Kompass-Kapitän", "2-4-kompass-kapitaen.html", "🧭", "2.4"]
        Kennung "Teste dich" hebt die Kachel hervor.
     Optional Bild für die Themenseite:  { titel: "...", bild: "bilder/....jpg", uebungen: [...] }
     Optional große Schritt-Karten:      { titel: "...", ablauf: ["Text zu Übung 1", "Text zu Übung 2"], uebungen: [...] }
   Dateinamen: nur Kleinbuchstaben, Ziffern und Bindestriche, keine Umlaute oder Leerzeichen.

   NEUE KLASSE: einen ganzen Klassen-Block kopieren und anpassen
   (Kachelbild in bilder/, Fächer).
   PASSWORT (derzeit aus): Nur Klassen mit "pruefwert" fragen eines ab. Das ist der
   SHA-256-Wert von "unterricht|Klasse|Passwort", nicht das Passwort selbst. */
const KLASSEN = {
  "5": {
    bild: "bilder/klasse5.jpg", farbe: "#8AD8BE",
    faecher: [
      { name: "Mathematik", ordner: "mathe", bild: "bilder/mathe5.jpg", farbe: "#9CC3F5", themen: [
        { titel: "Große Zahlen", uebungen: [] },
        { titel: "Geometrie 1", uebungen: [] },
        { titel: "Längen", uebungen: [ ["Längen schätzen und messen", "laengen-schaetzen-und-messen.html"], ] },
        { titel: "Rechenbegriffe", uebungen: [ ["Die Rechenbegriffe", "rechenbegriffe.html"], ] },
      ] },
      { name: "Deutsch", ordner: "deutsch", bild: "bilder/deutsch5.jpg", farbe: "#E8D3A2", themen: [
        { titel: "Allgemeinwissen", uebungen: [
          ["Allgemeinwissen-Quiz (4 Teams)", "allgemeinwissen-quiz.html", "🧠"],
        ] },
      ] },
      { name: "Natur und Technik", ordner: "nt", bild: "bilder/nt5.jpg", farbe: "#8AD8BE", themen: [
        { titel: "Energiequelle Sonne", uebungen: [] },
        { titel: "Temperatur und Wärme", uebungen: [
          ["Warm oder kalt?", "2-1-warm-oder-kalt.html", "🖐️", "2.1"],
          ["Die Celsiusskala", "2-2-die-celsiusskala.html", "🌡️", "2.2"],
          ["Temperatur\u00ADänderungen und ihre Folgen", "2-3-temperaturaenderungen.html", "🎈", "2.3"],
          ["Die Wärmeleitung", "2-4-die-waermeleitung.html", "🥄", "2.4"],
          ["Die Wärmeströmung", "2-5-die-waermestroemung.html", "💨", "2.5"],
          ["Die Wärmestrahlung", "2-6-die-waermestrahlung.html", "☀️", "2.6"],
          ["Drei Wege der Wärme", "2-7-drei-wege-der-waerme.html", "🏆", "Teste dich"],
        ] },
      ] },
      { name: "GPG", ordner: "gpg", bild: "bilder/gpg5.jpg", farbe: "#E9B866", themen: [
        { titel: "Gemeinsam leben", uebungen: [] },
        { titel: "Lebensraum Erde", bild: "bilder/thema-lebensraum-erde.jpg", uebungen: [
          ["Unser Sonnensystem", "2-1-sonnensystem.html", "☀️", "2.1"],
          ["Planeten-Quiz – alle gegeneinander", "2-1-planeten-quiz.html", "🚀", "2.1 Quiz", "gesperrt"],
          ["Reise zum Erdmittelpunkt", "2-2-reise-zum-erdmittelpunkt.html", "🌋", "2.2"],
          ["Forscher-Mission Island", "2-2-forscher-mission-island.html", "🔥", "2.2 Zusatz", "gesperrt"],
          ["Kontinente-Detektiv", "2-3-kontinente-detektiv.html", "🗺️", "2.3"],
          ["Kompass-Kapitän", "2-4-kompass-kapitaen.html", "🧭", "2.4"],
          ["Hefteintrag + Gradnetz-Explorer", "2-5-gradnetz-explorer.html", "🛰️", "2.5", "gesperrt"],
          ["Film: Breiten- und Längenkreise", "2-5-breiten-laengenkreise.html", "🎬", "2.5 Film"],
          ["Koordinaten-Rettungseinsatz", "2-5-koordinaten-rettungseinsatz.html", "🌐", "2.5 Zusatz"],
          ["Atlas-Detektiv", "2-6-atlas-detektiv.html", "📖", "2.6"],
          ["Atlas-Quiz – alle gegeneinander", "2-6-atlas-quiz.html", "🧭", "2.6 Quiz", "gesperrt"],
          ["Erde-Champion – Live-Quiz 2.1 bis 2.6", "2-erde-champion.html", "🏆", "2.1–2.6", "gesperrt"],
          ["Expedition Klimazonen", "2-7-expedition-klimazonen.html", "🌡️", "2.7", "gesperrt"],
          ["Reise durch die Klimazonen", "2-7-reise-durch-die-klimazonen.html", "✈️", "2.7 Zusatz", "gesperrt"],
          ["In 20 Fragen um die Welt", "2-8-in-20-fragen-um-die-welt.html", "🏆", "Teste dich", "gesperrt"],
        ] },
        { titel: "Steinzeit", bild: "bilder/thema-steinzeit.jpg", uebungen: [
          ["Spurensuche Mensch", "3-1-spurensuche-mensch.html", "👣", "3.1"],
          ["Überleben in der Altsteinzeit", "3-2-ueberleben-in-der-altsteinzeit.html", "🏕️", "3.2"],
          ["Faustkeil und Farben", "3-3-faustkeil-und-farben.html", "🎨", "3.3"],
          ["Vom Jäger zum Bauern", "3-4-vom-jaeger-zum-bauern.html", "🌾", "3.4"],
          ["Ein Tag im Steinzeit-Dorf", "3-5-ein-tag-im-steinzeit-dorf.html", "🏺", "3.5"],
          ["Das Ausgrabungs-Team", "3-6-das-ausgrabungs-team.html", "🔍", "3.6"],
          ["Die Bronze-Werkstatt", "3-7-die-bronze-werkstatt.html", "🔨", "3.7"],
          ["Steinzeit-Champion", "3-8-steinzeit-champion.html", "🏆", "Teste dich"],
        ] },
      ] },
      { name: "Informatik", ordner: "informatik", bild: "bilder/info5.jpg", farbe: "#C7A8F2", themen: [
        { titel: "Wiederholung", uebungen: [ ["Info-Quiz-Show", "info-quiz-show.html", "🏆", "Teste dich"], ] },
        { titel: "Sichere Passwörter", bild: "bilder/thema-sichere-passwoerter.svg", ablauf: ["Am PC: Lückentexte, Merksatz-Methode, Passwort-Detektiv-Spiel und Tipps. Sammle alle Sterne!", "Alle gegeneinander: Spiel-PIN eingeben oder QR-Code scannen und mitspielen."], uebungen: [ ["Passwort-Stunde", "passwort-stunde.html", "🔐", "Lernen"], ["Passwort-Quiz-Show", "passwort-quiz-show.html", "🏆", "Live-Quiz"], ] },
      ] },
    ]
  },
  "9": {
    bild: "bilder/klasse9.jpg", farbe: "#7FB4FF",
    faecher: [
      { name: "Natur und Technik", ordner: "nt", bild: "bilder/nt9.jpg", farbe: "#8AD8BE", themen: [
        { titel: "Organische Rohstoffe", uebungen: [] },
        { titel: "Kohlenwasserstoffe", uebungen: [ ["Übungen Kohlenwasserstoffe", "kohlenwasserstoffe.html"], ] },
        { titel: "Kunststoffe", uebungen: [ ["Übungen Kunststoffe", "kunststoffe.html"], ] },
      ] },
      { name: "Informatik", ordner: "informatik", bild: "bilder/info9.jpg", farbe: "#7FB4FF", themen: [
        { titel: "Excel Grundlagen", uebungen: [ ["Excel-Trainer", "excel-grundlagen.html"], ] },
        { titel: "Excel Diagramme, Schaubilder", uebungen: [] },
      ] },
    ]
  },
};

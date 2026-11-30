/* HIER PFLEGST DU ALLE INHALTE.

   NEUES THEMA (beim passenden Fach zwischen die eckigen Klammern bei "themen"):
     { titel: "Name des Themas", uebungen: [] },

   NEUE ÜBUNG:
     1. HTML-Datei in den Ordner uebungen/klasse5/gpg/ (passende Klasse und Fach) legen.
     2. Beim Thema eintragen:  uebungen: [ ["Name der Übung", "dateiname.html"], ],
   Dateinamen: nur Kleinbuchstaben, Ziffern und Bindestriche, keine Umlaute oder Leerzeichen.

   NEUE KLASSE: einen ganzen Klassen-Block kopieren und anpassen
   (Kachelbild in bilder/, Prüfwert für das Passwort, Fächer).
   "pruefwert" ist der SHA-256-Wert von "unterricht|Klasse|Passwort", nicht das Passwort selbst. */
const KLASSEN = {
  "5": {
    bild: "bilder/klasse5.jpg", farbe: "#8AD8BE",
    pruefwert: "483f2d965653309ba2e9c06514aef7c4b0fa58ff367774858ea0096c62efd40d",
    faecher: [
      { name: "Mathematik", ordner: "mathe", bild: "bilder/mathe5.jpg", farbe: "#9CC3F5", themen: [
      ] },
      { name: "Deutsch", ordner: "deutsch", bild: "bilder/deutsch5.jpg", farbe: "#E8D3A2", themen: [
      ] },
      { name: "Natur und Technik", ordner: "nt", bild: "bilder/nt5.jpg", farbe: "#8AD8BE", themen: [
      ] },
      { name: "GPG", ordner: "gpg", bild: "bilder/gpg5.jpg", farbe: "#E9B866", themen: [
      ] },
      { name: "Informatik", ordner: "informatik", bild: "bilder/info5.jpg", farbe: "#C7A8F2", themen: [
      ] },
    ]
  },
  "9": {
    bild: "bilder/klasse9.jpg", farbe: "#7FB4FF",
    pruefwert: "bc0382dfb7c529f1c834b84c35bc1b277f7527762a8be730dba045581afcd823",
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

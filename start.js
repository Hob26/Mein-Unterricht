/* Baut die Klassen-Kacheln der Startseite aus inhalte.js. */
Object.entries(KLASSEN).forEach(([nummer, klasse]) => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const kachel = el("a", "kachel"); kachel.href = "klasse.html?k=" + nummer; kachel.style.setProperty("--farbe", klasse.farbe);
  const bild = el("img"); bild.src = klasse.bild; bild.alt = "";
  const titel = el("span", "titel"); const pfeil = el("span", "zeichen", "→"); pfeil.setAttribute("aria-hidden", "true");
  titel.append(el("span", "", "Klasse " + nummer), pfeil);
  kachel.append(bild, titel);
  document.getElementById("klassen").append(kachel);
});

/* Klassenseite: Passwortabfrage (nur Sichtschutz) und Fach-Kacheln. */
function zeigeFaecher(nummer, klasse) {
  const raster = document.getElementById("raster");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const offen = (knopf, liste, ja) => { knopf.setAttribute("aria-expanded", ja); liste.hidden = !ja; knopf.querySelector(".zeichen").textContent = ja ? "–" : "+"; };
  const alle = [];
  klasse.faecher.forEach((fach, i) => {
    const box = el("section"); box.style.setProperty("--farbe", fach.farbe);
    const knopf = el("button", "kachel"); knopf.type = "button";
    const img = el("img"); img.src = fach.bild; img.alt = "";
    const titel = el("span", "titel"); const z = el("span", "zeichen"); z.setAttribute("aria-hidden", "true");
    titel.append(el("span", "", fach.name), z); knopf.append(img, titel);
    const liste = el("ul", "liste"); liste.id = "liste" + i; knopf.setAttribute("aria-controls", liste.id);
    if (!fach.themen.length) liste.append(el("li", "leer", "Die Themen folgen."));
    fach.themen.forEach((thema, nr) => {
      const li = el("li"); const name = el("span", "name"); name.append(el("span", "nr", nr + 1 + "."), el("span", "", thema.titel));
      const ueb = thema.uebungen || [];
      /* Thema ohne Übungen: nur Zeile mit "folgt". Sonst aufklappbar. */
      if (!ueb.length) { const zeile = el("div", "thema"); zeile.append(name, el("span", "bald", "folgt")); li.append(zeile); }
      else {
        const zeile = el("button", "thema klapp"); zeile.type = "button";
        const rechts = el("span", "rechts"); rechts.append(el("span", "anzahl", ueb.length + (ueb.length === 1 ? " Übung" : " Übungen")), el("span", "pfeil", "▾"));
        zeile.append(name, rechts);
        const box = el("div", "uebungen"); box.id = "t" + i + "-" + nr; zeile.setAttribute("aria-controls", box.id);
        ueb.forEach(([titel, datei]) => {
          const a = el("a"); a.href = "uebungen/klasse" + nummer + "/" + fach.ordner + "/" + datei;
          a.append(el("span", "", titel), el("span", "", "→")); box.append(a);
        });
        const auf = (ja) => { zeile.setAttribute("aria-expanded", ja); box.hidden = !ja; };
        auf(false);
        zeile.addEventListener("click", () => auf(zeile.getAttribute("aria-expanded") !== "true"));
        li.append(zeile, box);
      }
      liste.append(li);
    });
    offen(knopf, liste, false);
    knopf.addEventListener("click", () => {
      const war = knopf.getAttribute("aria-expanded") === "true";
      alle.forEach(([k, l]) => offen(k, l, false)); offen(knopf, liste, !war);
    });
    alle.push([knopf, liste]); box.append(knopf, liste); raster.append(box);
    /* Rückweg aus einer Übung: klasse.html?k=9&fach=nt öffnet das Fach direkt. */
    if (new URLSearchParams(location.search).get("fach") === fach.ordner) { knopf.click(); liste.scrollIntoView({ block: "nearest" }); }
  });
}

(function () {
  const raster = document.getElementById("raster");
  const form = document.getElementById("schloss");
  const feld = document.getElementById("passwort");
  const meldung = document.getElementById("meldung");
  const nummer = new URLSearchParams(location.search).get("k");
  if (!Object.prototype.hasOwnProperty.call(KLASSEN, nummer)) { location.replace("index.html"); return; }
  const klasse = KLASSEN[nummer];
  document.title = "Klasse " + nummer;
  document.getElementById("ueberschrift").innerHTML = "";
  const fett = document.createElement("b"); fett.textContent = nummer;
  document.getElementById("ueberschrift").append("Klasse ", fett);
  document.getElementById("schild").textContent = "Passwort für Klasse " + nummer;
  if (klasse.faecher.length === 2) raster.classList.add("zwei");
  const merker = "frei-" + nummer;
  const oeffnen = () => {
    form.hidden = true;
    document.getElementById("wahl").hidden = false;
    zeigeFaecher(nummer, klasse);
  };
  const pruefwert = async (text) => {
    const daten = new TextEncoder().encode("unterricht|" + nummer + "|" + text);
    const roh = await crypto.subtle.digest("SHA-256", daten);
    return Array.from(new Uint8Array(roh), (b) => b.toString(16).padStart(2, "0")).join("");
  };
  /* Ohne "pruefwert" in inhalte.js ist die Klasse offen. */
  if (!klasse.pruefwert) return oeffnen();
  /* Gemerkt wird nur, bis der Tab geschlossen wird. */
  try { if (sessionStorage.getItem(merker) === klasse.pruefwert) return oeffnen(); } catch (e) {}
  form.hidden = false;
  form.addEventListener("submit", async (ereignis) => {
    ereignis.preventDefault();
    let wert;
    try { wert = await pruefwert(feld.value.trim()); }
    catch (e) { meldung.textContent = "Die Prüfung geht nur über eine https-Adresse."; return; }
    if (wert !== klasse.pruefwert) { meldung.textContent = "Das Passwort stimmt nicht."; feld.select(); return; }
    try { sessionStorage.setItem(merker, wert); } catch (e) {}
    oeffnen();
  });
})();

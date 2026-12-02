/* Themenseite: alle Übungen eines Themas als Kacheln.
   Aufruf: thema.html?k=5&fach=gpg&t=2  (t = Nummer des Themas)
   oder:   thema.html?k=5&fach=gpg&von=datei.html  (Rückweg aus einer Übung) */
(function () {
  const q = new URLSearchParams(location.search);
  const nummer = q.get("k");
  if (!Object.prototype.hasOwnProperty.call(KLASSEN, nummer)) { location.replace("index.html"); return; }
  const klasse = KLASSEN[nummer];
  const fach = klasse.faecher.find((f) => f.ordner === q.get("fach"));
  const zurFach = "klasse.html?k=" + nummer + (fach ? "&fach=" + encodeURIComponent(fach.ordner) : "");
  if (!fach) { location.replace(zurFach); return; }
  let t = parseInt(q.get("t"), 10) - 1;
  const von = q.get("von");
  if (von) t = fach.themen.findIndex((th) => (th.uebungen || []).some((u) => u[1] === von));
  const thema = fach.themen[t];
  if (!thema) { location.replace(zurFach); return; }

  /* Passwortschutz der Klasse gilt auch hier. */
  if (klasse.pruefwert) {
    let frei = false; try { frei = sessionStorage.getItem("frei-" + nummer) === klasse.pruefwert; } catch (e) {}
    if (!frei) { location.replace("klasse.html?k=" + nummer); return; }
  }

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  document.getElementById("seite").style.setProperty("--farbe", fach.farbe);
  document.title = thema.titel + " – " + fach.name + " " + nummer;
  const zurueck = document.getElementById("zurueck"); zurueck.href = zurFach; zurueck.textContent = "← " + fach.name + " · Klasse " + nummer;
  document.getElementById("ueberschrift").textContent = (t + 1) + ". " + thema.titel;
  document.getElementById("kennzeile").textContent = fach.name + " · Klasse " + nummer + " · Wähle deine Übung";
  const raster = document.getElementById("kacheln");
  thema.uebungen.forEach(([name, datei, symbol, kennung]) => {
    const a = el("a", "ueb" + (/teste/i.test(kennung || "") ? " test" : ""));
    a.href = "uebungen/klasse" + nummer + "/" + fach.ordner + "/" + datei;
    const sym = el("span", "sym", symbol || "📝"); sym.setAttribute("aria-hidden", "true");
    const text = el("span");
    if (kennung) text.append(el("div", "ken", kennung));
    text.append(el("div", "nam", name), el("div", "los", "Übung starten →"));
    a.append(sym, text); raster.append(a);
  });
})();

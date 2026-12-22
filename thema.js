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

  /* Hat das Thema nur eine Übung, geht es direkt dorthin (kein Zwischenschritt). */
  if (!von && (thema.uebungen || []).length === 1 && thema.uebungen[0][4] !== "gesperrt") {
    location.replace("uebungen/klasse" + nummer + "/" + fach.ordner + "/" + thema.uebungen[0][1]);
    return;
  }

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  document.title = thema.titel + " – " + fach.name + " " + nummer;
  const zurueck = document.getElementById("zurueck"); zurueck.href = zurFach; zurueck.textContent = "← " + fach.name + " " + nummer;
  document.getElementById("ueberschrift").textContent = thema.titel;
  document.getElementById("kicker").textContent = fach.name + " · Klasse " + nummer + " · Thema " + (t + 1);
  if (thema.bild) { const b = document.getElementById("themabild"); b.src = thema.bild; b.hidden = false; }
  /* Informatik: eigener „Computer-Look“ (thema.css, body.info). */
  if (fach.ordner === "informatik") {
    document.body.classList.add("info");
    const h = document.getElementById("ueberschrift");
    h.textContent = ""; h.append(el("span", "prompt", ">"), el("span", "", " " + thema.titel), el("span", "cursor", "_"));
    document.getElementById("kicker").textContent = "C:\\Klasse" + nummer + "\\" + fach.name + "\\Thema" + (t + 1);
  }
  const liste = document.getElementById("liste");
  const ueb = thema.uebungen || [];
  if (!ueb.length) liste.append(el("p", "leer", "Die Übungen zu diesem Thema folgen bald."));
  /* Optional: ablauf: ["Text zu Übung 1", ...] – große Schritt-Karten statt kleiner Kacheln. */
  const ablauf = Array.isArray(thema.ablauf) ? thema.ablauf : null;
  if (ablauf) {
    liste.className = "ablauf";
    document.querySelector(".sub").textContent = "So geht's – Schritt für Schritt:";
    ueb.forEach(([name, datei, symbol, kennung, status], i) => {
      const zu = status === "gesperrt";
      const a = el(zu ? "div" : "a", "schritt" + (zu ? " gesperrt" : ""));
      if (zu) a.setAttribute("aria-disabled", "true"); else a.href = "uebungen/klasse" + nummer + "/" + fach.ordner + "/" + datei;
      const leiste = el("div", "fleiste"); leiste.append(el("i"), el("i"), el("i"), el("span", "", (datei || "").replace(/\.html$/, "") + ".exe"));
      a.append(leiste);
      const kopf = el("div", "skopf"); kopf.append(el("span", "snr", String(i + 1)), el("span", "slbl", "Schritt " + (i + 1) + (kennung ? " · " + kennung : "")));
      const sym = el("div", "ssym", symbol || "📝"); sym.setAttribute("aria-hidden", "true");
      a.append(kopf, sym, el("div", "stitel", name));
      if (ablauf[i]) a.append(el("p", "stext", ablauf[i]));
      a.append(el("span", "sgo", zu ? "🔒 kommt später" : "▶ Starten"));
      liste.append(a);
      if (i < ueb.length - 1) { const p = el("div", "spfeil"); p.append(el("i"), el("i"), el("i")); p.setAttribute("aria-hidden", "true"); liste.append(p); }
    });
    return;
  }
  ueb.forEach(([name, datei, symbol, kennung, status]) => {
    const zu = status === "gesperrt"; /* 5. Eintrag "gesperrt": Kachel sichtbar, aber nicht anklickbar */
    const a = el(zu ? "div" : "a", "card" + (/teste/i.test(kennung || "") ? " test" : "") + (zu ? " gesperrt" : ""));
    if (zu) a.setAttribute("aria-disabled", "true"); else a.href = "uebungen/klasse" + nummer + "/" + fach.ordner + "/" + datei;
    const num = el("div", "num", symbol || "📝"); num.setAttribute("aria-hidden", "true");
    const text = el("div");
    if (kennung) text.append(el("div", "nr", kennung));
    text.append(el("div", "title", name), el("div", "go", zu ? "🔒 kommt später" : "Übung starten →"));
    a.append(num, text); liste.append(a);
  });
  document.documentElement.classList.remove("lade");
})();

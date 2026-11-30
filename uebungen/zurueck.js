/* Knöpfe "zurück zum Fach" und "Startseite" für alle Übungen.
   In jede Übung vor </body> einfügen:  <script src="../../zurueck.js"></script>
   Klasse und Fach werden aus dem Ordner gelesen: uebungen/klasseN/fach/ */
(function () {
  const ort = location.pathname.match(/\/uebungen\/klasse(\d+)\/([^/]+)\/[^/]*$/);
  if (!ort) return;
  const [, klasse, ordner] = ort;
  const namen = { mathe: "Mathe", deutsch: "Deutsch", nt: "NT", gpg: "GPG", informatik: "Informatik" };

  const stil = document.createElement("style");
  stil.textContent =
    ".mu-nav{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;max-width:900px;margin:0 auto;padding:12px 24px 0;box-sizing:border-box}" +
    ".mu-nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:12px;background:#161C23;color:#EDF0F2;font:600 16px/1.2 system-ui,sans-serif;text-decoration:none}" +
    ".mu-nav a:focus-visible{outline:3px solid #e8a33d;outline-offset:2px}" +
    "@media print{.mu-nav{display:none}}";
  document.head.append(stil);

  const leiste = document.createElement("nav");
  leiste.className = "mu-nav";
  leiste.setAttribute("aria-label", "Zurück zur Homepage");
  const knopf = (text, ziel) => { const a = document.createElement("a"); a.href = ziel; a.textContent = text; leiste.append(a); };
  knopf("← " + (namen[ordner] || ordner) + " " + klasse, "../../../klasse.html?k=" + klasse + "&fach=" + encodeURIComponent(ordner));
  knopf("Startseite", "../../../index.html");
  document.body.prepend(leiste);
})();

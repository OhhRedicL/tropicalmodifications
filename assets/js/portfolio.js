/* =========================================================
   TROPICAL MODIFICATIONS — PORTFOLIO
   To add work: put an image in assets/img/portfolio/ and add
   an entry to PORTFOLIO below. category: eup | patches | liveries | other
   Placeholders hide automatically per category once real items exist.
   ========================================================= */
var PORTFOLIO = [
  // { title: "LSPD Class B Uniform", category: "eup", client: "Project Tropics RP", image: "assets/img/portfolio/lspd-class-b.webp" },
];

(function () {
  "use strict";
  var gallery = document.getElementById("gallery");
  if (!gallery) return;

  var CATS = { eup: "EUP", patches: "Patches", liveries: "Liveries", other: "Other" };
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var html = PORTFOLIO.map(function (p) {
    return '<button class="shot" type="button" data-cat="' + esc(p.category) + '" data-full="' + esc(p.image) + '" data-title="' + esc(p.title) + '">' +
      '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      '<span class="shot-info"><b>' + esc(p.title) + "</b><small>" + esc(CATS[p.category] || "Other") + (p.client ? " · " + esc(p.client) : "") + "</small></span>" +
      "</button>";
  });

  // Placeholder for any category that has no real items yet
  Object.keys(CATS).forEach(function (cat) {
    var has = PORTFOLIO.some(function (p) { return p.category === cat; });
    if (!has) {
      html.push('<div class="shot placeholder" data-cat="' + cat + '"><div><span class="sc-icon">' + ICON + "</span><b>" + CATS[cat] + " · coming soon</b><small>Your project could be featured here.</small></div></div>");
    }
  });
  gallery.innerHTML = html.join("");

  /* filters */
  var buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      gallery.querySelectorAll("[data-cat]").forEach(function (el) {
        el.hidden = !(f === "all" || el.getAttribute("data-cat") === f);
      });
    });
  });

  /* lightbox */
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector("figcaption");
  var lastFocus;
  function close() { lb.classList.remove("open"); lbImg.removeAttribute("src"); if (lastFocus) lastFocus.focus(); }
  gallery.addEventListener("click", function (e) {
    var shot = e.target.closest(".shot[data-full]");
    if (!shot) return;
    lastFocus = shot;
    lbImg.src = shot.getAttribute("data-full");
    lbImg.alt = shot.getAttribute("data-title");
    lbCap.textContent = shot.getAttribute("data-title");
    lb.classList.add("open");
    lb.querySelector(".lightbox-close").focus();
  });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lightbox-close")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
})();

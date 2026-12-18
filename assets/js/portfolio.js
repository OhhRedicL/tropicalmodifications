/* =========================================================
   TROPICAL MODIFICATIONS — PORTFOLIO
   To add work: put images in assets/img/portfolio/ and add an
   entry to PORTFOLIO below. Only title, category and images are
   required; the rest fills the detail view when someone clicks it.

   category: eup | patches | liveries | other
   images:   first image is the cover; add more for extra angles
   delivered: what the client received (shown as a checklist)

   Example:
   {
     title: "LSPD Class B Uniform",
     category: "eup",
     client: "Project Tropics RP",
     images: ["assets/img/portfolio/lspd-b-1.webp", "assets/img/portfolio/lspd-b-2.webp"],
     description: "Short-sleeve duty uniform with custom shoulder patches and name tapes.",
     delivered: ["Male & female variants", "4 rank variants", "EUP menu config"]
   },

   Placeholders hide automatically per category once real items exist.
   ========================================================= */
var PORTFOLIO = [
];

(function () {
  "use strict";
  var gallery = document.getElementById("gallery");
  if (!gallery) return;

  var CATS = { eup: "EUP", patches: "Patches", liveries: "Liveries", other: "Other" };
  var SERVICE = { eup: "eup", patches: "patches", liveries: "liveries", other: "other" };
  var PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function imagesOf(p) { return (p.images && p.images.length) ? p.images : (p.image ? [p.image] : []); }

  var items = PORTFOLIO.filter(function (p) { return p && p.title && imagesOf(p).length; });

  var html = items.map(function (p, i) {
    var imgs = imagesOf(p);
    return '<button class="shot" type="button" data-cat="' + esc(p.category) + '" data-index="' + i + '" aria-haspopup="dialog">' +
      '<img src="' + esc(imgs[0]) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      (imgs.length > 1 ? '<span class="shot-count">' + imgs.length + " photos</span>" : "") +
      '<span class="shot-info"><b>' + esc(p.title) + "</b><small>" + esc(CATS[p.category] || "Other") + (p.client ? " · " + esc(p.client) : "") + "</small></span>" +
      "</button>";
  });

  Object.keys(CATS).forEach(function (cat) {
    var has = items.some(function (p) { return p.category === cat; });
    if (!has) {
      html.push('<div class="shot placeholder" data-cat="' + cat + '"><div><span class="sc-icon">' + PLUS + "</span><b>" + CATS[cat] + " · coming soon</b><small>Your project could be featured here.</small></div></div>");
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

  /* detail view */
  var dlg = document.getElementById("work-detail");
  if (!dlg || typeof dlg.showModal !== "function") return;
  var mainImg = dlg.querySelector(".wd-main img");
  var thumbs = dlg.querySelector(".wd-thumbs");
  var body = dlg.querySelector(".wd-body");

  function setImage(src, title, n) {
    mainImg.src = src;
    mainImg.alt = title + (n ? " (photo " + (n + 1) + ")" : "");
    thumbs.querySelectorAll("button").forEach(function (b, i) { b.setAttribute("aria-current", i === n ? "true" : "false"); });
  }

  function open(i) {
    var p = items[i];
    var imgs = imagesOf(p);
    thumbs.innerHTML = imgs.length > 1 ? imgs.map(function (src, n) {
      return '<button type="button" aria-label="Photo ' + (n + 1) + '"><img src="' + esc(src) + '" alt=""></button>';
    }).join("") : "";
    thumbs.querySelectorAll("button").forEach(function (b, n) {
      b.addEventListener("click", function () { setImage(imgs[n], p.title, n); });
    });
    setImage(imgs[0], p.title, 0);

    var req = "request.html?service=" + encodeURIComponent(SERVICE[p.category] || "other") + "&ref=" + encodeURIComponent(p.title);
    body.innerHTML =
      '<span class="tag">' + esc(CATS[p.category] || "Other") + "</span>" +
      '<h3 id="wd-title">' + esc(p.title) + "</h3>" +
      (p.client ? '<p class="wd-client">Made for <strong>' + esc(p.client) + "</strong></p>" : "") +
      (p.description ? "<p>" + esc(p.description) + "</p>" : "") +
      ((p.delivered || []).length ? '<h4>What was delivered</h4><ul class="check-list">' + p.delivered.map(function (d) { return "<li>" + CHECK + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
      '<a class="btn btn-primary" href="' + req + '"><span>Request something similar</span></a>';
    dlg.showModal();
  }

  gallery.addEventListener("click", function (e) {
    var shot = e.target.closest(".shot[data-index]");
    if (shot) open(+shot.getAttribute("data-index"));
  });
  dlg.querySelector(".wd-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); // click backdrop
  dlg.addEventListener("close", function () { mainImg.removeAttribute("src"); });
})();

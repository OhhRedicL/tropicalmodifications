/* =========================================================
   TROPICAL MODIFICATIONS — SHARED SCRIPT
   Builds the header + footer, applies config.js values,
   and handles nav, reveals and the request form.
   ========================================================= */
(function () {
  "use strict";
  var C = window.TM_CONFIG || {};
  document.documentElement.classList.add("js");

  var ICONS = {
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.7 19.7 0 0 0 15.4 3l-.6 1.3a18.3 18.3 0 0 0-5.5 0L8.7 3a19.6 19.6 0 0 0-4.9 1.5C.7 9.1-.2 13.6.3 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14.1 14.1 0 0 0 12.1 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.9-9.7-3.7-13.7ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.TM_ICONS = ICONS;

  var NAV = [
    { href: "index.html", label: "Home", page: "home" },
    { href: "services.html", label: "Services", page: "services" },
    { href: "portfolio.html", label: "Portfolio", page: "portfolio" },
    { href: "process.html", label: "Process & TOS", page: "process" },
    { href: "request.html", label: "Request", page: "request" }
  ];
  if (C.storeUrl) NAV.push({ href: C.storeUrl, label: "Store", page: "store", external: true });

  var page = document.body.getAttribute("data-page");
  var year = new Date().getFullYear();

  function discordBtn(cls) {
    if (C.discordInvite) {
      return '<a class="btn btn-discord ' + (cls || "") + '" href="' + C.discordInvite + '" target="_blank" rel="noopener">' + ICONS.discord + "<span>Discord</span></a>";
    }
    return '<span class="btn btn-discord is-soon ' + (cls || "") + '" title="Our Discord is opening soon">' + ICONS.discord + "<span>Soon</span></span>";
  }

  /* ---------- header ---------- */
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<nav class="nav" aria-label="Main">' +
        '<a class="brand" href="index.html" aria-label="Tropical Modifications home">' +
          '<img src="assets/img/logo.svg" alt="" width="34" height="34">' +
          '<span class="brand-name">Tropical <span>Modifications</span></span>' +
        "</a>" +
        '<ul class="nav-links" id="nav-links">' +
          NAV.map(function (n) {
            return '<li><a href="' + n.href + '"' +
              (n.page === page ? ' aria-current="page"' : "") +
              (n.external ? ' target="_blank" rel="noopener"' : "") +
              ">" + n.label + "</a></li>";
          }).join("") +
        "</ul>" +
        discordBtn("") +
        '<button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">' + ICONS.menu + "</button>" +
      "</nav>";

    var toggle = header.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = open ? ICONS.close : ICONS.menu;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("open")) toggle.click();
    });
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 20); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-about">' +
            '<a class="brand" href="index.html"><img src="assets/img/logo.svg" alt="" width="34" height="34"><span class="brand-name">Tropical <span>Modifications</span></span></a>' +
            "<p>Custom EUP, patches, liveries and FiveM-ready assets, built to order for roleplay communities.</p>" +
            '<a class="partner-badge" href="' + (C.ptrpUrl || "#") + '" target="_blank" rel="noopener"><img src="assets/img/ptrp-logo.png" alt="" width="28" height="28"><span>Official partner of <b>Project Tropics RP</b></span></a>' +
          "</div>" +
          "<div><h5>Explore</h5><ul>" +
            '<li><a href="services.html">Services & pricing</a></li>' +
            '<li><a href="portfolio.html">Portfolio</a></li>' +
            '<li><a href="process.html">How it works</a></li>' +
          "</ul></div>" +
          "<div><h5>Commissions</h5><ul>" +
            '<li><a href="request.html">Request a commission</a></li>' +
            '<li><a href="process.html#tos">Terms of service</a></li>' +
            '<li><a href="services.html#faq">FAQ</a></li>' +
          "</ul></div>" +
          "<div><h5>Community</h5><ul>" +
            (C.discordInvite ? '<li><a href="' + C.discordInvite + '" target="_blank" rel="noopener">Discord</a></li>' : '<li><a href="request.html">Discord (coming soon)</a></li>') +
            '<li><a href="' + (C.ptrpUrl || "#") + '" target="_blank" rel="noopener">Project Tropics RP</a></li>' +
            (C.contactEmail ? '<li><a href="mailto:' + C.contactEmail + '">Email us</a></li>' : "") +
          "</ul></div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<p>&copy; " + year + " Tropical Modifications. All rights reserved.</p>" +
          "<p>Not affiliated with Rockstar Games, Take-Two or Cfx.re.</p>" +
        "</div>" +
      "</div>";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- announcement banner ---------- */
  var A = C.announcement || {};
  var bannerKey = "tm-banner-closed-" + (A.id || "");
  var bannerClosed = false;
  try { bannerClosed = localStorage.getItem(bannerKey) === "1"; } catch (e) {}
  if (A.enabled && A.text && !bannerClosed) {
    var banner = document.createElement("div");
    banner.className = "announce";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Announcement");
    banner.innerHTML =
      '<p><span class="announce-dot"></span>' + esc(A.text) +
      (A.link ? ' <a href="' + esc(A.link) + '">' + esc(A.linkText || "Learn more") + " &rarr;</a>" : "") + "</p>" +
      '<button type="button" aria-label="Dismiss announcement">' + ICONS.close + "</button>";
    document.body.insertBefore(banner, document.body.firstChild);
    document.body.classList.add("has-announce");
    banner.querySelector("button").addEventListener("click", function () {
      banner.remove();
      document.body.classList.remove("has-announce");
      try { localStorage.setItem(bannerKey, "1"); } catch (e) {}
    });
  }

  /* ---------- mobile sticky CTA ---------- */
  if (page !== "request") {
    var bar = document.createElement("div");
    bar.className = "mobile-cta";
    bar.innerHTML =
      '<a class="btn btn-primary" href="request.html"><span>Request a commission</span>' + ICONS.arrow + "</a>" +
      (C.discordInvite
        ? '<a class="btn btn-ghost mobile-cta-discord" href="' + esc(C.discordInvite) + '" target="_blank" rel="noopener" aria-label="Join our Discord">' + ICONS.discord + "</a>"
        : "");
    document.body.appendChild(bar);
    document.body.classList.add("has-mobile-cta");
    var onScrollCta = function () { bar.classList.toggle("show", window.scrollY > 420); };
    window.addEventListener("scroll", onScrollCta, { passive: true });
    onScrollCta();
  }

  /* ---------- meet the creator ---------- */
  var creatorEl = document.getElementById("creator");
  var CR = C.creator || {};
  if (creatorEl) {
    if (CR.show === false || !CR.name) {
      creatorEl.remove();
    } else {
      var initials = CR.name.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
      creatorEl.querySelector("[data-creator]").innerHTML =
        '<div class="creator-card reveal">' +
          '<div class="creator-id">' +
            '<div class="creator-avatar">' + (CR.avatar ? '<img src="' + esc(CR.avatar) + '" alt="' + esc(CR.name) + '" width="96" height="96">' : "<span>" + esc(initials) + "</span>") + "</div>" +
            "<div><h3>" + esc(CR.name) + "</h3>" +
            '<p class="creator-meta">' + esc(CR.role || "") + (CR.handle ? ' · <span>' + esc(CR.handle) + "</span>" : "") + "</p></div>" +
          "</div>" +
          '<p class="creator-bio">' + esc(CR.bio || "") + "</p>" +
          ((CR.specialties || []).length ? '<div class="tags">' + CR.specialties.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + "</div>" : "") +
        "</div>" +
        ((CR.stats || []).length ? '<div class="creator-stats">' + CR.stats.map(function (s, i) {
          return '<div class="tile reveal' + (i ? " d" + Math.min(i, 3) : "") + '"><div class="big-stat grad-text">' + esc(s.value) + "</div><p>" + esc(s.label) + "</p></div>";
        }).join("") + "</div>" : "");
    }
  }

  /* ---------- config-driven bits ---------- */
  document.querySelectorAll("[data-discord]").forEach(function (el) {
    if (C.discordInvite) {
      el.href = C.discordInvite; el.target = "_blank"; el.rel = "noopener";
    } else {
      el.removeAttribute("href");
      el.classList.add("is-soon");
      el.setAttribute("aria-disabled", "true");
      var label = el.querySelector("span");
      if (label) label.textContent = "Discord opening soon";
    }
  });

  /* ---------- commission status + live queue ---------- */
  var Q = C.queue || {};
  var qTotal = Math.max(0, parseInt(Q.total, 10) || 0);
  var qFilled = Math.min(qTotal, Math.max(0, parseInt(Q.filled, 10) || 0));
  var isOpen = C.commissionsOpen !== false;
  var queueFull = isOpen && qTotal > 0 && qFilled >= qTotal;
  window.TM_QUEUE_FULL = queueFull;

  document.querySelectorAll("[data-status]").forEach(function (el) {
    el.classList.toggle("closed", !isOpen || queueFull);
    var text;
    if (!isOpen) text = "Commissions currently closed";
    else if (queueFull) text = "Queue full · join the waitlist";
    else if (qTotal) text = "Commissions open · " + qFilled + " of " + qTotal + " slots filled";
    else text = "Commissions open";
    el.innerHTML = '<span class="status-dot"></span>' + text;

    if (isOpen && qTotal) {
      var bar = document.createElement("div");
      bar.className = "queue-bar reveal d1" + (queueFull ? " full" : "");
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", "Commission queue");
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", String(qTotal));
      bar.setAttribute("aria-valuenow", String(qFilled));
      var html = "";
      for (var i = 0; i < qTotal; i++) html += '<i class="' + (i < qFilled ? "on" : "") + '"></i>';
      bar.innerHTML = html;
      // wrap the pill and bar together so the bar matches the pill's width exactly
      var wrap = document.createElement("div");
      wrap.className = "status-wrap";
      el.parentNode.insertBefore(wrap, el);
      wrap.appendChild(el);
      wrap.appendChild(bar);
    }
  });

  /* ---------- wave dividers ---------- */
  var WAVE =
    '<svg viewBox="0 0 1440 90" preserveAspectRatio="none">' +
      '<defs><linearGradient id="tmWave" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="#FCBD3D"/><stop offset=".5" stop-color="#F6B057"/><stop offset="1" stop-color="#DE5FB9"/>' +
      "</linearGradient></defs>" +
      '<path class="wave-back" d="M0 40 C 180 10 360 12 540 34 S 900 66 1080 40 S 1320 12 1440 28" fill="none" stroke="url(#tmWave)" vector-effect="non-scaling-stroke"/>' +
      '<path class="wave-mid" d="M0 52 C 200 26 400 30 600 48 S 980 72 1180 48 S 1380 30 1440 40" fill="none" stroke="url(#tmWave)" vector-effect="non-scaling-stroke"/>' +
      '<path class="wave-line" d="M0 62 C 220 34 420 40 620 58 S 1000 82 1200 58 S 1380 40 1440 50" fill="none" stroke="url(#tmWave)" vector-effect="non-scaling-stroke"/>' +
    "</svg>";
  document.querySelectorAll("[data-wave]").forEach(function (el) { el.innerHTML = WAVE; });

  /* ---------- hero showcase slider ---------- */
  var slides = (C.heroShowcase || []).filter(function (s) { return s && s.image; });
  var canvas = document.querySelector(".showcase .sc-canvas");
  if (canvas && slides.length) {
    var escAttr = function (s) {
      return String(s || "").replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    };
    canvas.classList.add("has-slides");
    canvas.innerHTML = slides.map(function (s, i) {
      return '<figure class="sc-slide' + (i === 0 ? " active" : "") + '">' +
        '<img src="' + escAttr(s.image) + '" alt="' + escAttr(s.title) + '"' + (i ? ' loading="lazy"' : "") + ">" +
        "</figure>";
    }).join("");
    var mainCard = canvas.closest(".sc-main");
    var label = mainCard.querySelector(".sc-label");
    var tag = mainCard.querySelector(".sc-tag");
    var swatches = mainCard.querySelector(".sc-swatches");
    swatches.innerHTML = slides.length > 1
      ? '<div class="sc-dots" role="tablist" aria-label="Showcase slides">' + slides.map(function (s, i) {
          return '<button type="button" role="tab" aria-label="Show ' + escAttr(s.title) + '" aria-selected="' + (i === 0) + '"></button>';
        }).join("") + "</div><span></span>"
      : "<span></span>";
    var caption = swatches.querySelector("span");
    var dots = swatches.querySelectorAll(".sc-dots button");
    var figs = canvas.querySelectorAll(".sc-slide");
    var cur = 0;
    var show = function (n) {
      cur = (n + slides.length) % slides.length;
      figs.forEach(function (f, i) { f.classList.toggle("active", i === cur); });
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", String(i === cur)); });
      label.textContent = "Recent work · " + (cur + 1) + "/" + slides.length;
      tag.textContent = slides[cur].tag || "Delivered";
      caption.textContent = slides[cur].title || "";
    };
    show(0);
    dots.forEach(function (d, i) { d.addEventListener("click", function () { show(i); restart(); }); });

    // the showcase is decorative by default; make it readable once it holds real work
    var showcaseEl = canvas.closest(".showcase");
    showcaseEl.removeAttribute("aria-hidden");
    showcaseEl.setAttribute("aria-label", "Recent work");

    var timer = null;
    var autoplay = slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var restart = function () {
      clearInterval(timer);
      if (autoplay) timer = setInterval(function () { show(cur + 1); }, 5000);
    };
    showcaseEl.addEventListener("mouseenter", function () { clearInterval(timer); });
    showcaseEl.addEventListener("mouseleave", restart);
    restart();
  }

  document.querySelectorAll("[data-price]").forEach(function (el) {
    var v = (C.pricing || {})[el.getAttribute("data-price")];
    el.innerHTML = (v === null || v === undefined || v === "")
      ? "Custom quote"
      : "<small>From</small>$" + v;
  });

  document.querySelectorAll("[data-turnaround]").forEach(function (el) {
    if (C.turnaround) el.textContent = C.turnaround;
  });

  document.querySelectorAll("[data-ptrp]").forEach(function (el) {
    if (C.ptrpUrl) el.href = C.ptrpUrl;
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- hero showcase tilt ---------- */
  var showcase = document.querySelector(".showcase");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (showcase && !reduced && window.matchMedia("(hover: hover)").matches) {
    var stack = showcase.querySelector(".showcase-stack");
    showcase.addEventListener("mousemove", function (e) {
      var r = showcase.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      stack.style.setProperty("--ry", (x * 14 - 4) + "deg");
      stack.style.setProperty("--rx", (-y * 10 + 2) + "deg");
    });
    showcase.addEventListener("mouseleave", function () {
      stack.style.removeProperty("--ry");
      stack.style.removeProperty("--rx");
    });
  }

  /* ---------- toast ---------- */
  var toastEl;
  window.TM_toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  };

  /* ---------- request form ---------- */
  var form = document.getElementById("request-form");
  if (form) {
    var notice = document.getElementById("form-notice");
    var submit = form.querySelector('button[type="submit"]');
    var ICON_INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8h.01M11 12h1v5h1"/></svg>';

    // Pre-select the service from ?service=eup links on the services page
    var preset = new URLSearchParams(location.search).get("service");
    var serviceSel = form.querySelector('[name="service"]');
    if (preset && serviceSel.querySelector('option[value="' + preset.replace(/[^a-z]/g, "") + '"]')) {
      serviceSel.value = preset;
    }
    // "Request something similar" from a portfolio piece
    var similar = new URLSearchParams(location.search).get("ref");
    if (similar) {
      var desc = form.querySelector('[name="description"]');
      if (desc && !desc.value) desc.value = "Similar to \"" + similar.slice(0, 120) + "\" from your portfolio. ";
    }

    var showNotice = function (type, html) {
      notice.className = "notice" + (type ? " " + type : "");
      notice.innerHTML = ICON_INFO + "<p>" + html + "</p>";
      notice.hidden = false;
    };

    var fallback = C.discordInvite
      ? 'For now, open a ticket in our <a href="' + C.discordInvite + '" target="_blank" rel="noopener">Discord</a>.'
      : (C.contactEmail ? 'For now, email us at <a href="mailto:' + C.contactEmail + '">' + C.contactEmail + "</a>." : "Our Discord is opening soon. Check back shortly!");

    if (queueFull) {
      submit.querySelector("span").textContent = "Join waitlist";
      var wl = document.createElement("input");
      wl.type = "hidden"; wl.name = "waitlist"; wl.value = "yes";
      form.appendChild(wl);
    }

    if (C.commissionsOpen === false) {
      showNotice("", "Commissions are currently <strong>closed</strong>. Follow our Discord to hear when slots open again.");
      submit.disabled = true;
    } else if (queueFull && C.formEndpoint) {
      showNotice("", "All " + qTotal + " slots are currently taken. Send your request anyway and you'll be added to the <strong>waitlist</strong>. We'll reach out as soon as a slot opens.");
    } else if (!C.formEndpoint) {
      showNotice("", "Online requests are opening soon. You can fill this out to plan your project. " + fallback);
      submit.disabled = true;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (!C.formEndpoint) return;

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      if (data.website) return; // honeypot filled: bot

      submit.disabled = true;
      var label = submit.querySelector("span");
      var orig = label.textContent;
      label.textContent = "Sending…";

      fetch(C.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (!res.ok) throw new Error(body.error || "Request failed (" + res.status + ")");
        });
      }).then(function () {
        form.reset();
        showNotice("success", "<strong>Request sent!</strong> We'll reach out on Discord within 24–48 hours with questions and a quote.");
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
      }).catch(function (err) {
        showNotice("error", "Something went wrong: " + err.message + ". " + fallback);
      }).finally(function () {
        submit.disabled = false;
        label.textContent = orig;
      });
    });
  }
})();

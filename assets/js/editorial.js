/* Tajview Holidays — editorial theme behaviour.
   Hero typewriter, sticky showcase, horizontal rail, layered pass,
   scroll reveals and the itinerary drawer.
   Reads TOURS, IMG and SITE from site-data.js and JOURNEYS from journeys.js. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  };
  /* main.js stores prices in rupees and re-prices every .money[data-inr] when the
     visitor switches currency, so anything rendered here uses the same markup. */
  var inr = function (n) { return "\u20B9" + Number(n).toLocaleString("en-IN"); };
  var money = function (n) {
    var shown = typeof formatMoney === "function" ? formatMoney(n) : inr(n);
    return '<span class="money" translate="no" data-inr="' + n + '">' + esc(shown) + "</span>";
  };
  var reprice = function () { if (typeof repriceAll === "function") repriceAll(); };
  var img = function (base, w) { return base + "-" + (w || 800) + ".webp"; };

  var tours = typeof TOURS !== "undefined" ? TOURS : [];
  var journeys = typeof JOURNEYS !== "undefined" ? JOURNEYS : {};

  /* ----------------------------------------------------------- header */
  var header = $("#siteHeader");
  if (header) {
    var solid = function () { header.classList.toggle("is-solid", window.scrollY > 32); };
    solid();
    addEventListener("scroll", solid, { passive: true });
  }

  /* ------------------------------------------------------- typewriter */
  var twEl = $("#edWord");
  if (twEl && !reduced) {
    var words = (twEl.dataset.words || "the Taj Mahal.,Agra.,Jaipur.,Rajasthan.,Udaipur.").split(",");
    var wi = 0, ci = 0, back = false;
    (function step() {
      var w = words[wi];
      if (!back) {
        ci++;
        twEl.textContent = w.slice(0, ci);
        if (ci === w.length) { back = true; return setTimeout(step, 1800); }
        setTimeout(step, 95);
      } else {
        ci--;
        twEl.textContent = w.slice(0, ci);
        if (ci === 0) { back = false; wi = (wi + 1) % words.length; return setTimeout(step, 280); }
        setTimeout(step, 46);
      }
    })();
  } else if (twEl) {
    twEl.textContent = "the Taj Mahal.";
  }

  /* ---------------------------------------------------------- reveals */
  var reveals = $$(".ed-reveal, .ed-bento__cell");
  if (reveals.length) {
    if (reduced || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ------------------------------------------------- sticky showcase */
  var chapters = $$(".ed-chapter");
  var pinImg = $("#edPinImg"), pinName = $("#edPinName"),
      pinPrice = $("#edPinPrice"), pinMeta = $("#edPinMeta"), pinBtn = $("#edPinBtn");
  if (chapters.length && pinImg) {
    var showChapter = function (c) {
      var next = c.dataset.img;
      if (pinImg.getAttribute("src") === next) return;
      pinImg.style.opacity = "0";
      setTimeout(function () {
        pinImg.src = next;
        pinImg.alt = c.dataset.title || "";
        pinImg.style.opacity = "1";
      }, 180);
      pinName.textContent = c.dataset.title || "";
      pinPrice.innerHTML = (c.dataset.inr ? money(+c.dataset.inr) : esc(c.dataset.price || "")) + " per person";
      reprice();
      pinMeta.textContent = c.dataset.meta || "";
      if (pinBtn) pinBtn.setAttribute("href", c.dataset.href || "#");
    };
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) showChapter(e.target); });
      }, { rootMargin: "-35% 0px -45% 0px", threshold: 0 });
      chapters.forEach(function (c) { cio.observe(c); });
    }
  }

  /* ------------------------------------------------- horizontal rail */
  var rail = $("#edRail"), track = $("#edRailTrack"),
      railBar = $("#edRailBar"), filterWrap = $("#edRailFilters");
  var railFilter = "all", railQuery = "";

  /* The cards are written into the page by the build, so filtering here only
     shows and hides them. */
  function applyRailFilter() {
    if (!track) return;
    var cards = $$(".ed-rail__card", track);
    var q = railQuery.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = railFilter === "all" || card.dataset.cat === railFilter;
      var okQ = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var ok = okCat && okQ;
      card.hidden = !ok;
      if (ok) shown++;
    });
    var none = $("#edRailNone", track.parentElement);
    if (!shown) {
      if (!none) {
        none = document.createElement("div");
        none.id = "edRailNone";
        none.className = "ed-rail__none hairline";
        track.parentElement.appendChild(none);
      }
      none.innerHTML = "No tours match \u201C" + esc(railQuery) +
        '\u201D. <button type="button" class="ed-link" id="edRailReset">Show all tours</button>';
      none.hidden = false;
      var r = $("#edRailReset");
      if (r) r.onclick = function () {
        railQuery = ""; railFilter = "all";
        var sq = $("#edQ"); if (sq) sq.value = "";
        syncFilters(); applyRailFilter();
      };
    } else if (none) {
      none.hidden = true;
    }
    track.style.transform = "";
    moveRail();
  }

  function syncFilters() {
    if (!filterWrap) return;
    $$(".ed-rf", filterWrap).forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.rf === railFilter);
    });
  }

  function moveRail() {
    if (!rail || !track || reduced) return;
    if (window.innerWidth <= 760) { track.style.transform = ""; return; }
    var box = rail.getBoundingClientRect();
    var span = rail.offsetHeight - window.innerHeight;
    if (span <= 0) return;
    var p = Math.min(1, Math.max(0, -box.top / span));
    var over = Math.max(0, track.scrollWidth - window.innerWidth + 112);
    track.style.transform = "translateX(" + -(over * p) + "px)";
    if (railBar) railBar.style.width = Math.round(p * 100) + "%";
  }

  if (filterWrap) {
    $$(".ed-rf", filterWrap).forEach(function (b) {
      b.onclick = function () { railFilter = b.dataset.rf; syncFilters(); applyRailFilter(); };
    });
  }
  syncFilters();
  applyRailFilter();

  /* ------------------------------------------------------ layered pass */
  var pass = $("#edPass"), rig = $("#edPassRig"),
      passBar = $("#edPassBar"), passPct = $("#edPassPct");

  function movePass() {
    if (!pass || !rig) return;
    var layers = $$(".ed-pass__layer", rig);
    if (reduced || window.innerWidth <= 760) {
      layers.forEach(function (l, i) {
        l.style.transform = "translateY(" + (i * -16) + "px) translateZ(" + ((i - 1.5) * 24) + "px)";
      });
      return;
    }
    var span = Math.max(1, pass.offsetHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, -pass.getBoundingClientRect().top / span));
    rig.style.transform = "rotateX(" + (16 - p * 8) + "deg) rotateY(" + (-20 + p * 42) + "deg)";
    /* the stack opens to its widest halfway down, then closes again */
    var spread = Math.sin(p * Math.PI);
    var Z = [-115, -38, 38, 115], Y = [52, 18, -18, -52];
    layers.forEach(function (l, i) {
      var z = Z[i] === undefined ? 0 : Z[i], y = Y[i] === undefined ? 0 : Y[i];
      l.style.transform = "translateZ(" + (spread * z) + "px) translateY(" + (spread * y) + "px)";
    });
    if (passBar) passBar.style.width = Math.round(p * 100) + "%";
    if (passPct) passPct.textContent = Math.round(p * 100) + "%";
  }

  /* ----------------------------------------------------- kinetic band */
  var kin1 = $("#edKin1"), kin2 = $("#edKin2");
  var kinMask = $("#edKinMask");
  function moveKinetic() {
    if (reduced || !kin1) return;
    var band = kin1.closest(".ed-kinetic");
    if (!band) return;
    var box = band.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.max(0, Math.min(1, (vh - box.top) / (vh + box.height)));
    kin1.style.transform = "translateX(" + ((p - 0.5) * -240) + "px)";
    if (kin2) kin2.style.transform = "translateX(" + ((p - 0.5) * 240) + "px)";
    /* the middle line fills with ink as the band crosses the screen */
    if (kinMask) kinMask.style.setProperty("--fill-pos", ((1 - p) * 100) + "%");
  }

  /* ------------------------------------------------- one scroll handler */
  var ticking = false;
  var bar = $("#scrollProgress");
  var nativeTimeline = window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");
  function moveProgress() {
    if (!bar || nativeTimeline) return;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (docH > 0 ? window.scrollY / docH : 0) + ")";
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      moveProgress(); moveRail(); movePass(); moveKinetic(); ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------------------------------------------------- hero search */
  var searchForm = $("#edSearch");
  if (searchForm) {
    searchForm.onsubmit = function (e) {
      e.preventDefault();
      var q = $("#edQ");
      railQuery = q ? q.value : "";
      railFilter = "all";
      syncFilters();
      applyRailFilter();
      var target = $("#edRail");
      if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
  }

  /* ------------------------------------------------- itinerary drawer */
  var overlay = $("#edItinOverlay"), body = $("#edItinBody"), ttl = $("#edItinTitle");

  function openDrawer(slug) {
    var t = tours.filter(function (x) { return x.slug === slug; })[0];
    if (!t || !overlay) return;
    var j = journeys[slug];
    var days = j && j.d ? j.d : [];
    ttl.textContent = t.title;
    body.innerHTML =
      '<div class="photo-frame" style="aspect-ratio:16/10;margin-bottom:1.25rem">' +
        '<img src="' + img(t.img, 800) + '" alt="' + esc(t.title) + '"></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem">' +
        '<span class="chip">' + esc(t.durationLabel) + "</span>" +
        '<span class="chip">' + esc(t.catLabel.replace(/ tour packages$/i, "")) + "</span>" +
        '<span class="chip">Private</span></div>' +
      "<p>" + esc(t.summary) + "</p>" +
      '<div style="margin-top:1.5rem;font-size:1.125rem;font-weight:700">' + money(t.price) +
        ' <span style="font-weight:400;font-size:.8125rem;color:var(--muted)">per person</span></div>' +
      (days.length
        ? '<h4 style="margin-top:1.75rem;margin-bottom:.5rem">Day by day</h4>' +
          days.map(function (d) {
            return '<div class="ed-day"><b>' + esc(d[0]) + "</b><span>" + esc(d[1]) + "</span></div>";
          }).join("")
        : "") +
      '<a class="btn btn--solid btn--block" style="margin-top:1.75rem" href="tours/' + t.slug +
        '.html">See the full itinerary and price</a>' +
      '<a class="btn btn--line btn--block" style="margin-top:.6rem" href="contact.html#enquiry">Ask for a quote</a>';
    reprice();
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function (e) {
    var open = e.target.closest ? e.target.closest("[data-itin]") : null;
    if (open) { e.preventDefault(); openDrawer(open.dataset.itin); return; }
    if (e.target.id === "edItinOverlay" || (e.target.closest && e.target.closest("[data-close-itin]"))) closeDrawer();
  });
  addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

  /* ------------------------------------------------------------ toast */
  var toast = $("#edToast"), toastT;
  window.edToast = function (msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("is-on"); }, 2800);
  };
})();

/* ==========================================================================
   Tajview Holidays — the day moving across the page
   One scroll loop drives everything: colours melting between chapters, the
   brass sun, arches opening, the route lines. Only transform, opacity and
   clip-path change while scrolling. Without this file, or with reduced motion,
   every section keeps its own solid colour and all content is in place.
   ========================================================================== */
window.Alive = (() => {
  const $ = (s, c) => (c || document).querySelector(s), $$ = (s, c) => [...(c || document).querySelectorAll(s)];
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wide = matchMedia("(min-width: 901px)");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = p => p * p * (3 - 2 * p), out = p => 1 - Math.pow(1 - p, 4);
  let vh = innerHeight, vw = innerWidth;

  /* ---------------------------------------------------- the Mughal arch -- */
  /* Polygon for clip-path. x: how far the sides are drawn in (0 to .5 of the width),
     top: space above the point, spring: where the straight sides begin. */
  const bez = (a, b, c, d, t) => { const u = 1 - t; return u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d; };
  const HALF = [];
  for (let i = 0; i <= 9; i++) HALF.push([bez(0, 0, .11, .27, i / 9), bez(1, .56, .30, .185, i / 9)]);
  for (let i = 1; i <= 6; i++) HALF.push([bez(.27, .385, .468, .5, i / 6), bez(.185, .105, .07, 0, i / 6)]);
  function arch(x, top, spring, bottom) {
    const w = 1 - 2 * x, L = HALF.map(([a, b]) => [x + a * w, top + (spring - top) * b]);
    const R = L.slice(0, -1).reverse().map(([a, b]) => [1 - a, b]);
    const b = bottom == null ? 1 : bottom;
    return "polygon(" + [[x, b]].concat(L, R, [[1 - x, b]]).map(p => (p[0] * 100).toFixed(2) + "% " + (p[1] * 100).toFixed(2) + "%").join(",") + ")";
  }

  /* --------------------------------------------------------- colour melt -- */
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = c => { const f = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126*f[0] + .7152*f[1] + .0722*f[2]; };
  const LIGHT = lum([247, 240, 225]), DARK = lum([22, 14, 10]);
  const ratio = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  let stops = [], sky, skyOver, cur = -1, ink = "";
  function setupMelt() {
    if (still) return;
    sky = document.createElement("div"); sky.className = "sky"; sky.setAttribute("aria-hidden", "true");
    skyOver = document.createElement("i"); sky.appendChild(skyOver);
    document.body.prepend(sky);
    root.classList.add("melt");
  }
  /* sections without their own colour take it from their class */
  function colourOf(el) {
    if (el.dataset.melt) return el.dataset.melt;
    if (el.matches(".site-footer")) return "#0B2E2A";
    if (el.matches(".assurance")) return "#10403B";
    if (el.matches(".band-sand")) return "#EFE5D3";
    if (el.matches(".band-dark")) return "#0B2E2A";
    if (el.matches(".section, .partner-strip, .tour-index")) return "#F7F0E1";
    return "";
  }

  /* -------------------------------------------------------- measurements -- */
  let chapters = [], pars = [], story, gt, gtCities = [], day, dayStops = [];
  const top = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  function measure() {
    vh = innerHeight; vw = document.documentElement.clientWidth;
    if (sky) {
      stops = $$("[data-melt], main .section, .partner-strip, .assurance, .site-footer, .tour-index").filter(el => el.offsetParent !== null || el.offsetHeight)
        .map(el => ({ y: top(el), c: colourOf(el), step: el.matches(".timeline__step") })).filter(s => s.c).sort((a, b) => a.y - b.y)
        /* at: scroll position where this colour has fully arrived. A day keeps its colour until its words have been read. */
        .map(s => Object.assign(s, { rgb: rgb(s.c), at: s.y - vh * (s.step ? (wide.matches ? .48 : .62) : wide.matches ? .60 : .84), zone: vh * (s.step ? .18 : .25) }));
      /* the opening colour always gets its moment, however short the opening is */
      if (stops[1]) for (let i = 1; i < stops.length && stops[i].at < vh * .42 + i; i++) stops[i].at = vh * .42 + i;
      cur = -1;
    }
    chapters = $$(".tour-chapter").map(el => ({ el, media: $(".tour-card__media", el), img: $("img", el), y: top(el), h: el.offsetHeight }));
    pars = still ? [] : $$("[data-par]").map(el => ({ el, k: +el.dataset.par, y: top(el.parentElement), h: el.parentElement.offsetHeight }));
    if (story) { story.y = top(story.list); story.h = story.list.offsetHeight; story.steps.forEach(s => { s.y = top(s.el); s.h = s.el.offsetHeight; }); }
    if (gt) { gt.y = top(gt.el); gt.h = gt.el.offsetHeight; }
    if (day) dayStops = $$("[data-time]").map(el => ({ y: top(el), t: el.dataset.time })).concat({ y: top($(".site-footer")), t: "19:00" });
    frame();
  }

  /* --------------------------------------------------------------- frame -- */
  let y = 0;
  function frame() {
    y = scrollY;
    if (stops.length) {
      let i = 0; while (i < stops.length - 1 && stops[i + 1].at <= y) i++;
      const a = stops[i], b = stops[i + 1] || a;
      const z = Math.min(b.zone, Math.max(1, (b.at - a.at) * .7)), p = b === a ? 0 : smooth(clamp((y - b.at + z) / z));
      if (cur !== i) { sky.style.backgroundColor = a.c; skyOver.style.backgroundColor = b.c; cur = i; }
      skyOver.style.opacity = p.toFixed(3);
      const l = lum(a.rgb.map((v, k) => v + (b.rgb[k] - v) * p));
      const want = ratio(l, LIGHT) >= ratio(l, DARK) * .92 ? "light" : "dark";
      if (want !== ink) { ink = want; root.dataset.ink = want; }
    }
    if (!still) {
      chapters.forEach(c => {
        const p = (y + vh - c.y) / (vh + c.h);                  /* 0 entering, 1 gone */
        if (p < -.05 || p > 1.05) { if (c.on) { c.on = false; c.el.classList.remove("is-near"); } return; }
        if (!c.on) { c.on = true; c.el.classList.add("is-near"); }
        const g = out(clamp((p - .08) / .42));
        c.media.style.clipPath = wide.matches
          ? arch(.34 - .34 * g, .20 - .20 * g, .62 - .44 * g)
          : arch(.20 - .20 * g, .12 - .12 * g, .5 - .30 * g);
        c.img.style.transform = `translate3d(0,${((p - .5) * -7).toFixed(2)}%,0) scale(${(1.2 - .08 * g).toFixed(3)})`;
        c.el.style.setProperty("--p", clamp(p * 1.25 - .12).toFixed(3));
      });
      pars.forEach(o => { const p = (y + vh - o.y) / (vh + o.h); if (p > -.1 && p < 1.1) o.el.style.transform = `translate3d(0,${((p - .5) * o.k).toFixed(2)}%,0) scale(1.1)`; });
      if (hero) heroFrame();
      if (gt && wide.matches) gtFrame();
    }
    if (story) storyFrame();
    if (day) dayFrame();
  }

  /* ----------------------------------------------------------- home hero -- */
  let hero, mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
  function setupHero() {
    const el = $(".hero"); if (!el) return;
    hero = { el, taj: $(".hero__taj", el), sun: $(".hero__sun", el) };
    if (still || !fine) return;
    el.addEventListener("pointermove", e => { tx = e.clientX / vw - .5; ty = e.clientY / vh - .5; if (!raf) raf = requestAnimationFrame(drift); }, { passive: true });
  }
  function drift() {
    mx += (tx - mx) * .07; my += (ty - my) * .07; raf = 0;
    if (y < vh * 1.5) heroFrame();
    if (Math.abs(tx - mx) + Math.abs(ty - my) > .002) raf = requestAnimationFrame(drift);
  }
  function heroFrame() {
    if (y > hero.el.offsetHeight) return;
    const s = clamp(y / vh, 0, 1.6);
    hero.taj.style.transform = `translate3d(${(-mx * 16).toFixed(1)}px,${(-my * 7 + s * vh * .09).toFixed(1)}px,0) scale(${(1 + s * .03).toFixed(3)})`;
    hero.sun.style.transform = `translate3d(${(-mx * 6).toFixed(1)}px,${(-s * vh * .1).toFixed(1)}px,0)`;
  }

  /* ------------------------------------------- golden triangle at midday -- */
  function setupGT() {
    const el = $(".gt-scene"); if (!el) return;
    const path = $(".gt-route__draw", el);
    gt = { el, path, len: path.getTotalLength(), sun: $(".gt-route__sun", el), svg: $(".gt-route", el), i: -1 };
    gtCities = $$(".gt-stop", el);
    path.style.strokeDasharray = gt.len;
  }
  function gtFrame() {
    const p = clamp((y - gt.y) / Math.max(1, gt.h - vh));
    if (y + vh < gt.y || y > gt.y + gt.h) return;
    gt.path.style.strokeDashoffset = gt.len * (1 - p);
    const pt = gt.path.getPointAtLength(gt.len * p);
    gt.sun.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    const i = p < .3 ? 0 : p < .68 ? 1 : 2;
    if (i !== gt.i) { gt.i = i; gtCities.forEach((c, k) => { c.classList.toggle("is-on", k === i); c.classList.toggle("is-past", k < i); }); }
  }

  /* ---------------------------------------------------- tour day by day -- */
  function setupStory() {
    const el = $("[data-story]"); if (!el) return;
    const list = $(".timeline", el);
    story = { el, list, steps: $$(".timeline__step", el).map(s => ({ el: s, key: s.dataset.photo })), pics: new Map($$(".story__arch img", el).map(i => [i.dataset.key, i])),
      label: $(".story__pic", el), fill: $(".story__line i", el), sun: $(".story__line b", el), line: $(".story__line", el), i: -1, shows: typeof SHOWS === "undefined" ? {} : SHOWS };
  }
  function storyFrame() {
    if (y + vh < story.y - 200 || y > story.y + story.h) return;
    const probe = y + vh * (wide.matches ? .52 : .66);
    let i = 0; while (i < story.steps.length - 1 && story.steps[i + 1].y <= probe) i++;
    if (i !== story.i) {
      story.i = i;
      const key = story.steps[i].key, next = story.steps[i + 1];
      if (next) { const n = story.pics.get(next.key); if (n) n.loading = "eager"; }
      story.pics.forEach((img, k) => img.classList.toggle("is-on", k === key));
      story.label.textContent = story.shows[key] || "";
      story.steps.forEach((s, k) => s.el.classList.toggle("is-now", k === i));
    }
    if (!still) {
      const p = clamp((probe - story.y) / story.h);
      story.fill.style.transform = `scaleY(${p.toFixed(4)})`;
      story.sun.style.transform = `translate3d(-50%,${(p * story.line.offsetHeight).toFixed(1)}px,0)`;
    }
  }

  /* ----------------------------------------------- the sun on the screen edge -- */
  const mins = t => { const m = t.split(":"); return +m[0] * 60 + +m[1]; };
  function dayFrame() {
    const probe = y + vh * .5;
    let i = 0; while (i < dayStops.length - 1 && dayStops[i + 1].y <= probe) i++;
    const a = dayStops[i], b = dayStops[i + 1];
    if (!a) return;
    const p = b ? clamp((probe - a.y) / (b.y - a.y)) : 1;
    const m = mins(a.t) + (b ? (mins(b.t) - mins(a.t)) * p : 0);
    const f = clamp((m - 312) / (1140 - 312));                    /* 5:12 to 19:00 */
    const label = m > 1125 ? "dusk" : m > 1005 ? "golden hour" : Math.floor(m / 60) + ":" + String(Math.floor(m % 60)).padStart(2, "0");
    if (label !== day.last) { day.label.textContent = day.last = label; }
    const ang = Math.PI * f, H = day.arc.clientHeight, W = day.arc.clientWidth;
    day.sun.style.transform = innerWidth > 900
      ? `translate3d(${(-Math.sin(ang) * W).toFixed(1)}px,${(H * f).toFixed(1)}px,0)`
      : `translate3d(${(W * f).toFixed(1)}px,${(-Math.sin(ang) * H).toFixed(1)}px,0)`;
  }

  /* ------------------------------------------------------------ reveals -- */
  function setupReveals() {
    if (still) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); if (e.target._lines) setTimeout(e.target._lines, 1700); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    const below = el => el.getBoundingClientRect().top > vh * .92;
    /* headings rise line by line from behind a mask */
    $$("main .section-head h2, .story__head h2, .about-grid h2, .enquiry > div > h2, .footer-word").forEach(el => {
      if (!below(el) || el.children.length) return;
      const html = el.innerHTML;
      el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="lw"><i>${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</i></span>`).join(" ");
      const ws = $$(".lw", el); let line = -1, last = null;
      const ys = ws.map(w => w.offsetTop);
      ws.forEach((w, i) => { if (last === null || Math.abs(ys[i] - last) > 4) { line++; last = ys[i]; } w.style.setProperty("--l", line); });
      el.classList.add("lines"); io.observe(el);
      el._lines = () => { el.innerHTML = html; el.classList.remove("lines"); };
    });
    /* arches open; everything else settles in, a little apart */
    const seen = new Map();
    $$(".arch, .why, .post-card, .tour-row, .fleet-card, .facts > div, .collection, .about-media, .ticket:not(.film__end):not(.finder__ticket), .terms > div").forEach(el => {
      if (!below(el) || el.closest(".story__stage, .gt-scene, .film")) return;
      const n = seen.get(el.parentElement) || 0; seen.set(el.parentElement, n + 1);
      el.style.setProperty("--i", n % 4);
      el.classList.add(el.classList.contains("arch") ? "rv-arch" : "rv"); io.observe(el);
    });
  }

  /* --------------------------------------------- pointer: cursor and pull -- */
  function setupPointer() {
    if (still || !fine) return;
    const c = document.createElement("div"); c.className = "cursor"; c.setAttribute("aria-hidden", "true"); c.innerHTML = "<span></span>";
    document.body.appendChild(c);
    const label = c.firstChild;
    let x = 0, yy = 0, cx = 0, cy = 0, on = 0, fl, fx = 0, last;
    const loop = () => {
      cx += (x - cx) * .2; cy += (yy - cy) * .2;
      c.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      if (fl) { fx += ((x - cx) - fx) * .1; fl.style.transform = `translate3d(${(cx + 26).toFixed(1)}px,${(cy - 150).toFixed(1)}px,0) rotate(${clamp(fx * .06, -7, 7).toFixed(2)}deg)`; }
      if (Math.abs(x - cx) + Math.abs(yy - cy) > .3) on = requestAnimationFrame(loop); else on = 0;
    };
    addEventListener("pointermove", e => {
      x = e.clientX; yy = e.clientY; if (!on) on = requestAnimationFrame(loop);
      const t = e.target.closest ? e.target.closest(".tour-chapter .tour-card__media, .tour-row, .city-rail, .review-rail") : null;
      if (t === last) return; last = t;
      const over = t && !e.target.closest(".btn");
      label.textContent = !over ? "" : t.matches(".city-rail, .review-rail") ? "Drag" : "View tour";
      c.classList.toggle("is-label", !!over);
      /* the tour's photo floats beside the pointer along the index */
      if (fl) { const gone = fl; gone.classList.remove("is-on"); setTimeout(() => gone.remove(), 350); fl = null; }
      if (t && t.matches(".tour-row") && vw > 1100) {
        const img = $("img", t);
        fl = document.createElement("div"); fl.className = "peek"; fl.setAttribute("aria-hidden", "true");
        fl.innerHTML = `<img src="${img.currentSrc || img.src}" alt="">`;
        document.body.appendChild(fl); const me = fl; requestAnimationFrame(() => me.classList.add("is-on"));
      }
    }, { passive: true });
    document.addEventListener("mouseleave", () => { c.classList.remove("is-label"); last = null; if (fl) { fl.remove(); fl = null; } });
    $$(".btn--terra, .btn--solid").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left - r.width / 2) * .14).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .2).toFixed(1)}px`; });
      b.addEventListener("pointerleave", () => { b.style.translate = ""; });
    });
  }

  /* -------------------------------------------------- small moving parts -- */
  function setupRail() {
    const rail = $("#cities"), bar = $("#cityBar"); if (!rail) return;
    const set = () => { const m = rail.scrollWidth - rail.clientWidth; bar.style.transform = `scaleX(${(m > 0 ? .16 + .84 * rail.scrollLeft / m : 1).toFixed(3)})`; };
    rail.addEventListener("scroll", set, { passive: true }); set();
    if (typeof dragScroll === "function") dragScroll(rail);
  }
  function setupMarquee() {
    const box = $(".trust-track"), btn = $("#trustPause"); if (!box || still) return;
    const ul = $("ul", box), n = ul.cloneNode(true); n.setAttribute("aria-hidden", "true"); box.appendChild(n);
    box.classList.add("is-moving"); btn.hidden = false;
    btn.addEventListener("click", () => { const p = box.classList.toggle("is-paused"); btn.textContent = p ? "Play" : "Pause"; });
  }
  /* The photo you tap grows into the next page's hero, where the browser can do it */
  function setupCarry() {
    if (still) return;
    document.addEventListener("click", e => {
      const card = e.target.closest(".tour-card"); if (!card || e.target.closest('a[target="_blank"]')) return;
      const m = $(".tour-card__media", card); if (m) m.style.viewTransitionName = "tour-hero";
    }, true);
    addEventListener("pageshow", () => $$(".tour-card__media").forEach(m => { m.style.viewTransitionName = ""; }));
  }

  /* The WhatsApp button steps aside whenever it would sit on a button, link or ticket */
  function setupDodge() {
    const f = $(".wa-float"); if (!f) return;
    let t = 0;
    const look = () => {
      t = 0; if (f.classList.contains("is-away")) return;
      const w = f.offsetWidth, h = f.offsetHeight, cs = getComputedStyle(f), l = innerWidth - parseFloat(cs.right) - w - 6, b = innerHeight - parseFloat(cs.bottom) + 6, top = b - h - 12;
      f.classList.toggle("is-dodging", $$(".btn, button, input, select, textarea, summary, .ticket, .link-more, .site-footer a").some(e => {
        if (f.contains(e)) return false;
        const r = e.getBoundingClientRect();
        return r.width && r.right > l && r.left < l + w + 12 && r.bottom > top && r.top < b && e.checkVisibility({ visibilityProperty: true });
      }));
    };
    let settle = 0;   /* look again once glides and tab changes have come to rest */
    const soon = () => { if (!t) t = setTimeout(look, 90); clearTimeout(settle); settle = setTimeout(look, 450); };
    addEventListener("scroll", soon, { passive: true }); addEventListener("click", soon); addEventListener("resize", soon);
    setTimeout(look, 300);
  }

  function init() {
    setupDodge();
    setupMelt(); setupHero(); setupGT(); setupStory();
    const d = $(".daylight"); if (d && !still) { day = { arc: $(".daylight__arc", d), sun: $(".daylight__sun", d), label: $(".daylight__label", d), last: "" }; d.hidden = false; }
    setupMarquee(); setupReveals(); setupPointer(); setupRail(); setupCarry();
    measure();
    let t = 0; const tick = () => { t = 0; frame(); };
    addEventListener("scroll", () => { if (!t) t = requestAnimationFrame(tick); }, { passive: true });
    let mt = 0; const later = () => { clearTimeout(mt); mt = setTimeout(measure, 80); };
    addEventListener("resize", later, { passive: true });
    new ResizeObserver(later).observe($("main") || document.body);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  }
  document.addEventListener("DOMContentLoaded", init);
  return { arch, measure, still, fine, clamp, smooth, out };
})();

/* ==========================================================================
   Explore Finder: places, days, a route that draws itself, and a ticket.
   Works on the real tours in site-data.js. Without JavaScript the same form
   simply opens the tour list.
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const form = qs("#finder");
  if (!form) return;
  const boxes = qsa('input[name="dest"]', form), range = qs("#finderDays"), big = qs("#finderBig"), val = qs("#finderVal"), time = qs("#finderTime"), pass = qs("#finderPass"), tints = qsa(".hero__tint"),
        any = qs("#finderAny"), sun = qs("#finderSun"), arcFill = qs("#finderArcFill"), hero = qs(".hero"),
        route = qs("#ticketRoute"), tDays = qs("#ticketDays"), tCount = qs("#ticketCount"), tNote = qs("#ticketNote"),
        live = qs("#finderLive"), watch = qs("#finderWatch"), show = qs("#finderShow"), plan = qs("#finderPlan"),
        out = qs("#finderResults"), map = qs("#finderMap");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let days = 0, dests = [], shown = false, matches = [], first = true;

  /* ------------------------------------------------------- route map -- */
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, parent) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; };
  /* the south is folded up so Kerala stays on the card */
  const pt = k => { const [lat, lon] = GEO[k]; return [26 + (lon - 70.4) * 28.5, lat > 23.5 ? 26 + (31.9 - lat) * 27 : 262]; };
  const pins = {};
  const routeG = el("g", { class: "map__routes" }, map);
  Object.keys(DESTS).forEach(k => {
    const [x, y] = pt(k), g = el("g", { class: "map__pin", transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, map);
    el("circle", { r: 2.4, class: "map__dot" }, g);
    const p = el("g", { class: "map__flag" }, g);
    el("path", { d: "M0 0C-7-9-8-13-8-17a8 8 0 0 1 16 0c0 4-1 8-8 17z" }, p); el("circle", { cy: -17, r: 2.8, class: "map__eye" }, p);
    const left = ["jaipur", "jaisalmer", "udaipur", "jodhpur"].includes(k), low = ["pushkar", "udaipur", "jaisalmer", "ranthambore", "agra", "varanasi", "jodhpur"].includes(k);
    const t = el("text", { x: k === "varanasi" ? 6 : k === "jaisalmer" ? 0 : left ? -5 : 7, y: k === "jaisalmer" ? 15 : low ? 13 : 4, "text-anchor": k === "varanasi" ? "end" : k === "jaisalmer" ? "middle" : left ? "end" : "start" }, g);
    t.textContent = DESTS[k];
    pins[k] = g;
  });
  /* Visiting order: the closest real tour's own order when it covers the choice,
     otherwise the shortest hop from one place to the next, starting at Delhi. */
  function order(list, best) {
    if (best && list.every(d => best.order.includes(d))) return best.order.filter(d => list.includes(d));
    const left = list.slice(), start = left.includes("delhi") ? "delhi" : left.includes("agra") ? "agra" : left[0], seq = [];
    let at = start;
    while (left.length) {
      left.splice(left.indexOf(at), 1); seq.push(at);
      const [la, lo] = GEO[at];
      at = left.slice().sort((a, b) => Math.hypot(GEO[a][0] - la, GEO[a][1] - lo) - Math.hypot(GEO[b][0] - la, GEO[b][1] - lo))[0];
    }
    return seq;
  }
  let legs = "";
  function drawRoute(seq) {
    boxes.forEach(b => pins[b.value].classList.toggle("is-on", b.checked));
    const want = seq.slice(1).map((k, i) => seq[i] + ">" + k), key = want.join();
    if (key === legs) return; legs = key;
    [...routeG.children].forEach(p => { if (!want.includes(p.dataset.leg)) { p.style.strokeDashoffset = p.dataset.len; p.style.opacity = 0; p.dataset.leg = ""; setTimeout(() => p.remove(), 700); } });
    want.forEach((leg, i) => {
      if ([...routeG.children].some(p => p.dataset.leg === leg)) return;
      const [a, b] = leg.split(">").map(pt), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const p = el("path", { d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${(mx + (b[1] - a[1]) * .18).toFixed(1)} ${(my - Math.abs(b[0] - a[0]) * .18 - d * .06).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}` }, routeG);
      const L = Math.ceil(p.getTotalLength()); p.dataset.leg = leg; p.dataset.len = L;
      p.style.strokeDasharray = L; p.style.strokeDashoffset = still ? 0 : L;
      if (!still) { p.getBoundingClientRect(); p.style.transitionDelay = (first ? 0 : i * .06) + "s"; p.style.strokeDashoffset = 0; }
    });
  }

  /* ------------------------------------------------------------ days -- */
  const clock = f => { const m = Math.round((347 + f * 703) / 5) * 5 + (f ? 0 : 2), h = Math.floor(m / 60); return f > .84 ? "golden hour" : (h % 12 || 12) + ":" + String(m % 60).padStart(2, "0") + (h < 12 ? " AM" : " PM"); };
  function paintDays() {
    const v = +range.value, f = (v - 1) / 13, on = days > 0;
    big.textContent = on ? v : ""; big.classList.toggle("is-two", v > 9);
    val.textContent = on ? (v >= 14 ? "14+ days" : v === 1 ? "1 day" : v + " days") : "Any length";
    any.hidden = !on;
    range.setAttribute("aria-valuetext", on ? (v >= 14 ? "14 days or more" : v + (v === 1 ? " day" : " days")) : "Any length. Move to choose the number of days");
    form.classList.toggle("has-days", on);
    /* the sun rides half an ellipse 360 wide and 92 high */
    const x = 20 + 360 * f, y = 122 - 92 * Math.sin(Math.acos(1 - 2 * f));
    sun.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    time.textContent = clock(on ? f : 0);
    /* near the horizon the time sits inside the arc, beside the sun */
    const low = y > 80;
    time.setAttribute("text-anchor", !low ? "middle" : f < .5 ? "start" : "end");
    time.setAttribute("x", !low ? 0 : f < .5 ? 26 : -26); time.setAttribute("y", low ? -13 : 38);
    arcFill.style.strokeDashoffset = (1 - (on ? f : 0)).toFixed(3);
    /* indigo to rose over the first week, rose to gold over the second */
    hero.style.setProperty("--rose-in", on ? Math.min(1, f * 2).toFixed(2) : 0);
    hero.style.setProperty("--gold-in", on ? Math.max(0, f * 2 - 1).toFixed(2) : 0);
  }
  /* The sky takes on the colours of the chosen places, in the order you visit them */
  let tintKey = "", tintOn = 0;
  function paintTint(seq) {
    const key = seq.join(); if (key === tintKey) return; tintKey = key;
    const c = seq.map(k => JEWEL[k]);
    tints[tintOn].style.opacity = 0; tintOn = 1 - tintOn;
    if (!c.length) return;
    tints[tintOn].style.background = c.length === 1 ? c[0] : `linear-gradient(100deg in oklab, ${c.join(", ")})`;
    tints[tintOn].style.opacity = 1;
  }

  let ticketKey = null;
  function update(fromUser) {
    dests = boxes.filter(b => b.checked).map(b => b.value);
    const picked = dests.length || days;
    matches = matchTours(dests, days);
    const exact = matches.filter(m => m.exact), best = matches[0];
    const cover = matches.find(m => dests.every(d => m.tour.dests.includes(d)));
    const seq = dests.length ? order(dests, cover && cover.tour) : [];
    drawRoute(seq);
    paintDays();
    paintTint(seq);
    const arrow = '<i aria-hidden="true"><svg viewBox="0 0 24 10"><path d="M0 5h21M17 1l5 4-5 4"/></svg></i><span class="sr-only">, </span>';
    route.innerHTML = seq.length ? seq.map(k => `<span>${DESTS[k]}</span>`).join(arrow) : "<span>Anywhere in India</span>";
    route.dataset.n = seq.length > 7 ? "xl" : seq.length > 4 ? "l" : seq.length > 2 ? "m" : "s";
    const tk = seq.join() + "|" + days;
    if (ticketKey !== null && tk !== ticketKey && !still) [...route.querySelectorAll("span:not(.sr-only), i")].concat(tDays, tCount).forEach((e, i) => e.animate([{ transform: "perspective(400px) rotateX(88deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, delay: i * 28, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    ticketKey = tk;
    tDays.textContent = days ? (days >= 14 ? "14+" : days) : "Any";
    let count, note;
    if (!picked) { count = TOURS.length; note = "Choose your places and the route draws itself here."; }
    else if (exact.length) { count = exact.length; note = exact.length === 1 ? "One tour we already run fits exactly: " + exact[0].tour.title + "." : "Tours we already run that fit exactly."; }
    else { count = 0; note = "No set tour fits exactly. The closest is the " + best.tour.title + "."; }
    tCount.textContent = count; tNote.textContent = note;
    qs("#ticketCountLabel").textContent = !picked ? "Private tours" : count === 1 ? "Exact match" : "Exact matches";
    form.classList.toggle("is-picked", !!picked);
    plan.hidden = !picked;
    const query = selectionQuery(dests, days);
    show.href = "tours.html" + query; plan.href = "contact.html" + query;
    if (fromUser) {
      const p = new URLSearchParams(location.search); p.delete("dest"); p.delete("days"); const rest = p.toString();
      history.replaceState(null, "", location.pathname + (query ? query + (rest ? "&" + rest : "") : rest ? "?" + rest : "") + location.hash);
      live.textContent = (seq.length ? seq.map(k => DESTS[k]).join(", ") + ". " : "") + (days ? tDays.textContent + (days === 1 ? " day. " : " days. ") : "") + (picked ? (exact.length ? exact.length + (exact.length === 1 ? " tour fits exactly." : " tours fit exactly.") : "No exact match. " + Math.min(6, matches.length) + " close tours.") : TOURS.length + " tours.");
    }
    qs("#barRoute").textContent = seq.length ? seq.map(k => DESTS[k]).join(", ") : "Anywhere in India";
    qs("#barFacts").textContent = !picked ? TOURS.length + " private tours" : (days ? val.textContent + ", " : "") + (exact.length ? exact.length + (exact.length === 1 ? " exact match" : " exact matches") : Math.min(6, matches.length) + " close tours");
    qsa("form[data-enquiry]").forEach(f => prefillForm(f, { dests: seq, days }, exact[0] && exact.length === 1 ? exact[0].tour : null));
    if (shown) results();
    first = false;
  }

  function results() {
    const picked = dests.length || days;
    const list = picked ? matches.filter(m => m.exact).concat(matches.filter(m => !m.exact).slice(0, 6)).slice(0, Math.max(6, matches.filter(m => m.exact).length)) : matches.slice(0, 6);
    const exact = list.filter(m => m.exact).length;
    out.innerHTML = `<h3 tabindex="-1" id="finderResultsHead">${!picked ? "A few to start with" : exact ? "Your route, already running" : "No exact match, but these are close"}</h3>
      <ul>${list.map(({ tour: t, note, exact }) => `<li><a href="${tourUrl(t.slug)}" class="hit w-${t.world}">
        <span class="hit__pic"><img src="${t.img}-800.webp" alt="" loading="lazy" decoding="async"></span>
        <span class="hit__main">${picked ? `<span class="hit__note${exact ? " is-exact" : ""}">${esc(note)}</span>` : ""}<b>${esc(t.title)}</b><span>${esc(t.route)}</span></span>
        <span class="hit__price">${money(t.price)}<small>per person</small></span></a></li>`).join("")}</ul>
      <p class="hit__more"><a class="btn btn--solid" href="${show.href}">Open the full list</a>${picked ? `<a class="btn btn--line" href="${plan.href}" data-plan>Get a custom plan</a>` : ""}</p>`;
    out.hidden = false;
    if (window.Alive) window.Alive.measure();
  }

  /* ---------------------------------------------------------- events -- */
  boxes.forEach(b => b.addEventListener("change", () => update(true)));
  const setDays = v => { days = v; range.value = v || range.value; update(true); };
  range.addEventListener("input", () => setDays(+range.value));
  range.addEventListener("pointerdown", () => setTimeout(() => { if (!days) setDays(+range.value); }, 0));
  range.addEventListener("keydown", e => { if (!days && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setDays(+range.value); } });
  qs("#finderLess").addEventListener("click", () => { if (days !== 1) setDays(days ? days - 1 : +range.value); else setDays(0); });
  qs("#finderMore").addEventListener("click", () => setDays(days ? Math.min(14, days + 1) : +range.value));
  any.addEventListener("click", () => { setDays(0); range.focus(); });
  show.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault(); shown = true; results();
    glideTo(out); qs("#finderResultsHead").focus({ preventScroll: true });
  });
  form.addEventListener("submit", e => { e.preventDefault(); show.click(); });
  hero.addEventListener("click", e => {
    const a = e.target.closest("#finderPlan, [data-plan]");
    if (!a || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); toPlan();
  });
  function toPlan() { const p = qs("#plan"); glideTo(p); const n = qs("[name=name]", p); if (n) n.focus({ preventScroll: true }); }
  /* phones: the ticket travels along the bottom until the real one is on screen */
  const bar = qs("#ticketBar"), sees = new Set([qs(".hero__fold")]);
  const setBar = () => bar.classList.toggle("is-away", !sees.has(qs(".hero__fold")) || sees.has(pass) || !out.hidden && sees.has(out));
  const bio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? sees.add(e.target) : sees.delete(e.target)); setBar(); }, { rootMargin: "0px 0px -18% 0px" });
  [qs(".hero__fold"), pass, out].forEach(e => bio.observe(e));
  qs("#barTicket").addEventListener("click", () => { glideTo(pass); });
  qs("#barShow").addEventListener("click", () => show.click());
  watch.addEventListener("click", () => {
    const exact = matches.filter(m => m.exact);
    if (!dests.length && !(days && exact.length)) {   /* nothing to play yet: say so and lead back to the arches */
      tNote.textContent = live.textContent = "Choose a place first, then watch the journey.";
      boxes[0].focus({ preventScroll: true }); return;
    }
    const seq = dests.length ? order(dests, (matches.find(m => dests.every(d => m.tour.dests.includes(d))) || {}).tour) : [];
    openFilm(exact.length ? { slug: exact[0].tour.slug, from: watch, dests: seq, days, onPlan: toPlan }
      : { route: seq, days, close: matches[0] && matches[0].tour, from: watch, dests: seq, onPlan: toPlan });
  });

  /* the row of arches: drag, swipe, or the two round buttons; it fades where more is waiting */
  const rail = qs("#finderCards"), prev = qs("#railPrev"), next = qs("#railNext");
  const railEdges = () => {
    const max = rail.scrollWidth - rail.clientWidth, x = rail.scrollLeft;
    rail.classList.toggle("has-less", x > 8); rail.classList.toggle("has-more", x < max - 8);
    prev.hidden = x <= 8; next.hidden = x >= max - 8;
  };
  let gliding = 0;
  const step = d => {
    const from = rail.scrollLeft, by = Math.max(-from, Math.min(rail.scrollWidth - rail.clientWidth - from, d * rail.clientWidth * .6)), t0 = performance.now(), id = ++gliding;
    if (still) { rail.scrollLeft = from + by; return; }
    const tick = t => { if (id !== gliding) return; const p = Math.min(1, (t - t0) / 650); rail.scrollLeft = from + by * (1 - Math.pow(1 - p, 3)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  rail.addEventListener("pointerdown", () => { gliding++; });
  prev.addEventListener("click", () => step(-1)); next.addEventListener("click", () => step(1));
  rail.addEventListener("scroll", railEdges, { passive: true });
  dragScroll(rail);
  /* phones: the full ticket starts below the first screen, never half behind the bar */
  const place = () => {
    pass.style.marginTop = "";
    if (window.innerWidth <= 900) {
      const top = pass.getBoundingClientRect().top + window.scrollY;
      pass.style.marginTop = Math.max(0, qs(".hero__fold").offsetTop + document.documentElement.clientHeight - top + 78) + "px";
    }
    railEdges();
  };
  let placeW = 0;
  window.addEventListener("resize", () => { if (window.innerWidth !== placeW) { placeW = window.innerWidth; place(); } });

  /* cards lean toward the pointer and the light crosses the photo */
  if (!still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) qsa(".dest", form).forEach(d => {
    const c = qs(".dest__card", d);
    d.addEventListener("pointermove", e => { const r = d.getBoundingClientRect(); c.style.setProperty("--rx", ((.5 - (e.clientY - r.top) / r.height) * 14).toFixed(1) + "deg"); c.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 22).toFixed(1) + "deg"); });
    d.addEventListener("pointerleave", () => { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
  });

  const start = readSelection();
  boxes.forEach(b => { b.checked = start.dests.includes(b.value); });
  days = start.days; if (days) range.value = days;
  update(false);
  placeW = window.innerWidth; place();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  const one = boxes.find(b => b.checked);
  if (one) { const c = one.parentElement, l = c.offsetLeft - rail.offsetLeft; if (l + c.offsetWidth > rail.clientWidth) rail.scrollLeft = l - (rail.clientWidth - c.offsetWidth) / 2; }
});

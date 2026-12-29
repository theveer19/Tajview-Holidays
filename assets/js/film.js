/* ==========================================================================
   Journey film. Plays a tour's real itinerary, one scene per day.
   Captions are the day titles from the tour page, word for word. The picture
   label says what each photo shows. No sound. Loaded only when asked for.
   The whole film is a function of time, so pausing and scrubbing are exact.
   ========================================================================== */
window.JourneyFilm = (() => {
  const A = window.Alive, { clamp, smooth, out, arch } = A;
  const NS = "http://www.w3.org/2000/svg";
  let d, T = 0, total = 0, D = 0, scenes = [], playing = false, last = 0, raf = 0, opts, tour, ui = {}, lens = [], cur = -1, ended = false;
  const icon = { play: "M8 5.500v13l10.500-6.500z", pause: "M7 5.500h3.500v13H7zM13.500 5.500H17v13h-3.500z" };

  function build() {
    d = document.createElement("dialog"); d.className = "film"; d.setAttribute("aria-label", "Your journey, day by day");
    d.innerHTML = `
      <div class="film__flood"><i></i></div>
      <div class="film__scene">
        <div class="film__map" aria-hidden="true"><svg viewBox="0 0 400 400"><path class="film__ghost"/><path class="film__route"/><g class="film__pins"></g><g class="film__car"><circle r="13"/><path d="M-7 2.500v-3l2.200-4h9.600l2.200 4v3zM-4.500 2.500v2.200M4.500 2.500v2.200"/></g></svg></div>
        <div class="film__door" aria-hidden="true"></div>
        <div class="film__cap"><p class="film__day"></p><p class="film__line"></p><p class="film__pic"></p></div>
      </div>
      <div class="film__end" hidden></div>
      <p class="film__tag"></p>
      <div class="film__bar">
        <div class="film__sky" aria-hidden="true"><svg viewBox="0 0 400 60" preserveAspectRatio="none"><path pathLength="1" d="M2 58Q200-50 398 58"/><path class="film__done" pathLength="1" d="M2 58Q200-50 398 58"/></svg><b></b></div>
        <div class="film__ctl">
          <button type="button" data-do="toggle" class="film__btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span></span></button>
          <label class="film__scrub"><span class="sr-only">Move to a day</span><input type="range" min="0" step="1" value="0"><span class="film__dots" aria-hidden="true"></span></label>
          <button type="button" data-do="replay" class="film__btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M5 12a7 7 0 1 0 2.200-5.100M5 4v4h4"/></svg><span>Replay</span></button>
          <button type="button" data-do="skip" class="film__btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM15.500 5.500H18v13h-2.500z"/></svg><span>Skip</span></button>
        </div>
      </div>
      <details class="film__text"><summary>Read it as a list</summary><ol></ol></details>
      <button type="button" class="film__close" data-do="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Close</span></button>
      <p class="sr-only" aria-live="polite"></p>`;
    document.body.appendChild(d);
    const q = s => d.querySelector(s);
    ui = { flood: q(".film__flood"), over: q(".film__flood i"), door: q(".film__door"), cap: q(".film__cap"), day: q(".film__day"), line: q(".film__line"), pic: q(".film__pic"),
      ghost: q(".film__ghost"), route: q(".film__route"), pins: q(".film__pins"), car: q(".film__car"), end: q(".film__end"), tag: q(".film__tag"), done: q(".film__done"), sun: q(".film__sky b"), sky: q(".film__sky"),
      toggle: q('[data-do="toggle"]'), scrub: q(".film__scrub input"), dots: q(".film__dots"), list: q(".film__text ol"), details: q(".film__text"), live: q('[aria-live]'), scene: q(".film__scene"), map: q(".film__map") };
    d.addEventListener("click", e => {
      const b = e.target.closest("[data-do]"); if (!b) return;
      ({ toggle: () => ended ? seek(0, true) : play(!playing), replay: () => seek(0, true), skip: () => finish(), close: () => d.close(),
         plan: () => { const o = opts; d.close(); if (o.onPlan) o.onPlan(); else { const f = qs("form[data-enquiry]"); glideTo(f.closest("section")); qs("[name=name]", f).focus({ preventScroll: true }); } } })[b.dataset.do]();
    });
    ui.scrub.addEventListener("input", () => { play(false); ended = false; T = +ui.scrub.value * D + D * .62; draw(); say(); });
    d.addEventListener("keydown", e => { if (e.key === " " && !e.target.closest("button, a, summary, input")) { e.preventDefault(); play(!playing); } });
    d.addEventListener("close", () => { play(false); document.documentElement.classList.remove("film-open"); if (lenis) lenis.start(); if (opts.from && !(opts.onPlan && document.activeElement !== document.body)) opts.from.focus({ preventScroll: true }); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && playing) play(false); });
  }

  /* ------------------------------------------------------- the script -- */
  function script(o) {
    opts = o; tour = o.slug ? TOURS.find(t => t.slug === o.slug) : null;
    if (tour) {
      const j = JOURNEYS[tour.slug];
      const many = j.d.some(x => /^Day \d+$/.test(x[0]));
      scenes = j.s.map(([a, b]) => {
        const x = j.d[a], y = j.d[b];
        return { label: a === b ? x[0] : many ? "Day " + (a + 1) + " to " + (b + 1) : x[0] + " to " + y[0], text: x[1] + (b > a && y[2] !== x[2] ? ". " + y[1] : ""), c: x[2], img: x[3], h: x[4], all: j.d.slice(a, b + 1) };
      });
      ui.tag.textContent = tour.title;
    } else {
      /* suggested night split only: the places chosen, in order, nothing else */
      const n = o.route.length, nights = o.days ? Math.max(0, o.days - 1) : 0, split = o.route.map((_, i) => Math.floor(nights / n) + (i < nights % n ? 1 : 0));
      scenes = o.route.map((k, i) => ({ label: "Stop " + (i + 1), text: DESTS[k] + (o.days ? (split[i] ? ". Around " + split[i] + (split[i] === 1 ? " night." : " nights.") : ". A stop on the way.") : "."), c: k === "kerala" ? "kochi" : k, img: PICS[k], h: 6 + 12 * (n > 1 ? i / (n - 1) : .4) }));
      ui.tag.textContent = "A possible route — your final plan is made for you";
    }
    const n = scenes.length;
    D = clamp(20 / n, 2.5, 5); total = D * n;
    ui.scrub.max = n - 1;
    ui.scrub.style.setProperty("--n", n);
    ui.dots.innerHTML = scenes.map(() => "<i></i>").join("");
    ui.door.innerHTML = scenes.map((s, i) => `<div class="film__pane">${s.img ? `<img src="${IMG[s.img]}-${innerWidth > 900 ? 1600 : 800}.webp" alt="" decoding="async"${i > 1 ? ' loading="lazy"' : ""}>` : `<span class="film__plain">${esc(PLACES[s.c][3])}</span>`}</div>`).join("");
    ui.list.innerHTML = scenes.flatMap(s => s.all ? s.all.map(x => `<li><b>${esc(x[0])}</b> ${esc(x[1])}</li>`) : [`<li><b>${esc(s.label)}</b> ${esc(s.text)}</li>`]).join("");
    drawMap(); drawEnd();
  }

  /* ---------------------------------------------------------- the map -- */
  let pts = [], cuts = [];
  function drawMap() {
    const geo = scenes.map(s => PLACES[s.c]), uniq = new Set(scenes.map(s => s.c));
    ui.pins.innerHTML = "";
    if (uniq.size > 1) {
      const k = Math.cos(geo[0][0] * Math.PI / 180), xs = geo.map(g => g[1] * k), ys = geo.map(g => -g[0]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), sc = Math.min(250 / Math.max(.4, x1 - x0), 270 / Math.max(.4, y1 - y0));
      pts = geo.map((_, i) => [200 + (xs[i] - (x0 + x1) / 2) * sc, 200 + (ys[i] - (y0 + y1) / 2) * sc]);
    } else pts = scenes.map((_, i) => { const f = scenes.length > 1 ? i / (scenes.length - 1) : .5; return [50 + 300 * f, 270 - 130 * Math.sin(Math.PI * f)]; });   /* a day in one city: an arc of stops */
    let path = `M${pts[0].map(v => v.toFixed(1)).join(" ")}`; lens = [0];
    const probe = document.createElementNS(NS, "path");
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], q = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .16, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .16];
      path += `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      probe.setAttribute("d", path); lens.push(probe.getTotalLength());
    }
    ui.ghost.setAttribute("d", path); ui.route.setAttribute("d", path);
    ui.len = Math.max(1, lens[lens.length - 1]); ui.route.style.strokeDasharray = ui.len;
    const put = [];
    scenes.forEach((s, i) => {
      if (scenes.findIndex(x => x.c === s.c) !== i && uniq.size > 1) return;
      const g = document.createElementNS(NS, "g"); g.setAttribute("transform", `translate(${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)})`); g.dataset.at = i;
      const right = pts[i][0] < 200; let dy = 5;
      while (put.some(([x, y]) => Math.abs(x - pts[i][0]) < 90 && Math.abs(y - (pts[i][1] + dy)) < 17)) dy += 18;
      put.push([pts[i][0], pts[i][1] + dy]);
      const name = uniq.size > 1 ? PLACES[s.c][3] : i === 0 ? PLACES[s.c][3] : "";
      g.innerHTML = `<circle r="5"/><text x="${right ? 13 : -13}" y="${dy}" text-anchor="${right ? "start" : "end"}">${esc(name)}</text>`;
      ui.pins.appendChild(g);
    });
  }

  /* --------------------------------------------------------- end card -- */
  function drawEnd() {
    const names = tour ? tour.route.split(" · ") : opts.route.map(k => DESTS[k]);
    const len = tour ? tour.durationLabel : opts.days ? (opts.days >= 14 ? "14 days or more" : opts.days + (opts.days === 1 ? " day" : " days")) : "Your choice";
    const near = !tour && opts.close;
    const wa = waLink("Hello Tajview Holidays, " + (tour ? `I watched the journey for the ${tour.title} (${tour.durationLabel}) and would like a plan.` : planText(opts.route, opts.days)) + (tour && opts.dests && opts.dests.length ? " " + planText(opts.dests, opts.days) : "") + " Please send me a plan and a fixed price.");
    const pic = tour ? tour.img : IMG[scenes.map(s => s.img).find(Boolean)];
    ui.end.innerHTML = `<div class="ticket boarding">
      <div class="boarding__pic"><img src="${pic}-800.webp" alt=""></div>
      <div class="boarding__main">
        <p class="boarding__by">Tajview Holidays <span>Private tour</span></p>
        <h2 tabindex="-1">${esc(tour ? tour.title : "Your own route")}</h2>
        <p class="boarding__route">${names.map(n => `<span>${esc(n)}</span>`).join('<i aria-hidden="true"></i>')}</p>
        <dl><div><dt>Length</dt><dd>${esc(len)}</dd></div>${tour ? `<div><dt>Per person</dt><dd>${money(tour.price)}</dd></div>` : `<div><dt>Plan</dt><dd>Made for you</dd></div>`}<div><dt>Party</dt><dd>Only yours</dd></div></dl>
      </div>
      <div class="boarding__stub">
        ${tour ? (document.body.dataset.tour === tour.slug ? "" : `<a class="btn btn--terra btn--block" href="${tourUrl(tour.slug)}">See this tour</a>`) : near ? `<a class="btn btn--terra btn--block" href="${tourUrl(near.slug)}">See the closest tour</a><p>${esc(near.title)}</p>` : ""}
        <button type="button" class="btn ${tour && document.body.dataset.tour === tour.slug ? "btn--terra" : "btn--line"} btn--block" data-do="plan">Get my free plan</button>
        <a class="btn btn--line btn--block" href="${wa}" target="_blank" rel="noopener">Ask on WhatsApp</a>
      </div></div>`;
  }

  /* ------------------------------------------------------- one moment -- */
  const colour = s => WORLDS[PLACES[s.c][2]];
  /* ivory or dark ink, whichever reads better on this colour */
  const isDark = h => { const l = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); return .93 / (l + .05) >= (l + .05) / .055; };
  function draw() {
    const t = clamp(T, 0, total - .001), i = Math.floor(t / D), p = (t - i * D) / D, s = scenes[i];
    if (i !== cur) {
      cur = i;
      ui.day.textContent = s.label; ui.line.textContent = s.text; ui.line.classList.toggle("is-long", s.text.length > 46);
      ui.pic.textContent = s.img ? "Pictured: " + SHOWS[s.img] : "";
      ui.flood.style.backgroundColor = colour(scenes[Math.max(0, i - 1)]); ui.over.style.backgroundColor = colour(s);
      [...ui.door.children].forEach((x, k) => { x.style.visibility = k === i || k === i - 1 ? "visible" : "hidden"; x.style.zIndex = k; });
      [...ui.pins.children].forEach(g => g.classList.toggle("is-on", +g.dataset.at <= i));
      [...ui.dots.children].forEach((g, k) => g.classList.toggle("is-on", k <= i));
      const nx = ui.door.children[i + 1]; if (nx && nx.firstChild) nx.firstChild.loading = "eager";
      ui.scrub.value = i; ui.scrub.setAttribute("aria-valuetext", s.label + ", " + s.text);
    }
    const c = smooth(clamp(p / .3));
    ui.over.style.opacity = c; d.dataset.ink = isDark(colour(c > .5 ? s : scenes[Math.max(0, i - 1)])) ? "light" : "dark";
    const o = out(clamp((p - .05) / .5)), pane = ui.door.children[i];
    pane.style.clipPath = arch(.40 - .40 * o, .42 - .42 * o, .78 - .48 * o, 1);
    const im = pane.firstChild; if (im) im.style.transform = `scale(${(1.16 - .1 * p).toFixed(3)}) translate3d(${((i % 2 ? 1 : -1) * (1.6 - 3.2 * p)).toFixed(2)}%,0,0)`;
    const inn = out(clamp((p - .08) / .25)), away = i < scenes.length - 1 ? smooth(clamp((p - .92) / .08)) : 0;
    ui.cap.style.opacity = (inn * (1 - away)).toFixed(3); ui.cap.style.transform = `translate3d(0,${((1 - inn) * 26).toFixed(1)}px,0)`;
    const L = i ? lens[i - 1] + (lens[i] - lens[i - 1]) * smooth(clamp(p / .5)) : 0;
    ui.route.style.strokeDashoffset = ui.len - L;
    const pt = ui.route.getPointAtLength(L); ui.car.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    /* the sun fills the arc as the film runs; at night it becomes the moon */
    const f = clamp(T / total), h = s.h;
    ui.done.style.strokeDashoffset = (1 - f).toFixed(4);
    ui.sun.style.transform = `translate3d(${(f * ui.sky.clientWidth).toFixed(1)}px,${(-Math.sin(Math.acos(1 - 2 * f)) * 0 - 4 * f * (1 - f) * ui.sky.clientHeight * .9).toFixed(1)}px,0)`;
    ui.sun.classList.toggle("is-moon", h < 5 || h >= 19);
  }
  function loop(now) {
    if (!playing) return;
    T += Math.min(.1, (now - last) / 1000); last = now;
    if (T >= total) { finish(); return; }
    const before = cur; draw(); if (cur !== before) say();
    raf = requestAnimationFrame(loop);
  }
  const say = () => { ui.live.textContent = scenes[cur].label + ". " + scenes[cur].text; };
  function play(on) {
    playing = on; cancelAnimationFrame(raf);
    ui.toggle.querySelector("path").setAttribute("d", on ? icon.pause : icon.play); ui.toggle.querySelector("span").textContent = on ? "Pause" : "Play";
    if (ended && on) { ended = false; }
    d.classList.toggle("is-ended", ended); ui.end.hidden = !ended; ui.scene.inert = ended;
    if (on) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  function seek(t, go) { ended = false; T = t; draw(); play(go); say(); }
  function finish() {
    T = total; draw(); ended = true; play(false);
    const h = ui.end.querySelector("h2"); h.focus({ preventScroll: true });
  }

  function open(o) {
    if (!d) build();
    cur = -1; ended = false; T = 0;
    script(o);
    document.documentElement.classList.add("film-open"); if (lenis) lenis.stop();
    d.showModal();
    d.classList.toggle("is-still", A.still); ui.details.open = A.still;
    if (A.still) { draw(); finish(); }                 /* reduced motion: the day list and the ticket, no film */
    else { draw(); seek(0, true); ui.toggle.focus({ preventScroll: true }); }
    d.scrollTop = 0;
  }
  return { open, get state() { return { T, total, playing, ended, cur, n: scenes.length, D }; } };
})();

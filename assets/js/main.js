/* ==========================================================================
   Tajview Holidays — behaviour
   Depends on site-data.js, the light copy of data.js written by tools/build.js.
   All page content is already in the HTML. This file only adds behaviour.
   ========================================================================== */

/* Prices are stored in rupees. money() returns a span the currency switcher can
   re-price in place; formatMoney() turns rupees into the visitor's currency. */
const money = n => `<span class="money" translate="no" data-inr="${n}">${formatMoney(n)}</span>`;
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = str => String(str).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Every tour and article has its own static, search-friendly page
   (built by tools/build.js). Pages in sub-folders carry <base href="../">,
   so these root-relative paths work from anywhere on the site. */
const tourUrl = slug => "tours/" + slug + ".html";
const postUrl = slug => "journal/" + slug + ".html";

/* ------------------------------------------- currency and language tools -- */
const CURRENCIES = {
  INR: "Indian rupee", USD: "US dollar", EUR: "Euro", GBP: "British pound", AUD: "Australian dollar",
  CAD: "Canadian dollar", AED: "UAE dirham", SGD: "Singapore dollar", JPY: "Japanese yen",
  CHF: "Swiss franc", CNY: "Chinese yuan", RUB: "Russian rouble", MYR: "Malaysian ringgit", NZD: "NZ dollar"
};
/* Units of each currency per 1 rupee. Used until (or if) the live rates load. */
const FX_FALLBACK = { INR: 1, USD: 0.0113, EUR: 0.0097, GBP: 0.0085, AUD: 0.0172, CAD: 0.0157, AED: 0.0415,
  SGD: 0.0146, JPY: 1.69, CHF: 0.0091, CNY: 0.0805, RUB: 0.92, MYR: 0.048, NZD: 0.0189 };
const LANGUAGES = [
  ["en", "English"], ["hi", "हिन्दी"], ["fr", "Français"], ["de", "Deutsch"], ["es", "Español"],
  ["it", "Italiano"], ["pt", "Português"], ["nl", "Nederlands"], ["ru", "Русский"], ["ja", "日本語"],
  ["ko", "한국어"], ["zh-CN", "中文"], ["ar", "العربية"]
];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
};
let currentCurrency = store.get("tv_currency") || "USD";
let fxRates = FX_FALLBACK;
try { const c = JSON.parse(store.get("tv_fx") || "null"); if (c && c.rates) fxRates = Object.assign({}, FX_FALLBACK, c.rates); } catch (e) {}

function formatMoney(inr) {
  const code = CURRENCIES[currentCurrency] ? currentCurrency : "INR";
  if (code === "INR") return SITE.currency + Number(inr).toLocaleString("en-IN");
  const value = inr * (fxRates[code] || FX_FALLBACK[code]);
  const digits = value < 10 ? 2 : 0;
  const txt = new Intl.NumberFormat("en", { style: "currency", currency: code, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  return "≈ " + txt;
}
function repriceAll() {
  qsa(".money[data-inr]").forEach(el => {
    el.textContent = formatMoney(+el.dataset.inr);
    el.title = currentCurrency === "INR" ? "" : "Approximate, converted from " + SITE.currency + Number(el.dataset.inr).toLocaleString("en-IN") + " at today's rate. Quotes are issued in rupees.";
  });
}
function loadLiveRates() {
  try {
    const c = JSON.parse(store.get("tv_fx") || "null");
    if (c && Date.now() - c.t < 12 * 3600e3) return;
  } catch (e) {}
  fetch("https://open.er-api.com/v6/latest/INR").then(r => r.json()).then(d => {
    if (!d || d.result !== "success" || !d.rates) return;
    const rates = {};
    Object.keys(CURRENCIES).forEach(k => { if (d.rates[k]) rates[k] = d.rates[k]; });
    fxRates = Object.assign({}, FX_FALLBACK, rates);
    store.set("tv_fx", JSON.stringify({ t: Date.now(), rates }));
    repriceAll();
  }).catch(() => { /* keep the fallback rates */ });
}

/* Google's website translator, driven by our own dropdown */
function currentLang() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "en";
}
function setTransCookie(lang) {
  const host = location.hostname;
  const exp = lang === "en" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
  const val = lang === "en" ? "" : "/en/" + lang;
  document.cookie = "googtrans=" + val + "; path=/" + exp;
  if (host && host.indexOf(".") > -1) {
    document.cookie = "googtrans=" + val + "; path=/; domain=" + host + exp;
    document.cookie = "googtrans=" + val + "; path=/; domain=." + host.replace(/^www\./, "") + exp;
  }
}
function loadTranslator() {
  if (window.__gtLoading) return;
  window.__gtLoading = true;
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  holder.hidden = true;
  document.body.appendChild(holder);
  window.googleTranslateElementInit = () => {
    new google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: LANGUAGES.map(l => l[0]).join(","),
      autoDisplay: false
    }, "google_translate_element");
  };
  const sc = document.createElement("script");
  sc.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  sc.async = true;
  document.head.appendChild(sc);
}
function chooseLanguage(lang) {
  if (lang === currentLang()) return;
  setTransCookie(lang);
  if (lang === "en") { location.reload(); return; }
  const combo = qs(".goog-te-combo");
  if (combo) { combo.value = lang; combo.dispatchEvent(new Event("change")); }
  else { loadTranslator(); setTimeout(() => { const c = qs(".goog-te-combo"); if (c) { c.value = lang; c.dispatchEvent(new Event("change")); } else location.reload(); }, 1500); }
  syncTools();
}

function toolsMarkup(id) {
  return `
    <label class="site-tool" title="Language">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>
      <span class="sr-only">Language</span>
      <select data-tool="lang" id="lang-${id}" translate="no">${LANGUAGES.map(([c, n]) => `<option value="${c}">${n}</option>`).join("")}</select>
    </label>
    <label class="site-tool" title="Currency">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>
      <span class="sr-only">Currency</span>
      <select data-tool="cur" id="cur-${id}" translate="no">${Object.keys(CURRENCIES).map(c => `<option value="${c}" title="${CURRENCIES[c]}">${c}</option>`).join("")}</select>
    </label>`;
}
function syncTools() {
  const lang = currentLang();
  qsa('select[data-tool="lang"]').forEach(s => { s.value = LANGUAGES.some(l => l[0] === lang) ? lang : "en"; });
  qsa('select[data-tool="cur"]').forEach(s => { s.value = currentCurrency; });
}
function initSiteTools() {
  const cta = qs(".header-cta");
  if (cta) {
    const box = document.createElement("div");
    box.className = "site-tools notranslate";
    box.innerHTML = toolsMarkup("d");
    cta.prepend(box);
  }
  const navList = qs("#primaryNav > ul");
  if (navList) {
    const li = document.createElement("li");
    li.className = "site-tools site-tools--nav notranslate";
    li.innerHTML = toolsMarkup("m");
    navList.prepend(li);
  }
  qsa('select[data-tool="lang"]').forEach(s => s.addEventListener("change", () => chooseLanguage(s.value)));
  qsa('select[data-tool="cur"]').forEach(s => s.addEventListener("change", () => {
    currentCurrency = s.value;
    store.set("tv_currency", currentCurrency);
    syncTools();
    repriceAll();
  }));
  syncTools();
  if (currentLang() !== "en") loadTranslator();
  if (currentCurrency !== "INR") loadLiveRates();
  else setTimeout(loadLiveRates, 4000);
}

/* ---------------------------------------------------- image fallbacks -- */
/* If a photo fails to load (moved file, offline host, slow CDN) the slot gets a
   house-pattern placeholder instead of a broken icon. */
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG" || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "1";
  img.removeAttribute("srcset");
  img.src = "assets/img/taj-mahal.svg";
}, true);

/* ------------------------------------------------------------- header -- */
function initHeader() {
  const header = qs("#siteHeader");
  const nav = qs("#primaryNav");
  const toggle = qs("#navToggle");

  if (header) {
    const onScroll = () => header.classList.toggle("is-compact", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (toggle && nav) {
    const setNav = open => {
      nav.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (lenis) open ? lenis.stop() : lenis.start();
    };
    toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
    /* Back to a wide screen, or on to another page: never leave the panel open */
    window.matchMedia("(min-width: 1181px)").addEventListener("change", () => setNav(false));
    window.addEventListener("pageshow", () => setNav(false));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); toggle.focus(); }
      /* keep Tab inside the open panel */
      if (e.key === "Tab" && nav.classList.contains("is-open")) {
        const f = [toggle].concat(qsa("a, button, select", nav).filter(x => x.offsetParent !== null));
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* One helper so hover, click and keyboard all leave the menu in the same state */
  const setMenu = (item, open) => {
    item.classList.toggle("is-open", open);
    const btn = qs(".sub-toggle", item);
    if (btn) btn.setAttribute("aria-expanded", String(open));
  };
  const closeAllMenus = except => {
    qsa(".has-sub").forEach(p => { if (p !== except) setMenu(p, false); });
  };

  /* Hover only where hovering means something: a real pointer on a wide screen.
     Touch devices report (hover: none) and keep the tap behaviour below. */
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1181px)");
  let closeTimer;

  qsa(".has-sub").forEach(item => {
    item.addEventListener("mouseenter", () => {
      if (!canHover.matches) return;
      clearTimeout(closeTimer);
      closeAllMenus(item);
      setMenu(item, true);
    });

    /* A short delay on leaving, so a diagonal cursor path to the menu
       does not close it on the way. */
    item.addEventListener("mouseleave", () => {
      if (!canHover.matches) return;
      closeTimer = setTimeout(() => setMenu(item, false), 180);
    });

    /* Keyboard: tabbing into the menu opens it, tabbing out closes it.
       A tap also moves focus (Android Chrome), and the click that follows would
       toggle the menu straight back shut — so focus that comes from a pointer
       is left to the click handler. */
    let pointerFocus = false;
    item.addEventListener("pointerdown", () => { pointerFocus = true; });
    item.addEventListener("click", () => { pointerFocus = false; });
    item.addEventListener("focusin", () => {
      if (pointerFocus) return;
      closeAllMenus(item);
      setMenu(item, true);
    });
    item.addEventListener("focusout", e => {
      if (!item.contains(e.relatedTarget)) setMenu(item, false);
    });
  });

  qsa(".sub-toggle").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const parent = btn.closest(".has-sub");
      const wasOpen = parent.classList.contains("is-open");
      closeAllMenus(parent);
      /* with a mouse, hovering has already opened it: a click must not shut it again */
      setMenu(parent, e.detail > 0 && canHover.matches ? true : !wasOpen);
    });
  });

  /* Clicking a link inside a menu should close it before the page changes */
  qsa(".sub-menu a").forEach(a => {
    a.addEventListener("click", () => closeAllMenus());
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".has-sub")) closeAllMenus();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeAllMenus();
    }
  });

  /* Mark the current page in the nav */
  const here = location.pathname.split("/").pop() || "index.html";
  qsa("#primaryNav a").forEach(a => {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
}

/* --------------------------------------------------------- site chrome -- */
function initSiteDetails() {
  qsa("[data-site-phone]").forEach(el => { el.textContent = SITE.phone; el.href = "tel:" + SITE.phoneRaw; });
  qsa("[data-site-email]").forEach(el => { el.textContent = SITE.email; el.href = "mailto:" + SITE.email; });
  qsa("[data-wa]").forEach(el => { el.href = waLink(el.dataset.wa || "Hello Tajview Holidays, I would like to plan a private tour."); });
  qsa("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
  qsa("[data-years-running]").forEach(el => { el.textContent = new Date().getFullYear() - SITE.since; });
}

/* Whole tour card opens the tour; links and buttons inside keep their own behaviour */
function initCardLinks() {
  document.addEventListener("click", e => {
    const card = e.target.closest(".tour-card[data-href]");
    if (!card || e.target.closest("a, button, input, select, label")) return;
    if (String(window.getSelection && window.getSelection()).trim()) return;
    const url = card.dataset.href;
    if (e.ctrlKey || e.metaKey || e.button === 1) window.open(url, "_blank", "noopener");
    else window.location.href = url;
  });
}

/* ------------------------------------------------------------ counters -- */
function initCounters() {
  const nums = qsa("[data-count]");
  if (!nums.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const run = el => {
    const target = Number(el.dataset.count);
    if (reduce) { el.textContent = target + (el.dataset.suffix || ""); return; }
    const started = performance.now();
    const tick = now => {
      const p = Math.min((now - started) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: .4 });

  nums.forEach(n => io.observe(n));
}


/* ------------------------------------------------- finding the right tour -- */
/* Shared by the Explore Finder and the tour listing. ?dest=agra,jaipur&days=6 */
function readSelection() {
  const p = new URLSearchParams(location.search);
  const dests = p.getAll("dest").join(",").split(",").filter(k => DESTS[k]);
  const days = Math.min(14, Math.max(0, parseInt(p.get("days"), 10) || 0));
  return { dests: [...new Set(dests)], days };
}
function selectionQuery(dests, days) {
  const q = [];
  if (dests.length) q.push("dest=" + dests.join(","));
  if (days) q.push("days=" + days);
  return q.length ? "?" + q.join("&") : "";
}
const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen"];
const listWords = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
/* Only real tours come back. Exact means the same places and the same number of days;
   anything else is labelled with exactly how it differs. */
function matchTours(dests, days) {
  return TOURS.map((t, i) => {
    const missing = dests.filter(d => !t.dests.includes(d));
    const extra = dests.length ? t.dests.filter(d => !dests.includes(d)) : [];
    const diff = !days ? 0 : days >= 14 ? Math.min(0, t.days - 14) : t.days - days;
    if (dests.length && missing.length === dests.length) return null;
    const exact = !missing.length && !extra.length && !diff && !(dests.length && t.beyond);
    const notes = [];
    if (days) notes.push((t.days === 1 ? "1 day" : t.days + " days") + (diff ? " - " + (NUM[Math.abs(diff)] || Math.abs(diff)) + " day" + (Math.abs(diff) > 1 ? "s" : "") + (diff < 0 ? " less" : " more") : ""));
    if (missing.length) notes.push("does not include " + listWords(missing.map(d => DESTS[d])));
    if (extra.length) notes.push("also visits " + listWords(extra.map(d => DESTS[d])));
    if (!exact && !missing.length && !extra.length && !diff) notes.push("also visits places beyond these");
    return { tour: t, exact, note: exact ? "Exact match" : notes.join(", "), score: missing.length * 12 + extra.length * 3 + Math.abs(diff) * 2.2 + (t.beyond && dests.length ? 2 : 0) + i * .001 };
  }).filter(Boolean).sort((a, b) => (b.exact - a.exact) || a.score - b.score);
}

/* ------------------------------------------------------- tours listing -- */
/* All tours are already in the page. Filtering hides, sorts and labels them. */
function initToursPage() {
  const grid = qs("#tourGrid");
  if (!grid) return;
  const rows = new Map(qsa(".tour-row", grid).map(el => [el.dataset.slug, el]));
  const catSel = qs("#filterCat"), durSel = qs("#filterDuration"), sortSel = qs("#filterSort"),
        search = qs("#filterSearch"), count = qs("#filterCount"), empty = qs("#filterEmpty"),
        note = qs("#filterNote"), clear = qs("#filterClear"), boxes = qsa('#filterDest input[name="dest"]');

  const params = new URLSearchParams(location.search), sel = readSelection();
  let days = sel.days;
  if (params.get("cat")) catSel.value = params.get("cat");
  if (params.get("q")) search.value = params.get("q");
  boxes.forEach(b => { b.checked = sel.dests.includes(b.value); });

  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const dests = boxes.filter(b => b.checked).map(b => b.value);
    const picked = dests.length || days;
    let found = picked ? matchTours(dests, days) : TOURS.map(tour => ({ tour, note: "" }));
    /* with a length chosen in the finder, keep what is genuinely close */
    if (picked) { const exact = found.filter(f => f.exact); found = exact.concat(found.filter(f => !f.exact).slice(0, days ? Math.max(6, 10 - exact.length) : 99)); }
    let list = found.filter(({ tour: t }) => {
      if (catSel.value && t.cat !== catSel.value) return false;
      if (durSel.value === "short" && t.days > 1) return false;
      if (durSel.value === "mid" && (t.days < 2 || t.days > 4)) return false;
      if (durSel.value === "long" && t.days < 5) return false;
      if (q && !(t.title + " " + t.route + " " + t.summary + " " + t.catLabel).toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortSel.value === "price-asc") list.sort((a, b) => a.tour.price - b.tour.price);
    if (sortSel.value === "price-desc") list.sort((a, b) => b.tour.price - a.tour.price);
    if (sortSel.value === "days") list.sort((a, b) => a.tour.days - b.tour.days);

    rows.forEach(el => { el.hidden = true; });
    list.forEach(({ tour, note, exact }) => {
      const el = rows.get(tour.slug);
      el.hidden = false;
      let tag = qs(".tour-row__match", el);
      if (note) {
        if (!tag) { tag = document.createElement("p"); tag.className = "tour-row__match"; qs(".tour-card__name", el).prepend(tag); }
        tag.textContent = note; tag.classList.toggle("is-exact", !!exact);
      } else if (tag) tag.remove();
      grid.appendChild(el);
    });
    count.textContent = list.length === 1 ? "1 tour" : list.length + " tours";
    empty.hidden = list.length > 0;
    const exactN = list.filter(l => l.exact).length;
    note.hidden = !picked;
    if (picked) {
      qs("#filterNoteText").textContent = (dests.length ? dests.map(d => DESTS[d]).join(", ") : "Anywhere") + (days ? ", " + (days >= 14 ? "14 days or more" : days === 1 ? "1 day" : days + " days") : "") + ". " +
        (exactN ? exactN + (exactN === 1 ? " exact match" : " exact matches") + " first, then the closest." : "No exact match, so these are the closest tours we run.");
      qs("#filterPlan").href = "contact.html" + selectionQuery(dests, days);
    }
    if (window.Alive) window.Alive.measure();
  };
  const changed = () => {
    const dests = boxes.filter(b => b.checked).map(b => b.value);
    const p = new URLSearchParams(location.search);
    p.delete("dest"); p.delete("days");
    const rest = p.toString();
    const query = selectionQuery(dests, days);
    history.replaceState(null, "", location.pathname + (query || rest ? (query || "?") + (query && rest ? "&" : "") + rest : ""));
    apply();
  };
  [catSel, durSel, sortSel].forEach(el => el.addEventListener("change", apply));
  boxes.forEach(b => b.addEventListener("change", changed));
  search.addEventListener("input", apply);
  clear.addEventListener("click", () => { days = 0; boxes.forEach(b => { b.checked = false; }); changed(); search.focus(); });
  apply();
  /* arriving with a choice already made: go straight to the answers */
  if (sel.dests.length || sel.days || params.get("cat") || params.get("q")) {
    requestAnimationFrame(() => setTimeout(() => glideTo(qs("#tourIndex"), true), 60));
  }
}

/* Old ?tour= and ?post= links move to the page of their own */
function initOldLinks() {
  const p = new URLSearchParams(location.search);
  if (qs("#tourDetail") && !document.body.dataset.tour) {
    const t = TOURS.find(x => x.slug === p.get("tour"));
    if (t) location.replace(tourUrl(t.slug));
  }
  if (qs("#blogPost") && !document.body.dataset.post && POSTS.includes(p.get("post"))) location.replace(postUrl(p.get("post")));
}

/* --------------------------------------------- golden triangle selector -- */
function initDurationTabs() {
  const tabs = qsa('#durationTabs [role="tab"]');
  if (!tabs.length) return;
  const show = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      qs("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    if (window.Alive) window.Alive.measure();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  show(tabs[0]);
}

/* ------------------------------------------------------------- reviews -- */
/* One at a time. Moves on by itself until the visitor touches it. */
function initReviews() {
  const rail = qs("#reviewRail");
  if (!rail) return;
  const items = qsa(".review", rail), prev = qs("#railPrev"), next = qs("#railNext"), count = qs("#reviewCount");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const at = () => Math.round(rail.scrollLeft / rail.clientWidth);
  const go = i => rail.scrollTo({ left: ((i + items.length) % items.length) * rail.clientWidth, behavior: still ? "auto" : "smooth" });
  let timer = 0, held = still, seen = false;
  const tick = () => { clearInterval(timer); if (!held && seen) timer = setInterval(() => go(at() + 1), 6500); };
  const hold = () => { held = true; clearInterval(timer); };
  prev.addEventListener("click", () => { hold(); go(at() - 1); });
  next.addEventListener("click", () => { hold(); go(at() + 1); });
  ["pointerdown", "wheel", "touchstart", "keydown", "focusin"].forEach(ev => rail.addEventListener(ev, hold, { passive: true }));
  rail.addEventListener("mouseenter", () => clearInterval(timer));
  rail.addEventListener("mouseleave", tick);
  rail.addEventListener("scroll", () => { if (count) count.textContent = (at() + 1) + " / " + items.length; }, { passive: true });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? tick() : clearInterval(timer); }, { threshold: .4 }).observe(rail);
  dragScroll(rail);
}
/* Grab and pull a horizontal rail with the mouse. Touch already does this. */
function dragScroll(rail) {
  let x = 0, left = 0, down = false, moved = 0;
  rail.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; down = true; moved = 0; x = e.clientX; left = rail.scrollLeft; });
  window.addEventListener("pointermove", e => {
    if (!down) return;
    moved = Math.max(moved, Math.abs(e.clientX - x));
    if (moved > 5) { rail.classList.add("is-dragging"); rail.scrollLeft = left - (e.clientX - x); }
  });
  window.addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => rail.classList.remove("is-dragging"), 0); });
  rail.addEventListener("click", e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
}

/* ------------------------------------------------------- phone action bar -- */
/* WhatsApp and Plan my tour within thumb reach. Steps aside for any form or ticket
   that has its own button, so it never covers one. */
function initActionBar() {
  const bar = qs("#actionBar"), float = qs(".wa-float");
  const busy = new Set(), targets = qsa("form[data-enquiry], .hero__fold, .finder__results, .covers__stub, .site-footer");
  if (!targets.length) return;
  const set = () => { [bar, float].forEach(el => el && el.classList.toggle("is-away", busy.size > 0)); };
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? busy.add(e.target) : busy.delete(e.target)); set(); }, { rootMargin: "0px 0px -8% 0px" });
  targets.forEach(t => io.observe(t));
}

/* Opens the journey film. The player is only downloaded when someone asks for it. */
function openFilm(opts) {
  if (window.JourneyFilm) return window.JourneyFilm.open(opts);
  const main = qs('script[src*="main.js"]');
  const load = name => new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = main.src.replace("main.js", name); s.onload = ok; s.onerror = no; document.head.appendChild(s);
  });
  return Promise.all([load("journeys.js"), load("film.js")]).then(() => window.JourneyFilm.open(opts));
}
function initFilmButtons() {
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-film]");
    if (b) openFilm({ slug: b.dataset.film, from: b });
  });
}

/* ------------------------------------------------------- smooth scroll -- */
/* Lenis (assets/js/lenis.min.js) eases mouse-wheel and trackpad scrolling.
   It drives the real page scroll, so sticky headers, scroll events and the
   reveal observers keep working. Touch screens and reduced-motion users keep
   the browser's own scrolling, and the library is not even downloaded for them. */
let lenis = null;
function initSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const main = qs('script[src*="main.js"]');
  const src = main ? main.src.replace("main.js", "lenis.min.js") : "assets/js/lenis.min.js";
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  script.onload = () => {
    if (typeof Lenis === "undefined") return;
    lenis = new Lenis({
      lerp: 0.085,            /* lower = longer, silkier glide */
      wheelMultiplier: 0.95,
      smoothWheel: true,
      autoRaf: true
    });
    /* panels that scroll on their own keep native scrolling */
    qsa("#primaryNav, .sub-menu, textarea, select, dialog").forEach(el => el.setAttribute("data-lenis-prevent", ""));
  };
  document.head.appendChild(script);
}

/* Glide to a section, landing below the sticky header */
function glideTo(target, jump) {
  if (!target) return;
  const header = qs("#siteHeader");
  const top = target.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) - 12;
  const still = jump || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis && !still) { lenis.scrollTo(top, { duration: 1.2 }); return; }
  if (lenis) { lenis.scrollTo(top, { immediate: true }); return; }
  window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
}
function initSmoothAnchors() {
  qsa('a[href*="#"]').forEach(a => {
    a.addEventListener("click", e => {
      /* pages in folders carry <base>, so compare the full address */
      const u = new URL(a.href, document.baseURI);
      if (u.hash.length < 2 || u.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      glideTo(target);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
}

/* A hairline under the header showing how far through the page you are. */
function initScrollProgress() {
  const bar = qs("#scrollProgress");
  if (!bar) return;
  let ticking = false;
  const frame = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }, { passive: true });
  window.addEventListener("resize", frame, { passive: true });
  frame();
}

/* -------------------------------------------------------------- forms -- */
/* Finder and film hand over the chosen places and days in words */
function planText(dests, days) {
  const names = dests.map(k => DESTS[k]).join(", ");
  return "I would like to visit: " + (names || "open to suggestions") + (days ? ". Days: " + (days >= 14 ? "14 or more" : days) : "") + ".";
}
function prefillForm(form, sel, tour) {
  sel = sel || readSelection();
  const box = qs("[name=message]", form), pick = qs("[name=tour]", form);
  if (box && (sel.dests.length || sel.days) && (!box.value || /^I would like to visit:/.test(box.value))) box.value = planText(sel.dests, sel.days);
  if (pick && tour) pick.value = tour.title;
}

function initForms() {
  qsa("form[data-enquiry]").forEach(form => {
    /* The dropdown is already in the page. Pick the tour this page or link is about. */
    const tourSel = qs("[name=tour]", form);
    if (tourSel) {
      const pre = document.body.dataset.tour || new URLSearchParams(location.search).get("tour");
      if (pre) {
        const match = TOURS.find(t => t.slug === pre);
        if (match) tourSel.value = match.title;
      }
    }

    prefillForm(form);

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      const lines = [
        "New tour enquiry from the website",
        "",
        "Name: " + (d.name || "-"),
        "Email: " + (d.email || "-"),
        "Phone: " + (d.phone || "-"),
        "Tour: " + (d.tour || "Open to suggestions"),
        "Travel date: " + (d.date || "-"),
        "Travellers: " + (d.adults || 0) + " adults, " + (d.children || 0) + " children",
        "",
        "Notes: " + (d.message || "-")
      ];
      const status = qs(".form-status", form);
      const say = (msg, failed) => {
        if (!status) return;
        status.textContent = msg;
        status.classList.add("is-visible");
        status.classList.toggle("is-error", failed === true);
      };

      /* WhatsApp is offered as a link the visitor clicks, never opened for them.
         window.open() from a script is blocked by popup blockers and by iOS
         Safari, and a large share of our visitors (the US and Canada above all)
         have no WhatsApp at all. It is a second route, not the only one. */
      const offerWhatsApp = () => {
        let a = qs(".form-wa", form);
        if (!a) {
          a = document.createElement("a");
          a.className = "btn btn--line btn--sm form-wa";
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "Send it on WhatsApp too";
          (status || form).insertAdjacentElement("afterend", a);
        }
        a.href = waLink(lines.join("\n"));
      };

      if (!SITE.web3formsKey) {        /* no key set: fall back to the old behaviour */
        say("Opening WhatsApp with your details filled in. If nothing happens, write to " + SITE.email + ".");
        offerWhatsApp();
        window.open(waLink(lines.join("\n")), "_blank", "noopener");
        return;
      }

      const btn = qs("[type=submit]", form);
      const label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending\u2026"; }
      say("Sending your request\u2026");

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SITE.web3formsKey,
            subject: "New tour enquiry \u2014 " + (d.tour || "Open to suggestions"),
            from_name: SITE.name + " website",
            page: location.pathname,
            ...d
          })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || out.success === false) throw new Error(out.message || ("HTTP " + res.status));
        form.reset();
        say("Thank you \u2014 your request has reached us. We reply within a few hours, and always within a day.");

        /* Tell the ad platforms an enquiry really happened. Without this the
           Ads dashboard reports zero conversions for ever however many people
           write in, smart bidding has nothing to optimise toward, and there is
           no way to tell which ad earned the enquiry. Each call is guarded:
           the tags are only in the page once their id is set in data.js. */
        try {
          if (typeof gtag === "function") {
            gtag("event", "generate_lead", { page: location.pathname, tour: d.tour || "" });
            if (SITE.adsId && SITE.adsConversionLabel) {
              gtag("event", "conversion", { send_to: SITE.adsId + "/" + SITE.adsConversionLabel });
            }
          }
          if (typeof fbq === "function") fbq("track", "Lead");
          /* Clarity tags the session so you can watch the recordings of people
             who actually enquired, not just everyone who landed. */
          if (typeof clarity === "function") clarity("set", "enquiry", "sent");
        } catch (trackErr) {
          /* Measurement must never break the thing being measured. */
        }
      } catch (err) {
        /* Never reset the form here. A failed send used to lose the enquiry in
           silence: nothing was stored anywhere, and the visitor lost what they
           had typed. Leaving the fields filled lets them retry or copy it out. */
        say("Sorry, that did not send. Please email " + SITE.email + ", or use WhatsApp below.", true);
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = label; }
        offerWhatsApp();
      }
    });
  });
}


/* --------------------------------------------------------------- boot -- */
document.addEventListener("DOMContentLoaded", () => {
  initOldLinks();
  initCardLinks();
  initHeader();
  initSiteTools();
  initSiteDetails();
  initDurationTabs();
  initCounters();
  initToursPage();
  initReviews();
  initForms();
  initActionBar();
  initFilmButtons();
  initScrollProgress();
  initSmoothScroll();
  initSmoothAnchors();
  repriceAll();
});

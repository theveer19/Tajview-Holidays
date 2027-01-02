/* ==========================================================================
   Page templates. Pure functions that turn data.js into HTML.
   Used only by tools/build.js: every page is written out as finished HTML, so
   visitors and search engines get all of the text without running JavaScript.
   Runs in the same scope as data.js and main.js (SITE, TOURS, esc, money ...).
   JOURNEY, WORLDS, FINDER, SHOWS and PLACES come from tools/journey.js.
   ========================================================================== */

/* Article text supports [label](url) and {inr:32500}. The second becomes a money()
   span, so a price written in a post follows the visitor's currency switcher the
   same way a tour card does, instead of sitting in rupees on a page showing USD. */
const inline = str => esc(str)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\{inr:(\d+)\}/g, (m, n) => money(+n));
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.300 19z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500"/></svg>'
};

/* Every photo exists at 800w and 1600w */
function photo(base, alt, sizes, opts) {
  base = shown(base);
  opts = opts || {};
  const load = opts.eager ? ' fetchpriority="high"' : ' loading="lazy"';
  if (/\.(svg|png|jpe?g|webp)$/i.test(base)) return `<img src="${base}" alt="${esc(alt)}" decoding="async"${load}>`;
  const [w, h] = SIZE(base);
  return `<img src="${base}-800.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" ` +
         `sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"${load}>`;
}
const worldOf = t => JOURNEY[t.slug].world;
/* "3 days" -> big numeral + small unit, same words */
const bigDays = s => {
  const m = /^(.*?)\s+(days?|hours|day)$/.exec(s);
  return m ? `<b${m[1].length > 2 ? ' class="is-long"' : ""}>${esc(m[1])}</b> <span>${esc(m[2])}</span>` : `<b class="is-long">${esc(s)}</b>`;
};

/* --------------------------------------------------------------- tours -- */
/* variant "row": a line in the tour index. "chapter": a full-screen colour chapter. */
function tourCard(tour, variant, world) {
  const chapter = variant === "chapter", w = world || worldOf(tour);
  const book = waLink(`Hello Tajview Holidays, I would like to book the ${tour.title}. Please share availability and the final quotation.`);
  return `
    <article class="tour-card ${chapter ? "tour-chapter" : "tour-row"} w-${w}" data-href="${tourUrl(tour.slug)}" data-slug="${tour.slug}"${chapter ? ` data-melt="${WORLDS[w]}"` : ""}>
      <a class="tour-card__media" href="${tourUrl(tour.slug)}" aria-label="View the ${esc(tour.title)}" tabindex="-1">
        ${photo(tour.img, tour.title, chapter ? "(max-width: 900px) 100vw, 70vw" : "(max-width: 700px) 30vw, 420px")}
        <span class="tour-card__view" aria-hidden="true">View tour</span>
      </a>
      <div class="tour-card__body">
        <p class="tour-card__days">${bigDays(tour.durationLabel)}</p>
        <div class="tour-card__name">
          <p class="tour-card__route">${esc(tour.route)}</p>
          <h3><a href="${tourUrl(tour.slug)}">${esc(tour.title)}</a></h3>
          <p class="tour-card__sum">${esc(tour.summary)}</p>
        </div>
        <div class="tour-card__meta">
          <div class="tour-card__price">
            <b>${money(tour.price)}</b>
            <span>per person, private tour</span>
          </div>
          <div class="tour-card__actions">
            <a class="btn btn--solid btn--sm" href="${tourUrl(tour.slug)}">View tour</a>
            <a class="btn btn--line btn--sm" href="${book}" target="_blank" rel="noopener">Book</a>
          </div>
        </div>
      </div>
    </article>`;
}
const rows = list => list.map(t => tourCard(t, "row")).join("");
/* No two chapters in a row share a colour */
const SPARE = ["udaipur", "rajasthan", "amritsar", "forest"];
function chapterRun(list) {
  const used = [];
  return list.map(t => {
    let w = worldOf(t);
    if (used.includes(w)) w = SPARE.find(s => !used.includes(s));
    used.push(w);
    return tourCard(t, "chapter", w);
  }).join("");
}
/* The first few tours open as colour chapters, the rest follow as an index */
function chaptersThenRows(list, n) {
  const k = Math.min(n == null ? 3 : n, list.length);
  return `<div class="tour-chapters">${chapterRun(list.slice(0, k))}</div>` +
         (list.length > k ? `<div class="tour-index"><div class="shell">${rows(list.slice(k))}</div></div>` : "");
}

const FEATURED = ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express",
                  "3-days-golden-triangle-private-tour", "taj-mahal-luxury-car-tour-from-delhi",
                  "13-days-classic-rajasthan-cultural-tour"];
const featured = () => FEATURED.map(s => TOURS.find(t => t.slug === s)).filter(Boolean);
/* one huge opener, then the others as chapters */
const featuredToursHTML = () => chapterRun(featured());
const gtToursHTML = () => rows(TOURS.filter(t => t.cat === "golden-triangle"));

function gtPanelsHTML() {
  const gt = TOURS.filter(t => t.cat === "golden-triangle" && t.days <= 7);
  const tabs = gt.map((t, i) => `<button role="tab" type="button" id="gt-tab-${i}" aria-controls="gt-panel-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${esc(t.durationLabel)}</button>`).join("") +
    `<button role="tab" type="button" id="gt-tab-custom" aria-controls="gt-panel-custom" aria-selected="false" tabindex="-1">Custom</button>`;
  const panels = gt.map((tour, i) => `
    <div class="itin-panel" role="tabpanel" id="gt-panel-${i}" aria-labelledby="gt-tab-${i}">
      <h3>${esc(tour.title)}</h3>
      <p>${esc(tour.summary)}</p>
      <div class="itin-facts">
        <div><b>${tour.nights} ${tour.nights === 1 ? "night" : "nights"}</b><span>Handpicked hotels with breakfast</span></div>
        <div><b>Private car</b><span>Chauffeur for the whole route</span></div>
        <div><b>${esc(tour.route)}</b><span>Pickup and drop in Delhi</span></div>
      </div>
      <ol class="day-list">
        ${tour.itinerary.map(d => `<li><span class="day-no${/ · /.test(d.time) ? " is-long" : ""}">${esc(d.time.replace(/^Day /, ""))}</span><span><b>${esc(d.title)}</b><br>${esc(d.text)}</span></li>`).join("")}
      </ol>
      <a class="btn btn--solid" href="${tourUrl(tour.slug)}">See the full itinerary</a>
    </div>`).join("") + `
    <div class="itin-panel" role="tabpanel" id="gt-panel-custom" aria-labelledby="gt-tab-custom">
      <h3>Build it around your own dates</h3>
      <p>Tell us how many days you have, the hotel style you like and what you would rather skip. We send back a day-by-day plan and a fixed quotation, usually within a few hours.</p>
      <a class="btn btn--solid" data-wa="Hello Tajview Holidays, I would like a custom Golden Triangle itinerary." href="#" target="_blank" rel="noopener">Ask for a custom plan</a>
    </div>`;
  return { tabs, panels };
}

/* -------------------------------------------------- home page sections -- */
function collectionsHTML() {
  return COLLECTIONS.map(c => `
    <a class="collection" href="${(COLLECTION_PAGES[c.cat] || {}).file || ("tours.html?cat=" + c.cat)}">
      <span class="arch">${photo(c.img, c.title, "(max-width: 700px) 46vw, 260px")}</span>
      <span class="collection__cap">
        <b>${esc(c.title)}</b>
        <span>${esc(c.note)}</span>
      </span>
    </a>`).join("");
}
function cityHref(name) {
  const key = Object.keys(CITY_PAGES).find(k => CITY_PAGES[k].name === name || name.toLowerCase().includes(CITY_PAGES[k].name.toLowerCase()));
  return key ? CITY_PAGES[key].file : "tours.html?q=" + encodeURIComponent(name);
}
function citiesHTML() {
  return CITIES.map(c => `
    <a class="city" href="${cityHref(c.name)}" draggable="false">
      <span class="arch">${photo(c.img, "Tours in " + c.name, "(max-width: 700px) 72vw, 380px").replace("<img", '<img draggable="false"')}</span>
      <span class="city__name">${esc(c.name)}</span>
    </a>`).join("");
}
function reviewsHTML() {
  return REVIEWS.map(r => `
    <blockquote class="review">
      <div class="stars" role="img" aria-label="5 out of 5"><span aria-hidden="true">★★★★★</span></div>
      <p>${esc(r.text)}</p>
      <footer><b>${esc(r.name)}</b><span>${esc(r.from)}</span></footer>
    </blockquote>`).join("");
}
/* One logo in the strip. `clone` marks the duplicate set the marquee needs to
   loop: it gets empty alt text and aria-hidden, because a screen reader should
   not announce all six partners twice. A cloned link also gets tabindex="-1" —
   a focusable control inside aria-hidden content is a trap for keyboard users.
   A logo becomes a link only when data.js supplies a url for it, so a logo with
   no listing behind it stays a plain image. */
const partnerItemHTML = (p, clone) => {
  const img = `<img src="${esc(p.logo)}" alt="${clone ? "" : esc(p.name)}" loading="lazy" decoding="async">`;
  const body = p.url
    ? `<a href="${esc(p.url)}"${clone ? ` tabindex="-1"` : ``} target="_blank" rel="noopener">${img}</a>`
    : img;
  return `<li class="partner-card"${clone ? ` aria-hidden="true"` : ``}>${body}</li>`;
};
const partnersHTML = () => {
  const set = clone => PARTNERS.map(p => partnerItemHTML(p, clone)).join("");
  return `<ul>${set(false)}${set(true)}</ul>`;
};
/* A short enquiry form for the collection pages, which are where paid traffic
   lands. Four fields and a message box, not the contact page's eight: someone
   still deciding whether we are real should not have to commit to traveller
   counts before they can ask a question. The data-enquiry attribute is what
   initForms() in main.js binds to, so this posts through Web3Forms and fires
   the Google Ads conversion exactly like the contact page form does. */
const pageEnquiryHTML = (tourLabel) => `<div class="shell">
      <div class="section-head">
        <h2>Ask us about this trip</h2>
        <p>Tell us roughly what you want and we send an itinerary with a fixed written price. No deposit needed for a quote.</p>
      </div>
      <form class="form-card ticket" data-enquiry novalidate>
        <div class="field-grid">
          <div class="field"><label for="pe-name">Your name</label><input id="pe-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="pe-email">Email</label><input id="pe-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="pe-phone">Phone or WhatsApp</label><input id="pe-phone" name="phone" type="tel" autocomplete="tel"></div>
          <div class="field"><label for="pe-date">Travel date</label><input id="pe-date" name="date" type="date"></div>
          <div class="field field--full"><label for="pe-message">What would you like to ask?</label><textarea id="pe-message" name="message" placeholder="Dates, how many of you, anything you would rather skip"></textarea></div>
        </div>
        <input type="hidden" name="tour" value="${esc(tourLabel || "")}">
        <button class="btn btn--terra btn--block" type="submit">Send my enquiry</button>
        <p class="form-status" role="status"></p>
        <p class="form-note">Goes straight to our inbox. We reply within a few hours, and always within a day.</p>
      </form>
    </div>`;

const reviewLinksHTML = () => [[SITE.googleReviewUrl, "Read our Google reviews"], [SITE.tripadvisorUrl, "Read us on TripAdvisor"]]
  .filter(([u]) => u).map(([u, l]) => `<a class="btn btn--line btn--sm" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("");

/* Explore Finder, step 1: real checkboxes inside arch cards */
function finderCardsHTML() {
  const mid = (FINDER.length - 1) / 2;
  return FINDER.map(([key, name], i) => `
    <label class="dest w-${PLACES[key] ? PLACES[key][2] : "kerala"}" style="--k:${(i - mid).toFixed(1)}">
      <input type="checkbox" name="dest" value="${key}">
      <span class="dest__card">
        <span class="dest__ring" aria-hidden="true"></span>
        <span class="dest__photo"><img src="assets/img/finder/${key}.webp" alt="" width="324" height="540" decoding="async"></span>
        <span class="dest__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>
        <span class="dest__name">${esc(name)}</span>
      </span>
    </label>`).join("");
}

/* ------------------------------------------ collection and city pages -- */
function termsBlock() {
  return `
    <div class="terms">
      <div>
        <h3>Included in every package</h3>
        <ul class="tick-list">${PACKAGE_TERMS.included.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
      <div>
        <h3>Not included</h3>
        <ul class="tick-list tick-list--no">${PACKAGE_TERMS.excluded.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
    </div>`;
}
const accordion = (q, a) => `
    <details class="accordion">
      <summary>${esc(q)}</summary>
      <div class="acc-body acc-body--flush">${a}</div>
    </details>`;
const faqBlock = faqs => faqs.map(([q, a]) => accordion(q, esc(a))).join("");

/* Collection pages: same day tours and multi-day tours under their own headings,
   so "same day" only ever appears above tours that really finish the same day. */
const SAME_DAY_NOTE = "Out in the morning, back at your hotel the same evening — no overnight stay needed.";
const MULTI_DAY_NOTE = "Tours with hotel nights built in, so every stop gets proper time instead of a rush.";
const NOTE_GOES_WITH = { varanasi: "multi" };
const collectionTours = key => {
  const c = COLLECTION_PAGES[key];
  return TOURS.filter(t => t.cat === key || (c.also || []).includes(t.slug));
};
const durationTours = key => {
  const d = DURATION_PAGES[key];
  return TOURS.filter(t => t.days >= d.min && t.days <= d.max).sort((a, b) => a.days - b.days);
};
const cityTours = key => {
  const c = CITY_PAGES[key];
  return TOURS.filter(t => c.match.some(m => (t.route + " " + t.title + " " + t.summary).toLowerCase().includes(m.toLowerCase())));
};
const cityToursHTML = key => {
  const c = CITY_PAGES[key], tours = cityTours(key);
  return tours.length ? chaptersThenRows(tours)
    : `<div class="shell"><div class="empty-state"><p>No set tour covers ${esc(c.name)} on its own yet — we build these to order.</p>
       <a class="btn btn--solid" href="contact.html">Ask for a ${esc(c.name)} itinerary</a></div></div>`;
};
function collectionGroupsHTML(key, c, tours) {
  const place = key === "same-day" ? "" : c.place || c.title.replace(/\s*tour packages?$/i, "").trim();
  const rank = t => { const i = (c.order || []).indexOf(t.slug); return i < 0 ? 999 : i; };
  const same = tours.filter(t => t.days <= 1).sort((a, b) => rank(a) - rank(b));
  const multi = tours.filter(t => t.days > 1).sort((a, b) => a.days - b.days);
  const both = same.length && multi.length;
  const noteFor = NOTE_GOES_WITH[key] || "same";
  const groups = [];
  if (same.length) groups.push({
    kind: "same", title: place ? `Choose your same day ${place} tour package` : "Choose your same day tour package",
    note: !both || noteFor === "same" ? c.note : SAME_DAY_NOTE, tours: same });
  if (multi.length) groups.push({
    kind: "multi", title: both ? `Choose your multi-day ${place} tour package` : `Choose your ${place} tour package`,
    note: !both || noteFor === "multi" ? c.note : MULTI_DAY_NOTE, tours: multi });
  const count = n => n === 1 ? "1 tour" : n + " tours";
  return groups.map((g, i) => `
    <div class="tour-group tour-group--${g.kind}"${i ? "" : ' id="collectionGroups"'}>
      <div class="shell section-head">
        <h2>${esc(g.title)}</h2>
        <p${i ? "" : ' id="collectionNote"'}>${esc(g.note)}</p>
        <p class="filter-count"${i ? "" : ' id="collectionCount"'}>${count(g.tours.length)}</p>
      </div>
      <div class="tour-list"${i ? "" : ' id="collectionTours"'}>${chaptersThenRows(g.tours, both ? 2 : 3)}</div>
    </div>`).join("");
}

/* -------------------------------------------------------- tour detail -- */
const bookLink = tour => waLink(`Hello Tajview Holidays, I would like to book the ${tour.title} (${tour.durationLabel}). Please share availability and the final quotation.`);
const routeSpans = t => t.route.split(" · ").map(s => `<span class="stop">${esc(s)}</span>`).join("<i> · </i>") + `<i> · </i><span class="stop stop--len">${esc(t.durationLabel)}</span>`;
const tourHeroMetaHTML = t => `
      <div class="hero-price"><b>${money(t.price)}</b><span>per person, based on two travellers sharing</span></div>
      <div class="hero-buttons">
        <a class="btn btn--terra" href="${bookLink(t)}" target="_blank" rel="noopener">Book on WhatsApp</a>
        <button class="btn btn--line js-only" type="button" data-film="${t.slug}">${ICON.play}Watch your journey</button>
      </div>`;

function tourDetailHTML(tour) {
  const j = JOURNEY[tour.slug];
  /* one picture per day, shared by neighbouring days that use the same photo */
  const story = tour.itinerary.map((d, i) => {
    const s = j.days[i], num = (/^Day (\d+)/.exec(d.time) || [])[1];
    return `
            <li class="timeline__step" data-melt="${WORLDS[PLACES[s.c][2]]}" data-photo="${s.img}">
              <span class="timeline__no" aria-hidden="true">${num || i + 1}</span>
              <span class="timeline__time">${esc(d.time)}</span>
              <h3 class="timeline__title">${esc(d.title)}</h3>
              <p class="timeline__text">${esc(d.text)}</p>
            </li>`;
  }).join("");
  const pics = [...new Set(j.days.map(d => d.img))];
  return `
    <section class="section tour-intro">
      <div class="shell detail-layout">
      <div class="detail-body">
        <div class="chip-row">
          <span class="chip">${esc(tour.durationLabel)}</span>
          <span class="chip">${esc(tour.catLabel)}</span>
          <span class="chip">Private tour</span>
          <span class="chip">Licensed guide</span>
        </div>

        <p class="lead">${esc(tour.summary)}</p>

        <h2>At a glance</h2>
        <dl class="facts">
          ${(tour.facts || [
              ["Duration", tour.durationLabel],
              ["Route", tour.route],
              ["Tour type", "Private — your party only"],
              ["Guide", "Licensed, English speaking"]
            ]).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
        </dl>

        <h2>What makes this one worth it</h2>
        <ul class="tick-list">
          ${tour.highlights.map(h => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>

      <aside class="booking-card ticket">
        <div class="price">${money(tour.price)}</div>
        <p class="price-note">per person, based on two travellers sharing</p>
        <ul>
          <li>Duration <span>${esc(tour.durationLabel)}</span></li>
          <li>Route <span>${esc(tour.route)}</span></li>
          <li>Group <span>Private, your party only</span></li>
          <li>Guide <span>Licensed, English speaking</span></li>
        </ul>
        <div class="ticket__tear" aria-hidden="true"></div>
        <div class="booking-actions">
          <a class="btn btn--terra btn--block" href="${bookLink(tour)}" target="_blank" rel="noopener">Book on WhatsApp</a>
          ${tour.viator ? `<a class="btn btn--line btn--block" href="${esc(tour.viator)}" target="_blank" rel="noopener">Book on Viator — verified reviews ★</a>` : ""}
          <a class="btn btn--line btn--block" href="contact.html?tour=${tour.slug}">Request a quotation</a>
          <a class="btn btn--line btn--block" data-site-email href="#"></a>
        </div>
        <p class="form-note">Prices move with the season and your hotel choice. We confirm a fixed figure before you pay anything.</p>
      </aside>
      </div>
    </section>

    <section class="story" data-story>
      <div class="shell story__head">
        <h2>${tour.days > 1 ? "Your day by day" : "Your tour schedule"}</h2>
        <button class="btn btn--line js-only" type="button" data-film="${tour.slug}">${ICON.play}Watch your journey</button>
      </div>
      <div class="shell story__grid">
        <div class="story__stage" aria-hidden="true">
          <div class="arch story__arch">
            ${pics.map((k, i) => photo(IMG[k], "", "(max-width: 900px) 100vw, 44vw").replace("<img", `<img data-key="${k}"${i ? "" : ' class="is-on"'}`)).join("\n            ")}
          </div>
          <p class="story__pic">${esc(SHOWS[pics[0]])}</p>
        </div>
        <div class="story__line" aria-hidden="true"><i></i><b></b></div>
        <ol class="timeline">${story}
        </ol>
      </div>
    </section>

    <section class="section tour-covers">
      <div class="shell">
        <div class="ticket covers">
          <div class="covers__main">
            <h2>What the price covers</h2>
            <ul class="tick-list">${tour.includes.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
            <h2>What it does not cover</h2>
            <ul class="tick-list tick-list--no">${tour.excludes.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
          </div>
          <div class="covers__stub">
            <div class="price">${money(tour.price)}</div>
            <p class="price-note">per person, based on two travellers sharing</p>
            <a class="btn btn--terra btn--block" href="${bookLink(tour)}" target="_blank" rel="noopener">Book on WhatsApp</a>
            <a class="btn btn--line btn--block" href="contact.html?tour=${tour.slug}">Request a quotation</a>
          </div>
        </div>
      </div>
    </section>

    ${tour.faqs ? `<section class="section">
      <div class="shell narrow">
          <h2>Questions people ask</h2>
          ${faqBlock(tour.faqs)}
      </div>
    </section>` : ""}

    <section class="section">
      <div class="shell">
        <h2>On the route</h2>
        <div class="gallery-grid">
          ${tour.gallery.map(k => `<span class="arch">${photo(IMG[k], tour.title, "(max-width: 700px) 100vw, 400px")}</span>`).join("")}
        </div>
      </div>
    </section>`;
}
/* Closest neighbours: most shared destinations, then nearest length */
function relatedToursHTML(tour) {
  const a = JOURNEY[tour.slug];
  const near = TOURS.filter(t => t.slug !== tour.slug).map(t => {
    const b = JOURNEY[t.slug], shared = b.dests.filter(d => a.dests.includes(d)).length;
    return [shared * 3 - Math.max(a.dests.length, b.dests.length) - Math.abs(t.days - tour.days) * .8 + (t.cat === tour.cat ? 1.5 : 0) + (b.world !== a.world ? .4 : 0), t];
  }).sort((x, y) => y[0] - x[0]).slice(0, 3).map(x => x[1]);
  return chapterRun(near);
}

function tourHeroImg(t) {
  const tour = { img: shown(t.img) };
  const isFile = /\.(svg|png|jpe?g|webp)$/i.test(tour.img);
  return isFile ? { src: tour.img, srcset: "" } :
    { src: tour.img + "-1600.webp", srcset: `${tour.img}-800.webp 800w, ${tour.img}-1600.webp 1600w` };
}
const catPage = cat => (COLLECTION_PAGES[cat] || {}).file || ("tours.html?cat=" + cat);

/* ---------------------------------------------------------------- blog -- */
function fmtDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
function postCardHTML(post, sizes, withExcerpt) {
  return `
    <article class="post-card">
      <a class="post-card__media arch" href="${postUrl(post.slug)}" tabindex="-1" aria-hidden="true">
        ${photo(IMG[post.img] || post.img, post.title, sizes)}
      </a>
      <div class="post-card__body">
        <p class="post-meta">${fmtDate(post.date)}${withExcerpt ? " · " + post.readMins + " min read" : ""}</p>
        <h3><a href="${postUrl(post.slug)}">${esc(post.title)}</a></h3>
        ${withExcerpt ? `<p>${esc(post.excerpt)}</p>
        <a class="link-more" href="${postUrl(post.slug)}" aria-label="Read it: ${esc(post.title)}">Read it</a>` : ""}
      </div>
    </article>`;
}
const postCards = (slugs, extra) => slugs.map(s => BLOG_POSTS.concat(extra).find(p => p.slug === s)).filter(Boolean)
  .map(p => postCardHTML(p, "(max-width: 700px) 100vw, 400px", false)).join("");
/* The journal index, grouped by what the reader is trying to work out.
   A post not named below still appears, under "More from the journal", so a new
   post in data.js can never fall off the page by being forgotten here. */
const BLOG_GROUPS = [
  ["Plan your Golden Triangle", [
    "golden-triangle-6-day-itinerary", "golden-triangle-how-many-days",
    "adding-ranthambore-or-varanasi-to-the-golden-triangle", "jaipur-in-2-days",
    "fatehpur-sikri-worth-stopping", "taj-mahal-itinerary-from-delhi",
    "agra-to-jaipur-by-road", "ranthambore-safari-guide",
    "family-golden-triangle-trip-example", "rajasthan-honeymoon-trip-example"
  ]],
  ["Taj Mahal & Agra", [
    "taj-mahal-sunrise-vs-sunset", "is-one-day-enough-for-agra", "agra-beyond-the-taj-mahal",
    "best-time-to-visit-agra-month-by-month", "best-time-to-visit-taj-mahal",
    "is-the-taj-mahal-closed-on-friday", "taj-mahal-in-winter-fog", "best-places-to-visit-in-agra",
    "visiting-taj-mahal-with-kids", "delhi-to-agra-car-train-or-bus",
    "gatimaan-express-delhi-to-agra", "same-day-agra-tour-from-delhi",
    "same-day-agra-tour-case-study", "gatimaan-express-day-trip-case-study"
  ]],
  ["Costs & booking", [
    "golden-triangle-tour-cost", "taj-mahal-tour-cost-from-delhi",
    "taj-mahal-ticket-price-and-timings", "how-to-book-taj-mahal-tickets-online",
    "which-taj-mahal-tour-to-choose", "when-to-book-taj-mahal-tour",
    "how-to-choose-an-agra-tour-company", "private-car-and-driver-in-india"
  ]],
  ["Safety & practical", [
    "is-the-golden-triangle-safe", "first-trip-to-india-basics",
    "what-to-wear-to-the-taj-mahal", "what-to-pack-for-north-india",
    "taj-mahal-guide-and-avoiding-touts", "india-tour-scams-to-avoid"
  ]]
];
const blogListHTML = extra => {
  const all = (extra || []).concat(BLOG_POSTS);
  const newest = (a, b) => b.date.localeCompare(a.date);
  const placed = new Set();
  const groups = BLOG_GROUPS.map(([heading, slugs]) => {
    const posts = all.filter(p => slugs.includes(p.slug)).sort(newest);
    posts.forEach(p => placed.add(p.slug));
    return [heading, posts];
  });
  const rest = all.filter(p => !placed.has(p.slug)).sort(newest);
  if (rest.length) groups.push(["More from the journal", rest]);
  return groups.filter(([, posts]) => posts.length).map(([heading, posts]) =>
    `<section class="blog-group">
      <h2 class="blog-group__title">${esc(heading)}</h2>
      <div class="post-grid">${posts.map(p => postCardHTML(p, "(max-width: 700px) 100vw, 420px", true)).join("")}</div>
    </section>`).join("");
};

/* Article body blocks: ["p", text] ["h2", text] ["h3", text] ["ul", [..]] ["ol", [..]]
   ["tip", text] ["faq", [[q, a], ..]] ["tours", [slug, ..]]
   ["table", { head: [..], rows: [[..], ..], caption?: text }] — text may hold [links](url) */
function postBodyHTML(post) {
  return post.body.map(([tag, val]) => {
    if (tag === "table") return `<div class="article-table"><table>` +
      (val.caption ? `<caption>${inline(val.caption)}</caption>` : "") +
      `<thead><tr>${val.head.map(h => `<th scope="col">${inline(h)}</th>`).join("")}</tr></thead>` +
      `<tbody>${val.rows.map(r => `<tr>${r.map((cell, i) =>
        i === 0 ? `<th scope="row">${inline(cell)}</th>` : `<td>${inline(cell)}</td>`).join("")}</tr>`).join("")}</tbody>` +
      `</table></div>`;
    if (tag === "ul") return `<ul class="tick-list">${val.map(li => `<li>${inline(li)}</li>`).join("")}</ul>`;
    if (tag === "ol") return `<ol class="article-steps">${val.map(li => `<li>${inline(li)}</li>`).join("")}</ol>`;
    if (tag === "h2") return `<h2>${esc(val)}</h2>`;
    if (tag === "h3") return `<h3>${esc(val)}</h3>`;
    if (tag === "tip") return `<aside class="article-tip">${inline(val)}</aside>`;
    if (tag === "faq") return `<h2>Frequently asked questions</h2>` + val.map(([q, a]) => accordion(q, inline(a))).join("");
    if (tag === "tours") return `<div class="article-tours">${rows(val.map(sl => TOURS.find(t => t.slug === sl)).filter(Boolean))}</div>`;
    return `<p>${inline(val)}</p>`;
  }).join("") + postCtaHTML(post);
}
function postCtaHTML() {
  const msg = "Hello Tajview Holidays, I am planning a trip to India and would like a private Taj Mahal tour. Please share options and a quote.";
  return `
    <aside class="post-cta ticket">
      <h2>Visiting from abroad? Let us handle the Taj Mahal for you</h2>
      <p>Tajview Holidays is a licensed Agra tour operator, running private tours for international travellers since 2000 — an English-speaking guide, a private air-conditioned car with hotel pickup from Delhi or Agra, skip-the-hassle ticketing, fixed prices in writing and 24/7 WhatsApp support. No commission shops, no deposit to hold a date.</p>
      <div class="post-cta__actions">
        <a class="btn btn--terra" href="taj-mahal-tour-packages.html">See private Taj Mahal tours</a>
        <a class="btn btn--line" href="${waLink(msg)}" target="_blank" rel="noopener">Get a quote on WhatsApp</a>
      </div>
    </aside>`;
}
function morePostsHTML(post) {
  const pool = BLOG_POSTS.filter(p => p.slug !== post.slug);
  const i = BLOG_POSTS.findIndex(p => p.slug === post.slug);
  return [1, 2, 3].map(k => pool[(i + k - 1 + pool.length) % pool.length]).filter(Boolean)
    .map(p => postCardHTML(p, "(max-width: 700px) 100vw, 400px", false)).join("");
}

/* ----------------------------------------------------- fleet, payments -- */
const fleetHTML = () => FLEET.map(v => `
    <article class="fleet-card">
      <h3>${esc(v.name)}</h3>
      <p class="fleet-spec">${esc(v.seats)} · ${esc(v.bags)}</p>
      <p>${esc(v.best)}</p>
      <dl class="fleet-rates">
        <div><dt>Per day, local</dt><dd>${money(v.perDay)}</dd></div>
        <div><dt>Per km, outstation</dt><dd>${money(v.perKm)}</dd></div>
      </dl>
      <a class="btn btn--line btn--sm btn--block" data-wa="Hello Tajview Holidays, I would like to hire a ${esc(v.name)}. Please share availability and rates." href="#" target="_blank" rel="noopener">Ask about this vehicle</a>
    </article>`).join("");
const paymentsHTML = () => PAYMENT.methods.map(([n, t]) => `<div><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join("");
const tourOptionsHTML = () => `<option value="">Not sure yet — suggest something</option>` +
  TOURS.map(t => `<option value="${esc(t.title)}">${esc(t.title)}</option>`).join("");

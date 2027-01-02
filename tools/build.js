#!/usr/bin/env node
/* ==========================================================================
   Tajview Holidays — SEO build
   --------------------------------------------------------------------------
   Run after editing assets/js/data.js:      node tools/build.js

   What it does
   1. Writes a search-friendly static page for every tour   -> tours/<slug>.html
      and for every journal article                         -> journal/<slug>.html
   2. Pre-renders the tour lists, FAQs and cards inside the main pages, so
      search engines see the content without running JavaScript.
   3. Rewrites the <head> of every page: keyword title, description, canonical,
      Open Graph / Twitter tags and schema.org JSON-LD (TravelAgency,
      BreadcrumbList, FAQPage, TouristTrip, BlogPosting, ItemList).
   4. Works out the journey map (tools/journey.js): which city, photo and colour
      each day of each tour belongs to, for the finder, film and colour chapters.
   5. Writes assets/js/site-data.js and journeys.js, light copies of data.js for
      the browser. Do not edit those two by hand.
   6. Regenerates sitemap.xml.

   HTML templates live in tools/templates.js. assets/js/main.js is behaviour only.

   No npm packages needed — plain Node 16+.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE_URL = "https://tajviewholidays.com/";
const TODAY = new Date().toISOString().slice(0, 10);
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

/* ---------------------------------------------- load data.js + main.js -- */
const noop = () => {};
const fakeEl = { addEventListener: noop, setAttribute: noop, classList: { add: noop, remove: noop, toggle: noop } };
const journeys = require("./journey.js");
const { imageSize } = require("./image-size.js");
const SIZES = {};
const SIZE = base => SIZES[base] || (SIZES[base] = imageSize(path.join(ROOT, base + (/\.(svg|png|jpe?g|webp)$/i.test(base) ? "" : "-1600.webp"))));
const sandbox = {
  console, SIZE, makeJourneys: journeys, WORLDS: journeys.WORLDS, FINDER: journeys.FINDER, SHOWS: journeys.SHOWS, shown: journeys.shown, PLACES: journeys.P,
  history: {}, requestAnimationFrame: noop, setInterval: noop, clearInterval: noop, Intl, URLSearchParams, Date, Math, JSON, encodeURIComponent,
  document: { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], body: { dataset: {} },
              documentElement: fakeEl, createElement: () => fakeEl, head: fakeEl, cookie: "" },
  localStorage: { getItem: () => null, setItem: noop },
  navigator: {}, location: { search: "", hostname: "", href: "" },
  matchMedia: () => ({ matches: false, addEventListener: noop }),
  addEventListener: noop, setTimeout: noop, IntersectionObserver: function () { return { observe: noop }; }
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(rd("assets/js/data.js") + "\nconst JOURNEY = makeJourneys(TOURS, IMG);\n" + rd("assets/js/main.js") + "\n" + rd("tools/templates.js") + `
;globalThis.__ = { SITE, TOURS, IMG, BLOG_POSTS, COLLECTION_PAGES, DURATION_PAGES, CITY_PAGES, HOME_FAQS, PAYMENT, waLink, JOURNEY,
  tourDetailHTML, tourHeroImg, tourHeroMetaHTML, routeSpans, relatedToursHTML, catPage, collectionGroupsHTML, collectionTours, durationTours, cityTours,
  cityToursHTML, chaptersThenRows, rows, termsBlock, faqBlock, pageEnquiryHTML, featuredToursHTML, gtToursHTML, gtPanelsHTML, collectionsHTML, citiesHTML, reviewsHTML,
  partnersHTML, reviewLinksHTML, finderCardsHTML, fleetHTML, paymentsHTML, tourOptionsHTML, money,
  blogListHTML, postCards, postBodyHTML, morePostsHTML, fmtDate, tourUrl, postUrl, esc };`, sandbox, { filename: "site.js" });
const X = sandbox.__;
const { SITE, TOURS, IMG, BLOG_POSTS, COLLECTION_PAGES, DURATION_PAGES, CITY_PAGES, HOME_FAQS, JOURNEY, esc } = X;
const { WORLDS, P: PLACES, FINDER, SHOWS } = journeys;

/* ------------------------------------------ light data for the browser -- */
const crypto = require("crypto");
const inFinder = new Set(FINDER.map(f => f[0]));
const near = { fatehpur: "agra", mathura: "agra", ranakpur: "udaipur" };
const finderKey = c => inFinder.has(c) ? c : near[c] || (PLACES[c][2] === "kerala" && !["coorg", "ooty", "coimbatore"].includes(c) ? "kerala" : "");
const lite = TOURS.map(t => {
  const j = JOURNEY[t.slug], seen = j.stops.map(finderKey);
  return { slug: t.slug, title: t.title, cat: t.cat, catLabel: t.catLabel, route: t.route, days: t.days, durationLabel: t.durationLabel, price: t.price, img: journeys.shown(t.img),
    summary: t.summary, dests: j.dests, order: [...new Set(seen.filter(k => j.dests.includes(k)).concat(j.dests))], world: j.world, beyond: seen.some(k => !k) ? 1 : 0 };
});
const J = JSON.stringify;
wr("assets/js/site-data.js", `/* Written by tools/build.js from data.js and tools/journey.js. Do not edit. */
const SITE = ${J(SITE)};
const waLink = text => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
const IMG = ${J(Object.fromEntries(Object.entries(IMG).map(([k, v]) => [k, journeys.shown(v)])))};
const SHOWS = ${J(SHOWS)};
const DESTS = ${J(Object.fromEntries(FINDER.map(f => [f[0], f[1]])))};
const PICS = ${J(Object.fromEntries(FINDER.map(f => [f[0], f[2]])))};
const GEO = ${J(Object.fromEntries(FINDER.map(f => [f[0], (PLACES[f[0]] || PLACES.kochi).slice(0, 2)])))};
const JEWEL = ${J(Object.fromEntries(FINDER.map(f => [f[0], f[0] === "kerala" ? "#2F7D5B" : WORLDS[(PLACES[f[0]] || PLACES.kochi)[2]]])))};
const POSTS = ${J(BLOG_POSTS.map(p => p.slug))};
const TOURS = ${J(lite)};
`);
wr("assets/js/journeys.js", `/* Written by tools/build.js. One entry per tour: d = days [time, title, place, photo, hour], s = film scenes [from, to]. Do not edit. */
const WORLDS = ${J(WORLDS)};
const PLACES = ${J(Object.fromEntries(Object.entries(PLACES).map(([k, v]) => [k, [v[0], v[1], v[2], v[4]]])))};
const JOURNEYS = ${J(Object.fromEntries(TOURS.map(t => [t.slug, { d: JOURNEY[t.slug].days.map(d => [d.time, d.title, d.c, d.img, Math.round(d.h * 10) / 10]), s: JOURNEY[t.slug].scenes.map(s => [s.a, s.b]) }])))};
`);
/* ?v= changes when a file changes, so returning visitors never mix old and new */
const VER = {};
const ver = f => VER[f] || (VER[f] = crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8));
if (/waLink\s*=/.test(rd("assets/js/data.js")) && X.waLink("a b") !== `https://wa.me/${SITE.whatsapp}?text=a%20b`) throw new Error("waLink in data.js changed: update the copy in build.js");

/* --------------------------------------------------------- html helpers -- */
const VOID = new Set(["img", "input", "meta", "link", "br", "hr", "source", "base"]);
function findEl(html, id) {
  const m = new RegExp(`<([a-zA-Z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>`).exec(html);
  if (!m) return null;
  const tag = m[1].toLowerCase(), openEnd = m.index + m[0].length;
  if (VOID.has(tag)) return { start: m.index, openEnd, closeStart: openEnd, open: m[0] };
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = openEnd;
  let depth = 1, t;
  while ((t = re.exec(html))) {
    if (t[0].endsWith("/>")) continue;
    depth += t[1] ? -1 : 1;
    if (depth === 0) return { start: m.index, openEnd, closeStart: t.index, open: m[0] };
  }
  throw new Error("Unbalanced element #" + id);
}
function setInner(html, id, inner) {
  const e = findEl(html, id);
  return e ? html.slice(0, e.openEnd) + inner + html.slice(e.closeStart) : html;
}
function withPageEnquiry(html, inner) {
  if (findEl(html, "pageEnquiry")) return setInner(html, "pageEnquiry", inner);
  const i = html.lastIndexOf("<footer");
  if (i < 0) return html;
  const section = `<section class="section" id="pageEnquiry" data-time="11:20">\n  ${inner}\n</section>\n\n`;
  return html.slice(0, i) + section + html.slice(i);
}
function setAttrs(html, id, attrs) {
  const e = findEl(html, id);
  if (!e) return html;
  let open = e.open;
  for (const [k, v] of Object.entries(attrs)) {
    const re = new RegExp(`\\s${k}="[^"]*"`);
    if (v === null) { open = open.replace(re, ""); continue; }
    const a = ` ${k}="${String(v).replace(/"/g, "&quot;")}"`;
    open = re.test(open) ? open.replace(re, a) : open.replace(/\s*\/?>$/, a + ">");
  }
  return html.slice(0, e.start) + open + html.slice(e.openEnd);
}
/* plain() strips the article mark-up for meta descriptions and JSON-LD. {inr:N} becomes
   a rupee figure rather than the money() span, because schema text has to be stable and
   quotes are issued in rupees; on the page itself the span still follows the switcher. */
const plain = s => String(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
  .replace(/\{inr:(\d+)\}/g, (m, n) => "\u20b9" + Number(n).toLocaleString("en-IN"))
  .replace(/\s+/g, " ").trim();
const clip = (s, n) => { s = plain(s); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:—–-]$/, "") + "…"; };
const abs = p => SITE_URL + p.replace(/^\.?\//, "");
const imgAbs = base => abs(/\.(svg|png|jpe?g|webp)$/i.test(base) ? base : base + "-1600.webp");
/* 1200x630 JPG for link previews (WhatsApp does not show WebP) — made by tools/make-og.py */
const ogImg = base => {
  const jpg = "assets/img/og/" + path.basename(base) + ".jpg";
  return fs.existsSync(path.join(ROOT, jpg)) ? abs(jpg) : imgAbs(base);
};
const SMALL = new Set(["a", "an", "and", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "with", "vs"]);
const titleCase = s => s.split(" ").map((w, i) =>
  i && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
const inr = n => "₹" + Number(n).toLocaleString("en-IN");

/* ------------------------------------------------- keyword copy per page -- */
const PAGES = {
  "index.html": {
    title: "Agra Tour Packages & Taj Mahal Tours from Delhi | Tajview",
    desc: "Agra tour operator since 2000: same day Agra tours by car, Taj Mahal sunrise and Gatimaan tours, Golden Triangle and Rajasthan packages with licensed guides.",
    keys: "agra tour packages, taj mahal tour packages, same day agra tour by car, taj mahal tour from delhi, tour operator in agra, travel agency in agra, golden triangle tour packages"
  },
  "taj-mahal-tour-packages.html": {
    title: "Taj Mahal Tour Packages from Delhi – Same Day & Overnight",
    desc: "Private Taj Mahal tour packages from Delhi and Agra: same day tours by car, sunrise tours, the Gatimaan Express train tour, luxury car and overnight tours — guide, tickets and fixed prices included.",
    keys: "taj mahal tour packages, taj mahal tour from delhi, taj mahal day tour, taj mahal sunrise tour, taj mahal tour by train, agra tour package"
  },
  "same-day-tour-packages.html": {
    title: "Same Day Agra Tour by Car from Delhi | Taj Mahal Day Trip",
    desc: "Same day Agra tours from Delhi by private car or Gatimaan Express: the Taj Mahal, Agra Fort and lunch, back the same evening. Plus Jaipur, Mathura–Vrindavan and Agra local day tours.",
    keys: "same day agra tour by car, same day taj mahal tour, agra day trip from delhi, taj mahal one day tour, delhi to agra day tour"
  },
  "golden-triangle-tour-packages.html": {
    title: "Golden Triangle Tour Packages 2–10 Days | Delhi Agra Jaipur",
    desc: "Private Golden Triangle tours of Delhi, Agra and Jaipur from 2 to 10 days, with Ranthambore, Udaipur, Varanasi or Amritsar extensions, handpicked hotels, a private car and licensed guides.",
    keys: "golden triangle tour packages, golden triangle tour india, delhi agra jaipur tour, 3 days golden triangle tour, 5 days golden triangle tour"
  },
  "new-delhi-tour-packages.html": {
    title: "Delhi Tour Packages | Old & New Delhi Sightseeing Tours",
    desc: "Private Delhi sightseeing tours: Old Delhi by rickshaw, New Delhi monuments at sunrise, food, temple and shopping tours, luxury car tours and 2 day Delhi and Delhi–Agra packages.",
    keys: "delhi tour packages, delhi sightseeing tour, old delhi rickshaw tour, delhi city tour by car, new delhi tour"
  },
  "jaipur-tour-packages.html": {
    title: "Jaipur Tour Packages from Delhi | Jaipur Day Tour by Car",
    desc: "Jaipur tours from Delhi by car or superfast train: Amber Fort, City Palace and Hawa Mahal in a day, private sightseeing with a guide and 2 day packages.",
    keys: "jaipur tour packages, jaipur day tour from delhi, jaipur sightseeing tour, delhi to jaipur tour by car"
  },
  "rajasthan-tour-packages.html": {
    title: "Rajasthan Tour Packages | Private Rajasthan Tours by Car",
    desc: "Private Rajasthan tour packages from 3 to 15 days — Jaipur, Jodhpur, Jaisalmer, Udaipur, Pushkar and Ranthambore — with heritage hotels, one car and driver throughout and licensed guides.",
    keys: "rajasthan tour packages, rajasthan tour by car, rajasthan private tour, jaipur jodhpur udaipur tour"
  },
  "varanasi-tour-packages.html": {
    title: "Varanasi Tour Packages | Ganga Aarti & Kashi Tours",
    desc: "Private Varanasi tours: the evening Ganga aarti, a sunrise boat on the ghats, Kashi Vishwanath and Sarnath — as a day tour, or 2 and 3 day packages from Delhi.",
    keys: "varanasi tour packages, varanasi tour from delhi, ganga aarti tour, varanasi 2 days tour"
  },
  "south-india-tour-packages.html": {
    title: "Kerala & South India Tour Packages | Private Tours",
    desc: "Private Kerala and South India tours from 5 to 14 days: backwater houseboats, Munnar tea hills, the temple towns of Tamil Nadu, Mysore and wildlife safaris.",
    keys: "kerala tour packages, south india tour packages, kerala backwaters tour, south india temple tour"
  },
  "wildlife-tour-packages.html": {
    title: "Wildlife Tour Packages India | Ranthambore & Corbett Safari",
    desc: "Private wildlife tours in India: tiger safaris in Ranthambore, Jim Corbett, Bandhavgarh, Kanha and Pench, with naturalists, jungle lodges and the Taj Mahal on the way.",
    keys: "wildlife tour packages india, ranthambore safari tour, jim corbett tour package, tiger safari india, central india wildlife tour"
  },
  "agra-tours.html": {
    title: "Agra Tours | Agra Local Sightseeing, Taj Mahal Guide & Car",
    desc: "Agra tours by a local Agra tour operator: Agra local sightseeing by car with a licensed guide, Taj Mahal sunrise tours, Fatehpur Sikri, Mathura–Vrindavan and day trips from Delhi.",
    keys: "agra tours, agra local sightseeing, agra sightseeing tour, taj mahal guide agra, agra city tour, agra tour operator"
  },
  "tours.html": {
    title: "All Tour Packages | Taj Mahal, Golden Triangle, Rajasthan & More",
    desc: "Every private tour we run, in one place: Taj Mahal and same day Agra tours, Golden Triangle, Delhi, Jaipur, Rajasthan, Varanasi, Kerala and wildlife packages. Filter by length, price and region.",
    keys: "india tour packages, private tours india, taj mahal tours, golden triangle tours, rajasthan tours"
  },
  "car-rent.html": {
    title: "Car Rental in Agra & Delhi with Driver | Taxi for Taj Mahal",
    desc: "Car rental with driver in Agra and Delhi: sedans, SUVs, Tempo Travellers and luxury cars for Taj Mahal trips, Golden Triangle tours and airport transfers.",
    keys: "car rental agra, taxi service in agra, delhi to agra taxi, agra to delhi cab, tempo traveller agra, car hire with driver agra"
  },
  "contact.html": {
    title: "Contact Tajview Holidays | Tour Operator & Travel Agent in Agra",
    desc: "Contact Tajview Holidays, Agra, for private Taj Mahal, Golden Triangle and Rajasthan tours. Message us on WhatsApp or email info@tajviewholidays.com.",
    keys: "travel agent in agra, tour operator agra contact, taj mahal tour booking, agra travel agency"
  },
  "about.html": {
    title: "About Tajview Holidays | Agra Tour Operator Since 2000",
    desc: "Tajview Holidays has run private tours from Agra since 2000: licensed guides, hotels we know, fixed written prices and 24/7 WhatsApp support.",
    keys: "tajview holidays, agra tour operator, travel agency agra, private tour company india"
  },
  "blog.html": {
    title: "Agra & Taj Mahal Travel Blog | Tickets, Itineraries & Tips",
    desc: "Agra travel guides: Taj Mahal ticket price and timings, same day Agra itineraries, Gatimaan Express, Fatehpur Sikri, Mathura–Vrindavan and Agra food.",
    keys: "agra travel blog, taj mahal guide, agra itinerary, taj mahal tips, golden triangle blog"
  },
  "travel-guide.html": {
    title: "India Travel Guide | Visas, Best Season, Money & Tips",
    desc: "Planning a trip to India: visas, the best season for the Taj Mahal and Rajasthan, money, dress, health and the habits that make a North India tour run smoothly.",
    keys: "india travel guide, taj mahal travel tips, best time to visit india, india travel tips"
  }
};

/* Search titles and keywords for the tours people search for most */
const TOUR_SEO = {
  "taj-mahal-day-tour-from-delhi": ["Taj Mahal Day Tour from Delhi by Car | Private with Guide",
    "taj mahal day tour from delhi by car, taj mahal tour from delhi, private taj mahal day tour, taj mahal from delhi in one day, delhi to agra tour by car"],
  "taj-mahal-sunrise-tour-from-delhi": ["Taj Mahal Sunrise Tour from Delhi by Car | Same Day",
    "taj mahal sunrise tour, taj mahal sunrise tour from delhi, sunrise taj mahal tour by car, same day taj mahal sunrise tour"],
  "taj-mahal-tour-by-gatimaan-express": ["Taj Mahal Tour by Gatimaan Express Train from Delhi",
    "taj mahal tour by gatimaan express, taj mahal tour by train, same day agra tour by train, gatimaan express agra tour"],
  "taj-mahal-luxury-car-tour-from-delhi": ["Taj Mahal Luxury Car Tour from Delhi | 5-Star Lunch",
    "taj mahal luxury tour, luxury car tour agra, private luxury taj mahal tour from delhi"],
  "2-days-taj-mahal-overnight-tour": ["2 Days Taj Mahal Overnight Tour from Delhi | Agra",
    "2 days taj mahal tour, taj mahal overnight tour, 2 days agra tour from delhi, agra overnight tour package"],
  "agra-local-sightseeing-tour": ["Agra Local Sightseeing Tour by Car with Guide | Full Day",
    "agra local sightseeing, agra sightseeing tour by car, agra city tour, agra full day tour, taj mahal tour from agra, agra tour guide"],
  "mathura-vrindavan-day-tour-from-agra": ["Mathura Vrindavan Tour from Agra | Private Day Trip",
    "mathura vrindavan tour from agra, agra mathura vrindavan tour package, mathura vrindavan day trip, prem mandir banke bihari tour"],
  "taj-mahal-sunrise-with-elephant-conservation": ["Taj Mahal Sunrise & Elephant Conservation Tour from Delhi",
    "taj mahal tour with elephant sanctuary, wildlife sos elephant tour, taj mahal sunrise elephant conservation tour"],
  "same-day-agra-tour-from-jaipur": ["Same Day Agra Tour from Jaipur | Taj Mahal & Fatehpur Sikri",
    "same day agra tour from jaipur, jaipur to agra day tour, jaipur agra delhi one way tour"],
  "delhi-and-agra-2-day-private-tour": ["Delhi and Agra 2 Day Tour by Car | 1 Day Delhi 1 Day Agra",
    "delhi agra 2 days tour, 1 day delhi 1 day agra tour, delhi and agra tour package"],
  "3-days-golden-triangle-private-tour": ["3 Days Golden Triangle Tour | Delhi Agra Jaipur by Car",
    "3 days golden triangle tour, golden triangle tour 3 days, delhi agra jaipur 3 days tour"],
  "3-days-ranthambore-safari-tour": ["3 Days Ranthambore Tiger Safari Tour | Jeep Safaris",
    "ranthambore safari tour, ranthambore tour package, ranthambore tiger safari"]
};

/* Shorter search titles for long article headlines */
const POST_SEO = {
  "taj-mahal-in-winter-fog": "Taj Mahal in Winter: Fog, Timings & Is Sunrise Worth It?",
  "agra-at-new-year-and-the-holidays": "Agra at New Year: Crowds, Timings & Booking Ahead",
  "taj-mahal-sunrise-vs-sunset": "Taj Mahal Sunrise vs Sunset: Which Is Better?",
  "taj-mahal-itinerary-from-delhi": "Taj Mahal Itinerary from Delhi: Plan the Perfect Visit",
  "is-one-day-enough-for-agra": "Is One Day Enough for Agra? Taj & Fort in a Day",
  "agra-fort-guide": "Agra Fort Guide: Tickets, Timings & What to See",
  "taj-mahal-photography-guide": "Taj Mahal Photography: Best Spots, Timing & Rules",
  "what-to-wear-to-the-taj-mahal": "What to Wear to the Taj Mahal: Dress Code & Tips",
  "visiting-taj-mahal-with-kids": "Visiting the Taj Mahal with Kids: A Family Guide",
  "when-to-book-taj-mahal-tour": "How Far Ahead Should You Book a Taj Mahal Tour?",
  "same-day-agra-tour-case-study": "A Same-Day Agra Tour, Hour by Hour (Case Study)",
  "gatimaan-express-day-trip-case-study": "A Gatimaan Express Taj Day Trip, Start to Finish",
  "taj-mahal-tour-cost-from-delhi": "Taj Mahal Tour Cost from Delhi: 2027 Price Guide",
  "how-to-book-taj-mahal-tickets-online": "How to Book Taj Mahal Tickets Online (2027 Guide)",
  "taj-mahal-ticket-price-and-timings": "Taj Mahal Tickets for Foreign Visitors: Fees, Timings & Skip-the-Line",
  "same-day-agra-tour-from-delhi": "Same Day Agra Tour from Delhi: Itinerary, Cost, Car vs Train",
  "gatimaan-express-delhi-to-agra": "Gatimaan Express Delhi to Agra: Timings & Day Trip Plan",
  "best-places-to-visit-in-agra": "12 Best Places to Visit in Agra (Local's List)",
  "taj-mahal-night-viewing": "Taj Mahal Night Viewing: Full Moon Dates, Tickets, Rules",
  "delhi-to-agra-by-car": "Delhi to Agra by Car: Distance, Time & Yamuna Expressway",
  "fatehpur-sikri-from-agra": "Fatehpur Sikri from Agra: Tickets, Timings & What to See",
  "mathura-vrindavan-from-agra": "Mathura Vrindavan Day Trip from Agra: Temples & Timings",
  "what-to-eat-in-agra": "What to Eat in Agra: Petha, Bedai, Dalmoth & Mughlai Food",
  "taj-mahal-guide-and-avoiding-touts": "Taj Mahal Guide in Agra: Hire a Licensed Guide, Avoid Touts",
  "ranthambore-safari-guide": "Ranthambore Safari Guide: Zones, Jeep vs Canter, Booking",
  "agra-beyond-the-taj-mahal": "Agra Beyond the Taj Mahal: 5 Places Most Visitors Skip",
  "which-taj-mahal-tour-to-choose": "Which Taj Mahal Tour Is Best? Sunrise vs Same-Day vs Train",
  "delhi-to-agra-car-train-or-bus": "Delhi to Agra: Car vs Gatimaan Train vs Bus (2026)",
  "family-golden-triangle-trip-example": "A Family Golden Triangle Trip: How We Plan It",
  "rajasthan-honeymoon-trip-example": "A Rajasthan Honeymoon: A Sample 8-Day Private Trip"
};

/* ------------------------------------------------------------ JSON-LD -- */
const AGENCY_ID = SITE_URL + "#agency";
const agency = () => ({
  "@type": ["TravelAgency", "LocalBusiness"],
  "@id": AGENCY_ID,
  name: SITE.name,
  url: SITE_URL,
  logo: abs("assets/img/logo.png"),
  image: abs("assets/img/photos/taj-pool-1600.webp"),
  description: "Private Taj Mahal, Agra, Golden Triangle, Rajasthan and wildlife tours run from Agra since 2000.",
  email: SITE.email,
  sameAs: [
    "https://www.viator.com/tours/New-Delhi/Private-Taj-Mahal-and-Agra-Day-Tour-from-Delhi-with-5-Star-Lunch/d804-5680550P6",
    "https://www.viator.com/tours/New-Delhi/Private-Taj-Mahal-Day-Tour-from-Delhi-by-Superfast-Train/d804-5680550P5"
  ],
  foundingDate: String(SITE.since),
  priceRange: "₹₹",
  address: { "@type": "PostalAddress", addressLocality: "Agra", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  areaServed: ["Agra", "Delhi", "Jaipur", "Rajasthan", "Uttar Pradesh", "India"],
  openingHoursSpecification: { "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
  contactPoint: { "@type": "ContactPoint", contactType: "customer service",
    availableLanguage: ["English", "Hindi"], areaServed: "IN" },
  knowsAbout: ["Taj Mahal tours", "Same day Agra tours", "Golden Triangle tours", "Rajasthan tours", "Wildlife safaris in India"]
});
const crumbs = list => ({
  "@type": "BreadcrumbList",
  itemListElement: list.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(url) }))
});
const faqLd = faqs => faqs && faqs.length ? {
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } }))
} : null;
const itemList = (tours, name) => ({
  "@type": "ItemList", name,
  itemListElement: tours.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: abs(X.tourUrl(t.slug)), name: t.title }))
});

/* --------------------------------------------------------- <head> block -- */
function headBlock(o) {
  const graph = [agency(), ...(o.ld || [])].filter(Boolean);
  if (o.crumbs) graph.push(crumbs(o.crumbs));
  const image = o.image || ogImg("assets/img/photos/taj-pool");
  const isJpg = /\.jpg$/.test(image);
  return [
    "<!-- seo:start — generated by tools/build.js -->",
    `<title>${esc(o.title)}</title>`,
    `<meta name="description" content="${esc(clip(o.desc, 160))}">`,
    o.keys ? `<meta name="keywords" content="${esc(o.keys)}">` : "",
    `<meta name="robots" content="${o.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}">`,
    o.url ? `<link rel="canonical" href="${o.url}">` : "",
    `<link rel="icon" href="favicon.ico" sizes="any">`,
    `<link rel="icon" type="image/png" sizes="32x32" href="assets/img/icons/favicon-32.png">`,
    `<link rel="apple-touch-icon" href="assets/img/icons/apple-touch-icon.png">`,
    `<link rel="manifest" href="site.webmanifest">`,
    `<meta name="theme-color" content="#10182E">`,
    SITE.googleVerification ? `<meta name="google-site-verification" content="${esc(SITE.googleVerification)}">` : "",
    SITE.bingVerification ? `<meta name="msvalidate.01" content="${esc(SITE.bingVerification)}">` : "",
    o.url === SITE_URL ? `<link rel="preload" as="image" href="assets/img/photos/hero-sunset-1600.webp" imagesrcset="assets/img/photos/hero-sunset-800.webp 800w, assets/img/photos/hero-sunset-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">` : "",
    /* One gtag loader serves GA4 and Google Ads together. Loading gtag.js twice
       redefines the gtag() function and throws away whichever queue was built
       first, so both ids share a single snippet and each gets its own config. */
    (SITE.ga4Id || SITE.adsId) ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id || SITE.adsId)}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());${SITE.ga4Id ? `gtag("config","${esc(SITE.ga4Id)}");` : ""}${SITE.adsId ? `gtag("config","${esc(SITE.adsId)}");` : ""}</script>` : "",
    SITE.clarityId ? `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${esc(SITE.clarityId)}");</script>` : "",
    `<meta name="geo.region" content="IN-UP">`,
    `<meta name="geo.placename" content="Agra">`,
    `<meta property="og:site_name" content="Tajview Holidays">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:type" content="${o.ogType || "website"}">`,
    `<meta property="og:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta property="og:description" content="${esc(o.desc)}">`,
    o.url ? `<meta property="og:url" content="${o.url}">` : "",
    `<meta property="og:image" content="${image}">`,
    isJpg ? `<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">` : "",
    `<meta property="og:image:alt" content="${esc(o.ogTitle || o.title)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta name="twitter:description" content="${esc(o.desc)}">`,
    `<meta name="twitter:image" content="${image}">`,
    o.article ? `<meta property="article:published_time" content="${o.article}">` : "",
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`,
    "<!-- seo:end -->"
  ].filter(Boolean).join("\n");
}

function applyHead(html, o) {
  html = html.replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->\n?/, "");
  html = html.replace(/<title>[\s\S]*?<\/title>\n?/, "")
    .replace(/<meta (name|property)="(description|keywords|robots|geo\.[a-z]+|og:[a-z:_]+|twitter:[a-z:_]+|article:[a-z_]+)"[^>]*>\n?/g, "")
    .replace(/<link rel="canonical"[^>]*>\n?/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, "")
    .replace(/<base [^>]*>\n?/g, "");
  const block = (o.base ? `<base href="${o.base}">\n` : "") + headBlock(o) + "\n";
  return html.replace(/(<meta name="viewport"[^>]*>\n?)/, "$1" + block);
}
/* Things that used to be filled in by JavaScript: now part of the page itself */
function finish(html) {
  const attr = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  html = html.replace(/<a\b[^>]*\bdata-wa="([^"]*)"[^>]*>/g, (m, msg) => m.replace(/\shref="[^"]*"/, "") .replace(/>$/, ` href="${esc(X.waLink(attr(msg)))}">`));
  html = html.replace(/<a\b([^>]*)\bdata-site-email\b([^>]*)>[^<]*<\/a>/g, (m, a, b) => `<a${(a + "data-site-email" + b).replace(/\shref="[^"]*"/, "")} href="mailto:${SITE.email}">${SITE.email}</a>`);
  html = html.replace(/<span data-year>[^<]*<\/span>/g, `<span data-year>${TODAY.slice(0, 4)}</span>`);
  html = html.replace(/(<select\b[^>]*name="tour"[^>]*>)[\s\S]*?<\/select>/g, (m, open) => open + X.tourOptionsHTML() + "</select>");
  /* ---- editorial theme (assets/css/editorial.css, assets/js/editorial.js) ----
     Added here so every page picks it up, rather than being pasted into 34 files.
     To drop the theme and go back to the old look, delete this block and rebuild. */
  const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
    + '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
    + 'family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500'
    + '&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap">\n';
  if (!/assets\/css\/editorial\.css/.test(html)) {
    html = html.replace(/(<link rel="stylesheet" href="assets\/css\/style\.css(?:\?v=\w+)?">)/,
      FONTS + '$1\n<link rel="stylesheet" href="assets/css/editorial.css">');
  }
  if (!/assets\/js\/editorial\.js/.test(html)) {
    html = html.replace("</body>", '<script src="assets/js/editorial.js" defer></script>\n</body>');
  }
  /* Fraunces is no longer used by the theme, so stop preloading it */
  html = html.replace(/<link rel="preload" href="assets\/fonts\/fraunces[^>]*>\n?/g, "");
  /* on paper, the footer wants the dark-ink logo */
  html = html.replace(/(<a class="footer-logo"[\s\S]*?)assets\/img\/logo-light\.webp/g, "$1assets/img/logo-dark.webp");

  html = html.replace(/(href|src)="(assets\/(?:css|js)\/[\w.-]+?\.(?:css|js))(?:\?v=\w+)?"/g, (m, a, f) => `${a}="${f}?v=${ver(f)}"`);
  return html;
}
const setWorld = (html, w) => html.replace(/<body([^>]*)>/, (m, a) => `<body${a.replace(/\sdata-world="[^"]*"/, "").replace(/\sclass="[^"]*"/, "")} class="w-${w}" data-world="${w}">`);
const heroMelt = (html, w) => html.replace(/<section class="page-hero([^"]*)"(?: id="tourHero")?[^>]*>/, (m, c) => `<section class="page-hero${c}"${/id="tourHero"/.test(m) ? ' id="tourHero"' : ""} data-melt="${WORLDS[w]}">`);
const PAGE_WORLD = { "about.html": "jodhpur", "blog.html": "jaipur", "contact.html": "udaipur", "car-rent.html": "forest", "travel-guide.html": "varanasi", "tours.html": "rajasthan",
  "privacy.html": "delhi", "terms.html": "delhi", "404.html": "delhi" };
const COL_WORLD = { "taj-mahal": "agra", "same-day": "pushkar", "golden-triangle": "triangle", "south-india": "kerala", wildlife: "forest" };
const DUR_WORLD = { "1-2": "agra", "3-5": "jaipur", "6-10": "udaipur", "11-15": "rajasthan" };
/* the arch photo in each page's opening: right size for the screen, no jump while loading */
const heroPicture = html => html.replace(/<img class="page-hero__bg"[^>]*>/, m => {
  const base = (/src="([^"]*?)-(?:1600|800)\.webp"/.exec(m) || [])[1];
  if (!base) return m;
  const [w, h] = SIZE(base), id = (/\sid="[^"]*"/.exec(m) || [""])[0], alt = (/\salt="([^"]*)"/.exec(m) || ["", ""])[1];
  return `<img class="page-hero__bg"${id} src="${base}-1600.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="(max-width: 900px) 100vw, 60vw" width="${w}" height="${h}" alt="${alt}" fetchpriority="high" decoding="async">`;
});
const current = (html, re) => { const m = re.exec(html); return m ? m[1] : ""; };

/* Articles written by hand rather than in data.js. They keep their own <head> and text
   exactly, and only borrow the page design. One file each in tools/journal-extra/. */
const EXTRA = fs.readdirSync(path.join(ROOT, "tools/journal-extra")).filter(f => f.endsWith(".html")).map(f => {
  const s = rd("tools/journal-extra/" + f).replace(/\r\n/g, "\n");
  const meta = JSON.parse(/^<!-- (\{.*\}) -->/.exec(s)[1]);
  return Object.assign(meta, { head: /(<!-- seo:start[\s\S]*?<!-- seo:end -->)/.exec(s)[1], html: s.split("<!-- body -->\n")[1] });
});

/* ===================================================== 1. root pages ==== */
const rootPages = fs.readdirSync(ROOT).filter(f => f.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(f));
const sitemap = [];
const pageImg = key => IMG[key] ? ogImg(IMG[key]) : undefined;

for (const file of rootPages) {
  let html = rd(file);
  const body = current(html, /<body([^>]*)>/);
  const ds = k => current(body, new RegExp(`data-${k}="([^"]+)"`));
  const cfg = Object.assign({
    title: current(html, /<title>([\s\S]*?)<\/title>/).replace(/&amp;/g, "&"),
    desc: current(html, /<meta name="description" content="([^"]*)"/).replace(/&amp;/g, "&")
  }, PAGES[file] || {});
  const o = { title: cfg.title, desc: cfg.desc, keys: cfg.keys, url: abs(file === "index.html" ? "" : file),
              crumbs: [["Home", ""], [cfg.title.split(/ [|–—] /)[0], file]], ld: [] };
  let index = true;

  const col = ds("collection"), dur = ds("duration"), city = ds("city");
  if (col && COLLECTION_PAGES[col]) {
    const c = COLLECTION_PAGES[col], tours = X.collectionTours(col);
    html = setInner(html, "collectionShell", X.collectionGroupsHTML(col, c, tours));
    html = setInner(html, "collectionTerms", X.termsBlock());
    html = setInner(html, "collectionFaq", X.faqBlock(c.faqs));
    /* Put an enquiry form on the page itself. These are the pages the ads land
       on, and making a visitor click through to contact.html before they can
       type anything loses a share of them at the exact moment they decided to
       ask. Idempotent: once the section exists the build just refills it, so
       running the build twice does not stack two forms on the page. */
    html = withPageEnquiry(html, X.pageEnquiryHTML(c.title || ""));
    o.ld.push(itemList(tours, c.title), faqLd(c.faqs));
    o.crumbs = [["Home", ""], ["Tours", "tours.html"], [c.title, file]];
    o.image = ogImg(tours[0].img);
    if (!PAGES[file]) { o.title = `${titleCase(c.title)} | Private Tours | Tajview Holidays`; o.desc = clip(c.intro, 158); }
  } else if (dur && DURATION_PAGES[dur]) {
    const d = DURATION_PAGES[dur], tours = X.durationTours(dur);
    html = setInner(html, "durationNote", esc(d.note));
    html = setInner(html, "durationTours", X.chaptersThenRows(tours));
    html = setInner(html, "durationCount", tours.length === 1 ? "1 tour" : tours.length + " tours");
    html = setInner(html, "durationTerms", X.termsBlock());
    o.ld.push(itemList(tours, d.lead));
    o.crumbs = [["Home", ""], ["Tours", "tours.html"], [d.lead, file]];
    if (!PAGES[file]) {
      const span = (d.min === d.max ? d.min : d.min + " to " + d.max) + " days";
      o.title = `${titleCase(span)} Tour Packages from Delhi & Agra | Tajview`;
      o.desc = clip(d.intro, 158);
      o.keys = `${span} tour packages, ${span} india tour, ${span} tour from delhi`;
    }
  } else if (city && CITY_PAGES[city]) {
    const c = CITY_PAGES[city], tours = X.cityTours(city);
    html = setInner(html, "cityWelcome", c.welcome.map(p => `<p>${esc(p)}</p>`).join(""));
    html = setInner(html, "cityTours", X.cityToursHTML(city));
    html = setInner(html, "cityCount", tours.length === 1 ? "1 tour includes " + c.name : tours.length + " tours include " + c.name);
    html = setInner(html, "cityFaq", X.faqBlock(c.faqs));
    if (IMG[c.img]) html = setAttrs(html, "cityHeroImg", { src: IMG[c.img] + "-1600.webp", alt: "Tours in " + c.name, fetchpriority: "high" });
    o.ld.push(itemList(tours, "Tours in " + c.name), faqLd(c.faqs));
    o.crumbs = [["Home", ""], ["Tours", "tours.html"], [c.name + " tours", file]];
    o.image = pageImg(c.img);
    if (!PAGES[file]) {
      o.title = `${c.name} Tours | Private ${c.name} Sightseeing with Guide`;
      o.desc = clip(c.intro, 158);
      o.keys = `${c.name.toLowerCase()} tours, ${c.name.toLowerCase()} sightseeing, ${c.name.toLowerCase()} tour packages, ${c.name.toLowerCase()} tour from delhi`;
    }
  } else if (file === "index.html") {
    html = setInner(html, "edRailTrack", railCards());
    html = setInner(html, "featuredTours", X.featuredToursHTML());
    html = setInner(html, "gtTours", X.gtToursHTML());
    html = setInner(html, "collections", X.collectionsHTML());
    html = setInner(html, "cities", X.citiesHTML());
    const gt = X.gtPanelsHTML();
    html = setInner(html, "durationTabs", gt.tabs);
    html = setInner(html, "durationPanel", gt.panels);
    html = setInner(html, "finderCards", X.finderCardsHTML());
    html = setInner(html, "ticketCount", String(TOURS.length));
    html = setInner(html, "partnerTrack", X.partnersHTML());
    html = setInner(html, "reviewLinks", X.reviewLinksHTML());
    html = setInner(html, "homeFaq", X.faqBlock(HOME_FAQS));
    html = setInner(html, "reviewRail", X.reviewsHTML());
    o.crumbs = null;
    o.ld.push({ "@type": "WebSite", "@id": SITE_URL + "#website", url: SITE_URL, name: SITE.name, publisher: { "@id": AGENCY_ID },
      potentialAction: { "@type": "SearchAction", target: SITE_URL + "tours.html?q={search_term_string}", "query-input": "required name=search_term_string" } },
      faqLd(HOME_FAQS));
  } else if (file === "tours.html") {
    html = setInner(html, "toursFeatured", X.featuredToursHTML());
    html = setInner(html, "tourGrid", X.rows(TOURS));
    const cats = [...new Set(TOURS.map(t => t.cat))];
    html = setInner(html, "filterCat", `<option value="">All collections</option>` + cats.map(c => `<option value="${c}">${esc(TOURS.find(t => t.cat === c).catLabel)}</option>`).join(""));
    html = setInner(html, "filterDest", `<legend>Places</legend>` + FINDER.map(f => `<label class="pick"><input type="checkbox" name="dest" value="${f[0]}"><span>${esc(f[1])}</span></label>`).join(""));
    html = setInner(html, "filterCount", TOURS.length + " tours");
    o.ld.push(itemList(TOURS, "All tours"));
  } else if (file === "blog.html") {
    html = setInner(html, "blogList", X.blogListHTML(EXTRA.filter(p => p.listed)));
    o.ld.push({ "@type": "Blog", name: "Tajview Holidays travel journal", url: abs("blog.html"), publisher: { "@id": AGENCY_ID },
      blogPost: BLOG_POSTS.map(p => ({ "@type": "BlogPosting", headline: p.title, url: abs(X.postUrl(p.slug)), datePublished: p.date })) });
  } else if (file === "tour.html" || file === "blog-post.html" || file === "404.html") {
    index = false;
    o.noindex = true; o.url = ""; o.crumbs = null;
  }

  html = setInner(html, "fleetGrid", X.fleetHTML());
  html = setInner(html, "paymentMethods", X.paymentsHTML());
  html = setInner(html, "paymentNote", esc(X.PAYMENT.note));
  html = applyHead(html, o);
  if (file !== "index.html") {
    const w = city ? PLACES[city][2] : dur ? DUR_WORLD[dur] : col ? COL_WORLD[col] || col : PAGE_WORLD[file] || "delhi";
    html = heroMelt(setWorld(html, w), w);
    html = heroPicture(html);
  }
  html = finish(html);
  wr(file, html);
  if (index) sitemap.push({ loc: o.url, pri: file === "index.html" ? "1.0" : (col || city ? "0.9" : "0.7") });
}

/* The home page's sideways package rail. Written into the HTML rather than
   drawn by script, so search engines see all 62 tours; the browser only
   filters them. */
function railCards() {
  return TOURS.map(t => {
    const [w, h] = SIZE(t.img);
    const scope = t.catLabel.replace(/ tour packages$/i, "");
    return `<a class="ed-rail__card" href="${X.tourUrl(t.slug)}" data-cat="${esc(t.cat)}">
      <span class="photo-frame"><img src="${t.img}-800.webp" srcset="${t.img}-800.webp 800w, ${t.img}-1600.webp 1600w" sizes="(max-width: 760px) 76vw, 300px" width="${w}" height="${h}" alt="${esc(t.title)}" loading="lazy" decoding="async"></span>
      <span class="ed-rail__top"><span class="chip">${esc(t.durationLabel)}</span><span class="ed-rail__scope">${esc(scope)}</span></span>
      <h3>${esc(t.title)}</h3>
      <span class="ed-rail__route">${esc(t.route)}</span>
      <span class="ed-rail__price">${X.money(t.price)} <span>per person</span></span>
    </a>`;
  }).join("");
}

/* ======================================================= 2. tour pages === */
const tourTpl = rd("tour.html");
for (const t of TOURS) {
  const url = X.tourUrl(t.slug);
  let html = tourTpl.replace(/<body([^>]*)>/, (m, a) => `<body${a.replace(/\sdata-tour="[^"]*"/, "")} data-tour="${t.slug}">`);
  const hero = X.tourHeroImg(t);
  html = setAttrs(html, "tourHeroImg", { src: hero.src, srcset: hero.srcset || null, sizes: hero.srcset ? "100vw" : null,
                                         alt: t.title, fetchpriority: "high" });
  html = setInner(html, "tourHeroTitle", esc(t.title));
  html = setInner(html, "tourHeroRoute", X.routeSpans(t));
  html = setInner(html, "tourHeroMeta", X.tourHeroMetaHTML(t));
  html = setInner(html, "relatedTours", X.relatedToursHTML(t));
  html = setInner(html, "barPrice", X.money(t.price));
  html = setInner(html, "tourCrumb", esc(t.catLabel));
  html = setAttrs(html, "tourCrumb", { href: X.catPage(t.cat) });
  html = setInner(html, "tourDetail", X.tourDetailHTML(t));
  html = html.replace(/href="#/g, `href="${url}#`);

  const cat = COLLECTION_PAGES[t.cat];
  const tt = titleCase(t.title);
  const o = {
    base: "../",
    title: (TOUR_SEO[t.slug] || [])[0] ||
           (tt.length <= 36 ? `${tt} | Price & Itinerary | Tajview` : tt.length <= 42 ? `${tt} | Tajview Holidays`
            : tt.length <= 52 ? `${tt} | Tajview` : tt),
    ogTitle: tt,
    desc: clip(`${t.durationLabel} private tour from ${inr(t.price)} per person. ${t.summary}`, 160),
    keys: (TOUR_SEO[t.slug] || [])[1] || [...new Set([t.title.toLowerCase(), t.catLabel.toLowerCase(),
           ...t.route.toLowerCase().split(" · ").slice(0, 3).map(r => r.replace(/'s$/, "") + " tour")])].join(", "),
    url: abs(url),
    image: ogImg(t.img),
    crumbs: [["Home", ""], [t.catLabel, cat ? cat.file : "tours.html"], [t.title, url]],
    ld: [{
      "@type": "TouristTrip",
      name: t.title,
      description: plain(t.summary),
      url: abs(url),
      image: imgAbs(t.img),
      touristType: "Private tour",
      provider: { "@id": AGENCY_ID },
      itinerary: { "@type": "ItemList", numberOfItems: t.itinerary.length,
        itemListElement: t.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `${d.time} — ${d.title}`, description: d.text })) },
      offers: { "@type": "Offer", price: String(t.price), priceCurrency: "INR", availability: "https://schema.org/InStock",
        url: abs(url), validFrom: TODAY, seller: { "@id": AGENCY_ID } }
    }, faqLd(t.faqs)]
  };
  const w = JOURNEY[t.slug].world;
  html = heroPicture(heroMelt(setWorld(html, w), w));
  html = finish(applyHead(html, o)).replace(`<option value="${esc(t.title)}">`, `<option value="${esc(t.title)}" selected>`);
  wr(url, html);
  sitemap.push({ loc: o.url, pri: "0.8" });
}

/* ==================================================== 3. journal pages === */
const postTpl = rd("blog-post.html");
for (const p of BLOG_POSTS) {
  const url = X.postUrl(p.slug);
  let html = postTpl.replace(/<body([^>]*)>/, (m, a) => `<body${a.replace(/\sdata-post="[^"]*"/, "")} data-post="${p.slug}">`);
  const img = IMG[p.img];
  html = setAttrs(html, "postHeroImg", { src: img + "-1600.webp", srcset: `${img}-800.webp 800w, ${img}-1600.webp 1600w`,
                                         sizes: "100vw", alt: p.title, fetchpriority: "high" });
  html = setInner(html, "postTitle", esc(p.title));
  html = setInner(html, "postMeta", esc(X.fmtDate(p.date) + " · " + p.readMins + " min read"));
  html = setInner(html, "blogPost", X.postBodyHTML(p));
  html = setInner(html, "postMore", X.morePostsHTML(p));
  html = html.replace(/href="#/g, `href="${url}#`);
  const faq = (p.body.find(b => b[0] === "faq") || [])[1];
  const o = {
    base: "../",
    title: POST_SEO[p.slug] || (p.title.length <= 50 ? `${p.title} | Tajview` : p.title),
    ogTitle: p.title,
    desc: clip(p.excerpt, 160),
    keys: p.keywords,
    url: abs(url),
    image: ogImg(img),
    ogType: "article",
    article: p.date,
    crumbs: [["Home", ""], ["Journal", "blog.html"], [p.title, url]],
    ld: [{
      "@type": "BlogPosting",
      headline: p.title,
      description: plain(p.excerpt),
      image: imgAbs(img),
      url: abs(url),
      mainEntityOfPage: abs(url),
      datePublished: p.date,
      dateModified: p.updated || p.date,
      inLanguage: "en-IN",
      author: { "@type": "Organization", name: SITE.name, url: SITE_URL },
      publisher: { "@id": AGENCY_ID },
      keywords: p.keywords || undefined
    }, faqLd(faq)]
  };
  html = heroPicture(html);
  wr(url, finish(applyHead(html, o)));
  sitemap.push({ loc: o.url, pri: "0.7" });
}

for (const p of EXTRA) {
  const url = X.postUrl(p.slug);
  let html = postTpl.replace(/<body([^>]*)>/, `<body data-post="${p.slug}">`);
  html = setAttrs(html, "postHeroImg", { src: p.img + "-1600.webp", alt: p.alt });
  html = setInner(html, "postTitle", p.title);
  html = setInner(html, "postMeta", p.meta);
  html = setInner(html, "blogPost", p.html.replace(/\{\{tours:([^}]*)\}\}/g, (m, l) => `<div class="article-tours">${X.rows(l.split(",").map(s => TOURS.find(t => t.slug === s)).filter(Boolean))}</div>`));
  html = setInner(html, "postMore", X.postCards(p.more, EXTRA));
  html = html.replace(/href="#/g, `href="${url}#`);
  html = applyHead(html, { base: "../", title: "", desc: "" }).replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, () => p.head);
  wr(url, finish(heroPicture(html)));
  if (p.sitemap) sitemap.push({ loc: abs(url), pri: "0.7" });
}
/* Never delete a live page silently: say so instead */
for (const [dir, known] of [["tours", TOURS.map(t => t.slug)], ["journal", BLOG_POSTS.concat(EXTRA).map(p => p.slug)]]) {
  fs.readdirSync(path.join(ROOT, dir)).filter(f => !known.includes(f.replace(/\.html$/, ""))).forEach(f => console.warn(`! ${dir}/${f} is not in data.js or tools/journal-extra. Left as it is.`));
}

/* ========================================================= 4. sitemap ==== */
wr("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url>
    <loc>${s.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${s.pri}</priority>
  </url>`).join("\n")}
</urlset>
`);

console.log(`Built ${rootPages.length} pages, ${TOURS.length} tour pages, ${BLOG_POSTS.length + EXTRA.length} articles, ${sitemap.length} sitemap URLs.`);

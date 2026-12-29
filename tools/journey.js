/* ==========================================================================
   Journey map: places, colours and photographs, worked out from data.js.
   Nothing here is content. It reads each tour's own route, titles and days and
   decides which city a day belongs to, which existing photo shows it, and which
   colour world it lives in. The finder, the journey film, the tour stories and
   the colour chapters all use this one map.
   ========================================================================== */
"use strict";

/* Colour worlds. Every tour and city page gets one of these. */
const WORLDS = {
  delhi: "#7A2E2E", agra: "#C98A4B", jaipur: "#D96C7B", udaipur: "#1F6F6B", varanasi: "#E39A1F", forest: "#2E5B3E", rajasthan: "#5E1F24", triangle: "#D9A441", jodhpur: "#2A4374", jaisalmer: "#B9722E", amritsar: "#C9A227", kerala: "#2A7352", temple: "#7A3423", pushkar: "#A2483B"
};

/* place -> [lat, lon, colour world, photos of that place, label, words that point to it] */
const P = {
  fatehpur:   [27.09, 77.66, "agra",      ["fatehpurSikri", "fatehpurRuins"], "Fatehpur Sikri", "Fatehpur Sikri"],
  mathura:    [27.50, 77.68, "agra",      ["premMandir"], "Mathura and Vrindavan", "Krishna Janmabhoomi|Banke Bihari|Prem Mandir|Vrindavan|Mathura|elephant conservation"],
  agra:       [27.18, 78.02, "agra",      ["tajGarden", "agraFort", "taj", "babyTaj", "agraFortPalace", "mughalDetail", "mehtabBagh"], "Agra", "Taj Mahal|the Taj\\b|Agra Fort|Baby Taj|Itimad|Mehtab Bagh|Agra Cantt|Agra"],
  delhi:      [28.61, 77.21, "delhi",     ["indiaGate", "humayun", "qutub", "redFort", "lotusTemple", "lotusNight"], "Delhi", "Old Delhi|New Delhi|Delhi|Jama Masjid|Chandni Chowk|Red Fort|Qutub|Humayun|Lotus Temple|India Gate|Lodhi|Akshardham|ISKCON|Birla Mandir|Bangla Sahib|Connaught|Janpath|Dilli Haat|Raj Ghat|Nizamuddin"],
  jaipur:     [26.91, 75.79, "jaipur",    ["hawaMahal", "amber", "jalMahal", "hawaMahalClose"], "Jaipur", "Jaipur|Amber Fort|Jal Mahal|Hawa Mahal|Jantar Mantar|Nahargarh|Patrika Gate|Johari|Bapu and Tripolia|Galta|block printing|Albert Hall"],
  pushkar:    [26.49, 74.55, "pushkar",   [], "Pushkar", "Pushkar"],
  ranakpur:   [25.12, 73.47, "udaipur",   [], "Ranakpur", "Ranakpur"],
  jodhpur:    [26.24, 73.02, "jodhpur",   ["mehrangarh", "blueCity", "jaswantThada"], "Jodhpur", "Jodhpur|Mehrangarh|Mandore|Blue City"],
  udaipur:    [24.58, 73.71, "udaipur",   ["udaipurLake", "udaipur"], "Udaipur", "Udaipur|Pichola"],
  bikaner:    [28.02, 73.31, "rajasthan", [], "Bikaner", "Bikaner|Junagarh"],
  jaisalmer:  [26.91, 70.91, "jaisalmer", ["jaisalmer", "haveli"], "Jaisalmer", "Jaisalmer|Sam dunes|dunes"],
  ranthambore:[26.02, 76.50, "forest",    ["ranthambore", "tigerPortrait"], "Ranthambore", "Ranthambore"],
  bharatpur:  [27.22, 77.49, "forest",    [], "Bharatpur", "Bharatpur"],
  corbett:    [29.53, 78.77, "forest",    ["corbettElephant", "tigerForest", "jungleSafari"], "Jim Corbett", "Corbett"],
  pench:      [21.75, 79.30, "forest",    [], "Pench", "Pench"],
  kanha:      [22.33, 80.61, "forest",    [], "Kanha", "Kanha"],
  bandhavgarh:[23.70, 81.02, "forest",    [], "Bandhavgarh", "Bandhavgarh"],
  khajuraho:  [24.85, 79.93, "temple",    ["khajuraho"], "Khajuraho", "Khajuraho"],
  varanasi:   [25.32, 82.99, "varanasi",  ["varanasi", "gangaAarti"], "Varanasi", "Varanasi|Ganga|Sarnath|Sankat Mochan|BHU|along the ghats"],
  amritsar:   [31.62, 74.88, "amritsar",  ["amritsar"], "Amritsar", "Amritsar|Golden Temple|Wagah"],
  mumbai:     [18.96, 72.82, "udaipur",   ["mumbai"], "Mumbai", "Mumbai"],
  kochi:      [9.97, 76.28, "kerala",     ["kochiNets"], "Kochi", "Kochi"],
  munnar:     [10.09, 77.06, "kerala",    ["munnarTea"], "Munnar", "Munnar|Eravikulam"],
  thekkady:   [9.60, 77.16, "kerala",     ["wildElephant"], "Thekkady", "Thekkady|Periyar"],
  kumarakom:  [9.62, 76.43, "kerala",     [], "Kumarakom", "Kumarakom"],
  alleppey:   [9.49, 76.33, "kerala",     ["kerala"], "Alleppey", "Alleppey|houseboat"],
  marari:     [9.60, 76.30, "kerala",     [], "Marari", "Marari|Cooking lunch"],
  kovalam:    [8.40, 76.98, "kerala",     [], "Kovalam", "Kovalam|at the beach"],
  trivandrum: [8.52, 76.94, "kerala",     [], "Trivandrum", "Trivandrum"],
  chennai:    [13.08, 80.27, "temple",    [], "Chennai", "Chennai"],
  tirupati:   [13.63, 79.42, "temple",    [], "Tirupati", "Tirupati|Tirumala"],
  mahabalipuram:[12.62, 80.19, "temple",  [], "Mahabalipuram", "Mahabalipuram|Kanchipuram"],
  pondicherry:[11.94, 79.81, "temple",    [], "Pondicherry", "Pondicherry"],
  chidambaram:[11.40, 79.69, "temple",    [], "Chidambaram", "Chidambaram|Kumbakonam"],
  thanjavur:  [10.79, 79.14, "temple",    [], "Thanjavur", "Thanjavur|Darasuram"],
  trichy:     [10.80, 78.69, "temple",    [], "Trichy", "Trichy|Srirangam"],
  madurai:    [9.92, 78.12, "temple",     ["maduraiTemple"], "Madurai", "Madurai"],
  rameswaram: [9.29, 79.31, "temple",     [], "Rameswaram", "Rameswaram"],
  kanyakumari:[8.08, 77.54, "temple",     [], "Kanyakumari", "Kanyakumari|Tiruchendur"],
  bangalore:  [12.97, 77.59, "forest",    [], "Bangalore", "Bangalore"],
  mysore:     [12.30, 76.64, "temple",    ["mysorePalace"], "Mysore", "Mysore"],
  nagarhole:  [12.03, 76.12, "forest",    [], "Nagarhole", "Nagarhole"],
  bandipur:   [11.66, 76.63, "forest",    [], "Bandipur", "Bandipur"],
  coorg:      [12.42, 75.74, "kerala",    [], "Coorg", "Coorg"],
  ooty:       [11.41, 76.70, "kerala",    [], "Ooty", "Ooty"],
  coimbatore: [11.02, 76.96, "kerala",    [], "Coimbatore", "Coimbatore"]
};

/* A phrase that names one exact sight we have a photo of */
const SIGHTS = [
  [/sunrise[^.]*taj|taj[^.]*(sunrise|first light)/i, "tajSunrise"], [/baby taj|itimad/i, "babyTaj"], [/mehtab bagh/i, "mehtabBagh"],
  [/taj mahal/i, "tajGarden"], [/agra fort/i, "agraFort"], [/marble inlay/i, "marbleInlay"], [/fatehpur sikri/i, "fatehpurSikri"],
  [/amber fort/i, "amber"], [/jal mahal/i, "jalMahal"], [/hawa mahal/i, "hawaMahal"],
  [/qutub/i, "qutub"], [/humayun/i, "humayun"], [/lotus temple/i, "lotusTemple"], [/red fort/i, "redFort"], [/india gate/i, "indiaGate"],
  [/mehrangarh/i, "mehrangarh"], [/blue city/i, "blueCity"], [/pichola/i, "udaipurLake"], [/golden temple/i, "amritsar"],
  [/aarti/i, "gangaAarti"], [/ghats|on the ganga|on the river|sunrise boat/i, "varanasi"], [/houseboat/i, "kerala"], [/prem mandir/i, "premMandir"]
];

/* What each photograph really shows. Printed under the picture, so a photo is
   never mistaken for a place we have no picture of. */
const SHOWS = {
  taj: "Taj Mahal, Agra", tajPool: "Taj Mahal, Agra", tajSunrise: "Taj Mahal at sunrise, Agra", tajGarden: "Taj Mahal, Agra",
  mughalDetail: "Marble work on the Taj Mahal, Agra", agraFort: "Agra Fort", agraFortPalace: "Agra Fort", jaliScreen: "Agra Fort", babyTaj: "Baby Taj, Agra",
  mehtabBagh: "Mehtab Bagh, Agra", marbleInlay: "Marble inlay, Agra", fatehpurSikri: "Fatehpur Sikri", fatehpurRuins: "Fatehpur Sikri", premMandir: "Prem Mandir, Vrindavan",
  indiaGate: "India Gate, Delhi", humayun: "Humayun's Tomb, Delhi", qutub: "Qutub Minar, Delhi", redFort: "Red Fort, Delhi", lotusTemple: "Lotus Temple, Delhi", lotusNight: "Lotus Temple, Delhi",
  hawaMahal: "Hawa Mahal, Jaipur", hawaMahalClose: "Hawa Mahal, Jaipur", amber: "Amber Fort, Jaipur", jalMahal: "Jal Mahal, Jaipur",
  mehrangarh: "Mehrangarh Fort, Jodhpur", blueCity: "The Blue City, Jodhpur", jaswantThada: "Jaswant Thada, Jodhpur", umaidBhawan: "Umaid Bhawan, Jodhpur",
  udaipurLake: "Lake Pichola, Udaipur", udaipur: "City Palace, Udaipur", jaisalmerCity: "Jaisalmer", jaisalmer: "Jaisalmer Fort", haveli: "Carved sandstone, Rajasthan",
  ranthambore: "Tiger, Ranthambore", tigerPortrait: "Tiger, India", tigerForest: "Tiger in the forest, India", tigerGrass: "Tiger in dry grass, India", jungleSafari: "Forest track, India", leopard: "Leopard, India",
  corbettElephant: "Wild elephant, India", wildElephant: "Wild elephant, South India", khajuraho: "Khajuraho temples", varanasi: "The ghats, Varanasi", gangaAarti: "Ganga aarti, Varanasi", amritsar: "Golden Temple, Amritsar",
  mumbai: "Gateway of India, Mumbai", kochiNets: "Fishing nets, Kochi", munnarTea: "Tea hills, Munnar", kerala: "Kerala houseboat", maduraiTemple: "Meenakshi Temple, Madurai", mysorePalace: "Mysore Palace",
  craftsShop: "Handmade rugs", chittorgarh: "Hill fort, Rajasthan", sikandra: "Sikandra, Agra"
};
/* No photo of the place itself: borrow one from the same region (and say what it is) */
const REGION = { forest: ["tigerGrass", "jungleSafari", "leopard", "tigerForest"], rajasthan: ["haveli"], pushkar: ["haveli"], udaipur: ["haveli"],
  kerala: ["munnarTea", "kerala"], temple: ["maduraiTemple"] };

/* Destinations offered in the Explore Finder */
const FINDER = [
  ["delhi", "Delhi", "humayun"], ["agra", "Agra", "taj"], ["jaipur", "Jaipur", "hawaMahalClose"], ["ranthambore", "Ranthambore", "ranthambore"],
  ["pushkar", "Pushkar", ""], ["jodhpur", "Jodhpur", "mehrangarh"], ["jaisalmer", "Jaisalmer", "jaisalmer"], ["udaipur", "Udaipur", "udaipurLake"],
  ["varanasi", "Varanasi", "varanasi"], ["amritsar", "Amritsar", "amritsar"], ["kerala", "Kerala", "kerala"]
];
/* These two files carry another website's watermark (Vecteezy, SantaBanta), so the
   pages show a clean photo of the same city instead. Replace the files with licensed
   ones and empty this list to bring them back. */
const SWAP = { "jaisalmer-city": "jaisalmer", "umaid-bhawan": "mehrangarh" };
const shown = base => base.replace(/[^/]+$/, n => SWAP[n] || n);

/* Neighbouring tours should not share a colour: these take another from the family */
const TOUR_WORLD = {
  "taj-mahal-sunrise-tour-from-delhi": "pushkar", "taj-mahal-tour-by-gatimaan-express": "varanasi", "taj-mahal-luxury-car-tour-from-delhi": "delhi",
  "2-days-taj-mahal-overnight-tour": "jodhpur", "delhi-and-agra-2-day-private-tour": "jaipur", "taj-mahal-sunrise-and-old-delhi-tour": "rajasthan",
  "taj-mahal-sunrise-with-elephant-conservation": "forest", "same-day-agra-tour-from-jaipur": "jaipur", "mathura-vrindavan-day-tour-from-agra": "amritsar",
  "evening-delhi-city-tour": "varanasi", "delhi-temples-and-spiritual-sites-tour": "amritsar", "private-delhi-shopping-tour": "pushkar", "delhi-luxury-tour-2-days": "forest",
  "old-delhi-food-tasting-tour": "temple", "old-delhi-heritage-tour-by-rickshaw": "jaipur", "new-delhi-sunrise-city-tour": "agra", "new-delhi-luxury-car-tour": "udaipur",
  "jaipur-shopping-tour": "pushkar", "jaipur-day-tour-by-superfast-train": "udaipur", "jaipur-private-sightseeing-tour": "agra", "2-days-jaipur-tour-from-delhi": "temple", "2-days-taj-mahal-and-jaipur-tour": "agra",
  "2-days-golden-triangle-tour": "jaipur", "4-days-golden-triangle-classic-tour": "temple", "5-days-golden-triangle-discovery-tour": "delhi", "6-days-golden-triangle-heritage-tour": "forest",
  "varanasi-2-days-spiritual-tour": "amritsar", "3-days-varanasi-tour-from-delhi": "jodhpur", "5-days-kerala-tour": "udaipur", "7-days-kerala-backwaters-tour": "varanasi",
  "14-days-rajasthan-tour-with-mumbai": "udaipur", "12-days-rajasthan-heritage-wildlife-tour": "forest", "15-days-royal-rajasthan-wildlife-camel-safari": "jaisalmer",
  "11-days-golden-triangle-with-jim-corbett": "triangle", "16-days-india-wildlife-tour": "temple"
};
const KERALA = new Set(["kochi", "munnar", "thekkady", "kumarakom", "alleppey", "marari", "kovalam", "trivandrum"]);

const keys = Object.keys(P);
const rx = {}; keys.forEach(k => { rx[k] = new RegExp("(?:" + P[k][5] + ")", "i"); });
function mentions(s) {
  const out = [];
  keys.forEach(k => { const m = rx[k].exec(s); if (m) out.push([m.index, k, m[0].length]); });
  return out.sort((a, b) => a[0] - b[0] || b[2] - a[2]).map(x => x[1]);
}
/* "Jaipur to Bikaner" belongs to Bikaner; everything else to the first place named */
function placeOf(title) {
  const m = /^(?:(?:[\w']+ ){1,2}|the \w+ (?:drive|road) |to |up |down |back |fly |onto )to ([A-Z].+)/i.exec(title) || /^To ([A-Z].+)/.exec(title);
  if (m && !/sunrise|and on to/i.test(title)) { const a = mentions(m[1]); if (a.length) return a[0]; }
  return mentions(title)[0] || null;
}
function hourOf(time, title) {
  const s = time + " " + title;
  let m = /(\d{1,2})(?::(\d\d))?\s*(AM|PM)/i.exec(time);
  if (m) return (+m[1] % 12) + (+(m[2] || 0)) / 60 + (/pm/i.test(m[3]) ? 12 : 0);
  if (/sunrise|first light/i.test(s)) return 5.8;
  if (/after dark/i.test(s)) return 20;
  if (/sunset|dunes|aarti|evening/i.test(s)) return 18;
  if (/late afternoon/i.test(s)) return 16.5;
  if (/afternoon/i.test(s)) return 15;
  if (/late morning/i.test(s)) return 11;
  if (/midday/i.test(s)) return 12;
  if (/morning/i.test(s)) return 9;
  if (/arrive/i.test(s)) return 14;
  if (/departure|depart|back to|fly out/i.test(s)) return 16;
  return 11;
}

module.exports = function journeys(TOURS, IMG) {
  const imgKey = path => Object.keys(IMG).find(k => IMG[k] === path);
  const out = {};
  for (const t of TOURS) {
    const routeCities = mentions(t.route.split(" · ").join(" | "));
    const ordered = [...new Set(t.route.split(" · ").map(r => mentions(r)[0]).filter(Boolean))];
    const home = ordered[0] || mentions(t.title)[0] || "delhi";
    let last = home;
    const days = t.itinerary.map((d, i) => {
      let c = placeOf(d.title);
      if (!c) c = /^(pickup|leave)/i.test(d.title) ? home : /lunch|breakfast|hotel|station|drop|free|shopping|option|market|street|departure|temples|safari/i.test(d.title) ? last : (mentions(d.text)[0] || last);
      if (ordered.length === 1 && t.days <= 2 && !["delhi"].includes(home)) c = home;            /* one-city tours stay in their city */
      last = c;
      return { time: d.time, title: d.title, c, text: d.text, h: hourOf(d.time, d.title) };
    });
    /* photos, first pass: a sight named in the day's title. Second pass: fill the
       rest from the city's own set (or its region), avoiding the days either side. */
    const fits = (d, k) => P[d.c][3].concat("tajSunrise", "marbleInlay", "fatehpurSikri").includes(k);
    days.forEach(d => {
      if (/shopping|bazaar|market|haat|weaver/i.test(d.title) && !days.some(x => x.img === "craftsShop")) { d.img = "craftsShop"; return; }
      d.img = (SIGHTS.find(([r, k]) => r.test(d.title) && fits(d, k)) || [])[1];
    });
    days.forEach((d, i) => {
      if (d.img) return;
      const near = [i - 2, i - 1, i + 1].map(n => (days[n] || {}).img), all = days.map(x => x.img);
      const pool = P[d.c][3].length ? P[d.c][3] : REGION[P[d.c][2]] || [imgKey(t.img)];
      const text = (SIGHTS.find(([r, k]) => r.test(d.text) && P[d.c][3].includes(k) && !all.includes(k)) || [])[1];
      d.img = text || pool.find(k => !all.includes(k)) || pool.find(k => !near.includes(k)) || pool.find(k => k !== near[1]) || pool[0];
    });
    days.forEach(d => { delete d.text; });
    const stops = days.reduce((a, d) => (a[a.length - 1] === d.c ? a : a.concat(d.c)), []);
    /* finder destinations: what the tour says it covers (route and title), never guesses from passing text */
    const named = new Set(mentions(t.route + " | " + t.title).concat(ordered));
    if (["taj-mahal", "same-day"].includes(t.cat) && /delhi/i.test(t.title + t.route)) named.add("delhi");
    const dests = FINDER.map(f => f[0]).filter(k => k === "kerala" ? [...named].some(n => KERALA.has(n)) || /kerala/i.test(t.route + t.title) : named.has(k));
    const world = TOUR_WORLD[t.slug] ? TOUR_WORLD[t.slug] : t.cat === "golden-triangle" ? (() => { const extra = ordered.filter(c => !["delhi", "agra", "jaipur"].includes(c)); return extra.length ? P[extra[extra.length - 1]][2] : "triangle"; })()
      : t.cat === "rajasthan" ? (/ranthambore-safari/.test(t.slug) ? "forest" : "rajasthan")
      : t.cat === "wildlife" ? "forest" : t.cat === "south-india" ? (/temple/.test(t.slug) ? "temple" : /wildlife/.test(t.slug) ? "forest" : "kerala")
      : t.cat === "delhi" ? "delhi" : t.cat === "jaipur" ? "jaipur" : t.cat === "varanasi" ? "varanasi" : "agra";
    /* film scenes: one per day, joined up only when there are more than ten */
    let sc = days.map((d, i) => ({ a: i, b: i }));
    while (sc.length > 10) {
      let best = 0, score = 1e9;
      for (let i = 0; i < sc.length - 1; i++) {
        const s = (days[sc[i].b].c === days[sc[i + 1].a].c ? 0 : 10) + (sc[i + 1].b - sc[i].a) * 3 + (/depart|free|arrive|drop|lunch/i.test(days[sc[i + 1].a].title) ? -2 : 0) + (sc[i].a === 0 ? 1 : 0);
        if (s < score) { score = s; best = i; }
      }
      sc.splice(best, 2, { a: sc[best].a, b: sc[best + 1].b });
    }
    out[t.slug] = { days, stops, dests, world, scenes: sc, ordered: ordered.length ? ordered : [home] };
  }
  return out;
};
Object.assign(module.exports, { WORLDS, P, FINDER, SHOWS, shown });

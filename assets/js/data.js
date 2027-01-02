/* ==========================================================================
   Tajview Holidays — site content
   Everything editable lives here. Add a tour by copying one object in TOURS.
   ========================================================================== */

/* Photographs, served as WebP in two widths (800w for cards, 1600w for banners).
   Each entry is a BASE path — main.js appends "-800.webp" / "-1600.webp" and
   builds a srcset, so the browser downloads only the size it needs.

   The vector scenes in assets/img/ are kept as a fallback: if a photo ever
   fails to load, the illustration takes its place instead of a broken icon. */
const IMG = {
  taj:           "assets/img/photos/taj-pool",
  tajPool:       "assets/img/photos/taj-pool",
  tajSunrise:    "assets/img/photos/taj-sunrise",
  tajGarden:     "assets/img/photos/taj-garden",
  sikandra:      "assets/img/photos/sikandra",
  fatehpurSikri: "assets/img/photos/fatehpur-sikri",
  mehtabBagh:    "assets/img/photos/mehtab-bagh",
  indiaGate:     "assets/img/photos/india-gate",
  humayun:       "assets/img/photos/humayun-tomb",
  qutub:         "assets/img/photos/qutub-minar",
  redFort:       "assets/img/photos/red-fort",
  hawaMahal:     "assets/img/photos/hawa-mahal",
  amber:         "assets/img/photos/amber-fort",
  jalMahal:      "assets/img/photos/jal-mahal",
  mehrangarh:    "assets/img/photos/mehrangarh",
  blueCity:      "assets/img/photos/blue-city",
  udaipur:       "assets/img/photos/udaipur",
  jaisalmer:     "assets/img/photos/jaisalmer",
  haveli:        "assets/img/photos/haveli",
  chittorgarh:   "assets/img/photos/chittorgarh",
  marbleInlay:   "assets/img/photos/marble-inlay",
  mughalDetail:  "assets/img/photos/mughal-detail",
  office:        "assets/img/photos/office",

  agraFort:      "assets/img/photos/agra-fort-gate",
  agraFortPalace:"assets/img/photos/agra-fort-palace",
  jaliScreen:    "assets/img/photos/jali-screen",
  babyTaj:       "assets/img/photos/baby-taj",
  babyTajGarden: "assets/img/photos/baby-taj-garden",
  fatehpurRuins: "assets/img/photos/fatehpur-ruins",
  lotusTemple:   "assets/img/photos/lotus-temple",
  lotusNight:    "assets/img/photos/lotus-night",
  craftsShop:    "assets/img/photos/crafts-shop",
  umaidBhawan:   "assets/img/photos/umaid-bhawan",
  jaswantThada:  "assets/img/photos/jaswant-thada",
  udaipurLake:   "assets/img/photos/udaipur-lake",
  jaisalmerCity: "assets/img/photos/jaisalmer-city",
  hawaMahalClose:"assets/img/photos/hawa-mahal-close",
  privateCar:    "assets/img/photos/private-car",

  /* Free-licence photos from Unsplash (unsplash.com/license), Oct 2026 */
  varanasi:      "assets/img/photos/varanasi-ghats",
  gangaAarti:    "assets/img/photos/ganga-aarti",
  amritsar:      "assets/img/photos/golden-temple",
  kerala:        "assets/img/photos/kerala-houseboat",
  munnarTea:     "assets/img/photos/munnar-tea",
  kochiNets:     "assets/img/photos/kochi-fishing-nets",
  maduraiTemple: "assets/img/photos/madurai-temple",
  mysorePalace:  "assets/img/photos/mysore-palace",
  ranthambore:   "assets/img/photos/tiger-ranthambore",
  wildElephant:  "assets/img/photos/wild-elephant",
  mumbai:        "assets/img/photos/gateway-of-india",
  tigerGrass:    "assets/img/photos/tiger-dry-grass",
  tigerForest:   "assets/img/photos/tiger-forest",
  tigerPortrait: "assets/img/photos/tiger-portrait",
  jungleSafari:  "assets/img/photos/jungle-safari",
  leopard:       "assets/img/photos/leopard",
  corbettElephant: "assets/img/photos/corbett-elephant",
  khajuraho:     "assets/img/photos/khajuraho",
  premMandir:    "assets/img/photos/prem-mandir"
};

const SITE = {
  name: "Tajview Holidays",
  tagline: "Premium private tours",
  phone: "+91 84395 55163",
  phoneRaw: "+918439555163",
  whatsapp: "918439555163",
  email: "info@tajviewholidays.com",
  city: "Agra, Uttar Pradesh, India",
  since: 2000,
  currency: "\u20B9",

  /* Paste your real profile URLs here and the review buttons appear on the
     home page. Leave a line empty and that button stays hidden. */
  googleReviewUrl: "https://share.google/lE5Lg66ijk17TJlUF",
  tripadvisorUrl: "https://www.tripadvisor.com/Attraction_Review-g304551-d34554090-Reviews-Tajview_Holidays-New_Delhi_National_Capital_Territory_of_Delhi.html",

  /* Where the enquiry form delivers. Web3Forms emails each submission to the
     address that owns this key. Without it the form falls back to WhatsApp,
     which loses the enquiry whenever a popup blocker stops the window. */
  web3formsKey: "2bee567a-626f-43b4-83c6-0bcc6540cda9",
  /* Paste these when the client has them — tools/build.js adds them to every page */
  googleVerification: "",   // Google Search Console "HTML tag" code
  bingVerification: "",     // Bing Webmaster Tools code
  ga4Id: "",                // Google Analytics 4 measurement ID, e.g. "G-XXXXXXX"

  /* Measurement. Every line is blank until you paste a real id: a blank one
     means that tag is simply not written into the pages. Never guess these —
     a wrong id reports into somebody else's account and looks like silence. */
  clarityId: "102h84b2hqm",  // Microsoft Clarity project id, from clarity.microsoft.com
  adsId: "",                // Google Ads tag, looks like "AW-1234567890"
  adsConversionLabel: "",   // the label half of the Ads conversion, e.g. "AbC-D_efGh"
  metaPixelId: ""           // Meta (Facebook) Pixel id, digits only
};

/* How guests can pay. Edit freely — this drives the contact page. */
const PAYMENT = {
  methods: [
    ["Bank transfer", "NEFT, IMPS or RTGS to our Indian account. Details come with your invoice."],
    ["UPI", "For guests with an Indian bank account. Scan and pay, no fee."],
    ["Cash on arrival", "Indian rupees, paid to your guide or at the office. Most day tours are settled this way."],
    ["Card", "Visa and Mastercard accepted at the Agra office."],
    ["International transfer", "SWIFT transfer for guests paying from abroad. The bank's fee is charged by your bank, not by us."]
  ],
  note: "Day tours are usually paid in full on the day. Multi-day tours take a deposit at confirmation and the balance at or before the start. We tell you the split in writing before you pay anything, and we never ask for the full cost of a long tour up front."
};

/* Builds a prefilled WhatsApp link so every enquiry arrives with context. */
function waLink(message) {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(message);
}

const PARTNERS = [
  { name: "Tripadvisor",   logo: "assets/img/partners/tripadvisor.webp" },
  { name: "GetYourGuide",  logo: "assets/img/partners/getyourguide.webp" },
  { name: "Viator",        logo: "assets/img/partners/viator.webp" },
  { name: "Expedia",       logo: "assets/img/partners/expedia.webp" },
  { name: "Lonely Planet", logo: "assets/img/partners/lonely-planet.webp" },
  { name: "TourRadar",     logo: "assets/img/partners/tourradar.webp" }
];

const COLLECTIONS = [
  { title: "Taj Mahal tour packages", note: "Sunrise, day and overnight", img: IMG.taj,        cat: "taj-mahal" },
  { title: "Same day tour packages", note: "Back to Delhi by night",     img: IMG.sikandra,   cat: "same-day" },
  { title: "Golden Triangle tour packages", note: "Delhi, Agra and Jaipur",     img: IMG.amber,      cat: "golden-triangle" },
  { title: "New Delhi tour packages", note: "Old city to New Delhi",      img: IMG.indiaGate,  cat: "delhi" },
  { title: "Jaipur tour packages", note: "Forts, palaces, bazaars",    img: IMG.hawaMahal,  cat: "jaipur" },
  { title: "Rajasthan tour packages", note: "Desert cities and havelis",  img: IMG.mehrangarh, cat: "rajasthan" },
  { title: "South India tour packages", note: "Temples, backwaters, tea hills", img: IMG.kerala, cat: "south-india" },
  { title: "Wildlife tour packages", note: "Tigers, leopards and jungle safaris", img: IMG.leopard, cat: "wildlife" }
];

const CITIES = [
  { name: "Agra",      img: IMG.tajGarden },
  { name: "New Delhi", img: IMG.humayun },
  { name: "Jaipur",    img: IMG.hawaMahal },
  { name: "Jodhpur",   img: IMG.blueCity },
  { name: "Udaipur",   img: IMG.udaipur },
  { name: "Jaisalmer", img: IMG.jaisalmer }
];

const HOME_FAQS = [
  ["Are your tours really private?", "Yes, every one. The car carries your party and nobody else, and the departure time is whatever you choose. We do not run shared coaches at all."],
  ["Do I pay a deposit to get an itinerary?", "No. You get a written day-by-day plan with named hotels and a fixed price before any money changes hands. If it is not right, we rework it."],
  ["Will the driver stop at shops for commission?", "No. That practice is why most people distrust Indian tour operators, and we do not take a cut from any shop. If you want to shop, say so and we take you somewhere good."],
  ["What is the best time of year to visit?", "October to March is the comfortable season. December and January bring morning fog around Delhi and Agra. April to June is hot, which makes sunrise starts essential rather than optional."],
  ["Is the Taj Mahal closed on any day?", "Yes, every Friday. We plan itineraries around it, and if your dates are fixed we will tell you before you book rather than after."],
  ["Can you handle dietary needs and mobility limits?", "Usually, with notice. Tell us at the enquiry stage — most things can be arranged in advance and very few can be fixed on the day."],
  ["How much does a same day Agra tour from Delhi cost?", "Our private same day Agra tour by car starts from ₹7,900 per person, including the car, driver, a licensed guide, tolls and parking. The Gatimaan Express train tour starts from ₹11,500. Every quote is fixed before you pay."],
  ["Do you offer Agra local sightseeing if we are already in Agra?", "Yes. Our Agra local sightseeing tour picks you up from any Agra hotel or railway station and covers the Taj Mahal, Agra Fort, the Baby Taj and sunset at Mehtab Bagh with a licensed guide."],
  ["What happens if a flight is delayed?", "Tell us and we reshape the day. The driver and guide are ours, not a subcontracted agency, so changing the plan is a phone call rather than a renegotiation."]
];

const REVIEWS = [
  /* Real Google reviews, copied as written. Names are the reviewers' own and
     each one can be checked against SITE.googleReviewUrl, which is the point:
     a quote nobody can verify is worth nothing. Two reviews on the Google
     listing are left out here deliberately — one from the owner and one from a
     member of staff — because presenting those as guest testimonials would be
     exactly the invention this list exists to avoid. Text is verbatim; where
     Google truncated a review with "More" the quote simply ends earlier, and a
     square bracket marks the one place a reviewer's autocorrect changed our
     name. Never add an entry that did not come from a real guest. */
  { name: "Anurag Rajpoot", from: "Google review",
    text: "This was an Awesome tour 100/10 service! Our driver Brijkishor took really good care of us, always turned up on time for pick ups! All the tour guides were knowledgeable friendly and helpful with recommendations in every city." },
  { name: "Narendra Singh", from: "Google review",
    text: "We had an outstanding experience with Tajview holidays company. Enjoyed and appreciated organized tour golden triangle tour. A very special thanks to our best driver in India Vishnu who made our best trip with driver." },
  { name: "Vicki Walker", from: "Google review",
    text: "[Tajview] holidays have been exceptionally professional and friendly assist me with planning my travels for the golden triangle. I would recommend them if you are looking for someone who can put together a great package. They also provided me with lots of recommendations and and options. So helpful and friendly also." },
  { name: "Khushi Thakur", from: "Google review",
    text: "Our experience with this Tajview holidays travel company was absolutely outstanding! From the very first inquiry to the final drop-off, everything was perfectly organized and executed." },
  { name: "Vanshika Tiwari", from: "Google review",
    text: "We had a wonderful experience with Tajview Holidays Everything was planned and organised so beautifully, making our entire trip smooth comfortable and memorable From the arrangements to the overall coordination, everything was well managed" },
  { name: "Akash Sagoriya", from: "Google review",
    text: "We booked the agra city tour viator .the tour was well organized and the communication very well jahid was our tour guide and was very friendly and was informative of the history side of taj mahal would recommend to any one going to India for tourism" },
  { name: "Mohit Dubey", from: "Google review",
    text: "We had a fantastic guided tour, feeling privileged and well-cared throughout our trip. Our guide, Mr.Danish, was knowledgeable and ensured to take us in the priority check-in lines." },
  { name: "Rashid Qureshi", from: "Google review",
    text: "It was a great experience from start to finish. Both the driver and guide were very friendly and perfectly knowledgeable about the job." }
];



/* ------------------------------------------------- browse by trip length -- */
const DURATION_PAGES = {
  "1-2": {
    file: "1-2-days-tour-packages.html", title: "1 to 2 days tour packages", min: 1, max: 2,
    lead: "Short tours — 1 to 2 days",
    intro: "Day tours and overnight trips from Delhi, Agra and Jaipur. Built for layovers, business trips with a spare day, and anyone adding India to a longer route.",
    note: "A single day is enough for the Taj Mahal and Agra Fort if you leave Delhi early. Two days lets you add a second city without rushing either."
  },
  "3-5": {
    file: "3-5-days-tour-packages.html", title: "3 to 5 days tour packages", min: 3, max: 5,
    lead: "Short breaks — 3 to 5 days",
    intro: "The Golden Triangle at its most popular lengths. Delhi, Agra and Jaipur with enough time for the monuments, the markets and a meal that is not eaten in the car.",
    note: "Three days covers the headline sights. Five is where the trip stops feeling like a checklist."
  },
  "6-10": {
    file: "6-10-days-tour-packages.html", title: "6 to 10 days tour packages", min: 6, max: 10,
    lead: "Full journeys — 6 to 10 days",
    intro: "The Golden Triangle with an extension — Ranthambore for tigers, Udaipur for lakes, Pushkar and Jodhpur for the desert edge. Two nights in most cities.",
    note: "Around a week is where India stops being a tour and starts being a trip. Each city gets a full day instead of a morning."
  },
  "11-15": {
    file: "11-15-days-tour-packages.html", title: "11 to 15 days tour packages", min: 11, max: 15,
    lead: "Grand tours — 11 to 15 days",
    intro: "The full Rajasthan circuit. Desert cities, tiger country, lake palaces and the Taj Mahal, with heritage hotels and a car that stays with you throughout.",
    note: "Twelve to thirteen days is what the complete circuit needs. Shorter versions work by dropping cities, not by driving faster."
  }
};

/* ---------------------------------------- package terms and landing pages -- */
/* Shown on every collection page, so the promise is identical everywhere. */
const PACKAGE_TERMS = {
  included: ["Private AC car, or train tickets where the tour uses one", "Hotel pickup and drop",
             "Monument tickets booked ahead", "Ministry-approved local guide", "Guided monument tour",
             "Bottled water", "Free cancellation up to 24 hours before travel"],
  excluded: ["Tips and gratuities", "Personal expenses"]
};

const COLLECTION_PAGES = {
  "taj-mahal": {
    file: "taj-mahal-tour-packages.html",
    also: ["taj-mahal-tour-by-gatimaan-express", "taj-mahal-sunrise-with-elephant-conservation", "same-day-agra-tour-from-jaipur"],
    order: ["taj-mahal-day-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express", "taj-mahal-sunrise-tour-from-delhi",
            "taj-mahal-sunrise-with-elephant-conservation", "taj-mahal-luxury-car-tour-from-delhi", "taj-mahal-sunrise-and-old-delhi-tour",
            "same-day-agra-tour-from-jaipur"],
    title: "Taj Mahal tour packages",
    lead: "Taj Mahal private tour packages",
    intro: "Taj Mahal tours from Delhi, run by a team based in Agra. Same-day tours by car, Gatimaan Express train tours, sunrise visits, private guided days and overnight stays — one for every kind of schedule.",
    note: "A day tour from Delhi is the practical choice when time is short. The drive on the Yamuna Expressway takes three to four hours each way, which leaves enough of the day for the Taj Mahal and Agra Fort before the return.",
    faqs: [
      ["What is included in a Taj Mahal tour package?", "Private air-conditioned transport, an English-speaking guide, hotel pickup and the sightseeing itself. Monument tickets, meals and hotels depend on the package and are listed before you book."],
      ["Can I customize the itinerary?", "Yes. Travel dates, interests, pace, hotel location and any special requirements all shape the plan."],
      ["When is the best time to visit the Taj Mahal?", "October to March is cooler and more comfortable. Early morning visits are popular for thinner crowds and softer light."],
      ["Do you run same-day tours from Delhi?", "Yes, by private AC car and by Gatimaan Express train, both with pickup and return arranged."],
      ["How do I book?", "Send your date, number of guests and preferred tour. We confirm availability, inclusions and the total price before you pay anything."],
      ["Is the Taj Mahal open on Friday?", "No. The Taj Mahal is closed to visitors every Friday, so we plan Taj tours for any other day of the week and can fill a Friday with Agra Fort, Fatehpur Sikri or Mehtab Bagh instead."],
      ["Which gate of the Taj Mahal is best to enter from?", "The East Gate usually has the shortest queues and is closest to most of the better hotels, so we use it on most tours. The West Gate is the busiest because it serves the city side and the tour coaches."],
      ["How much time do I need at the Taj Mahal?", "Two to three hours is comfortable for the gardens, the main mausoleum, the mosque and the riverside terrace. With an early start you still have plenty of the day left for Agra Fort and lunch."],
      ["Can I see the Taj Mahal at night?", "Yes, on five nights around each full moon, but not on Fridays or during Ramzan. Tickets are limited and sold a day in advance, and you view the Taj from a distance in a timed half-hour slot."]
    ]
  },
  "same-day": {
    file: "same-day-tour-packages.html",
    also: ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-luxury-car-tour-from-delhi",
           "jaipur-day-tour-from-delhi-by-car", "taj-mahal-sunrise-and-old-delhi-tour",
           "agra-local-sightseeing-tour"],
    order: ["taj-mahal-day-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express", "taj-mahal-sunrise-tour-from-delhi",
            "taj-mahal-sunrise-with-elephant-conservation", "jaipur-day-tour-from-delhi-by-car", "taj-mahal-luxury-car-tour-from-delhi",
            "taj-mahal-sunrise-and-old-delhi-tour", "same-day-agra-tour-from-jaipur", "agra-local-sightseeing-tour",
            "mathura-vrindavan-day-tour-from-agra"],
    title: "Same day tour packages",
    lead: "Same day Agra and Taj Mahal tour packages",
    intro: "For travellers who want to see more in less time. Taj Mahal tours from Delhi, Old and New Delhi sightseeing, and Jaipur day tours — private cars, local guides, flexible timings.",
    note: "Every tour here starts and finishes on the same day, so you keep your hotel room and your onward plans.",
    faqs: [
      ["Which same-day tours do you run from Delhi?", "The Taj Mahal day tour, the Taj Mahal sunrise tour, the Gatimaan Express train tour and the Jaipur day tour."],
      ["Can I see the Taj Mahal and be back in Delhi the same day?", "Yes. The day tour covers the Taj Mahal, Agra Fort and the other highlights, and returns to Delhi the same evening."],
      ["Are same-day tours private?", "Yes — a private AC car, a professional driver and a local guide. You are never added to a group."],
      ["Is a luxury car available?", "Yes. The Taj Mahal luxury car tour runs the same route with a premium vehicle and a 5-star lunch."],
      ["How long does a same-day tour take?", "Usually the full day, 12 to 14 hours door to door depending on the destination and traffic."],
      ["Is the car or the train better for a Taj Mahal day trip?", "The Gatimaan Express is quicker, leaving Hazrat Nizamuddin at 8:10 am and reaching Agra in about 100 minutes. The private car is more flexible, with door-to-door pickup and the Yamuna Expressway drive taking about three to three and a half hours."],
      ["Can I do a Taj Mahal day trip from Delhi on a Friday?", "Not to the Taj itself, because it is closed every Friday and the Gatimaan Express does not run that day. On a Friday we suggest the Delhi city tour or the Jaipur day tour instead."],
      ["What time does the Taj Mahal sunrise tour leave Delhi?", "It leaves in the very early hours, usually around 3 am, so you reach the gate before it opens at sunrise. You get the softest light and the thinnest crowds of the day in return."],
      ["Can you pick me up from Gurgaon, Noida or the airport?", "Yes. Pickup and drop can be from any hotel or address in Delhi, Gurgaon or Noida, or from the airport, and we confirm the timing with you before the day."]
    ]
  },
  "golden-triangle": {
    file: "golden-triangle-tour-packages.html",
    title: "Golden Triangle tour packages",
    lead: "Golden Triangle private tour packages",
    intro: "Delhi, Agra and Jaipur, from a three-day run to a ten-day route that adds Ranthambore, Pushkar, Jodhpur or Udaipur. Private car, licensed guides in each city, hotels chosen with you.",
    note: "Three days covers the headline sights. Five to seven is where the route stops feeling rushed — each city gets a full day rather than a morning.",
    faqs: [
      ["Which cities does the Golden Triangle cover?", "Delhi, Agra and Jaipur — Mughal monuments, the Taj Mahal and Rajasthan's royal architecture in one loop."],
      ["How many days are ideal?", "Five to seven days lets you see all three cities without spending the trip in the car."],
      ["Can the tour be private?", "Every Golden Triangle tour here is private: your own AC car, driver and local guides."],
      ["Is the Taj Mahal included?", "Yes, on every version of the route, along with Agra Fort."],
      ["Can I change the itinerary?", "Yes. Dates, number of days, hotel category and which attractions to keep or drop are all adjustable."],
      ["What is the best way to travel between the three cities?", "A private car. It gives you the transfers plus the freedom to stop at Fatehpur Sikri or Chand Baori on the way."],
      ["Which order is best for the Golden Triangle?", "Most routes run Delhi, Agra, Jaipur and back to Delhi, which keeps every drive to around four to five hours and puts Fatehpur Sikri on the road between Agra and Jaipur. The order can be reversed if your dates fall on a Friday in Agra, when the Taj Mahal is closed."],
      ["Can the Golden Triangle tour start in Agra?", "Yes. Since we are based in Agra, starting here is easy: we can collect you from an Agra hotel or station, go on to Jaipur and finish in Delhi for your flight."],
      ["What is the best time of year for a Golden Triangle tour?", "October to March, when the days are pleasant for sightseeing. April to June is very hot, and July to September brings monsoon rain, though the monuments stay open and the route is still very doable."]
    ]
  },
  "delhi": {
    file: "new-delhi-tour-packages.html",
    title: "New Delhi tour packages",
    lead: "Old and New Delhi private tour packages",
    intro: "Delhi's historic landmarks, markets and monuments with a private car, a personal guide and a flexible itinerary — from the Red Fort and Jama Masjid in the old city to India Gate and Rashtrapati Bhavan in the new.",
    note: "Old Delhi works best in the morning, before the lanes fill. New Delhi's monuments are better in the afternoon light.",
    faqs: [
      ["What is included in a New Delhi tour package?", "Private air-conditioned transport, an English-speaking guide, hotel pickup and the sightseeing. Monument tickets and meals depend on the package and are listed before you book."],
      ["Do you run full-day city tours?", "Yes, both full-day and half-day private tours by AC car, with hotel pickup and drop."],
      ["When is the best time to visit Delhi?", "October to March. Early-morning starts are better for the major monuments."],
      ["Can I customize the itinerary?", "Yes — around your dates, interests, pace and hotel location."],
      ["What are the must-see places in Delhi in one day?", "Red Fort, Jama Masjid and a rickshaw ride through Chandni Chowk in the morning, then India Gate, Humayun's Tomb and Qutub Minar in the afternoon. Your guide adjusts the list to your pace and interests."],
      ["Is the Red Fort open every day?", "No, the Red Fort is closed on Mondays. On a Monday we view it from outside and spend more time at Humayun's Tomb, Qutub Minar and the other monuments that are open."],
      ["What should I wear for Jama Masjid and the temples?", "Clothes that cover shoulders and knees, and shoes that slip off easily, since footwear is removed at mosques, temples and gurdwaras. Robes are usually available at Jama Masjid if needed."],
      ["Can I do a Delhi tour during an airport layover?", "Yes, if you have around eight hours or more between flights and the right visa to leave the airport. We pick you up at arrivals, cover the highlights and have you back in good time for check-in."],
      ["Is Delhi safe for tourists?", "Yes, for travellers who take ordinary city precautions. With a private car and your own guide you avoid most hassles, and the guide steers you away from touts and commission shops."]
    ]
  },
  "jaipur": {
    file: "jaipur-tour-packages.html",
    title: "Jaipur tour packages",
    lead: "Jaipur private tour packages",
    intro: "Jaipur's forts, palaces and bazaars — as a day tour from Delhi, an overnight stay, or part of a longer Rajasthan route. Private car, licensed guide, timings that avoid the coach crowds.",
    note: "Amber Fort at opening time and Hawa Mahal at first light are the two timings that change how Jaipur feels.",
    faqs: [
      ["Can I visit Jaipur from Delhi in one day?", "Yes. The day tour covers the main attractions and returns to Delhi the same evening."],
      ["How long is the drive from Delhi to Jaipur?", "Four to five hours each way, depending on traffic."],
      ["What will I see on a Jaipur day tour?", "Amber Fort, City Palace, Hawa Mahal, Jantar Mantar and Jal Mahal, depending on how the day is arranged."],
      ["Is the tour private?", "Yes — a private AC car, a professional driver and a local guide."],
      ["Can I cancel the day before?", "Yes, cancellation is free up to 24 hours before the tour."],
      ["What is the best time of year to visit Jaipur?", "October to March is the most comfortable, with mild days and cool evenings. Summer afternoons get very hot, so tours then start early and break in the middle of the day."],
      ["Can I go from Agra to Jaipur by car?", "Yes, it is about four to five hours by road. Most tours stop at Fatehpur Sikri on the way, and the Chand Baori stepwell at Abhaneri can be added too."],
      ["How do you get up to Amber Fort?", "By jeep up the hill to the fort gate, which is quick and comfortable, or on foot for those who like a climb. Your guide meets you at the top and takes you through the palace courtyards."],
      ["Is one day enough for Jaipur?", "One day covers Amber Fort, City Palace, Hawa Mahal and Jantar Mantar. An overnight stay adds the bazaars, Nahargarh at sunset and a far less rushed pace."]
    ]
  },
  "varanasi": {
    file: "varanasi-tour-packages.html",
    title: "Varanasi tour packages",
    lead: "Varanasi private tour packages",
    intro: "The oldest living city in India, on the Ganga. Sunrise on the river, the evening aarti at Dashashwamedh, and Sarnath where the Buddha first taught — with a guide who can explain what you are watching.",
    note: "Varanasi works as a two-day stop or as an extension to the Golden Triangle. Either way the river at dawn is the reason to go.",
    faqs: [
      ["How do we get to Varanasi?", "Flights from Delhi take about ninety minutes. Overnight trains run too, and we book either."],
      ["Is the evening aarti worth it?", "Yes, and it needs planning. We take a boat so you watch from the water rather than a packed ghat."],
      ["Is photography allowed at the cremation ghats?", "No, and your guide will say so clearly. Manikarnika is a working cremation ground, not a sight."],
      ["How many days are enough?", "Two days: one for the river at dawn and the old city, one for Sarnath and the evening aarti."],
      ["What is the best time of year to visit Varanasi?", "October to March, when mornings on the river are cool and clear. Dev Deepawali, held in November on the full moon of Kartik, is the most spectacular time of all, with every ghat lit by oil lamps."],
      ["Can I go to Varanasi from Agra?", "Yes. Overnight trains run from Agra to Varanasi, or you can fly via Delhi. It fits neatly at the end of a Golden Triangle tour."],
      ["Can foreign tourists visit the Kashi Vishwanath Temple?", "Yes, visitors of all faiths can visit the temple complex. Phones, cameras and bags are not allowed inside, so your guide will arrange lockers and take you through the queue."],
      ["What should I wear in Varanasi?", "Modest, comfortable clothes that cover shoulders and knees, and shoes you can slip off at temples. The ghats and lanes are uneven and can be wet, so good grip matters more than style."],
      ["Is Varanasi safe for tourists?", "Yes, with sensible care. The lanes are crowded and confusing, which is exactly why a local guide helps, and the boats we use are run by boatmen we know."]
    ]
  },
  "south-india": {
    file: "south-india-tour-packages.html",
    title: "South India tour packages",
    lead: "South India private tour packages",
    intro: "A different India entirely — Dravidian temple towns, Kerala's backwaters, tea country in the hills and a coastline that changes what people expect from the country.",
    note: "South India is slower and greener than the north. It suits travellers on a second visit, and anyone who finds the Golden Triangle too busy.",
    faqs: [
      ["How is South India different from the north?", "Greener, slower, hotter and more humid. Different food, different architecture, different languages. Many people who have done the Golden Triangle come back for this."],
      ["When should we go?", "October to March. The monsoon arrives in June and the hills stay comfortable through most of the year."],
      ["Can we combine north and south?", "Yes, with a domestic flight in the middle. Allow at least two weeks for both to be worth doing."],
      ["Is a houseboat night worth it?", "For most guests, yes. A night on the backwaters is quiet in a way very little else in India is."],
      ["Which places should a South India tour include?", "Kochi, Munnar and the Alleppey backwaters in Kerala, the temple towns of Madurai and Thanjavur, and Mahabalipuram and Pondicherry on the Tamil Nadu coast. Mysore and Hampi suit a route through Karnataka instead."],
      ["How many days do I need for South India?", "Ten to fourteen days gives you Kerala and Tamil Nadu without rushing. A week works if you focus on Kerala alone."],
      ["How do I get to South India from Delhi?", "Fly. Direct flights from Delhi to Kochi, Chennai and Bengaluru take around three hours, and we arrange pickup on arrival and a car for the whole route."],
      ["Can non-Hindus enter South Indian temples?", "Most temples welcome visitors of all faiths into the main complex, though some inner sanctums are reserved for Hindus. Dress modestly, remove footwear at the entrance, and your guide will tell you where photography is allowed."],
      ["What food should we try in South India?", "Dosa, idli and filter coffee for breakfast, a vegetarian meal served on a banana leaf, and Kerala's coconut-based fish curries. Spice levels can be adjusted if you ask."]
    ]
  },
  "rajasthan": {
    file: "rajasthan-tour-packages.html",
    title: "Rajasthan tour packages",
    lead: "Rajasthan private tour packages",
    intro: "The desert kingdoms end to end — Jaipur, Jodhpur, Jaisalmer, Udaipur, Pushkar and Ranthambore — on private multi-day routes with heritage hotels and a car that stays with you throughout.",
    note: "Twelve to thirteen days is what the full circuit needs. Shorter routes work by dropping Bikaner and Jaisalmer rather than by rushing everything.",
    faqs: [
      ["Which places are worth including?", "Jaipur, Jodhpur, Jaisalmer, Udaipur, Pushkar and Ranthambore, depending on your interests and how long you have."],
      ["How many days do I need?", "Twelve to thirteen days covers the full circuit comfortably. Eight to ten days works if you drop the desert leg."],
      ["Is a private car and driver included?", "Yes, for the whole route — the same driver stays with you across all the cities."],
      ["Can Rajasthan be added to a Golden Triangle tour?", "Yes. The eight and ten day routes do exactly that, adding Jodhpur, Pushkar or Udaipur to Delhi, Agra and Jaipur."],
      ["When should I travel?", "October to March. Desert nights in December and January get genuinely cold, so pack for it."],
      ["Where do Rajasthan tours start and end?", "Most start in Delhi and finish in Udaipur, from where you fly back rather than drive. We can also start from Agra or Jaipur if that suits your plans better."],
      ["How long are the drives between cities?", "Usually four to six hours, with stops for lunch, tea and anything interesting along the way. Jaisalmer is the most remote leg, which is why shorter routes leave it out."],
      ["Can we stay in heritage hotels?", "Yes. Rajasthan is the best place in India for it, with converted palaces, forts and havelis in most cities. We suggest options in your budget and confirm them with you before booking."],
      ["When is the Pushkar Camel Fair?", "It is held around the full moon of the Hindu month of Kartik, which falls in October or November. Hotels fill fast in Pushkar during the fair, so it is worth planning early."]
    ]
  },
  "wildlife": {
    file: "wildlife-tour-packages.html",
    title: "Wildlife tour packages",
    place: "wildlife",
    lead: "Wildlife tour packages in India",
    intro: "Jungle safaris in India's great tiger reserves — Ranthambore, Corbett, Bandhavgarh, Kanha and Pench — with naturalists, lodges beside the parks and the Taj Mahal never far away.",
    note: "Two or three safaris in each park is what gives you a real chance of a tiger. October to June is the season; the core zones close for the monsoon.",
    also: ["3-days-ranthambore-safari-tour", "7-days-golden-triangle-with-ranthambore", "12-days-rajasthan-heritage-wildlife-tour",
           "15-days-royal-rajasthan-wildlife-camel-safari", "6-days-south-india-wildlife-safari-from-bangalore", "14-days-kerala-karnataka-wildlife-tour"],
    faqs: [
      ["Which park is best for seeing tigers?", "Bandhavgarh and Ranthambore have the best sighting records, followed by Kanha, Pench and Corbett. Spending two or three safaris in a park matters more than which park you pick."],
      ["When is the safari season?", "October to June. Most core zones close from July to mid-October for the monsoon. March to May is hot but the best time for tigers, as animals come to the water."],
      ["Jeep or canter — which is better?", "A six-seat jeep (gypsy) is quieter and gets closer. Canters carry twenty people and are cheaper. All our tours use jeeps, and a private jeep can be booked for your group."],
      ["Do I need to book safaris in advance?", "Yes. Park permits are released online by the forest department, usually 90 to 120 days ahead, and popular zones sell out. We book them as soon as your dates are confirmed."],
      ["Are wildlife tours suitable for children?", "Yes, for most children over five. Each safari lasts three to four hours in an open vehicle, so bring layers for cold winter mornings."],
      ["Can I combine a tiger safari with the Taj Mahal?", "Yes. Ranthambore sits conveniently between Agra and Jaipur, so it slots into a Golden Triangle route with two nights and two or three safaris."],
      ["Which tiger reserve is closest to Delhi?", "Jim Corbett, about five to six hours by road from Delhi. Ranthambore is the easier choice from Agra or Jaipur, while Bandhavgarh, Kanha and Pench in Madhya Pradesh are reached by flight or train via Jabalpur or Nagpur."],
      ["What should I wear on a jungle safari?", "Neutral colours such as khaki, olive or beige, plus a hat, sunscreen and a scarf for the dust. Winter mornings in an open jeep are cold, so bring a warm jacket and gloves from November to February."],
      ["Do I need ID for a safari permit?", "Yes. Permits are booked in each traveller's name with passport or ID details, and you must carry the same original ID on the safari, as forest staff check it at the gate."]
    ]
  }
};

const CITY_PAGES = {
  agra: {
    file: "agra-tours.html", name: "Agra", match: ["Agra"], img: "tajGarden",
    lead: "Agra tours and local sightseeing",
    intro: "Agra tours covering the Taj Mahal, the Mughal forts and the quieter monuments most day trips skip — private guided tours, sightseeing by car and flexible day plans.",
    welcome: ["Agra is world-famous for one building, and the Taj Mahal deserves it. But the city also holds Agra Fort, Itimad-ud-Daulah, Mehtab Bagh and Akbar's tomb at Sikandra, all within half an hour of each other.",
              "A day is enough for the headlines. Two days lets you see the Taj at sunrise and sunset, and still have an afternoon for the marble inlay workshops."],
    faqs: [
      ["How many days are enough for Agra?", "One day covers the main monuments. Two days lets you take them at a relaxed pace and see the Taj at both sunrise and sunset."],
      ["Can I visit Agra from Delhi in one day?", "Yes, by private car or by train. Both are comfortable and get you back the same evening."],
      ["Which railway station should I use?", "Agra has several. Check your ticket for the arriving station — we arrange the transfer from whichever one it is."],
      ["Is the Taj Mahal closed any day?", "Yes, it is closed to visitors on Fridays. We plan around it."],
      ["What should I wear?", "Comfortable clothes and walking shoes. The monuments involve more walking than people expect."],
      ["Where is the best area to stay in Agra?", "Near the Taj Mahal East Gate and along Fatehabad Road, where most of the good hotels are and the Taj is only a short drive away. Staying close makes a sunrise visit much easier."],
      ["What local food should I try in Agra?", "Agra's petha, a translucent sweet made from ash gourd, and the breakfast of bedai with spicy potato curry and hot jalebi. The city is also known for rich Mughlai dishes."],
      ["Is Fatehpur Sikri worth visiting from Agra?", "Yes. It is about 40 km away, roughly an hour by car, and Akbar's abandoned red sandstone capital is one of the most impressive sites in north India. It also sits on the road to Jaipur, so it is easy to add on the way."],
      ["What is Agra famous for shopping?", "Marble inlay work in the same style as the Taj Mahal, along with leather goods, rugs and embroidery. Your guide can take you to workshops where you see the craftsmen at work before deciding to buy anything."]
    ]
  },
  delhi: {
    file: "delhi-tours.html", name: "Delhi", match: ["Delhi"], img: "humayun",
    lead: "Delhi tours and sightseeing",
    intro: "Delhi tours across the historic old city and the monuments of New Delhi — private guided tours, sightseeing by car and day plans built around your schedule.",
    welcome: ["Delhi is really two cities. Old Delhi is the Red Fort, Jama Masjid and the lanes of Chandni Chowk, best seen on foot and by rickshaw. New Delhi is India Gate, Humayun's Tomb and Qutub Minar, spread out and better by car.",
              "Most visitors have one day. That is enough for both halves if the morning goes to the old city and the afternoon to the new."],
    faqs: [
      ["How many days do I need in Delhi?", "One full day covers both Old and New Delhi. Two days adds the museums, the temples and time in the markets."],
      ["Is the rickshaw ride through Chandni Chowk worth it?", "Yes. The lanes are too narrow and too busy for a car, and the spice market is the part people remember."],
      ["Which monuments close on certain days?", "Most are open daily, but the Red Fort closes on Mondays. We plan around it."],
      ["Can the tour start from the airport?", "Yes. Many travellers do this on a long layover — airport pickup, the city tour, and back in time for the next flight."],
      ["Where is the best area to stay in Delhi?", "Central Delhi around Connaught Place and the embassy area is convenient for sightseeing and has a good choice of hotels. Aerocity, next to the airport, suits early flights and short stays."],
      ["What local food should I try in Delhi?", "Stuffed parathas and street chaat in Old Delhi, butter chicken and kebabs, and a sweet lassi or kulfi to finish. Your guide will point you to places that are clean as well as good."],
      ["Where should I go shopping in Delhi?", "Dilli Haat for crafts from every state, Janpath for souvenirs, Khan Market for books and boutiques, and Chandni Chowk for spices, textiles and wedding wear."],
      ["How do I get from Delhi to Agra?", "Agra is about 230 km away, roughly three to three and a half hours by car on the Yamuna Expressway. The Gatimaan Express is faster, leaving Hazrat Nizamuddin at 8:10 am and taking about 100 minutes, but it does not run on Fridays."],
      ["Is Delhi safe for tourists?", "Yes, with the usual big-city care. A private car and a guide take care of most of the hassle, and it is wise to keep valuables close in crowded markets like Chandni Chowk."]
    ]
  },
  jaipur: {
    file: "jaipur-tours.html", name: "Jaipur", match: ["Jaipur"], img: "hawaMahal",
    lead: "Jaipur tours and sightseeing",
    intro: "Jaipur tours through the forts, royal palaces and bazaars of the Pink City — private guided tours, sightseeing by car and flexible day plans.",
    welcome: ["Jaipur is the Pink City: Amber Fort on the ridge above Maota Lake, the City Palace still partly lived in, Hawa Mahal's honeycomb facade and Jantar Mantar's enormous stone instruments.",
              "The city rewards early starts. Amber Fort at opening and Hawa Mahal at first light are almost empty; by eleven both are full."],
    faqs: [
      ["How many days does Jaipur need?", "One day covers the main sights. Two lets you add Nahargarh at sunset, the craft workshops and the bazaars."],
      ["Is the elephant ride at Amber Fort available?", "Availability changes with the regulations. A jeep up to the fort is always available and many travellers prefer it."],
      ["What is worth buying in Jaipur?", "Gemstones, block-printed textiles and blue pottery. We can take you to workshops rather than commission shops."],
      ["Can I visit Jaipur from Delhi in a day?", "Yes, though it is a long day — four to five hours each way. An overnight stay is more comfortable."],
      ["Where is the best area to stay in Jaipur?", "Close to the old city or in the central C-Scheme area keeps you near the main sights and restaurants. Jaipur also has many heritage havelis and palace hotels if you want somewhere with character."],
      ["What local food should I try in Jaipur?", "Dal baati churma, the classic Rajasthani dish, plus pyaaz kachori for breakfast, laal maas for meat lovers and a thick lassi from the old city."],
      ["What is the best time of year to visit Jaipur?", "October to March, when the days are mild and ideal for exploring forts. From April to June the afternoons get very hot, so sightseeing is best done in the early morning."],
      ["How far is Jaipur from Agra?", "About four to five hours by road. Most travellers stop at Fatehpur Sikri, and the Chand Baori stepwell at Abhaneri is an easy detour on the way."],
      ["What time should I visit Amber Fort?", "Right at opening in the morning, before the tour coaches arrive and the heat builds. By late morning it is noticeably busier."]
    ]
  },
  jodhpur: {
    file: "jodhpur-tours.html", name: "Jodhpur", match: ["Jodhpur"], img: "mehrangarh",
    lead: "Jodhpur tours and sightseeing",
    intro: "Jodhpur tours through Mehrangarh Fort, the royal palaces and the blue streets of the old city, with private guides and comfortable transport.",
    welcome: ["Jodhpur is the Blue City, and Mehrangarh Fort above it is among the best-preserved forts in India — still owned by the family that built it, with its museum and audio guide genuinely worth the time.",
              "Below the walls, Jaswant Thada, Umaid Bhawan Palace and the Clock Tower market fill out a full day."],
    faqs: [
      ["How long should I spend in Jodhpur?", "A full day covers Mehrangarh, Jaswant Thada and Umaid Bhawan. Two days adds Mandore Gardens and time in the old city."],
      ["Why are the houses blue?", "Several explanations compete — caste tradition, keeping interiors cool, repelling insects. Your guide will give you all of them."],
      ["Is Jodhpur usually combined with other cities?", "Yes. It sits naturally between Jaipur and Udaipur, and appears on the 8, 10, 12 and 13 day routes."],
      ["What is the best time to visit Jodhpur?", "October to March, when the days are warm and the evenings cool. Summer is very hot, so if you travel then, plan Mehrangarh for the early morning."],
      ["How do I get to Jodhpur?", "By road from Jaipur in about five to six hours, or from Udaipur in about five hours with a stop at the Ranakpur Jain temple. There are also direct flights and trains from Delhi."],
      ["How much time do I need at Mehrangarh Fort?", "Two to three hours for the palaces, the museum galleries and the views over the blue city. The audio guide is excellent and worth taking."],
      ["Where should I stay in Jodhpur?", "In or near the old city below the fort if you want rooftop views of Mehrangarh and the blue houses. Hotels further out are quieter and easier to reach by car."],
      ["What food is Jodhpur known for?", "Mirchi bada, a stuffed and fried green chilli, mawa kachori and the creamy makhaniya lassi. The stalls around the Clock Tower are the classic place to try them."],
      ["What can I buy in Jodhpur?", "Spices and textiles from the Clock Tower market, bandhani tie-dye fabrics and antique-style furniture and handicrafts. Your guide can take you to reliable shops and help you avoid the commission traps."]
    ]
  },
  udaipur: {
    file: "udaipur-tours.html", name: "Udaipur", match: ["Udaipur"], img: "udaipur",
    lead: "Udaipur tours and sightseeing",
    intro: "Udaipur tours around the lakes and palaces of Rajasthan's most relaxed city — City Palace, Lake Pichola, Jagdish Temple and the gardens, at a gentle pace.",
    welcome: ["Udaipur sits among lakes with the Aravalli Hills behind it, and feels slower than anywhere else in Rajasthan. The City Palace complex is enormous; Lake Pichola carries the Taj Lake Palace and Jag Mandir.",
              "A boat ride at sunset is the thing everyone remembers, and it is worth planning the day around the light."],
    faqs: [
      ["How many days does Udaipur need?", "A full day covers the City Palace, the temple and a boat ride. Two days lets the city be the rest it is good at."],
      ["Is the Lake Pichola boat ride included?", "It depends on the package. It can be added to any Udaipur itinerary on request."],
      ["Can I fly out of Udaipur?", "Yes, and most of our longer Rajasthan routes end that way rather than driving back to Delhi."],
      ["What is the best time to visit Udaipur?", "October to March is the most pleasant. The weeks just after the monsoon are especially lovely, as the lakes are full and the hills are green."],
      ["How do I get to Udaipur?", "Direct flights from Delhi take about an hour and a half. By road, Udaipur is about five hours from Jodhpur, with the Ranakpur Jain temple on the way."],
      ["Where should I stay in Udaipur?", "Around Lake Pichola in the old city for lake views and walking access to the City Palace. The Fateh Sagar Lake area is calmer and still close to the sights."],
      ["Where is the best place to watch the sunset in Udaipur?", "On a boat on Lake Pichola, from a lakeside rooftop, or up at the Monsoon Palace on the hill, which looks out over the city and the lakes."],
      ["What else is there to see in Udaipur?", "Saheliyon ki Bari garden, Jagdish Temple, the evening folk dance show at Bagore ki Haveli and the vintage car collection. The old city lanes are good for an unhurried walk."],
      ["Are there good day trips from Udaipur?", "Yes. Kumbhalgarh Fort with its enormous walls, the Ranakpur Jain temple and the hilltop fort of Chittorgarh are all easy day trips by private car."]
    ]
  },
  varanasi: {
    file: "varanasi-tours.html", name: "Varanasi", match: ["Varanasi"], img: "varanasi",
    lead: "Varanasi tours and sightseeing",
    intro: "Varanasi tours along the ghats and through the old city — sunrise on the Ganga, the evening aarti, and Sarnath where Buddhism began.",
    welcome: ["Varanasi is the oldest continuously inhabited city in India and makes no effort to be comfortable. Pilgrims bathe at dawn, bodies burn at Manikarnika, and the lanes behind the ghats are too narrow for a car.",
              "A boat at first light is the thing to plan around. The city faces the river, so the only way to see it properly is from the water."],
    faqs: [
      ["What time does the sunrise boat start?", "Around 5 to 5:30 am depending on the season. It is early, and it is the reason people come."],
      ["Is the evening aarti crowded?", "Very. We take a boat so you watch from the river rather than from inside the crush."],
      ["Can we photograph the cremation ghats?", "No. It is a working cremation ground and photography there is both forbidden and unkind. Your guide will tell you where the line is."],
      ["Is Sarnath worth half a day?", "Yes, especially the museum. It is a calm counterpoint after the intensity of the ghats."],
      ["Where is the best area to stay in Varanasi?", "Near the ghats if you want to walk to the river at dawn and feel the city around you. Hotels in the Cantonment area are quieter and easier to reach by car, a short drive from the river."],
      ["What time does the Ganga aarti start?", "Around sunset, roughly 6 to 7 pm depending on the season. We get you to the river early so you are settled on the boat before it begins."],
      ["What food should I try in Varanasi?", "Kachori sabzi with jalebi for breakfast, a thick lassi served in a clay cup, Banarasi paan, and in winter the light, foamy malaiyo sold only in the early mornings."],
      ["What is Varanasi famous for shopping?", "Banarasi silk saris and brocades, woven in the city for centuries. Your guide can take you to a weaving workshop where you see the looms before buying."],
      ["How far is Sarnath from Varanasi?", "About 10 km, around half an hour by car. It is easy to combine with an afternoon in the city."]
    ]
  },
  amritsar: {
    file: "amritsar-tours.html", name: "Amritsar", match: ["Amritsar"], img: "amritsar",
    lead: "Amritsar tours and sightseeing",
    intro: "Amritsar tours around the Golden Temple, the Jallianwala Bagh memorial and the evening ceremony at the Wagah border.",
    welcome: ["The Golden Temple is open to everyone, serves a free meal to anyone who sits down, and feeds roughly a hundred thousand people a day from a kitchen run almost entirely by volunteers.",
              "Jallianwala Bagh is a five-minute walk away, and the contrast between the two is the point of a day here."],
    faqs: [
      ["Can anyone enter the Golden Temple?", "Yes, regardless of faith. Heads must be covered, shoes left outside, and the pool walked around clockwise. Scarves are provided at the entrance."],
      ["Should we eat at the langar?", "If you are comfortable sitting on the floor with everyone else, yes. It is the most quietly impressive thing in the city."],
      ["Is the Wagah border ceremony worth it?", "It is loud, nationalistic and genuinely unusual. Go early — the stands fill well before it starts."],
      ["How long do we need?", "One full day covers the temple, Jallianwala Bagh and Wagah. Two days adds the Partition Museum."],
      ["How do I get to Amritsar from Delhi?", "Flights take about an hour, and fast day trains take around six hours. We arrange pickup at Amritsar airport or station."],
      ["What is the best time to visit the Golden Temple?", "Early morning for a calm visit and the ceremony that opens the day, and again after dark when the temple is lit up and glowing on the water. Many guests go twice."],
      ["How far is the Wagah border and what time is the ceremony?", "Wagah is about 30 km from Amritsar, roughly 45 minutes by car. The ceremony takes place shortly before sunset, so we leave in the early afternoon, and foreign visitors should carry their passports."],
      ["What food should I try in Amritsar?", "Amritsari kulcha with chole, a tall glass of lassi, and Amritsari fried fish in the evening. Punjabi food is generous and rich, so come hungry."],
      ["Where is the best place to stay in Amritsar?", "Close to the Golden Temple, so you can walk over early in the morning and again at night. The heritage street leading to the temple is pedestrian-only, so we drop you as close as cars are allowed."]
    ]
  },
  ranthambore: {
    file: "ranthambore-tours.html", name: "Ranthambore", match: ["Ranthambore"], img: "ranthambore",
    lead: "Tours to Ranthambore",
    intro: "Ranthambore safaris in one of India's best-known tiger reserves, usually added to a Golden Triangle route between Agra and Jaipur.",
    welcome: ["Ranthambore National Park covers around 1,300 square kilometres of dry forest around a tenth-century fort, and holds one of the more visible tiger populations in India.",
              "Safaris run morning and afternoon in open Gypsies or larger Canters. Zones and timings are allotted by the Forest Department, not by us, so bookings are made as early as possible."],
    faqs: [
      ["Will we see a tiger?", "Nobody can promise that. Two safaris give a reasonable chance; October to April is better than the monsoon months."],
      ["Gypsy or Canter?", "A Gypsy seats six and gets closer. A Canter seats twenty and costs less. We book Gypsies unless you ask otherwise."],
      ["Can we book a private Gypsy?", "Yes, at extra cost and subject to availability. Worth it for photographers."],
      ["When is the park closed?", "Usually the first of July to the end of September for the monsoon. Some zones stay open — we check before quoting."],
      ["How do I get to Ranthambore?", "By road it is about three to three and a half hours from Jaipur and around five hours from Agra. Trains also run to Sawai Madhopur, the station for the park."],
      ["How many nights should I stay in Ranthambore?", "Two nights lets you take two or three safaris, which gives a much better chance of seeing a tiger than a single drive."],
      ["What is the best month for tiger sightings?", "March to May is hot but often best, as the vegetation thins and animals gather near water. October to February is cooler and more comfortable, with good sightings too."],
      ["Can we visit Ranthambore Fort?", "Yes. The tenth-century fort stands inside the park and can be visited separately from a safari, with its temples, lakes and wide views over the forest."],
      ["What should I bring on safari?", "Neutral-coloured clothes, a hat, sunscreen and a scarf for the dust, plus warm layers for winter mornings. Carry the same original ID that was used to book the permit, as it is checked at the gate."]
    ]
  },
  jaisalmer: {
    file: "jaisalmer-tours.html", name: "Jaisalmer", match: ["Jaisalmer", "desert"], img: "jaisalmer",
    lead: "Jaisalmer tours and sightseeing",
    intro: "Jaisalmer tours through the golden city, its living fort and the Thar Desert — havelis, dunes, camel rides and a night under the desert sky.",
    welcome: ["Jaisalmer Fort is one of very few forts anywhere that people still live inside. Around it, the Patwon Ki Haveli and Salim Singh Haveli carry some of the finest stone carving in Rajasthan.",
              "The desert is the other half. An afternoon out at the Khuri dunes, a camel ride at sunset, folk music and dinner at a camp, and a night out where the sky is properly dark."],
    faqs: [
      ["Is a night at a desert camp worth it?", "For most people it is the night they remember from the whole trip. Tented accommodation, dinner, music and dancing out at the dunes."],
      ["Is the camel ride compulsory?", "No. It is included but nobody has to ride — the sunset and the dinner stand on their own."],
      ["When should I visit?", "October to March. Desert nights in December and January are cold, so bring layers."],
      ["How do I get to Jaisalmer?", "By road from Jodhpur in about five to six hours, or by overnight train from Delhi or Jaipur. It is the most remote city in Rajasthan, so it is worth giving it at least two nights."],
      ["How many days are enough for Jaisalmer?", "Two days: one for the fort, the havelis and Gadisar Lake, and one for the desert, with a night at a camp in the dunes."],
      ["Sam or Khuri — which dunes are better?", "Sam has the bigger dunes but gets busy with camps and crowds. Khuri is quieter and feels more remote, which is why we usually prefer it."],
      ["Is Kuldhara worth visiting?", "Yes, as a short stop on the way to the dunes. It is an abandoned village with an eerie story that your guide will tell you, and it takes less than an hour."],
      ["What is the best time of day to see Jaisalmer Fort?", "Late afternoon, when the low sun turns the sandstone gold. Gadisar Lake is lovely in the early morning before the day warms up."],
      ["What should I buy in Jaisalmer?", "Mirror-work and embroidered textiles, patchwork bedspreads and carved stone pieces. The fort lanes and the old market are full of small shops, and your guide can steer you to fair prices."]
    ]
  }
};


/* --------------------------------------------------------------- fleet -- */
const FLEET = [
  { name: "Toyota Etios or Maruti Dzire", seats: "3 passengers", bags: "2 large bags",
    best: "Couples and solo travellers on city tours and day trips",
    perDay: 3200, perKm: 14, img: "privateCar" },
  { name: "Toyota Innova Crysta", seats: "5 passengers", bags: "4 large bags",
    best: "Families and small groups, and anything over four hours on the road",
    perDay: 4800, perKm: 20, img: "privateCar" },
  { name: "Toyota Fortuner", seats: "5 passengers", bags: "4 large bags",
    best: "Long Rajasthan routes where comfort matters more than cost",
    perDay: 9500, perKm: 38, img: "privateCar" },
  { name: "Tempo Traveller, 12 seater", seats: "12 passengers", bags: "12 bags",
    best: "Extended families and small tour groups travelling together",
    perDay: 7500, perKm: 28, img: "privateCar" },
  { name: "Mercedes E-Class or BMW 5 Series", seats: "3 passengers", bags: "2 large bags",
    best: "The luxury Taj Mahal day tour and airport transfers for business guests",
    perDay: 18000, perKm: 70, img: "privateCar" }
];

/* ---------------------------------------------------------------- blog -- */
const BLOG_POSTS = [
  /* --- added 2026-12-30 --- */
{
    slug: "private-car-and-driver-in-india",
    title: "Private car and driver in India: cost, comfort and what to expect",
    date: "2026-12-30", readMins: 8, img: "privateCar",
    excerpt: "What a chauffeur-driven car really costs in North India, which vehicle suits your group, what sits inside the price, and the things about riding with an Indian driver nobody warns you about.",
    keywords: "private car and driver india, chauffeur driven car india, car with driver delhi agra, india private car cost, hire car and driver golden triangle",
    body: [
      ["p", "A private car with a driver in North India starts at about {inr:3200} a day for a sedan on local sightseeing and runs to {inr:18000} a day for a Mercedes or BMW. On a full tour the car is not billed separately: the vehicle, the fuel, the tolls, the parking and the driver's own allowance all sit inside one quoted price. For two people, hiring the whole car usually costs less per head than two train tickets plus taxis at both ends."],
      ["p", "That is the short version. What follows is the detail — which car to take, what the driver will and will not do, and where travellers get caught out."],

      ["h2", "What does a private car and driver cost in India?"],
      ["p", "Two numbers matter. Local use is charged by the day, for sightseeing inside one city. Outstation travel is charged by the kilometre, because the car is covering real distance. These are our published [car rental rates](car-rent.html):"],
      ["table", {
        caption: "Our vehicles and rates",
        head: ["Vehicle", "Seats", "Luggage", "Per day, local", "Per km, outstation"],
        rows: [
          ["Toyota Etios or Maruti Dzire", "3 passengers", "2 large bags", "{inr:3200}", "₹14"],
          ["Toyota Innova Crysta", "5 passengers", "4 large bags", "{inr:4800}", "₹20"],
          ["Tempo Traveller, 12 seater", "12 passengers", "12 bags", "{inr:7500}", "₹28"],
          ["Toyota Fortuner", "5 passengers", "4 large bags", "{inr:9500}", "₹38"],
          ["Mercedes E-Class or BMW 5 Series", "3 passengers", "2 large bags", "{inr:18000}", "₹70"]
        ]
      }],
      ["p", "The prices on this page follow the currency switcher in the header, so they will already be showing in yours if you have set one. Those are approximations: the exchange rate moves and we quote a fixed rupee figure before you book. Split between two or three travellers, a car of your own stops looking like a luxury fairly quickly."],

      ["h2", "Is it cheaper to book a car or a full tour?"],
      ["p", "Usually the tour, once you count everything. Our [Taj Mahal day tour from Delhi](tours/taj-mahal-day-tour-from-delhi.html) is {inr:7900} per person and already includes the car, the chauffeur, hotel pickup, a licensed guide in Agra and the monument tickets. Booking the car alone leaves you to arrange the guide and the tickets yourself, usually at the gate, usually in a queue."],
      ["p", "Car hire on its own makes sense when you want the vehicle and nothing else: an airport transfer, a day of shopping, a wedding, or moving between two cities where you have already arranged guides."],

      ["h2", "Which car should you choose?"],
      ["p", "For two people on a city day, the Dzire or Etios is fine and the money saved is real. The moment the journey goes over about four hours, the Innova Crysta earns its extra {inr:1600} a day — higher seats, more legroom, and a boot that takes four suitcases without anything riding on a lap. Most Golden Triangle guests travel in one."],
      ["ul", [
        "Two travellers, city sightseeing, light bags: sedan",
        "Two to four travellers, long road days, full suitcases: Innova Crysta",
        "Five to twelve travelling together: Tempo Traveller",
        "Rough Rajasthan routes where comfort outweighs cost: Fortuner",
        "Airport transfers for business guests, or the luxury Taj day tour: Mercedes or BMW"
      ]],
      ["tip", "Book one size up if anyone in the group is tall or over sixty-five. On a five-hour drive the difference between a sedan and an Innova is not cosmetic."],

      ["h2", "What is included in the price?"],
      ["p", "On a Tajview tour, every one of these is already paid for before you arrive:"],
      ["ul", [
        "Private air-conditioned car and chauffeur for the whole route",
        "Fuel, tolls, state taxes, parking and the driver's allowance",
        "Hotel pickup and drop",
        "Monument tickets, booked ahead rather than queued for",
        "A Ministry-approved local guide in each city",
        "Bottled water in the car"
      ]],
      ["p", "What is not included: your meals, camera fees at some monuments, tips, and anything personal. Flights and hotels depend on the package and are listed before you book, never after."],

      ["h2", "What does the driver actually do?"],
      ["p", "He drives, he parks, he waits, and he knows where the clean toilets are on the Yamuna Expressway. He is not your guide. At the Taj Mahal he drops you at the gate and meets you on the other side, because a licensed guide takes over inside — that is the law at the monuments, not a sales tactic."],
      ["p", "Most of our drivers speak enough English for the day to run smoothly: timings, stops, where to meet. Deep conversation about Mughal architecture is the guide's job, and the guide is better at it."],
      ["p", "One thing worth saying plainly. In India a driver is often paid commission by shops and restaurants for bringing tourists in. We take nothing from any shop, so our drivers have no reason to park outside one. If you want to buy marble inlay or a carpet, tell us and we will take you somewhere decent. If you do not, nobody will suggest it."],

      ["h2", "How long are the driving days?"],
      ["p", "Longer than the map suggests. The headline numbers on the Golden Triangle look modest until you meet the traffic:"],
      ["table", {
        caption: "Driving times on the Golden Triangle",
        head: ["Route", "Distance", "Time by road"],
        rows: [
          ["Delhi to Agra, Yamuna Expressway", "about 230 km", "3 to 4 hours"],
          ["Agra to Jaipur, via Fatehpur Sikri", "about 240 km", "4 to 5 hours"],
          ["Jaipur to Delhi", "about 270 km", "5 to 6 hours"]
        ]
      }],
      ["p", "Those times assume a reasonable start and no festival traffic. Leaving Delhi after nine in the morning can add an hour before you have cleared the city."],
      ["p", "If a route like this is what you are planning, we will send a day-by-day version with your own dates on it — [ask for a free itinerary](contact.html?tour=3-days-golden-triangle-private-tour) and there is no deposit to see one."],

      ["h2", "Should you tip the driver?"],
      ["p", "It is customary and it is not built into the price. There is no fixed rate. Many guests give something at the end of each day or in one go at the end of the trip, and judge it by how the days went. A driver who has waited four hours in forty degrees while you ate lunch has earned more than one who did a two-hour airport run."],

      ["h2", "Car or train between Delhi and Agra?"],
      ["p", "The Gatimaan Express leaves Hazrat Nizamuddin at 8:10 am and reaches Agra in about 100 minutes, which beats any car. It also does not run on Fridays, and the Taj Mahal is closed on Fridays anyway. The car wins on flexibility: door-to-door pickup from your hotel, bags in the boot, and the freedom to stop at Fatehpur Sikri or Mehtab Bagh on the way back. We run [both versions](tours/taj-mahal-tour-by-gatimaan-express.html) and the honest answer depends on whether you would rather save ninety minutes or keep your own schedule. There is a longer comparison in our [Delhi to Agra guide](journal/delhi-to-agra-car-train-or-bus.html)."],

      ["tours", ["taj-mahal-day-tour-from-delhi", "3-days-golden-triangle-private-tour", "taj-mahal-luxury-car-tour-from-delhi"]],

      ["faq", [
        ["Can I hire a car without a driver in India?", "Self-drive rental exists in the big cities, but almost no visitor uses it for a Golden Triangle trip. Indian traffic takes a long time to read, and a driver costs little more than the fuel you would burn getting lost. Our [cost guide](journal/golden-triangle-tour-cost.html) sets the car against the rest of a trip budget."],
        ["Is the car air-conditioned?", "Yes, every vehicle we run is air-conditioned. In April to June that matters more than anything else on this page."],
        ["Does the same driver stay with us the whole trip?", "On a multi-day tour, yes. He travels with you from the first pickup to the last drop, which is part of why the car works out well on longer routes."],
        ["Where does the driver sleep on an overnight tour?", "Driver accommodation and his allowance are included in the tour price. You never arrange it or pay for it separately."],
        ["Can we change the plan during the day?", "Within reason, yes. Skip a stop, stay longer somewhere, add a tea break. Adding a whole city mid-trip means a new quote, because the kilometres change."],
        ["What if the car breaks down?", "We send a replacement. Our drivers carry one number that is answered, and the same number is on your itinerary."]
      ]]
    ]
  },

  {
    slug: "best-time-to-visit-agra-month-by-month",
    title: "Best time to visit Agra and the Golden Triangle, month by month",
    date: "2026-12-30", readMins: 9, img: "tajGarden",
    excerpt: "A month-by-month guide to weather, crowds and prices in Delhi, Agra and Jaipur — including which months we would quietly talk you out of, and the two weeks when the Taj disappears at sunrise.",
    keywords: "best time to visit agra, best time to visit golden triangle, taj mahal weather by month, when to visit india golden triangle, agra weather october to march",
    body: [
      ["p", "October to March is the comfortable season in Agra, Delhi and Jaipur, and February is probably the single best month. April to June is genuinely hot. July to September brings monsoon rain, lower prices and a green, half-empty Taj Mahal. The one trap inside the good season is mid-December to mid-January, when morning fog can hide the Taj at sunrise entirely."],
      ["p", "Below is each month as it actually feels, rather than as a climate chart describes it."],

      ["h2", "What is the weather like month by month?"],
      ["table", {
        caption: "Agra and the Golden Triangle through the year",
        head: ["Month", "Conditions", "Crowds", "Worth knowing"],
        rows: [
          ["October", "Warm days, cool evenings", "Building", "Monsoon has cleared, light is excellent"],
          ["November", "Clear and comfortable", "High", "Many people's favourite month"],
          ["December", "Cool days, cold mornings", "Very high", "Fog starts mid-month, Christmas prices"],
          ["January", "Cold mornings, bright afternoons", "High", "Fog risk until around mid-month"],
          ["February", "Mild and clear", "High", "Reliable sunrises, comfortable walking"],
          ["March", "Warming, still pleasant", "Moderate", "Last of the easy weather"],
          ["April", "Hot by midday", "Low", "Start very early or not at all"],
          ["May", "Very hot", "Low", "Sunrise visits only, realistically"],
          ["June", "Very hot, humid before the rain", "Low", "Cheapest hotel rates of the year"],
          ["July", "Monsoon rain", "Low", "Green gardens, dramatic skies"],
          ["August", "Monsoon rain", "Low", "Rain comes in bursts, not all day"],
          ["September", "Rain easing, humid", "Low", "Quiet, and the light starts to return"]
        ]
      }],

      ["h2", "When is the Taj Mahal at its best?"],
      ["p", "On a clear morning in February, standing at the East Gate about twenty minutes before the gates open, with the marble going from grey to pink to white as the sun comes up. That is the version people travel for, and February delivers it more reliably than any other month. Our [Taj Mahal sunrise tour from Delhi](tours/taj-mahal-sunrise-tour-from-delhi.html) exists for that hour and leaves Delhi in the dark to reach it."],
      ["p", "November and early December are nearly as good. By late December the river fog arrives and the odds change — our [winter fog guide](journal/taj-mahal-in-winter-fog.html) covers what to do if your dates fall inside that window."],
      ["p", "The gate you use matters as much as the month. The East Gate usually has the shortest queues, and twenty minutes of waiting in the right place is the difference between seeing the first light on the marble and arriving once it has already turned white."],

      ["h2", "Is the fog really a problem in December and January?"],
      ["p", "Sometimes. From roughly mid-December to mid-January, fog rising off the Yamuna can hide the dome completely at first light, and it may not lift until mid-morning or later. On many mornings it is only a light mist, and a half-veiled Taj is beautiful in its own right. There is no way to know in advance, and anyone who tells you otherwise is guessing."],
      ["tip", "If you are travelling in that window and a sunrise photograph is the point of the trip, build in two Agra mornings rather than one. It roughly doubles your chances and costs one extra night."],

      ["h2", "Is it worth coming in summer?"],
      ["p", "April and May are hot enough to reshape the day rather than ruin it. Tours start at dawn, the monuments are done by eleven, and the middle of the day belongs to a cool hotel room. In exchange you get short queues, soft rates and photographs with far fewer people in them."],
      ["p", "June is harder. Before the monsoon breaks the heat sits with humidity on top of it, and sightseeing beyond sunrise stops being enjoyable. If you have a choice of month, choose another one."],

      ["h2", "What about the monsoon?"],
      ["p", "July to September is the least visited and the most underrated. Rain in North India tends to arrive in heavy bursts rather than settling in for the day, and between them the air is clean and the gardens around the Taj and at Mehtab Bagh are properly green. Hotel rates fall. The monuments stay open."],
      ["p", "The trade-off is that road journeys can slow down and an outdoor plan may need moving by an hour. On a private tour that is a phone call rather than a lost day."],

      ["h2", "Does the month change what the trip costs?"],
      ["p", "Hotels do most of the moving. Rates in Agra and Jaipur climb through November and peak over Christmas and New Year, when the better properties also fill months ahead. From April they fall, and June is the cheapest month of the year to sleep well in India."],
      ["p", "Our own tour prices are quoted per trip rather than by season, and we put the figure in writing before you book, so the number you are given is the number you pay. What the season changes is which hotel category your budget reaches. The same money that buys a decent three-star in December often buys a heritage property in May."],

      ["h2", "How does the season change the shape of a day?"],
      ["p", "From October to March a touring day looks ordinary: leave the hotel around nine, two or three sights, lunch somewhere, back by evening. Nobody has to think about it."],
      ["p", "From April to June the day inverts. We start at or before dawn, finish the monuments by late morning, and leave the hottest hours free. It is a better plan than it sounds, because sunrise at the Taj is the best hour anyway and you were going to lose the afternoon to the heat regardless."],
      ["p", "In the monsoon the plan simply needs slack. A heavy burst of rain can push a Mehtab Bagh sunset by an hour or move it to the next evening. On a private tour that is a message to your driver, not a cancelled booking."],

      ["h2", "Which month should you book for?"],
      ["ul", [
        "First trip, wants everything to be easy: February or November",
        "Photography is the point: February, or early November",
        "Travelling on a budget: late September, or June if you can take heat",
        "Avoiding crowds above all: July to September",
        "Has no choice but late December: plan two Agra mornings"
      ]],
      ["p", "Whatever month you land on, the one fixed rule is that the Taj Mahal is closed every Friday. We plan around it, and a Friday in Agra goes to Agra Fort, Fatehpur Sikri or Mehtab Bagh instead."],
      ["p", "Tell us your dates and we will say honestly what they will be like — [get a free itinerary](contact.html?tour=3-days-golden-triangle-private-tour), with no deposit to see one."],

      ["tours", ["taj-mahal-sunrise-tour-from-delhi", "3-days-golden-triangle-private-tour", "4-days-golden-triangle-classic-tour"]],

      ["faq", [
        ["What is the single best month for the Golden Triangle?", "February. Clear mornings, mild afternoons and none of the fog risk that sits over late December and early January."],
        ["Is the Taj Mahal open all year?", "Yes, every day except Friday. Weather never closes it, though heavy fog can make it hard to see at dawn."],
        ["How hot does Agra get in May?", "Hot enough that we run sightseeing at sunrise and keep the middle of the day free. Air-conditioned cars and early starts make it workable rather than pleasant."],
        ["Are prices lower outside the main season?", "Hotel rates drop noticeably from April onwards and are lowest in June. Our tour prices are quoted per trip and we confirm the figure in writing before you book."],
        ["Does the monsoon ruin a Golden Triangle trip?", "No. Rain usually comes in bursts rather than all day, and the monuments stay open. Journeys can run slower, so the plan needs a little slack."],
        ["When do I need to book for a December trip?", "Earlier than you think. December is the busiest month in Agra and the better hotels fill first. Our [when to book guide](journal/when-to-book-taj-mahal-tour.html) has the detail."]
      ]]
    ]
  },

{
    slug: "jaipur-in-2-days",
    title: "Jaipur in 2 days: Amber Fort, City Palace, Hawa Mahal and local food",
    date: "2026-12-30", readMins: 9, img: "amber",
    excerpt: "A two-day Jaipur plan that puts Amber Fort early, the palaces in the right order, and leaves room to eat properly — written for travellers arriving from Delhi or Agra.",
    keywords: "jaipur in 2 days, jaipur 2 day itinerary, amber fort city palace hawa mahal, what to see in jaipur, jaipur itinerary from delhi",
    body: [
      ["p", "Two days is the right amount of time for Jaipur. One day forces you to choose between Amber Fort and the walled city, and three starts to repeat itself unless you are shopping. The plan that works is Amber Fort first thing on one morning, the City Palace and Jantar Mantar on the other, and the rest of each day given to the old city, where most of the good food is."],
      ["p", "Here is how those two days actually run, and where people lose time."],

      ["h2", "What should you do on day one?"],
      ["p", "Arrive, then take the palaces in the walled city. The City Palace and the Jantar Mantar sit a few minutes apart, so they work as one block of two to three hours. The Jantar Mantar rewards a guide more than almost anywhere else in Rajasthan: nineteen stone instruments that look like abstract sculpture until somebody shows you how an eighteenth-century astronomer read the time off them to within seconds."],
      ["p", "Afterwards, walk to Hawa Mahal. Most photographs of it are taken from the street opposite rather than from inside, and the light on that pink facade is best in the morning — which is an argument for doing this block early if your arrival allows."],
      ["p", "End the afternoon at Patrika Gate, where the painted archways photograph beautifully, and keep the evening free for the bazaars around Johari and Bapu. If Jaipur is one leg of a longer route, our [6 day itinerary](journal/golden-triangle-6-day-itinerary.html) shows where these two days sit in the week."],

      ["h2", "What should you do on day two?"],
      ["p", "Amber Fort, and early. This is the one timing decision that changes the day. The fort sits on a ridge eleven kilometres north of the city, the courtyards are vast, and by mid-morning the crowds and the heat arrive together. Our Jaipur day allows up to two hours there, which is enough to see the Sheesh Mahal properly rather than shuffling past it."],
      ["p", "On the way back, stop at Jal Mahal on Man Sagar Lake. You cannot go inside — the palace sits in the water and is not open to visitors — so this is a ten-minute photo stop, not an hour. Knowing that in advance stops it feeling like a letdown."],
      ["p", "If you have energy left, Galta Ji in the hills east of the city is quieter than anywhere else on this list and worth the detour."],

      ["h2", "How long do you need at each sight?"],
      ["table", {
        caption: "Realistic timings for a Jaipur two-day plan",
        head: ["Sight", "Time needed", "Best time of day"],
        rows: [
          ["Amber Fort", "Up to 2 hours", "First thing in the morning"],
          ["City Palace", "1 to 1.5 hours", "Morning or late afternoon"],
          ["Jantar Mantar", "45 minutes with a guide", "Mid-morning, when the shadows read clearly"],
          ["Hawa Mahal", "20 to 30 minutes", "Morning, for the light on the facade"],
          ["Jal Mahal", "10 minutes, photo stop", "Any time; it is a view, not a visit"],
          ["Patrika Gate", "20 minutes", "Late afternoon"],
          ["Bazaars around Johari Bazaar", "An evening", "After sunset, when it cools"]
        ]
      }],

      ["h2", "Where should you eat?"],
      ["p", "Jaipur food is worth planning around rather than fitting in. Dal baati churma is the dish the city is known for and it is heavier than it looks, so it belongs at lunch rather than at the end of a long day. Laal maas, the Rajasthani mutton curry, is genuinely hot by most visitors' standards; ask for it mild and nobody will be offended."],
      ["p", "For something lighter, the street food around the old city runs to kachori, pyaaz kachori in particular, and lassi served in clay cups that you keep or break. Our guides know which places have a queue of local families rather than a queue of tour buses, which is the only reliable test."],
      ["tip", "Tell your guide on the morning of day one what you do and do not eat. Vegetarian, no chilli, no dairy — it is easy to plan around when we know early and awkward to fix at 1 pm."],

      ["h2", "How do you get between the sights?"],
      ["p", "Jaipur is too spread out to walk between the main sights and too chaotic to enjoy on a rented scooter. Amber Fort is eleven kilometres out of town; Galta Ji is up a hill on the other side. Within the walled city, though, the City Palace, Jantar Mantar, Hawa Mahal and the bazaars sit close enough to walk, and walking is the better way to see them."],
      ["p", "The usual shape is a car for the distances and your own feet for the old city. On our Jaipur days the driver drops you at one end of the walled city and collects you at the other, so you are not walking back to where you started."],

      ["h2", "What do most people get wrong about the timing?"],
      ["p", "They put Amber Fort in the afternoon. It is the single most common scheduling mistake in Jaipur, and it turns the best sight in the city into a hot, crowded shuffle. The fort faces the morning sun, the courtyards have very little shade, and the tour groups build steadily from about ten o'clock."],
      ["p", "The second mistake is underestimating the bazaars. People allow half an hour and then want two hours, or allow an evening and find they wanted none of it. Decide which of those you are before the day is planned, and say so."],

      ["h2", "Is two days enough if you are coming from Delhi?"],
      ["p", "It is, but check the arithmetic before you commit. Jaipur is about 270 km from Delhi and the drive runs five to six hours depending on traffic, so a two-day trip from Delhi gives you an afternoon, a full day and a morning rather than two whole days. Our [2 day Jaipur tour from Delhi](tours/2-days-jaipur-tour-from-delhi.html) is built around exactly that shape: palaces on the first afternoon, Amber Fort the next morning, back in Delhi by evening."],
      ["p", "If you are already in the city, a single well-ordered day covers more than most people expect. The [Jaipur private sightseeing tour](tours/jaipur-private-sightseeing-tour.html) runs about eight hours from your hotel at 9 am with a licensed Jaipur guide, at {inr:6500} per person."],
      ["p", "Coming from Agra instead? That road is 240 km and four to five hours, with Fatehpur Sikri on the way — which is the usual reason people arrive in Jaipur in the late afternoon rather than at lunchtime."],

      ["h2", "Is Jaipur better at the start or the end of a Golden Triangle trip?"],
      ["p", "Most routes run Delhi, Agra, Jaipur and back to Delhi, which keeps every drive to around four to five hours. Doing Jaipur last also means you finish on the most relaxed city of the three, with shopping on the final evening and a straightforward run back to the airport."],
      ["p", "The order reverses when your dates put a Friday in Agra, since the Taj Mahal is closed that day. We check your dates against that before anything is booked — more on the whole question in our [how many days](journal/golden-triangle-how-many-days.html) guide."],
      ["p", "Send us your dates and we will lay the two Jaipur days out properly around them — [get a free itinerary](contact.html?tour=2-days-jaipur-tour-from-delhi), with no deposit to see one."],

      ["tours", ["2-days-jaipur-tour-from-delhi", "jaipur-private-sightseeing-tour", "3-days-golden-triangle-private-tour"]],

      ["faq", [
        ["Is 2 days enough for Jaipur?", "Yes, for the main sights and a proper evening in the old city. Two days covers Amber Fort, the City Palace, the Jantar Mantar, Hawa Mahal and the bazaars without rushing any of them."],
        ["Can you go inside Jal Mahal?", "No. The palace stands in Man Sagar Lake and is not open to visitors, so it is a photo stop rather than a sight you tour."],
        ["How long does Amber Fort take?", "Allow up to two hours. Going first thing avoids both the crowds and the midday heat, which is why our Jaipur days start there."],
        ["Do I need a guide in Jaipur?", "At the Jantar Mantar, genuinely yes — the instruments mean very little without one. Elsewhere a guide saves time and queueing more than it adds commentary."],
        ["How far is Jaipur from Delhi and Agra?", "Jaipur is about 270 km from Delhi, roughly five to six hours by road, and about 240 km from Agra, around four to five hours with a stop at Fatehpur Sikri."],
        ["Is Jaipur good for shopping?", "It is the best of the three Golden Triangle cities for it — textiles, blue pottery, gemstones and block print. We take no commission from any shop, so where you go is your decision, not your driver's."]
      ]]
    ]
  },

  {
    slug: "fatehpur-sikri-worth-stopping",
    title: "Fatehpur Sikri: is it worth stopping between Agra and Jaipur?",
    date: "2026-12-30", readMins: 7, img: "fatehpurSikri",
    excerpt: "The abandoned Mughal capital sits on the Agra to Jaipur road and adds about two hours to the drive. Here is who should stop, who should skip it, and how to handle the guides at the gate.",
    keywords: "fatehpur sikri worth visiting, fatehpur sikri from agra, agra to jaipur stop, fatehpur sikri how long, fatehpur sikri guide",
    body: [
      ["p", "Yes, if you have any interest in Mughal architecture, and it costs you roughly two hours on a drive you are making anyway. Fatehpur Sikri sits on the Agra to Jaipur road, about forty kilometres west of Agra, so the detour is small. If your group is travel-weary, has small children, or has already spent a full day on monuments in Agra, skipping it is a defensible choice and we will say so."],

      ["h2", "What is Fatehpur Sikri?"],
      ["p", "A complete Mughal capital in red sandstone that was built, occupied and left behind within a generation. The courtyards, the audience halls and the palace buildings are still standing, and because almost nobody lived there afterwards, the site reads as a single piece of design rather than as centuries of alterations layered on top of each other."],
      ["p", "That is the real argument for going. The Taj Mahal shows you what the Mughals built at their most refined. Fatehpur Sikri shows you how they actually lived and governed, which is a different and in some ways more interesting thing. It is also the one worthwhile stop on a road that otherwise has none — our [Agra to Jaipur guide](journal/agra-to-jaipur-by-road.html) covers the rest of that drive."],

      ["h2", "How long does a visit take?"],
      ["p", "Plan on about two hours door to door, including the short shuttle ride from the car park up to the site. An hour and a half inside is comfortable; an hour is possible if you are moving."],
      ["table", {
        caption: "Adding Fatehpur Sikri to the Agra to Jaipur drive",
        head: ["", "Without the stop", "With the stop"],
        rows: [
          ["Driving distance", "about 240 km", "about 240 km"],
          ["Time on the road", "4 to 5 hours", "4 to 5 hours"],
          ["Total door to door", "4 to 5 hours", "roughly 6 to 7 hours"],
          ["Arrival in Jaipur", "Mid-afternoon", "Late afternoon or early evening"]
        ]
      }],
      ["p", "The thing to understand is that the detour barely adds distance. What it adds is the visit itself. If arriving in Jaipur before dark matters to you, start from Agra by nine."],

      ["h2", "Who should skip it?"],
      ["ul", [
        "Anyone already at their limit after a full Agra day",
        "Families with small children, where two more hours of walking is the thing that ends the day badly",
        "Travellers on a two-day Golden Triangle, where the schedule has no slack at all",
        "Anyone who would rather have the extra time in Jaipur"
      ]],
      ["p", "There is no shame in it. We would rather you saw three places properly than five while exhausted."],
      ["p", "The group that regrets skipping it most often is the one that had the time and dropped it to save an hour. Two hours on a drive you are already making is a cheap way to add a second Mughal capital to the trip, and there is no second chance on a one-week itinerary."],

      ["h2", "What is the best time of day to go?"],
      ["p", "Late morning, if you are driving to Jaipur the same day. Leaving Agra around nine puts you at Fatehpur Sikri by ten, which is early enough that the sandstone has not yet turned into a hotplate and late enough that you are not rushing breakfast."],
      ["p", "In April, May and June, treat that advice as a hard rule rather than a suggestion. There is almost no shade across the courtyards, and the middle of the day there is genuinely punishing. In the cool months the timing matters far less and an afternoon visit is fine."],

      ["h2", "How do you handle the guides and sellers at the gate?"],
      ["p", "Fatehpur Sikri has a reputation for persistent unofficial guides and sellers at the entrance, and it is deserved. The simple protection is to arrive with a licensed guide already with you, which is how our tours run — your guide walks you in, and the approaches stop almost immediately."],
      ["p", "If you are there independently, the rules are the same as anywhere in India: a firm no, no eye contact with persistent sellers, and no agreeing to a price after the service has started. Our [avoiding touts guide](journal/taj-mahal-guide-and-avoiding-touts.html) covers the same ground for Agra."],
      ["tip", "Wear shoes you can slip off. Parts of the site require you to remove them, and the sandstone gets hot in the middle of the day."],

      ["h2", "What is actually worth seeing inside?"],
      ["p", "The site splits into two parts, and knowing that before you arrive saves confusion. One is the palace complex, with the courtyards, the audience halls and the residential buildings — this is the part most people picture. The other is the religious complex around the great mosque, entered through an enormous gateway, which is still in use and where shoes come off."],
      ["p", "If time is short, the palace complex is the part that repays an hour. If you only want one image from the day, it is the view back through that gateway."],

      ["h2", "Can you visit on a Friday?"],
      ["p", "Yes, and this is one of the more useful things to know about it. The Taj Mahal is closed every Friday, which strands a lot of travellers whose dates do not move. Fatehpur Sikri is one of the places we send people on a Friday in Agra, alongside Agra Fort and Mehtab Bagh, so the day is not lost."],

      ["h2", "Is it better from Agra or on the way to Jaipur?"],
      ["p", "On the way, almost always. Going out from Agra and back again is eighty kilometres of driving for the same two hours inside, where folding it into the Jaipur transfer costs you nothing in distance. Every one of our Golden Triangle itineraries that moves from Agra to Jaipur puts it on that leg, including the [3 day private tour](tours/3-days-golden-triangle-private-tour.html)."],
      ["p", "The exception is the Friday case above, and travellers staying two nights in Agra who want a half-day out of the city."],
      ["p", "One practical note for anyone driving themselves: private cars stop at a car park below the site and a shuttle covers the last stretch. It is short, it runs often, and it is included in what you pay at the gate. Allow for it in your timings rather than being surprised by it."],
      ["p", "If you want the stop built into your own dates, [ask for a free itinerary](contact.html?tour=3-days-golden-triangle-private-tour) and we will show you what it does to the timings."],

      ["tours", ["3-days-golden-triangle-private-tour", "4-days-golden-triangle-classic-tour", "agra-local-sightseeing-tour"]],

      ["faq", [
        ["How far is Fatehpur Sikri from Agra?", "About 40 km west, on the road towards Jaipur. From Agra it is roughly an hour each way, which is why it works best as a stop on the transfer rather than a separate trip."],
        ["Is Fatehpur Sikri worth it if I have already seen the Taj Mahal and Agra Fort?", "If you like Mughal architecture, yes — it shows how they lived rather than what they built to be admired. If you are monument-tired, it is the easiest thing on the route to drop."],
        ["How much time should I allow?", "About two hours door to door, including the shuttle from the car park. Ninety minutes inside is comfortable."],
        ["Is there a lot of walking?", "A fair amount, on uneven sandstone, with some sections where shoes come off. Flat shoes and water make the difference."],
        ["Is Fatehpur Sikri open on Fridays?", "Yes. It is one of the places we use on a Friday in Agra, since the Taj Mahal is closed that day."],
        ["Do I need a guide?", "It helps a great deal, because the site is large and very little of it is explained on the ground. Having one with you also ends the approaches from unofficial guides at the entrance."]
      ]]
    ]
  },

{
    slug: "how-to-choose-an-agra-tour-company",
    title: "How to choose a reliable Agra tour company (questions to ask before you pay)",
    date: "2026-12-30", readMins: 9, img: "office",
    excerpt: "Eleven questions that separate a real Agra operator from a reseller, what a straight answer to each sounds like, and the two answers that should end the conversation.",
    keywords: "reliable agra tour company, best taj mahal tour operator, how to choose india tour company, agra tour operator questions, avoid tour scams india",
    body: [
      ["p", "Ask eleven questions before you pay anyone for an Agra tour: who drives, who guides, what is in the price, what is not, who answers the phone at 3 am, what happens if you cancel, and how much money leaves your account before you have seen a plan. A real operator answers all of them in writing within a day. A reseller gets vague around the third one."],
      ["p", "We have run tours out of Agra since 2000 and have hosted over 9,000 travellers, so some of what follows is how we do it. Where that is the case it is marked, because advice from an operator about choosing an operator should be read with that in mind."],

      ["h2", "Who will actually be driving and guiding?"],
      ["p", "This is the question that sorts the market fastest. Plenty of websites selling Agra tours are not operators at all — they take your booking, pass it to whoever is cheapest that week, and you meet a driver who has never heard of the company you paid."],
      ["p", "Ask directly: do you own the car, and is the guide employed or licensed by you? Guides at Indian monuments must hold a Ministry-approved licence, and any operator should be able to confirm theirs without hesitating. Ours are Ministry-approved and English-speaking, in each city, on everything from an [eight-hour Agra day](tours/agra-local-sightseeing-tour.html) to a two-week Rajasthan route."],

      ["h2", "What exactly is in the price?"],
      ["p", "Get the list in writing. A proper inclusions list is dull and specific. Ours reads:"],
      ["ul", [
        "Private air-conditioned car, or train tickets where the tour uses one",
        "Hotel pickup and drop",
        "Monument tickets, booked ahead",
        "Ministry-approved local guide",
        "The guided monument tour itself",
        "Bottled water"
      ]],
      ["p", "What is left out matters as much. Meals beyond hotel breakfast, camera fees at some monuments, tips and personal spending are normally extra, and anyone who implies otherwise is setting up an argument later."],
      ["tip", "If an operator will not put the inclusions in writing before payment, that is the answer. Stop there."],

      ["h2", "Will you take me to shops?"],
      ["p", "Commission from marble, carpet and jewellery shops is a real part of how many Indian tours are priced. The shop pays the driver or the company a cut, and that cut is why a tour can be quoted below what the fuel and the guide actually cost. You then pay for it with two hours of your afternoon and some aggressive selling."],
      ["p", "Ask the question flatly and listen to the shape of the answer. 'We only go if you want to' is fine. 'It is part of the itinerary' means your afternoon is already sold. We take nothing from any shop, which is why our drivers have no reason to stop at one, and if you do want to buy something we will take you somewhere decent."],

      ["h2", "What happens if I cancel?"],
      ["p", "Terms should be a sentence, not a page of conditions you cannot find. Our tours carry free cancellation up to 24 hours before travel, and the window that applies to your booking is stated in your written quote before you pay. Whatever an operator's policy is, it should be written down before you pay, and it should match what the website says."],

      ["h2", "How much do I pay up front?"],
      ["p", "Be suspicious of anyone who wants the full amount to send you an itinerary. A plan is sales material; it costs the operator a little time and nothing else. We charge no deposit to produce one, and most of our day tours are settled in full on the day itself."],
      ["p", "For multi-day tours a deposit at confirmation is normal and reasonable, with the balance at or before the start. What is not reasonable is being unable to find out the split until after you have paid. We put it in writing beforehand."],
      ["table", {
        caption: "What a straight answer sounds like",
        head: ["Question", "Reassuring answer", "Walk away if you hear"],
        rows: [
          ["Who guides?", "A named, Ministry-approved licensed guide", "\"A guide will meet you there\""],
          ["Inclusions?", "A written list, sent before payment", "\"Everything is included\""],
          ["Shopping stops?", "\"Only if you ask for them\"", "\"It is part of the itinerary\""],
          ["Cancellation?", "A specific notice period, in writing", "A link to terms nobody can find"],
          ["Deposit?", "No charge to see a plan", "Full payment before an itinerary"],
          ["Support?", "One number, answered, named on the itinerary", "A general office line, office hours"]
        ]
      }],

      ["h2", "Who answers if something goes wrong at 3 am?"],
      ["p", "Flights are delayed, children get ill, and cars break down at inconvenient hours. The useful question is not whether a company advertises 24/7 support but whether there is one number, whether it is on your itinerary, and whether a human answers it. Ask them to test it with you before you book, by WhatsApp. It takes a minute and tells you a great deal."],

      ["h2", "How long have they actually been operating?"],
      ["p", "A website can be three weeks old and look like a decade. Check for things that take time to accumulate: a physical office you could walk into, reviews spread over years rather than clustered in one month, and consistent contact details across the site, the review platforms and the booking confirmation."],
      ["p", "Our office is in Agra and guests do come in; card payments are taken there. Being able to name a street address is a low bar, but a surprising number of operators cannot clear it."],

      ["h2", "How should I pay?"],
      ["p", "Pay in ways that leave a record. Bank transfer, card and a documented cash payment against an invoice are all normal in India. Our accepted methods are bank transfer, UPI for guests with an Indian account, cash on arrival, card at the Agra office, and SWIFT for guests paying from abroad."],
      ["p", "Treat a request to send money to a personal account, or to a name that does not match the company, as a stop sign. That is the single most common thread in the stories we hear from travellers who lost money — there are more of them in our [India tour scams guide](journal/india-tour-scams-to-avoid.html)."],

      ["h2", "The two answers that should end the conversation"],
      ["ol", [
        "Full payment before you have seen a written itinerary and inclusions list.",
        "Payment to a personal account or to a name that does not match the business."
      ]],
      ["p", "Neither has an innocent explanation. Everything else on this page is a judgement call; these two are not."],
      ["p", "If you want to test all of this on us, send your dates and [ask for a free itinerary](contact.html?tour=taj-mahal-day-tour-from-delhi). You will get a written plan with the price and the inclusions on it, and you will not be asked for money to see it."],

      ["tours", ["taj-mahal-day-tour-from-delhi", "3-days-golden-triangle-private-tour", "agra-local-sightseeing-tour"]],

      ["faq", [
        ["How do I know if an Agra tour company is legitimate?", "A physical address, Ministry-approved guides, a written inclusions list before payment, a clear cancellation policy and payment to a business account. Any company failing two or more of those is worth passing on."],
        ["Should I book a Taj Mahal tour in advance or on arrival?", "In advance for anything with a guide or a specific date, because licensed guides and the better hotels go first. Our [when to book guide](journal/when-to-book-taj-mahal-tour.html) covers the timing."],
        ["Is it normal to pay a deposit?", "For a multi-day tour, yes, with the balance at or before the start. For a day tour, many operators including us settle in full on the day. Paying everything before seeing a plan is not normal."],
        ["Are cheap Taj Mahal tours a scam?", "Not always, but a price well below everyone else usually means the shortfall is made up somewhere — commission shopping stops, an unlicensed guide, or tickets you end up buying yourself at the gate."],
        ["What does a licensed guide mean in India?", "Guides at the main monuments must hold a Ministry-approved licence. It is a real credential and an operator should be able to confirm it for the guide you will actually meet."],
        ["Can I pay in US dollars or by card?", "We take bank transfer, UPI, cash in rupees, card at our Agra office, and SWIFT transfers from abroad. Your bank's fee on an international transfer is charged by them, not by us."]
      ]]
    ]
  },

  {
    slug: "first-trip-to-india-basics",
    title: "First trip to India: e-Visa, money, SIM, dress code and safety basics",
    date: "2026-12-30", readMins: 9, img: "indiaGate",
    excerpt: "The practical things nobody tells first-time visitors to North India — what to sort before you fly, what to do in the first hour at the airport, and what genuinely matters once you are here.",
    keywords: "first trip to india tips, india e-visa tourist, sim card india tourist, what to wear in india, india travel safety first time",
    body: [
      ["p", "Four things to sort before you fly: the e-Visa, a way to pay, a way to get online, and clothes that cover shoulders and knees. Everything else can be handled after you land. India rewards being prepared for those four and is surprisingly forgiving about the rest."],
      ["p", "This is written for first-time visitors doing Delhi, Agra and Jaipur. Longer trips need more; this covers the ground that trips people up."],

      ["h2", "What do you need to do about the visa?"],
      ["p", "Most visitors from the US, UK, Europe and Australia apply online through India's official e-Visa portal before travelling. You upload a passport scan and a photograph, pay the fee, and the approval arrives by email — you print it or keep it on your phone and show it at immigration."],
      ["p", "Two things to get right. Apply through the government portal rather than one of the many lookalike sites that charge a markup for forwarding your form. And leave more time than the stated processing window, because a rejected photograph means starting again."],
      ["tip", "Your passport needs validity beyond your travel dates and blank pages for stamps. Check both the day you book flights, not the week you leave."],

      ["h2", "How should you handle money?"],
      ["p", "India runs on rupees and increasingly on phone payments. As a visitor you will mostly use a mix of card and cash."],
      ["ul", [
        "Cards work in hotels, restaurants and established shops; smaller places are cash",
        "ATMs are widespread in Delhi, Agra and Jaipur, and the airport ones work fine",
        "UPI, the phone payment system everyone here uses, generally needs an Indian bank account",
        "Carry small notes — a 2,000 note is awkward for a 50 rupee purchase",
        "Tell your bank you are travelling, or your first ATM withdrawal may be blocked"
      ]],
      ["p", "For tours, we take bank transfer, cash in rupees, card at our Agra office, and SWIFT transfers from abroad. Day tours are usually settled on the day."],

      ["h2", "How do you get a phone working?"],
      ["p", "An Indian SIM needs your passport and a photograph and involves paperwork at the shop, which is why most short-stay visitors now use an eSIM bought before they fly. It works the moment you land, costs little, and skips the queue entirely."],
      ["p", "If you want a local number, the airport counters in Delhi handle tourist SIMs and know the process. Expect activation to take a little time rather than being instant."],
      ["p", "Hotel wifi in all three cities is generally fine. Being reachable on WhatsApp matters more than data speed, because that is how almost everything here gets arranged, including your driver telling you where he has parked."],

      ["h2", "What should you wear?"],
      ["p", "Cover shoulders and knees and you will be appropriately dressed almost everywhere in North India. That is the whole rule for sightseeing. Loose cotton beats tight anything, in every month."],
      ["p", "At religious sites the bar is higher: heads covered at gurdwaras, shoes off at mosques and temples, and some places ask for legs fully covered. Slip-on shoes save more time than any other packing decision. For the Taj Mahal specifically, our [what to wear guide](journal/what-to-wear-to-the-taj-mahal.html) goes into detail, and our [packing guide](journal/what-to-pack-for-north-india.html) covers the seasons."],

      ["h2", "Is India safe for a first-time visitor?"],
      ["p", "The Golden Triangle is heavily travelled and the practical risks are ordinary ones: pickpocketing in crowds, overcharging, and persistent selling at monuments. Violent crime against tourists is rare. The thing most likely to upset your trip is an upset stomach, not a threat."],
      ["ul", [
        "Bottled or filtered water only, and check the seal",
        "Hot, freshly cooked food is safer than anything that has been sitting out",
        "Agree a price before a rickshaw moves, or use an app",
        "Keep a photo of your passport on your phone and the paper copy elsewhere",
        "A firm, polite 'no thank you' and continuing to walk ends most approaches"
      ]],
      ["p", "We have a fuller piece on this, including advice for women and solo travellers, in [is the Golden Triangle safe](journal/is-the-golden-triangle-safe.html)."],

      ["h2", "How much of the trip should you book before flying?"],
      ["p", "More than you would in Europe, less than a full package. Flights, the first two nights and your airport transfer are worth having locked down, because arriving in Delhi at two in the morning with nothing arranged is a bad introduction to the country."],
      ["p", "Beyond that, the decision is whether you want to assemble trains, drivers, guides and monument tickets yourself or have one plan cover them. Doing it yourself is entirely possible and some people enjoy it. It also means standing in ticket queues in forty degrees, which is where a lot of first-timers decide they would rather not."],

      ["h2", "What should you expect in your first hour?"],
      ["p", "Delhi airport is modern and the immigration queue is the slow part. After that, the first hour is the one where new arrivals most often get caught out, usually by accepting help from someone who is not a driver and then being taken somewhere they did not book."],
      ["p", "The protection is simple: know who is collecting you and what sign they will be holding. On our tours — including a straightforward [Taj Mahal day tour from Delhi](tours/taj-mahal-day-tour-from-delhi.html) — the driver's name and number reach you before you fly, and he waits in the arrivals hall with a board. If anyone else tells you your hotel is closed, your booking is cancelled, or your driver has not come, it is not true."],

      ["h2", "What do first-time visitors most often regret?"],
      ["table", {
        caption: "Common first-trip mistakes",
        head: ["Mistake", "What it costs you", "What to do instead"],
        rows: [
          ["Packing too many days in", "A trip spent in the car", "Three cities, one week, minimum"],
          ["Arriving on a Friday for the Taj", "The main sight of the trip", "Check the Friday closure against your dates"],
          ["No small notes", "Awkwardness all day, every day", "Break a large note at the airport"],
          ["Street ice and tap water", "Two days of your holiday", "Sealed bottles, hot food"],
          ["Booking on price alone", "An afternoon in a carpet shop", "Ask what is included, in writing"]
        ]
      }],
      ["p", "The Friday one is worth repeating because it is the most common and the least recoverable. The Taj Mahal closes every Friday. We plan around it automatically, and if your dates clash we tell you before you book rather than after."],
      ["p", "If you are at the stage of fitting these pieces together, send us your dates and we will come back with a plan — [get a free itinerary](contact.html?tour=3-days-golden-triangle-private-tour), no deposit."],

      ["tours", ["3-days-golden-triangle-private-tour", "taj-mahal-day-tour-from-delhi", "4-days-golden-triangle-classic-tour"]],

      ["faq", [
        ["Do I need a visa to visit India?", "Most visitors apply online for an e-Visa before travelling, through India's official government portal. Apply well ahead of your dates and avoid the third-party sites that add a fee for forwarding the same form."],
        ["Can I use my credit card in India?", "In hotels, restaurants and established shops, yes. Markets, rickshaws and small cafes are cash. Carry both and keep small notes."],
        ["Is it easy to get a SIM card as a tourist?", "A local SIM needs your passport, a photograph and some paperwork. Most short-stay visitors find an eSIM bought before flying is quicker and works the moment they land."],
        ["What should women wear in North India?", "Shoulders and knees covered is the practical standard for sightseeing, with loose cotton in the warm months. Religious sites may ask for more, including a head covering."],
        ["Is tap water safe to drink?", "No. Use sealed bottled or filtered water, including for brushing teeth if your stomach is sensitive, and skip ice in places you are unsure about."],
        ["How much should I tip?", "Tipping is customary and not built into tour prices. There is no fixed rate; most guests judge it by how the day went, for both the guide and the driver."]
      ]]
    ]
  },

{
    slug: "adding-ranthambore-or-varanasi-to-the-golden-triangle",
    title: "Adding Ranthambore or Varanasi to the Golden Triangle: routes and days needed",
    date: "2026-12-30", readMins: 9, img: "ranthambore",
    excerpt: "Tigers or the Ganga — the two most common Golden Triangle extensions, how many days each really needs, what the detour does to your route, and which one suits which traveller.",
    keywords: "golden triangle with ranthambore, golden triangle with varanasi, extend golden triangle, ranthambore tiger safari add on, varanasi from delhi golden triangle",
    body: [
      ["p", "Ranthambore adds two days to a Golden Triangle trip and sits neatly on the road between Agra and Jaipur. Varanasi adds two to three days and does not sit on the route at all — it needs a train east and a flight back. Both work. Which one you choose depends on whether you want tigers or the Ganga, and on how much of your holiday you are willing to spend moving."],
      ["p", "Here is what each extension does to the shape of the trip."],

      ["h2", "How many extra days does each one need?"],
      ["table", {
        caption: "The two extensions compared",
        head: ["", "Ranthambore", "Varanasi"],
        rows: [
          ["Extra days needed", "2", "2 to 3"],
          ["Fits the route?", "Yes, between Agra and Jaipur", "No, it is a separate leg east"],
          ["How you travel", "By the same private car", "Vande Bharat train out, flight back"],
          ["Our package", "[7 days with Ranthambore](tours/7-days-golden-triangle-with-ranthambore.html), {inr:86500}", "[8 days with Varanasi](tours/8-days-golden-triangle-with-varanasi.html), {inr:104000}"],
          ["Best season", "The cooler months, when sightings improve", "October to March"],
          ["Suits", "Families, wildlife travellers, repeat visitors", "Anyone drawn to ritual, river life and photography"]
        ]
      }],
      ["p", "The simplest comparison: our [7 day Golden Triangle](tours/7-days-golden-triangle-tour.html) is {inr:74500} and the same seven days with Ranthambore folded in is {inr:86500}. The difference buys two safaris, two nights beside the park and the park fees. If you have not settled on a length yet, start with [how many days the Golden Triangle needs](journal/golden-triangle-how-many-days.html)."],

      ["h2", "What does Ranthambore actually involve?"],
      ["p", "Ranthambore National Park covers around 1,300 square kilometres of dry forest and lake country in eastern Rajasthan, with a tenth-century fort standing inside it. Safaris run in the morning and the afternoon, in open vehicles, on fixed routes through numbered zones that are allocated rather than chosen."],
      ["p", "On the [7 day Golden Triangle with Ranthambore](tours/7-days-golden-triangle-with-ranthambore.html) you get two safaris. That is enough to see the park and gives you a fair chance of a tiger. If the tiger is the whole point of the trip, two is thin."],

      ["h2", "How many safaris do you need to see a tiger?"],
      ["p", "More than one, and nobody can promise you any number. These are wild animals across 1,300 square kilometres, and anyone quoting you a percentage is making it up."],
      ["p", "What is true is that the odds improve sharply with repetition, because each safari enters a different zone at a different time of day. Our dedicated [3 day Ranthambore tour](tours/3-days-ranthambore-safari-tour.html) runs four safaris across two full days, at {inr:32500} with two nights and all meals included, precisely because four is where the odds start to look reasonable."],
      ["tip", "If seeing a tiger matters more than seeing Jaipur, book the dedicated Ranthambore trip rather than the two-safari extension. Two safaris inside a seven-day tour is a bonus, not a wildlife holiday."],

      ["h2", "Jeep or canter, and does it matter?"],
      ["p", "Safaris run in small open Gypsies and in larger canters. The Gypsy is smaller, quieter and better for photography; the canter carries more people and costs less. Our Ranthambore tours use a shared Gypsy by default, and a private one on request, which is worth asking about if you are carrying a long lens."],
      ["p", "The practical note that catches people out: safari slots and zones are allocated by the park, not by the operator, and they need booking well ahead in the cooler months. Deciding on a tiger safari three days before you want one usually does not work. There is more detail in our [Ranthambore safari guide](journal/ranthambore-safari-guide.html)."],

      ["h2", "What does Varanasi add?"],
      ["p", "Something the Golden Triangle does not have. Delhi, Agra and Jaipur are a tour of Mughal and Rajput architecture; Varanasi is a living city on the Ganga where the thing you are watching is not a monument but daily ritual that has not stopped for a very long time."],
      ["p", "Three things fill the stay. The evening aarti at Dashashwamedh Ghat, with fire and bells and a crowd. A boat at sunrise, when the ghats fill with people bathing and washing and praying and the light is extraordinary. And Sarnath, outside the city, where the Buddha gave his first teaching."],
      ["p", "Our [8 day Golden Triangle with Varanasi](tours/8-days-golden-triangle-with-varanasi.html) runs Delhi, Jaipur and a full day in Agra, then the Vande Bharat east to the river and a flight back to Delhi at the end, at {inr:104000}."],

      ["h2", "Why does Varanasi need a train and a flight?"],
      ["p", "Because it is a long way east of the Golden Triangle and driving there would eat the days you were trying to buy. The route that works takes the Vande Bharat train out and flies back to Delhi, which keeps the travelling to parts of two days rather than most of four."],
      ["p", "If you are already going to be in Varanasi, or arriving independently, the [2 day Varanasi spiritual tour](tours/varanasi-2-days-spiritual-tour.html) covers the aarti, the sunrise boat and Sarnath at {inr:16500}."],

      ["h2", "What is the best time of year for each?"],
      ["p", "Both sit inside the same October to March window that suits the Golden Triangle anyway, but for different reasons. In Ranthambore the cooler months bring better sightings, because animals move more and the light is kinder for photography. In Varanasi the reason is simpler: the ghats in the heat of May are hard work, and the river at dawn in February is not."],
      ["p", "The one thing worth checking against your dates is safari availability, which tightens in the peak months. Everything else on both extensions is bookable closer in."],

      ["h2", "Which extension should you choose?"],
      ["ul", [
        "First trip to India, one week, wants it relaxed: neither — do the Golden Triangle properly",
        "Travelling with children: Ranthambore, easily. A safari beats a fourth fort",
        "Photographers: Varanasi at sunrise, with Ranthambore second",
        "Second visit to India: Varanasi, because it is the most different thing on offer",
        "Short on days but wants one addition: Ranthambore, since it costs you no backtracking"
      ]],
      ["p", "If you are weighing the two, the deciding question is usually how you feel about travel days. Ranthambore is free in route terms. Varanasi is not, and you are paying for it in hours as well as money."],

      ["h2", "Can you do both?"],
      ["p", "Yes, and it lands at around eleven or twelve days by the time both are comfortable. At that length we usually suggest looking at the longer Rajasthan itineraries as well, because once you have the days, Udaipur and Jodhpur start to compete with Varanasi for them."],
      ["p", "Tell us your dates and how many days you actually have, and we will lay out the realistic versions side by side — [ask for a free itinerary](contact.html?tour=7-days-golden-triangle-with-ranthambore), with no deposit to see one."],

      ["tours", ["7-days-golden-triangle-with-ranthambore", "8-days-golden-triangle-with-varanasi", "3-days-ranthambore-safari-tour"]],

      ["faq", [
        ["How many days do I need for the Golden Triangle with Ranthambore?", "Seven is comfortable. Our 7 day tour runs Delhi, Agra, Ranthambore and Jaipur with two safaris, at {inr:86500} per person."],
        ["Will I definitely see a tiger at Ranthambore?", "No, and nobody can promise it. The park covers around 1,300 square kilometres of wild country. Four safaris, as on our dedicated three-day tour, is where the odds become reasonable."],
        ["Is Varanasi worth adding to a first trip to India?", "If you have at least ten days and the ritual side of India interests you, yes. On a tight first week it is better to do Delhi, Agra and Jaipur properly."],
        ["How do you get from the Golden Triangle to Varanasi?", "The Vande Bharat train east, and a flight back to Delhi at the end. Driving would cost you most of two extra days each way."],
        ["Can I add both Ranthambore and Varanasi?", "Yes, at around eleven to twelve days in total. At that length it is worth comparing against the longer Rajasthan routes before deciding."],
        ["When should I book safari slots?", "Well ahead in the cooler months. Zones and slots are allocated by the park rather than the operator, and the popular dates go first."]
      ]]
    ]
  },

  {
    slug: "taj-mahal-in-winter-fog",
    title: "Taj Mahal in winter: fog, timings and whether sunrise is worth it",
    date: "2026-12-06", readMins: 6, img: "tajSunrise",
    excerpt: "Winter is the most comfortable season in Agra, but from mid-December to mid-January morning fog can hide the Taj Mahal at sunrise. Here is how to plan around it.",
    keywords: "taj mahal winter, taj mahal fog, taj mahal in december, taj mahal january fog, taj mahal sunrise winter, best time to visit taj mahal winter",
    body: [
      ["p", "Winter is the most comfortable time to be in Agra, with cool days and clear afternoons. But there is one catch every traveller should plan for: from about mid-December to mid-January, fog rising off the Yamuna river can completely hide the Taj Mahal at sunrise. If a winter sunrise is the whole reason for your trip, it pays to understand this before you book. For the wider seasonal picture, see our [best time to visit the Taj Mahal](journal/best-time-to-visit-taj-mahal.html) guide."],
      ["h2", "When is the fog worst?"],
      ["p", "The foggy window is roughly mid-December to mid-January, and it is heaviest in the hour or two after dawn. On a bad morning you may not see the dome at all until the fog lifts, which can be anywhere from 9 am to early afternoon. By late January mornings are clearer, and by March the sunrise is reliable again."],
      ["tip", "There is no guaranteed hour when the fog clears. If your dates fall in the peak foggy window, keep your Agra plans flexible and do not pin the whole trip on a single sunrise slot."],
      ["h2", "Should you still go at sunrise?"],
      ["p", "Yes, usually. Even in winter, many mornings are only lightly misty, and the Taj half-veiled in soft fog is a beautiful, quieter sight. The crowds are thinnest at opening, and the light is gentle. The risk is simply that on the foggiest mornings the view is limited. A good local guide watches the conditions and can suggest the best plan for your day."],
      ["h2", "A sensible winter plan"],
      ["ul", [
        "Arrive at opening for the thin crowds, accepting that the view may be misty",
        "Keep the late morning free so you can return if the fog is thick at dawn",
        "See Agra Fort and other sights after the Taj, once the day warms up",
        "Dress in layers and wear thick socks — the marble is freezing underfoot in the early morning"
      ]],
      ["p", "One safety point that matters in winter: never drive between Delhi and Agra after dark in the foggy season. Visibility on the expressway can drop to almost nothing. Our tours are timed to avoid night driving in winter — see the [same day Agra tour](journal/same-day-agra-tour-from-delhi.html) or the [Taj Mahal sunrise tour](tours/taj-mahal-sunrise-tour-from-delhi.html)."],
      ["tours", ["taj-mahal-sunrise-tour-from-delhi", "taj-mahal-day-tour-from-delhi", "2-days-taj-mahal-overnight-tour"]],
      ["faq", [
        ["Does fog hide the Taj Mahal in winter?", "It can. From mid-December to mid-January, dense morning fog sometimes obscures the Taj at sunrise. It usually clears later in the day, though there is no fixed time."],
        ["Is it still worth visiting the Taj Mahal in December or January?", "Yes. The weather is comfortable, crowds at opening are thin, and many mornings are only lightly misty. Just keep your plans flexible around the sunrise."],
        ["What should I wear to the Taj Mahal in winter?", "Warm layers and thick socks. The marble platform is very cold underfoot early in the morning, and you walk it without shoes."]
      ]]
    ]
  },
  
  {
    slug: "taj-mahal-sunrise-vs-sunset",
    title: "Taj Mahal sunrise vs sunset: which is better?",
    date: "2026-12-30", readMins: 8, img: "tajPool",
    excerpt: "Sunrise or sunset at the Taj Mahal? Both are beautiful. Here is how they really compare on crowds, light, heat and the shape of your day, and which to choose for your trip.",
    keywords: "taj mahal sunrise vs sunset, best time of day to visit taj mahal, taj mahal sunrise, taj mahal sunset, taj mahal morning or evening",
    body: [
      ["p", "Sunrise, for most people. It has the thinnest crowds, the coolest air and the best light, and the only real cost is the early start. Both beat the harsh midday light, so the honest question is not which is more beautiful but which fits your day — and if you want the sunrise handled for you, see our [Taj Mahal sunrise tour](tours/taj-mahal-sunrise-tour-from-delhi.html)."],
      ["table", {
        caption: "Sunrise and sunset compared",
        head: ["", "Sunrise", "Sunset"],
        rows: [
          ["Crowds", "Thinnest of the day", "Busier — day-trippers still inside"],
          ["Light", "Pink and gold as the sun comes up", "Warm gold in the last hour"],
          ["Temperature", "Comfortable, even in summer", "Still hot in the warm months"],
          ["Time inside", "The full morning if you want it", "Less — the complex closes early"],
          ["The catch", "An early start; winter fog", "The crowd, and a shorter visit"],
          ["Best for", "Photographers, families, anyone in summer", "Late risers, overnight stays"]
        ]
      }],

      ["h2", "Sunrise"],
      ["ul", [
        "Thinnest crowds of the day — the gates are quietest right at opening",
        "Soft, cool light and comfortable temperatures, even in summer",
        "The marble often glows pink and gold as the sun comes up",
        "The catch: an early start, and in winter fog can limit the view"
      ]],
      ["p", "The early start is the part people underestimate and the fog is the part they forget. In December and January, mist on the Yamuna can hold the view back for the first hour, which is beautiful in its own right but not what the photographs promised. February and March give you the cool air without much of the fog."],

      ["h2", "Sunset"],
      ["ul", [
        "Easier if you are not a morning person",
        "Warm golden light on the marble in the last hour",
        "Busier than sunrise, as day-trippers and groups are still around",
        "The complex closes about 30 minutes before sunset, so you have less time inside"
      ]],
      ["p", "That last point does more damage than the crowds. Arriving at four for a six o'clock sunset sounds generous until you are moved towards the gate while the light is still turning. If sunset is your plan, be inside early rather than timing your arrival to the sun."],

      ["h2", "So which should you pick?"],
      ["p", "For most people, sunrise wins — fewer crowds, cooler air and the best light, as long as you can face the early start. Choose sunset if mornings are impossible, or if you are staying overnight in Agra and want a relaxed evening. Staying over lets you do both: sunset one evening, sunrise the next."],
      ["p", "If you want the choice made around your own dates and hotel, [ask for a free itinerary](contact.html?tour=taj-mahal-sunrise-tour-from-delhi) — there is no deposit to see one."],

      ["h2", "Which gate, and does it change anything?"],
      ["p", "It changes the queue more than the view. The East Gate usually has the shortest queues, which matters most at opening when everyone arrives at once. The building itself is approached through the same great gateway whichever entrance you use, so the first sight of it is identical."],
      ["p", "What does change is how long you stand before you get there. On a sunrise visit that difference is the whole advantage, because arriving twenty minutes before opening and then queueing for forty puts you inside after the light has turned."],

      ["h2", "Can you do sunrise on a day trip from Delhi?"],
      ["p", "Yes, and it is the reason our [sunrise tour](tours/taj-mahal-sunrise-tour-from-delhi.html) at {inr:9400} leaves Delhi in the dark. Agra is about 230 km away, three to four hours on the Yamuna Expressway, so a sunrise arrival means a start somewhere around two or three in the morning."],
      ["p", "Many guests find that a fair trade for seeing the Taj Mahal at its quietest and then having the whole day in Agra. Others would rather drive in the morning and see it at four in the afternoon on the {inr:7900} [day tour](tours/taj-mahal-day-tour-from-delhi.html). Neither is wrong; the difference is whether you would rather lose a night's sleep or share the marble."],

      ["h2", "Does the season change which one to pick?"],
      ["p", "It changes how much the early start costs you. From April to June, sunrise is not a preference but the sensible choice, because by eleven the complex is hot enough to shorten anyone's visit. In the cooler months both ends of the day are comfortable and the decision comes down to crowds and sleep."],
      ["p", "The monsoon months bring a third consideration: a cloudy sunrise is simply grey, and the sky after a storm in the evening can be better than anything February offers. If you are travelling July to September, keep the plan loose and decide on the day."],

      ["h2", "The one date that overrules both"],
      ["p", "Friday. The Taj Mahal is closed every Friday, and no gate, guide or ticket changes that. If your week has only one free day and it is a Friday, the question of sunrise or sunset does not arise — see [is the Taj Mahal closed on Friday](journal/is-the-taj-mahal-closed-on-friday.html), and plan around it before you book flights."],

      ["h2", "What about the middle of the day?"],
      ["p", "Harsher than either, and in the warm months genuinely tiring, because the marble and the sandstone courtyards hold the heat and there is very little shade on the approach. The building is still extraordinary at eleven in the morning; it simply photographs flatter and costs you more effort."],
      ["p", "That said, if your only option is midday, go. People talk themselves out of the Taj Mahal waiting for perfect light more often than they regret seeing it in imperfect light. Our [month-by-month guide](journal/best-time-to-visit-agra-month-by-month.html) covers which months make the middle of the day bearable."],

      ["tip", "Whichever you choose, a licensed guide gets you to the best viewpoints at the right moment and through the queues quickly. All our Taj tours include one."],
      ["p", "If you are weighing a day trip against staying the night, [is one day enough for Agra](journal/is-one-day-enough-for-agra.html) makes the case both ways."],

      ["h2", "What to bring either way"],
      ["p", "Less than you would think, because the security check at the gate turns back a surprising amount. Large bags, tripods and food do not get in; a phone, a camera and a bottle of water do. Shoes come off or go into covers at the plinth, so something you can slip out of saves a few minutes at exactly the moment you would rather be looking up."],
      ["p", "For sunrise, a layer you can take off an hour later, because the air at six in a Delhi winter is colder than the forecast suggests. Our [packing guide](journal/what-to-pack-for-north-india.html) covers the rest of the trip."],

      ["tours", ["taj-mahal-sunrise-tour-from-delhi", "2-days-taj-mahal-overnight-tour", "taj-mahal-day-tour-from-delhi"]],

      ["faq", [
        ["Is sunrise or sunset better at the Taj Mahal?", "Sunrise for most people — fewer crowds, cooler air and the best light. Choose sunset if you cannot manage an early start."],
        ["Can you see both sunrise and sunset at the Taj Mahal?", "Yes, if you stay overnight in Agra. A same-day trip from Delhi usually fits only one."],
        ["What time is sunrise at the Taj Mahal?", "The complex opens about 30 minutes before sunrise, which is roughly 6 to 6:45 am depending on the season."],
        ["Which gate should I use?", "The East Gate usually has the shortest queues, which matters most right at opening. The approach to the building is the same from any entrance."],
        ["Is the Taj Mahal foggy at sunrise in winter?", "It can be, in December and January. The mist is atmospheric but it can hold the view back for the first hour. February and March give cool air with less fog."],
        ["Can I do a sunrise visit as a day trip from Delhi?", "Yes. Agra is about 230 km from Delhi, three to four hours on the expressway, so a sunrise arrival means leaving in the small hours. Our sunrise tour is built around that."]
      ]]
    ]
  },
  {
    slug: "taj-mahal-itinerary-from-delhi",
    title: "Taj Mahal itinerary from Delhi: how to plan the perfect visit",
    date: "2026-12-01", readMins: 7, img: "tajGarden",
    excerpt: "A clear, practical plan for seeing the Taj Mahal from Delhi — how long you need, what to see in Agra, and how to fit it into one day or two.",
    keywords: "taj mahal itinerary, taj mahal itinerary from delhi, taj mahal trip plan, agra itinerary, how to plan taj mahal visit",
    body: [
      ["p", "If you are based in Delhi and want to see the Taj Mahal, the planning comes down to a few simple choices: one day or two, car or train, and what else to see in Agra. Here is a clear plan for each, with prices in our [Taj Mahal tour cost](journal/taj-mahal-tour-cost-from-delhi.html) guide and options on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["h2", "How long do you need?"],
      ["p", "The Taj Mahal itself deserves two to three hours. Add Agra Fort and the drive, and a day trip from Delhi runs about twelve hours door to door. That is enough to see the highlights well. If you want a relaxed pace, the Baby Taj, or a second morning at the Taj, stay overnight."],
      ["h2", "The one-day plan"],
      ["ol", [
        "Early pickup in Delhi and drive down the Yamuna Expressway, about 3 to 3.5 hours",
        "Meet your guide in Agra and see the Taj Mahal",
        "Lunch, then Agra Fort",
        "The Baby Taj or a marble-inlay workshop if time allows",
        "Drive back to Delhi by evening"
      ]],
      ["p", "For the earlier, quieter version of this, start before dawn — see our [same day Agra tour from Delhi](journal/same-day-agra-tour-from-delhi.html) guide."],
      ["h2", "The two-day plan"],
      ["p", "An overnight in Agra lets you see the Taj at sunset, sleep over, and return at sunrise the next morning when it is quietest — then add Fatehpur Sikri on the way back. It is the most relaxed way to do it and avoids a long day of driving."],
      ["tip", "Whichever you choose, avoid driving the Delhi to Agra road after dark in winter, when fog can make it dangerous. Plan to be back before nightfall."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "2-days-taj-mahal-overnight-tour"]],
      ["faq", [
        ["How many days do you need for the Taj Mahal?", "One full day from Delhi is enough to see the Taj Mahal and Agra Fort. Two days let you add sunrise, the Baby Taj and Fatehpur Sikri at a relaxed pace."],
        ["How far is the Taj Mahal from Delhi?", "About 230 km, or 3 to 3.5 hours each way on the Yamuna Expressway by car."],
        ["Can I see the Taj Mahal in one day from Delhi?", "Yes. A same-day trip by car or the Gatimaan Express train covers the Taj and Agra Fort comfortably."]
      ]]
    ]
  },
  {
    slug: "is-one-day-enough-for-agra",
    title: "Is one day enough for Agra? Seeing the Taj Mahal and Agra Fort in a day",
    date: "2026-12-30", readMins: 9, img: "agraFort",
    excerpt: "You can see the Taj Mahal and Agra Fort comfortably in a single day. Here is exactly what fits, what to skip, what it costs, and when it is worth staying a second day.",
    keywords: "is one day enough for agra, agra in one day, taj mahal and agra fort in a day, one day agra itinerary, agra day trip or overnight",
    body: [
      ["p", "Short answer: yes, one day is enough to see the two great sights of Agra — the Taj Mahal and Agra Fort — without rushing. Whether you need a second day depends on how much else you want to fit in. Here is what realistically fits, with a full plan in our [Taj Mahal itinerary from Delhi](journal/taj-mahal-itinerary-from-delhi.html) guide."],

      ["h2", "What fits comfortably in one day"],
      ["ul", [
        "The Taj Mahal — two to three hours, ideally at opening",
        "Agra Fort — an hour and a half of the Mughal palace-fortress",
        "Lunch, and a marble-inlay workshop or the Baby Taj if time allows"
      ]],
      ["p", "That is a real day, not a compressed one, and it is what our [Taj Mahal day tour from Delhi](tours/taj-mahal-day-tour-from-delhi.html) is built around. The two monuments are about fifteen minutes apart, which is what makes it work — nothing else on this list of Indian cities puts two sights of that calibre so close together."],

      ["h2", "What needs a second day"],
      ["p", "If you also want Fatehpur Sikri, Mehtab Bagh for the sunset view across the river, or a slow sunrise and sunset at the Taj, a day is not enough. That is when an overnight makes sense — you see more, and you avoid a long day of driving from Delhi."],
      ["p", "The quiet monuments are the ones a day trip loses: the Baby Taj, Akbar's tomb at Sikandra, the working inlay workshops. Our guide to [Agra beyond the Taj Mahal](journal/agra-beyond-the-taj-mahal.html) is a list of exactly what you are trading away."],

      ["h2", "Day trip or overnight: the honest comparison"],
      ["table", {
        caption: "One day against two",
        head: ["", "Day trip from Delhi", "Overnight in Agra"],
        rows: [
          ["What you see", "Taj Mahal, Agra Fort", "Both, plus the quiet monuments"],
          ["Taj visits", "One, sunrise or afternoon", "Sunset and sunrise"],
          ["Hours in the car", "Six to eight, there and back", "Three to four each way, split"],
          ["Our price, from", "{inr:7900} day tour, {inr:9400} sunrise", "{inr:18500} for two days"],
          ["Suits", "A fixed week, one spare day", "Anyone with a night to spare"]
        ]
      }],
      ["p", "The decision usually comes down to the car rather than the monuments. A day trip from Delhi is six to eight hours on the road in a single day; the overnight splits that in two and gives you the Taj twice. If you want both versions priced for your dates, [ask for a free itinerary](contact.html?tour=taj-mahal-day-tour-from-delhi)."],

      ["h2", "How to make one day work"],
      ["p", "Three things decide it. Start at opening rather than mid-morning, because the first hour is the one with light and without queues. Use a licensed guide, who gets you through the entry process and to the viewpoints in the right order instead of wandering. And eat lunch between the two monuments rather than before them, so the Taj gets the cool part of the day."],
      ["p", "The East Gate usually has the shortest queues, which matters most right at opening when everyone arrives together."],

      ["h2", "Who should not try it in one day"],
      ["p", "Anyone travelling with small children or someone who tires easily. The day works because it is tight, and a six-to-eight-hour round trip by road with two major monuments in the middle leaves no slack for a nap, a tantrum or a slow lunch. Two days costs one hotel night and removes the whole problem."],
      ["p", "Photographers are the other group. One visit gives you one set of light, and the hour you most want is the one you are either arriving for or leaving in. If the pictures are the point, stay the night."],

      ["tip", "Agra Fort is open every day, including Fridays when the Taj is closed. If your only day in Agra is a Friday, see the Fort and other sights and plan the Taj for another time."],

      ["h2", "Sunrise or afternoon, on a single day?"],
      ["p", "Sunrise, if you can face leaving Delhi in the small hours. It buys the thinnest crowds and the best light, and it leaves the whole day in Agra afterwards rather than a dash back. The afternoon version is the easier trip and still a good one — the comparison is in [sunrise vs sunset](journal/taj-mahal-sunrise-vs-sunset.html)."],
      ["p", "In April, May and June, the question largely answers itself. By noon the marble and the sandstone courtyards are hot enough to shorten anyone's visit, so the early start stops being a preference."],

      ["h2", "Getting there, and what it does to the day"],
      ["p", "Agra is about 230 km from Delhi, three to four hours on the Yamuna Expressway, which is a good road. The alternative is the Gatimaan Express, leaving Hazrat Nizamuddin at 8:10 am and arriving in about a hundred minutes — faster, more comfortable, and with the catch that it does not run on Fridays, when the Taj Mahal is closed anyway."],
      ["p", "The train does not buy you a longer day in Agra so much as a calmer one, because you arrive rested rather than after four hours of road. Against that, the car waits for you and the train does not, which matters on the return leg if a monument runs long. Our [Delhi to Agra comparison](journal/delhi-to-agra-car-train-or-bus.html) puts both side by side."],

      ["h2", "What a day trip cannot give you"],
      ["p", "Time to be unhurried. Everything on the one-day plan is achievable, but it is achievable because it is scheduled, and the pleasure of Agra at a second-day pace is that nothing is. Guests who stay over most often mention sitting at Mehtab Bagh at sunset with thirty people instead of three thousand, which is not a thing a day trip can reach."],

      ["h2", "What about Friday?"],
      ["p", "It changes the day completely, because the Taj Mahal is closed every Friday and nothing gets you in. Agra Fort, Itimad-ud-Daulah, Akbar's tomb at Sikandra, Mehtab Bagh and Fatehpur Sikri are all open, so a Friday in Agra is a perfectly good day of sightseeing — it is just not the day you came for."],
      ["p", "The fix is to check your dates before booking flights rather than after, and if Friday is your only free day, to move the Taj to another trip or another day of the week. We flag the clash when we quote; more detail is in [is the Taj Mahal closed on Friday](journal/is-the-taj-mahal-closed-on-friday.html)."],

      ["h2", "The one-day verdict"],
      ["p", "For most visitors, one well-planned day covers the essentials and leaves a strong impression. Start early, use a guide to move quickly through the queues, and you will not feel rushed. For more time and a calmer pace, stay the night."],

      ["tours", ["taj-mahal-day-tour-from-delhi", "agra-local-sightseeing-tour", "2-days-taj-mahal-overnight-tour"]],

      ["faq", [
        ["Is one day enough to see Agra?", "Yes. One day covers the Taj Mahal and Agra Fort comfortably. Add a second day for Fatehpur Sikri, the Baby Taj, or both a sunset and a sunrise at the Taj."],
        ["Can you see the Taj Mahal and Agra Fort in one day?", "Yes, easily. The two are about 15 minutes apart, and together they take half a day with lunch in between."],
        ["Is Agra Fort open on Fridays?", "Yes. Agra Fort is open every day, which makes it a good choice on Fridays when the Taj Mahal is closed."],
        ["Is it better to do Agra as a day trip or stay overnight?", "A day trip works if your week is fixed; it means six to eight hours in the car in one day. An overnight splits the driving and lets you see the Taj at both sunset and sunrise."],
        ["How much does a one-day Agra trip cost?", "Our Taj Mahal day tour from Delhi starts at {inr:7900} per person, the sunrise version at {inr:9400} and the two-day overnight at {inr:18500}."],
        ["What should I skip if I only have one day?", "Fatehpur Sikri and Mehtab Bagh. Both deserve time, and neither fits around the two main monuments in a single day."]
      ]]
    ]
  },
  
  
  {
    slug: "what-to-wear-to-the-taj-mahal",
    title: "What to wear to the Taj Mahal: dress code, shoes and winter layers",
    date: "2026-11-23", readMins: 4, img: "taj",
    excerpt: "There is no strict dress code at the Taj Mahal, but a few sensible choices make the visit far more comfortable — especially the shoes and, in winter, warm socks.",
    keywords: "what to wear to taj mahal, taj mahal dress code, taj mahal shoes, taj mahal clothing, taj mahal what to wear winter",
    body: [
      ["p", "There is no strict dress code at the Taj Mahal — you do not need to cover up as you would at a mosque — but a few sensible choices make the visit much more comfortable. Here is what to wear, and what to leave at the hotel. For the wider trip, see our [what to pack for North India](journal/what-to-pack-for-north-india.html) guide."],
      ["h2", "Clothing"],
      ["p", "Light, comfortable, modest clothing works best. Shoulders and knees covered is respectful and keeps the sun off. In summer, breathable cotton; in winter, layers you can add and remove as the day warms up."],
      ["h2", "Shoes matter most"],
      ["p", "You remove your shoes to step onto the marble platform (or wear the shoe covers given with the ticket). Slip-on shoes save a lot of fuss. In winter, bring thick socks — the marble is freezing underfoot in the early morning, and you will be glad of them."],
      ["tip", "Foreign-ticket holders are given free shoe covers with their Taj ticket, so you can keep your shoes on over them on the platform."],
      ["h2", "What not to bring"],
      ["ul", [
        "Large bags — only small bags are allowed inside; free lockers are at the gates",
        "Food, tripods, drones, and anything sharp",
        "Tobacco and lighters"
      ]],
      ["p", "Sunglasses, a hat and sunscreen are worth it most of the year; a warm layer and socks in winter. That is really all you need to be comfortable."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "agra-local-sightseeing-tour"]],
      ["faq", [
        ["Is there a dress code for the Taj Mahal?", "No strict dress code, but modest, comfortable clothing with shoulders and knees covered is respectful and practical."],
        ["Do you have to take your shoes off at the Taj Mahal?", "On the raised marble platform, yes — or wear the shoe covers provided. Slip-on shoes make it easiest."],
        ["What should I wear to the Taj Mahal in winter?", "Warm layers and thick socks. Mornings are cold and the marble is freezing underfoot before the sun is up."]
      ]]
    ]
  },
  {
    slug: "visiting-taj-mahal-with-kids",
    title: "Visiting the Taj Mahal with kids: a family guide",
    date: "2026-11-21", readMins: 5, img: "tajGarden",
    excerpt: "The Taj Mahal is an easy, rewarding visit with children — entry is free for under-15s. Here is how to keep a family day smooth, comfortable and fun.",
    keywords: "taj mahal with kids, taj mahal with children, family taj mahal tour, taj mahal for families, agra with kids",
    body: [
      ["p", "The Taj Mahal is a surprisingly easy outing with children. There is space to run in the gardens, the story of the building captures young imaginations, and entry is free for everyone under 15. Here is how to make a family day go smoothly, with the full day planned in our [same day Agra tour from Delhi](journal/same-day-agra-tour-from-delhi.html) guide."],
      ["h2", "The practical basics"],
      ["ul", [
        "Children under 15 enter free, both Indian and foreign",
        "Strollers are awkward on the steps and platform — a baby carrier is easier",
        "Toilets and free lockers are at the gates; water bottles are allowed inside",
        "The gardens give little ones room to move between the quieter photo stops"
      ]],
      ["h2", "Timing with children"],
      ["p", "Go at opening. The air is cool, the crowds are thin, and you avoid the midday heat and the long late-morning queues. A private tour lets you set the pace around naps and meals rather than a group schedule."],
      ["tip", "Turn it into a story. Telling children the tale of Shah Jahan and Mumtaz Mahal before you arrive turns a big white building into something they remember. A good guide is brilliant at this."],
      ["h2", "Keeping the day comfortable"],
      ["p", "A private car means a safe car seat is possible, you control the stops, and tired children can rest on the drive. Pair the Taj with a short visit to Agra Fort, and keep lunch somewhere relaxed rather than rushing a third sight."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-luxury-car-tour-from-delhi", "2-days-taj-mahal-overnight-tour"]],
      ["faq", [
        ["Is the Taj Mahal free for children?", "Yes. Entry is free for all children under 15, both Indian and foreign nationals."],
        ["Is the Taj Mahal good to visit with kids?", "Yes. There is space in the gardens, the story engages children, and a morning visit avoids the heat and crowds."],
        ["Can you take a stroller into the Taj Mahal?", "You can bring one, but the steps and marble platform make a baby carrier far easier for small children."]
      ]]
    ]
  },
  {
    slug: "when-to-book-taj-mahal-tour",
    title: "How far ahead should you book a Taj Mahal tour?",
    date: "2026-11-19", readMins: 4, img: "privateCar",
    excerpt: "When to book a Taj Mahal tour from Delhi — how much lead time you really need in peak season versus quiet months, and when last-minute is fine.",
    keywords: "when to book taj mahal tour, how far in advance taj mahal tour, book taj mahal tour, taj mahal tour booking time, agra tour advance booking",
    body: [
      ["p", "A common question before a trip: how early do I need to book a Taj Mahal tour? The honest answer depends on the season. Here is a simple guide, with prices in our [Taj Mahal tour cost](journal/taj-mahal-tour-cost-from-delhi.html) guide and options on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["h2", "Peak season: book early"],
      ["p", "From October to March, and especially around Christmas, New Year and long weekends, Agra is busy and good cars, guides and hotels get booked out. Aim to arrange your tour two to four weeks ahead for these dates. Over the New Year period, earlier is better still."],
      ["h2", "Quiet months: more flexible"],
      ["p", "In the hotter and monsoon months, from April to September, there is far less pressure. A few days' notice is usually enough, and sometimes a day or two. Even then, booking ahead gets you the better guide and a fixed, written price rather than a rushed arrangement."],
      ["tip", "Whenever you book, get the price in writing with everything included — car, driver, guide, tickets and tolls. A fixed quote protects you from surprises on the day."],
      ["h2", "Can you book last minute?"],
      ["p", "Often yes, outside the peak dates — we do arrange next-day tours. But the closer to the day, the less choice you have. If your dates are fixed, booking ahead simply gives you the best car, the best guide and peace of mind."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express"]],
      ["faq", [
        ["How far in advance should I book a Taj Mahal tour?", "Two to four weeks in peak season (October to March, and around New Year). A few days is usually fine in the quieter, hotter months."],
        ["Can I book a Taj Mahal tour last minute?", "Often yes, outside peak dates — next-day tours are possible. But booking ahead gets you the better guide, car and a fixed price."],
        ["When is Agra busiest?", "October to March, and especially the Christmas-to-New-Year period and long weekends."]
      ]]
    ]
  },
  {
    slug: "same-day-agra-tour-case-study",
    title: "A same-day Agra tour, hour by hour: one guest's day from Delhi",
    date: "2026-11-17", readMins: 6, img: "privateCar",
    excerpt: "A real example of how a same-day Agra tour from Delhi runs, hour by hour — pickup to drop-off — so you know exactly what to expect before you book.",
    keywords: "same day agra tour example, taj mahal day trip example, agra tour hour by hour, delhi to agra day tour story, what is a same day agra tour like",
    body: [
      ["p", "To show what a same-day Agra tour actually feels like, here is how a recent trip ran for a couple staying in Delhi — pickup to drop-off, hour by hour. It is a typical day on our [same day Agra tour from Delhi](journal/same-day-agra-tour-from-delhi.html), and it answers the question most people have before booking: what does the day really look like?"],
      ["h2", "The day, hour by hour"],
      ["ol", [
        "6:00 am — pickup from their hotel in central Delhi in a private car",
        "6:20 am — onto the Yamuna Expressway with a packed breakfast box",
        "9:30 am — arrive in Agra and meet their licensed local guide",
        "9:45 am — enter the Taj Mahal through the East Gate, ahead of the coach groups",
        "12:30 pm — lunch at a rooftop restaurant with a view of the Taj",
        "1:45 pm — Agra Fort, with the story of Shah Jahan and the view across the river",
        "3:15 pm — a quick stop at a marble-inlay workshop to see the craft up close",
        "4:00 pm — start back on the expressway",
        "7:15 pm — dropped at their Delhi hotel"
      ]],
      ["h2", "What made the day work"],
      ["ul", [
        "An early start, so the Taj was seen before the crowds and the heat",
        "Tickets bought in advance, so no counter queue",
        "A guide who moved them through quickly and told the story well",
        "A fixed price agreed beforehand — car, driver, guide and tickets all included"
      ]],
      ["tip", "The single biggest thing that makes a same-day trip pleasant is leaving Delhi early. The couple were at the Taj as it opened and had the quiet, cool part of the morning to themselves."],
      ["p", "Thirteen hours, door to door, and they were back in Delhi for dinner having seen the two great sights of Agra without feeling rushed. If that sounds like your kind of day, the options are on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-luxury-car-tour-from-delhi"]],
      ["faq", [
        ["How long is a same-day Agra tour from Delhi?", "About 12 to 13 hours door to door, including roughly 3 to 3.5 hours of driving each way."],
        ["What does a same-day Agra tour include?", "A private car and driver, a licensed guide in Agra, and the Taj Mahal and Agra Fort, with tickets and tolls included on our tours."],
        ["Is a same-day Agra tour rushed?", "Not if you start early. Leaving Delhi around 6 am means you see the Taj before the crowds and have a relaxed day."]
      ]]
    ]
  },
  {
    slug: "gatimaan-express-day-trip-case-study",
    title: "By train to the Taj: a Gatimaan Express day trip, start to finish",
    date: "2026-11-15", readMins: 6, img: "privateCar",
    excerpt: "A real example of a Taj Mahal day trip from Delhi by the Gatimaan Express train — how the day ran, what it was like on board, and who it suits best.",
    keywords: "gatimaan express taj mahal, taj mahal by train example, gatimaan express day trip, delhi to agra train tour, taj mahal train tour story",
    body: [
      ["p", "Not everyone wants to spend seven hours in a car. Here is how a Taj Mahal day trip by the Gatimaan Express train ran for a solo traveller from Delhi — what the day looked like, what the train was like, and who this option suits. For the full details, see our [Gatimaan Express guide](journal/gatimaan-express-delhi-to-agra.html) and the [Taj Mahal tour by Gatimaan Express](tours/taj-mahal-tour-by-gatimaan-express.html)."],
      ["h2", "The day, start to finish"],
      ["ol", [
        "7:30 am — reach Hazrat Nizamuddin station in Delhi",
        "8:10 am — the Gatimaan Express departs; breakfast is served on board",
        "9:50 am — arrive at Agra Cantt, where the guide and car are waiting",
        "10:15 am — the Taj Mahal, then Agra Fort",
        "1:30 pm — lunch and a little free time",
        "5:50 pm — the Gatimaan Express back to Delhi, with an evening snack on board",
        "7:30 pm — back at Nizamuddin station"
      ]],
      ["h2", "What the train was like"],
      ["p", "Fast, clean and comfortable, with airline-style catering included. The traveller skipped the expressway entirely, read on the way down, and arrived relaxed rather than road-weary. A guide and car met the train, so there was no scramble for a taxi at the station."],
      ["tip", "The Gatimaan Express does not run on Fridays — which does not matter, since the Taj Mahal is closed on Fridays anyway. Plan the trip for any other day."],
      ["h2", "Who the train suits"],
      ["ul", [
        "Solo travellers and couples, where train tickets are economical",
        "Anyone who would rather not spend the day in a car",
        "Travellers short on time who want a fixed, reliable schedule"
      ]],
      ["p", "For groups of three or more, a private car often works out cheaper and more flexible — our [Taj Mahal tour cost](journal/taj-mahal-tour-cost-from-delhi.html) guide compares the two."],
      ["tours", ["taj-mahal-tour-by-gatimaan-express", "taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi"]],
      ["faq", [
        ["How long is the Gatimaan Express from Delhi to Agra?", "About 100 minutes each way. It leaves Nizamuddin at 8:10 am and reaches Agra Cantt around 9:50 am."],
        ["Does the Gatimaan Express run on Fridays?", "No. It does not run on Fridays, but the Taj Mahal is closed on Fridays anyway, so plan for another day."],
        ["Is the Taj Mahal tour by train better than by car?", "The train suits solo travellers and couples who want to avoid the drive. For three or more, a private car is usually cheaper and more flexible."]
      ]]
    ]
  },
  {
    slug: "taj-mahal-tour-cost-from-delhi",
    title: "How much does a Taj Mahal tour cost? Prices from Delhi for 2027",
    date: "2026-12-06", readMins: 6, img: "privateCar",
    excerpt: "What a Taj Mahal tour from Delhi actually costs in 2027 — same-day by car, sunrise, Gatimaan Express and luxury options — and what should always be included in the price.",
    keywords: "taj mahal tour cost, taj mahal tour price from delhi, how much does it cost to tour the taj mahal, taj mahal tour package price, taj mahal day trip cost",
    body: [
      ["p", "Before anyone books a Taj Mahal trip from Delhi, they ask the same thing: what will it cost? The honest answer is that it depends on how you travel, how many of you there are and what is included — but the ranges are clear, and so is what a fair price should cover. Here is the 2027 picture, with the full list on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["h2", "What a private Taj Mahal tour costs in 2027"],
      ["p", "As a guide, our private tours — with an air-conditioned car, driver, a licensed guide at the Taj and all monument tickets — start at:"],
      ["ul", [
        "Same day Agra tour by car: from ₹7,900 per person",
        "Taj Mahal sunrise tour: from ₹9,400 per person",
        "Taj Mahal tour by Gatimaan Express train: from ₹11,500 per person",
        "Luxury car tour with a five-star lunch: from ₹16,500 per person"
      ]],
      ["p", "The price per person falls as the group grows, because the cost of the car and driver is shared. A solo traveller pays the most per head; a family or group of four pays far less each. Two people usually sit in the middle."],
      ["h2", "What the price should include"],
      ["ul", [
        "Air-conditioned car and driver, with fuel, tolls, parking and driver allowance",
        "A licensed local guide at the Taj Mahal and Agra Fort",
        "All monument entry tickets, including the extra ₹200 mausoleum ticket",
        "Bottled water in the car, and all taxes"
      ]],
      ["tip", "A cheap quote that leaves out tickets, the guide or tolls is not cheaper by the end of the day. Every quote we send is fixed in writing before you pay, so compare like with like."],
      ["h2", "What is usually not included"],
      ["ul", [
        "Lunch, unless the package says so (the luxury tour includes a five-star buffet)",
        "Personal shopping and tips for the guide and driver",
        "Any monument you add on the day that was not in the plan"
      ]],
      ["h2", "How to keep the cost down"],
      ["ul", [
        "Travel as a group of three or four — the per-person price drops the most here",
        "Go by car rather than train if there are three or more of you",
        "Choose a local restaurant over the five-star lunch",
        "Do it as a same-day trip rather than an overnight stay"
      ]],
      ["p", "Whichever you pick, book with a licensed Agra operator who quotes a fixed price. For how the day runs, see our [same day Agra tour from Delhi](journal/same-day-agra-tour-from-delhi.html) guide, and for entry fees and timings, our [Taj Mahal ticket price and timings](journal/how-to-book-taj-mahal-tickets-online.html) guide."],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express"]],
      ["faq", [
        ["How much does a Taj Mahal tour from Delhi cost?", "A private same-day tour by car starts around ₹7,900 per person, including the car, driver, a licensed guide and all monument tickets. Sunrise, train and luxury tours cost more."],
        ["Is it cheaper to go to Agra by car or by train?", "By car for groups of three or more, since the car cost is shared. For one or two people the Gatimaan Express train can work out similar."],
        ["Does the tour price include Taj Mahal tickets?", "On our tours, yes. All monument tickets, including the ₹200 main mausoleum ticket, are included in the quoted price."],
        ["What is the cheapest way to see the Taj Mahal from Delhi?", "A same-day tour by car, travelling as a group of three or four, is the most economical way to do it with a private car and guide."]
      ]]
    ]
  },
  {
    slug: "how-to-book-taj-mahal-tickets-online",
    title: "How to book Taj Mahal tickets online: a step-by-step guide for 2027",
    date: "2026-12-06", readMins: 5, img: "taj",
    excerpt: "Book Taj Mahal tickets online in a few minutes on the official ASI portal — the exact steps, the current 2027 prices, and how to avoid the ticket scams outside the gate.",
    keywords: "taj mahal ticket online, how to book taj mahal tickets online, taj mahal online booking, taj mahal e ticket, buy taj mahal tickets",
    body: [
      ["p", "You can buy Taj Mahal tickets online in a few minutes, and it is worth doing — online tickets are a little cheaper and let you use a faster entry line. Here is exactly how, with the current rates from our [Taj Mahal ticket price and timings](journal/how-to-book-taj-mahal-tickets-online.html) guide."],
      ["h2", "Where to book"],
      ["p", "The official portal is the Archaeological Survey of India (ASI) online ticketing site. Use only the official ASI site. Avoid third-party sellers who add a markup, and never buy from anyone outside the gate who says the online system is down — that is the most common scam in Agra."],
      ["h2", "Step by step"],
      ["ol", [
        "Open the official ASI online ticket website",
        "Choose the Taj Mahal and your date of visit",
        "Select your nationality — Indian, SAARC or foreigner",
        "Add the extra mausoleum ticket if you want to enter the inner tomb",
        "Enter each visitor's details",
        "Pay by card, UPI or net banking",
        "Save the QR-code e-ticket on your phone"
      ]],
      ["h2", "Current ticket prices"],
      ["ul", [
        "Indian citizens: ₹50",
        "SAARC and BIMSTEC nationals: ₹540",
        "Foreign nationals and NRIs: ₹1,100",
        "Main mausoleum (inner tomb): an extra ₹200",
        "Children under 15: free"
      ]],
      ["tip", "Online tickets usually get a slightly faster line than the cash counter. Keep the QR code ready on your phone, and carry the same ID or passport you booked with."],
      ["h2", "A few things to know before you go"],
      ["ul", [
        "The Taj Mahal is closed every Friday — book any other day",
        "It opens about 30 minutes before sunrise; the ticket window stops selling 45 minutes before sunset",
        "No food, tripods or drones are allowed inside; there are free lockers at each gate"
      ]],
      ["p", "If you would rather not queue at all, our guided [Taj Mahal sunrise tour](tours/taj-mahal-sunrise-tour-from-delhi.html) buys the tickets for you and takes you straight in. See every option on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["tours", ["taj-mahal-sunrise-tour-from-delhi", "taj-mahal-day-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express"]],
      ["faq", [
        ["Can I book Taj Mahal tickets online?", "Yes, on the official ASI online ticketing portal. Online tickets are cheaper than the counter and usually allow a faster entry line."],
        ["How much is a Taj Mahal ticket in 2027?", "₹50 for Indians, ₹540 for SAARC nationals and ₹1,100 for foreigners, plus ₹200 to enter the main mausoleum. Children under 15 are free."],
        ["Do I need to print the Taj Mahal e-ticket?", "No. The QR code on your phone is enough. Carry the ID or passport you booked with."],
        ["Is the Taj Mahal open on Fridays?", "No, it is closed every Friday, so book your visit for any other day."]
      ]]
    ]
  },
  {
    slug: "which-taj-mahal-tour-to-choose",
    title: "Which Taj Mahal tour is best? Sunrise vs same-day vs train vs overnight",
    date: "2026-12-04", readMins: 7, img: "tajSunrise",
    excerpt: "Four ways to see the Taj Mahal from Delhi: a same-day car tour, a sunrise visit, the Gatimaan Express train, or an overnight in Agra. How to pick the right one for your trip.",
    keywords: "which taj mahal tour is best, taj mahal tour from delhi, same day agra tour or overnight, taj mahal sunrise vs day tour, gatimaan express or car to agra",
    body: [
      ["p", "Almost everyone who visits Delhi wants to see the Taj Mahal, and there are four sensible ways to do it: a same-day tour by car, a same-day tour that starts at sunrise, a day tour on the Gatimaan Express train, or an overnight stay in Agra. They cost different amounts and suit different kinds of traveller. Here is how to choose, with the full list on our [Taj Mahal tour packages](taj-mahal-tour-packages.html) page."],
      ["h2", "The quick answer"],
      ["ul", [
        "Short on time and on a budget: the same-day Agra tour by car",
        "Want the Taj at its most beautiful: the sunrise tour",
        "Hate long car journeys: the Gatimaan Express train tour",
        "Want a relaxed trip and the Taj twice: an overnight in Agra"
      ]],
      ["h2", "Taj Mahal at sunrise"],
      ["p", "The Taj Mahal is at its best in the first hour after the gates open: soft light, thin crowds and cool air. A sunrise tour means an early start from Delhi, but it is the single best decision you can make about timing. If photographs matter to you, choose this one. The full reasoning is in our guide to [the best time to visit the Taj Mahal](journal/best-time-to-visit-taj-mahal.html)."],
      ["h2", "Same-day Agra tour by car"],
      ["p", "The classic day trip: leave Delhi after dawn, drive about three hours down the Yamuna Expressway, see the Taj Mahal and Agra Fort with a guide, and return the same evening. It is the most flexible and usually the best value, because the car is yours for the whole day and the plan bends around you rather than a timetable."],
      ["h2", "By Gatimaan Express train"],
      ["p", "If a long car journey is not for you, India's fastest train reaches Agra in about 100 minutes. You still get a private car, guide and driver for the sightseeing in Agra itself; only the Delhi to Agra legs are by train. It is calm, quick and comfortable, and a good choice in the foggy winter weeks when the expressway can slow down."],
      ["h2", "An overnight in Agra"],
      ["p", "Two days removes all the rush. You reach Agra in the afternoon, see Agra Fort and sunset at Mehtab Bagh, sleep in Agra, and visit the Taj Mahal at sunrise the next morning with no early drive from Delhi. It is the most relaxed option and the one most couples prefer."],
      ["h2", "So which one?"],
      ["p", "For most first-time visitors with a single free day, the sunrise car tour is the sweet spot of price, flexibility and that first-light view. If you have a spare evening, the overnight is worth it. Whichever you lean towards, tell us your dates and we will confirm a fixed price before you book."],
      ["tours", ["taj-mahal-sunrise-tour-from-delhi", "taj-mahal-day-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express", "2-days-taj-mahal-overnight-tour"]],
      ["faq", [
        ["Is the sunrise Taj Mahal tour worth the early start?", "For most people, yes. The light is softer, the crowds are thinner and the air is cooler. If photographs or a calm first impression matter to you, the sunrise tour is the one to pick."],
        ["Is it better to go to Agra by car or by Gatimaan Express train?", "Car is more flexible and usually better value; the train is faster and calmer and avoids a long road journey. In the foggy winter weeks the train is often the safer bet for timing."],
        ["Should I do a same-day Taj Mahal tour or stay overnight in Agra?", "A same day tour is enough to see the Taj Mahal and Agra Fort well. An overnight removes the rush and lets you see the Taj at sunrise without the early drive from Delhi, which suits couples and slower travellers."],
        ["Is the Taj Mahal closed on any day?", "Yes, every Friday. We plan around it and will warn you before you book if your dates fall on a Friday."],
        ["Are all these tours private?", "Yes. Every tour is private: your own car, driver and licensed guide, with departure times you choose."]
      ]]
    ]
  },
  
  {
    slug: "family-golden-triangle-trip-example",
    title: "A family Golden Triangle trip: how we plan a relaxed 5 days with kids",
    date: "2026-12-02", readMins: 6, img: "amber",
    excerpt: "A sample 5-day Golden Triangle built the way we plan family trips: shorter drives, hands-on stops, and time to rest. An example of how we tailor a private tour for travellers with children.",
    keywords: "golden triangle with kids, family tour india, golden triangle family itinerary, india tour with children, family friendly golden triangle",
    body: [
      ["p", "This is a sample trip rather than a specific booking: it shows how we plan a Golden Triangle for a family with children, so you can see the way we tailor a private tour. The brief is a common one: parents with two kids, roughly ten days in India, who want the headline sights without exhausting drives or a rigid schedule. Here is how we would shape five of those days across Delhi, Agra and Jaipur. The bookable versions are on our [Golden Triangle tour packages](golden-triangle-tour-packages.html) page."],
      ["h2", "The planning brief"],
      ["ul", [
        "Family of four, including children",
        "Wants the Taj Mahal, a fort and some hands-on fun, not a monument marathon",
        "Shorter driving days and a relaxed pace",
        "Flexible timings so nap times and meltdowns do not derail the day"
      ]],
      ["h2", "Day 1 — Delhi, gently"],
      ["p", "A light first day to settle in: Humayun's Tomb with space to run, a cycle-rickshaw ride through Old Delhi, which children usually love, and an early dinner. Nothing that demands patience before the body clock has adjusted."],
      ["h2", "Day 2 — Delhi to Agra"],
      ["p", "A mid-morning start so no one is woken at dawn, three hours on the expressway with a planned snack stop, and the afternoon at Agra Fort, which is full of gates, courtyards and ramparts to explore. The Taj is kept for the next morning."],
      ["h2", "Day 3 — Taj Mahal, then Jaipur"],
      ["p", "The Taj Mahal early, before the heat and the crowds, then the drive to Jaipur broken at Fatehpur Sikri and often the Chand Baori stepwell, which looks like something from a film. Snacks and stories keep the longest drive of the trip bearable."],
      ["h2", "Day 4 — Jaipur for families"],
      ["p", "Amber Fort in the morning, then the lighter side of Jaipur: the Jantar Mantar, which is really a giant playground of instruments, a puppet show, and the bazaars for block-printed textiles and toys. We build in an afternoon rest at the hotel pool."],
      ["h2", "Day 5 — back to Delhi"],
      ["p", "An easy final morning and the drive back to Delhi, timed around the onward flight. The point of planning it this way is simple: fewer things, more time for each, and a schedule that bends around the children rather than the other way round."],
      ["p", "Every trip we run is private, so a plan like this is a starting point, not a fixed package. Send us your dates and your children's ages and we will shape it around your family."],
      ["tours", ["3-days-golden-triangle-private-tour", "5-days-golden-triangle-discovery-tour", "6-days-golden-triangle-heritage-tour"]],
      ["faq", [
        ["Is the Golden Triangle good for families with children?", "Yes, with the pace adjusted. Shorter drives, hands-on stops like the rickshaw ride and stepwells, and flexible timings make it enjoyable rather than exhausting for kids."],
        ["How many days do families need for the Golden Triangle?", "Five days at a relaxed pace works well, giving each city time without long back-to-back drives. It can be shortened to three or extended with a rest day."],
        ["Are your family tours private?", "Yes. The car and guide are yours alone, so the plan flexes around nap times, meals and energy levels on the day."],
        ["Can you provide car seats for young children?", "We can arrange child seats on request; please tell us the children's ages when you enquire so we fit the right car and seats."],
        ["Is this a fixed package?", "No. It is a sample of how we plan a family trip. Every tour is built around your dates, your pace and what your children will enjoy."]
      ]]
    ]
  },
  {
    slug: "rajasthan-honeymoon-trip-example",
    title: "A Rajasthan honeymoon: a sample 8-day private trip",
    date: "2026-12-01", readMins: 6, img: "udaipurLake",
    excerpt: "A sample 8-day Rajasthan honeymoon, planned the way we tailor private trips for couples: palaces, lakes and desert, with quiet, romantic touches along the way.",
    keywords: "rajasthan honeymoon, rajasthan honeymoon tour, honeymoon in india, udaipur honeymoon, rajasthan couple trip itinerary",
    body: [
      ["p", "This is a sample honeymoon rather than a specific booking: it shows how we plan a private Rajasthan trip for a couple. The brief we hear most often is palaces and lakes, a little desert, good hotels and an unhurried pace with room for the two of you. Here is an eight-day shape across the Golden Triangle and into Rajasthan. The bookable routes are on our [Rajasthan tour packages](rajasthan-tour-packages.html) page."],
      ["h2", "The planning brief"],
      ["ul", [
        "A couple, around eight to ten days",
        "Wants romance and scenery over a packed sightseeing list",
        "Heritage and palace hotels where it counts",
        "An unhurried pace with free evenings"
      ]],
      ["h2", "Days 1 to 3 — Delhi, Agra and the Taj"],
      ["p", "A gentle start in Delhi, then Agra with the Taj Mahal at sunrise, which is as romantic a start to a honeymoon as India offers. We keep the drives reasonable and the mornings early only where the reward is worth it."],
      ["h2", "Days 4 to 5 — Jaipur"],
      ["p", "The Pink City: Amber Fort, the City Palace and the bazaars, but with time left for a quiet dinner and a slow morning. A heritage hotel here sets the tone for the Rajasthan leg."],
      ["h2", "Days 6 to 7 — Udaipur"],
      ["p", "The most romantic city in India, built around its lakes. A boat on Lake Pichola at golden hour, the City Palace, and little to do in the evenings except enjoy the view. This is the heart of the trip, and where we spend the best of the budget on the hotel."],
      ["h2", "Day 8 — onward"],
      ["p", "A relaxed final morning in Udaipur before an onward flight, or the start of an extension to Jodhpur or Jaisalmer for couples who want the desert too."],
      ["p", "As with every trip we run, this is private and fully tailored. Tell us your dates and the kind of honeymoon you have in mind and we will build it around the two of you, with a fixed price agreed before you book."],
      ["tours", ["8-days-golden-triangle-with-udaipur", "13-days-classic-rajasthan-cultural-tour", "12-days-rajasthan-heritage-wildlife-tour"]],
      ["faq", [
        ["Where should we go for a honeymoon in Rajasthan?", "Udaipur is the classic choice for its lakes and palace hotels, usually paired with Jaipur and the Taj Mahal, and extended to Jodhpur or Jaisalmer if you want the desert."],
        ["How many days do you need for a Rajasthan honeymoon?", "Around eight to ten days covers the Golden Triangle and Udaipur comfortably. Two weeks lets you add Jodhpur and Jaisalmer without rushing."],
        ["Is this a fixed honeymoon package?", "No. It is a sample of how we plan a couple's trip. Every tour is private and built around your dates, pace and the hotels you want."],
        ["Can you book heritage and palace hotels?", "Yes. We arrange hotels at the category you choose, including heritage and palace properties, and can add romantic touches on request."],
        ["When is the best time for a Rajasthan honeymoon?", "October to March for comfortable weather. Udaipur is lovely in the cooler months, and the desert cities are far more pleasant outside the summer heat."]
      ]]
    ]
  },
  {
    slug: "golden-triangle-6-day-itinerary",
    title: "A 6-day Golden Triangle itinerary: Delhi, Agra and Jaipur day by day",
    date: "2026-12-30", readMins: 11, img: "amber",
    excerpt: "The exact six-day Delhi, Agra and Jaipur trip we run most often for first-time visitors, day by day: what you see, where you sleep, how far you drive and what it costs.",
    keywords: "golden triangle itinerary, golden triangle 6 day itinerary, delhi agra jaipur itinerary, golden triangle tour plan, first time india golden triangle",
    body: [
      ["p", "This is the six-day version of the Golden Triangle we run most often, written out exactly as it falls for a first-time visitor to India. Delhi, Agra and Jaipur sit roughly four hours apart by road, and six days is the length where each city gets a full day of its own instead of being swallowed by the drive between them. If your dates are tighter, the same route compresses into five days; if you have longer, the extensions at the end add the best of Rajasthan and the wildlife parks. You can see every option on our [Golden Triangle tour packages](golden-triangle-tour-packages.html) page."],

      ["h2", "The route at a glance"],
      ["ul", [
        "Day 1: Arrive in Delhi, settle in",
        "Day 2: Old and New Delhi sightseeing",
        "Day 3: Delhi to Agra, afternoon at Agra Fort",
        "Day 4: Taj Mahal at sunrise, drive to Jaipur via Fatehpur Sikri",
        "Day 5: Jaipur, the forts and the old city",
        "Day 6: Jaipur to Delhi, departure"
      ]],
      ["table", {
        caption: "Driving, day by day",
        head: ["Day", "Route", "Distance", "On the road"],
        rows: [
          ["1", "Airport to hotel, Delhi", "—", "Under an hour"],
          ["2", "Delhi sightseeing", "—", "City driving only"],
          ["3", "Delhi to Agra", "About 230 km", "3 to 4 hours"],
          ["4", "Agra to Jaipur", "About 240 km", "4 to 5 hours, plus stops"],
          ["5", "Jaipur sightseeing", "—", "City driving only"],
          ["6", "Jaipur to Delhi", "About 270 km", "5 to 6 hours"]
        ]
      }],

      ["h2", "Day 1 — Arrive in Delhi"],
      ["p", "Most international flights land in Delhi late at night or early in the morning. Your chauffeur meets you at the airport and takes you to your hotel, and the first day is deliberately light: sleep, adjust to the time difference, and eat somewhere gentle. There is nothing to prove on day one of an India trip."],
      ["p", "If this is your first time in the country, our [first trip to India guide](journal/first-trip-to-india-basics.html) covers the e-Visa, money, SIM cards and what to expect in the arrivals hall."],

      ["h2", "Day 2 — Old and New Delhi"],
      ["p", "A full day across two cities in one. Old Delhi means Jama Masjid, a cycle-rickshaw ride through the lanes of Chandni Chowk and its spice market, and Raj Ghat. New Delhi is the imperial avenue around India Gate, Humayun's Tomb (the building the Taj Mahal was modelled on) and the Qutub Minar. Our [New Delhi private city tour](tours/new-delhi-private-city-tour.html) covers the same ground if you ever want it on its own."],
      ["p", "Humayun's Tomb repays the time. Seeing it the day before Agra turns the Taj Mahal from a beautiful object into the last step of an argument that started here seventy years earlier."],

      ["h2", "Day 3 — Delhi to Agra"],
      ["p", "A late-morning start and about three hours down the Yamuna Expressway. After lunch and hotel check-in, the afternoon is Agra Fort, the red sandstone palace-fortress where the Mughal emperors actually lived, with its terrace looking across the river to the Taj. Keeping the Taj itself for tomorrow's sunrise is the single best decision on this route."],

      ["h2", "Day 4 — Taj Mahal sunrise, then Jaipur"],
      ["p", "Up before dawn for the Taj Mahal as the gates open, when the light is soft and the crowds are thin. Back to the hotel for breakfast, then the long drive to Jaipur, broken by Fatehpur Sikri, the perfectly preserved Mughal city, and often a stop at the Chand Baori stepwell. It is the biggest driving day of the trip, which is exactly why the Taj is seen at its best first. The reasoning is in our piece on [the best time to visit the Taj Mahal](journal/best-time-to-visit-taj-mahal.html)."],
      ["p", "This is the day that most rewards an early start and most punishes a late one. Leaving Agra after eleven means arriving in Jaipur after dark with Fatehpur Sikri rushed, and Fatehpur Sikri is not a stop worth rushing — our [case for it](journal/fatehpur-sikri-worth-stopping.html) explains why."],

      ["h2", "Day 5 — Jaipur"],
      ["p", "The Pink City. Amber Fort in the morning, reached up the ramp or by jeep, then the City Palace, the Jantar Mantar observatory and a photo stop at the Hawa Mahal. The afternoon is for the bazaars: block-printed textiles, gemstones and blue pottery. Jaipur is the city most people wish they had given an extra day."],
      ["p", "If you suspect that will be you, [Jaipur in 2 days](journal/jaipur-in-2-days.html) sets out what the second day adds — Patrika Gate, Galta Ji, Jal Mahal and the bazaars without a clock running."],

      ["h2", "Day 6 — Jaipur to Delhi, departure"],
      ["p", "Jaipur to Delhi is about five to six hours, so the last day is timed around your flight. If you are leaving late there is room for one more stop on the way; if you are leaving early, we start early. Your chauffeur drops you at the airport."],

      ["h2", "What this trip costs"],
      ["p", "Our private six-day Golden Triangle starts from {inr:64800} per person, based on two people sharing an air-conditioned car. That covers the car and chauffeur throughout, English-speaking licensed guides in each city, hotels with breakfast at the category you choose, monument tickets, and the tolls, parking and taxes. Flights, lunches and dinners, camera fees and tips sit outside it."],
      ["p", "With three or four travellers the per-person figure comes down, because the car is priced per vehicle rather than per seat. The full breakdown by length is in our [cost guide](journal/golden-triangle-tour-cost.html), and you can [ask for a free itinerary](contact.html?tour=6-days-golden-triangle-heritage-tour) with your own dates on it before paying anything."],

      ["h2", "What to check before you book these dates"],
      ["p", "One thing, and it decides the whole plan: the Taj Mahal is closed every Friday. On this itinerary the Taj falls on day four, so day four must not be a Friday. Tell us your arrival date and we work backwards from that; if the dates clash we say so before you book rather than after."],
      ["p", "The other is season. October to March is the window, with December and January bringing morning fog on the Delhi–Agra road and April to June bringing heat that makes the sunrise start compulsory rather than optional."],

      ["h2", "Making it five days, or more"],
      ["p", "To do it in five, the arrival day and the Delhi sightseeing merge into one. To make it longer and better, add two or three days at the end: Ranthambore for tigers, Udaipur for its lakes, or Varanasi for the Ganges. We cover the maths in [how many days the Golden Triangle actually needs](journal/golden-triangle-how-many-days.html)."],

      ["tours", ["6-days-golden-triangle-heritage-tour", "5-days-golden-triangle-discovery-tour", "7-days-golden-triangle-with-ranthambore"]],

      ["faq", [
        ["Is six days enough for the Golden Triangle?", "Yes, and it is the length we recommend most. Six days gives each of Delhi, Agra and Jaipur a full day rather than losing them to the drives in between."],
        ["What is the best order for the Golden Triangle?", "Delhi, then Agra, then Jaipur, returning to Delhi. It keeps every drive to around four to five hours and puts Fatehpur Sikri on the road between Agra and Jaipur."],
        ["Can the itinerary be customised?", "Yes. Dates, the number of days, hotel category and which sights to keep or drop are all adjustable. Every tour we run is private, so the plan is yours."],
        ["When is the best time to do this trip?", "October to March, when the weather is comfortable for sightseeing. April to June is hot, which makes the sunrise start at the Taj essential rather than optional."],
        ["Is this a private tour or a group tour?", "Private. The car carries your party and nobody else, and the departure times are yours to set."],
        ["How much does the 6-day Golden Triangle cost?", "From {inr:64800} per person based on two sharing, including the car and chauffeur, licensed guides, hotels with breakfast and monument tickets. The price per person falls with three or four travellers."]
      ]]
    ]
  },
  {
    slug: "golden-triangle-tour-cost",
    title: "How much does a Golden Triangle tour cost? A 2027 price guide",
    date: "2026-12-30", readMins: 10, img: "privateCar",
    excerpt: "What a private Delhi, Agra and Jaipur tour actually costs in 2027: our prices by length, what sits inside them, what does not, and why the cost per person falls as the group grows.",
    keywords: "golden triangle tour cost, golden triangle tour price 2027, golden triangle tour package price, how much does golden triangle tour cost, india golden triangle budget",
    body: [
      ["p", "A private Golden Triangle tour with us starts at {inr:32500} per person for three days and {inr:64800} for six, based on two people sharing a car. Across the market the same Delhi, Agra and Jaipur route sells at every level from a shared coach seat to a five-star private journey, which is why quotes vary so widely. What follows is what our own private tours cost, what sits inside the price, and the handful of things that move it up or down."],

      ["h2", "What drives the price"],
      ["ul", [
        "Length: three days is the cheapest version; five to seven days costs more but is the trip most people actually want",
        "Hotels: the single biggest variable, from clean three-star to heritage palaces",
        "Group size: the car is priced per vehicle, so the cost per person drops sharply with three or four travellers",
        "Season: October to March is peak; the summer and monsoon months are quieter and cheaper",
        "Private or shared: a private car with your own guide costs more than a seat on a group coach, and is a different experience"
      ]],

      ["h2", "Our private tour prices"],
      ["p", "These are starting prices per person, for a private air-conditioned car, chauffeur, licensed guides and monument tickets:"],
      ["table", {
        caption: "Private Golden Triangle tours, from, per person",
        head: ["Tour", "Cities", "From"],
        rows: [
          ["[3 days](tours/3-days-golden-triangle-private-tour.html)", "Delhi, Agra, Jaipur", "{inr:32500}"],
          ["[4 days](tours/4-days-golden-triangle-classic-tour.html)", "Delhi, Agra, Jaipur", "{inr:41900}"],
          ["[5 days](tours/5-days-golden-triangle-discovery-tour.html)", "Delhi, Agra, Jaipur", "{inr:52400}"],
          ["[6 days](tours/6-days-golden-triangle-heritage-tour.html)", "Delhi, Agra, Jaipur", "{inr:64800}"],
          ["[7 days](tours/7-days-golden-triangle-tour.html)", "Delhi, Agra, Jaipur", "{inr:74500}"],
          ["[7 days + Ranthambore](tours/7-days-golden-triangle-with-ranthambore.html)", "and Ranthambore", "{inr:86500}"],
          ["[8 days + Varanasi](tours/8-days-golden-triangle-with-varanasi.html)", "and Varanasi", "{inr:104000}"]
        ]
      }],
      ["p", "Prices on this page follow the currency switcher in the header, so if you have set yours they are already showing in it. Treat those as approximations: the rupee rate moves and we quote a fixed figure before you book. The per-person prices above assume two travellers sharing a car; with three or four, they come down."],

      ["h2", "What is included"],
      ["ul", [
        "Private AC car and chauffeur for the whole trip",
        "English-speaking licensed guides in each city",
        "Hotels with breakfast, at the category you choose",
        "Monument entry tickets",
        "Tolls, parking, driver allowance and taxes"
      ]],

      ["h2", "What is usually extra"],
      ["ul", [
        "International and domestic flights",
        "Lunches and dinners, beyond hotel breakfast",
        "Camera fees, tips and personal spending",
        "Optional extras such as a sunrise Taj visit or a tiger safari"
      ]],
      ["p", "Every one of these appears in your quote before you book, so there is nothing to discover later. If you want to see the figures for your own dates and party size, [ask for a free itinerary](contact.html?tour=5-days-golden-triangle-discovery-tour) — there is no deposit to get one."],

      ["tip", "We never ask for the full cost of a long tour up front. Multi-day tours take a deposit at confirmation and the balance at or before the start, and the split is put in writing before you pay anything."],

      ["h2", "Is it cheaper to travel in a group?"],
      ["p", "Per person, yes. Because the car is the main cost and it is priced per vehicle rather than per seat, a family or group of four pays noticeably less each than a couple. A solo traveller pays the most per head, since the whole car is theirs. This is the opposite of how a coach tour prices, and it is why private touring suits families and small groups so well."],
      ["p", "The vehicle itself is the other half of that sum. Our day rates run from {inr:3200} for an Etios or Dzire to {inr:4800} for an Innova Crysta, {inr:7500} for a twelve-seat Tempo Traveller and {inr:18000} for a Mercedes or BMW, so a larger party is also choosing a larger car. Our [private car and driver guide](journal/private-car-and-driver-in-india.html) sets out the whole fleet."],

      ["h2", "What if you only want Agra?"],
      ["p", "Then the numbers are much smaller, and a Golden Triangle package is the wrong product. A [Taj Mahal day tour from Delhi](tours/taj-mahal-day-tour-from-delhi.html) is {inr:7900} the sunrise version {inr:9400} the same trip by Gatimaan Express {inr:11500} and the luxury-car version {inr:16500}. An overnight so you can see the Taj twice is {inr:18500} and a day of Agra sightseeing on its own is {inr:3500}."],
      ["p", "People often arrive at the Golden Triangle price, find it high, and discover they only ever wanted the Taj Mahal. If that is you, [is one day enough for Agra](journal/is-one-day-enough-for-agra.html) is the more useful page."],

      ["h2", "Does a shared coach tour cost less?"],
      ["p", "Yes, often by a lot, and it buys a different holiday. A coach runs to the group's timetable, waits for the slowest person at every monument, and usually has shopping stops built into the schedule because that is part of how the seat price works. The saving is real and so is the trade."],
      ["p", "Our prices are for a private car with a chauffeur who waits for you, and a licensed guide in each city. Whether that is worth the difference depends on how you like to travel, not on which is better value on paper."],

      ["h2", "Where you can genuinely save"],
      ["p", "Four levers actually move the number, and they are not all equal."],
      ["ul", [
        "Hotel category — the biggest single saving, and the one guests notice least on a sightseeing-heavy trip",
        "Season — the summer and monsoon months are cheaper, at the cost of heat or rain",
        "Length — three days instead of five, if your dates are genuinely fixed",
        "Party size — bringing a fourth person lowers everyone's share"
      ]],
      ["p", "Cutting the guide is a false economy, and cutting the car for trains only works on some legs. Tell us a budget and we will build to it rather than quietly trimming things you would have wanted; if you are still deciding on length, start with [how many days the route needs](journal/golden-triangle-how-many-days.html)."],

      ["h2", "Why some quotes come in far below ours"],
      ["p", "Usually because the shortfall is made up elsewhere: commission from marble and carpet shops built into the day, an unlicensed guide, monument tickets you end up buying at the gate, or a hotel two categories below what the photographs suggested. None of that is illegal and all of it is common. The way to tell is to compare written inclusions rather than headline numbers, and our [guide to choosing an operator](journal/how-to-choose-an-agra-tour-company.html) lists the questions that surface it."],

      ["h2", "When to book"],
      ["p", "For October to March, the earlier the better, because licensed guides and the better hotels go first and the price of what is left rises. Outside those months there is far more slack. Prices on this page are our 2027 starting figures and are reviewed each season; the figure in your written quote is the one that holds."],

      ["tours", ["3-days-golden-triangle-private-tour", "5-days-golden-triangle-discovery-tour", "6-days-golden-triangle-heritage-tour"]],

      ["faq", [
        ["How much does a 6-day Golden Triangle tour cost?", "Our private 6-day Golden Triangle starts from {inr:64800} per person, including the car, chauffeur, licensed guides, hotels with breakfast and monument tickets."],
        ["Is the price per person or per group?", "Per person, based on two people sharing a private car. With three or four travellers the price per person falls, because the car is charged per vehicle."],
        ["What is not included in the tour price?", "Flights, lunches and dinners, camera fees, tips and personal spending. Anything extra is listed in your quote before you book."],
        ["Can I get a cheaper Golden Triangle tour?", "Yes, by choosing a shorter route or a lower hotel category, or by travelling in the quieter summer months. We will build the trip to a budget if you tell us one."],
        ["Do you take payment in foreign currency?", "We quote in rupees and can give the equivalent in your currency. International guests can pay by SWIFT transfer or card; the exact figure is fixed before you pay."],
        ["How much deposit do you take?", "A deposit at confirmation on multi-day tours, with the balance at or before the start, and the split written down before you pay. There is no charge at all to receive an itinerary and a price."]
      ]]
    ]
  },
  {
    slug: "is-the-golden-triangle-safe",
    title: "Is the Golden Triangle safe? Honest advice for first-time, solo and women travellers",
    date: "2026-12-30", readMins: 10, img: "indiaGate",
    excerpt: "A straight answer on safety in Delhi, Agra and Jaipur: traffic, touts, food and water, and specific advice for women and solo travellers.",
    keywords: "is golden triangle safe, is india safe for tourists, is india safe for women travellers, solo female travel india, delhi agra jaipur safety",
    body: [
      ["p", "Yes, the Golden Triangle is safe for tourists, including first-timers and solo travellers, with the ordinary big-city caution you would use anywhere. Millions of visitors do the Delhi, Agra and Jaipur route every year without trouble. The risks that are real here are rarely about serious crime; they are about traffic, touts and the occasional upset stomach. Here is the honest version."],
      ["table", {
        caption: "What actually goes wrong, and how much it matters",
        head: ["Risk", "How common", "What reduces it"],
        rows: [
          ["Stomach upset", "The most common of all", "Sealed water, hot fresh food"],
          ["Traffic", "The genuine hazard", "A chauffeur rather than self-driving"],
          ["Touts and fake tickets", "Routine at monuments", "A licensed guide with you"],
          ["Commission shopping", "Built into many cheap tours", "An operator that takes no cut"],
          ["Pickpocketing", "Occasional, in crowds", "Valuables close in busy markets"],
          ["Violent crime", "Uncommon against tourists", "Normal big-city caution"]
        ]
      }],

      ["h2", "General safety"],
      ["p", "Violent crime against tourists is uncommon on this route. The everyday care you would take in any large city covers most of it: keep valuables close in crowded markets like Chandni Chowk, use a hotel safe for your passport, and do not flash cash. Travelling with a private driver and a guide removes most of the friction, because you are not working out transport or directions in an unfamiliar place — that is the whole shape of a tour like our [3 day Golden Triangle](tours/3-days-golden-triangle-private-tour.html)."],

      ["h2", "Advice for women and solo travellers"],
      ["p", "Women do travel the Golden Triangle solo, and most report it going well, but a few habits help. Dress modestly, covering shoulders and knees, especially at religious sites. Avoid walking alone late at night, and prefer a pre-arranged car over hailing one in the street. A private tour is popular with solo female travellers for exactly this reason: the same vetted driver and guide stay with you throughout, rather than a different stranger each day."],
      ["p", "Two more things worth knowing. Staring is common and is usually curiosity rather than threat, which does not make it comfortable but does change how to read it; a firm, polite refusal and continuing to walk ends almost every unwanted approach. And ask for the driver's name and number before you fly, so the person meeting you at the airport is someone you were expecting rather than someone who stepped forward."],
      ["p", "If you want the trip built so that you are never arranging transport on the street, [ask for a free itinerary](contact.html?tour=3-days-golden-triangle-private-tour) and say so — we will plan the days around it."],

      ["h2", "Food and water"],
      ["p", "The most likely thing to disrupt a trip is not crime but a stomach upset. Drink only bottled or filtered water, including for brushing teeth, and be a little careful with ice, raw salads and food that has been sitting out. Street food is one of the joys of India; eat it where it is busy and freshly cooked, and your guide will point you to places that are clean as well as good."],
      ["p", "Bottled water is included on our tours, which removes the most common failure point: running out on a hot afternoon and buying whatever is to hand."],

      ["h2", "Traffic"],
      ["p", "Indian roads are the genuine hazard, far more than crime. Crossing a busy street takes nerve, and the driving looks chaotic to new arrivals. This is another quiet argument for a private car with an experienced chauffeur rather than self-driving or unbooked taxis."],
      ["p", "It is also why we do not recommend self-drive hire for a first visit, however confident a driver you are at home. The rules that matter here are unwritten ones, and a chauffeur who drives the Delhi–Agra road weekly knows them. Our [private car and driver guide](journal/private-car-and-driver-in-india.html) covers how that side works."],

      ["h2", "Touts and scams"],
      ["p", "The commonest problem in Agra and Jaipur is not danger but hassle: people outside monuments selling fake tickets, drivers pushing commission shops, guides who are not licensed. We wrote two detailed pieces on this, [the things that go wrong on India tours](journal/india-tour-scams-to-avoid.html) and [a Taj Mahal guide to avoiding touts](journal/taj-mahal-guide-and-avoiding-touts.html). Booking a reputable private operator removes almost all of it, because the driver and guide are ours and take no cut from any shop."],

      ["h2", "Health, and what to carry"],
      ["p", "Nothing exotic. A basic kit for an upset stomach, rehydration sachets, sunscreen and any prescription medicine in its original packaging with a copy of the prescription. Pharmacies in all three cities are good and widespread, so the point of carrying things is convenience on the road rather than scarcity."],
      ["p", "Travel insurance is the sensible backstop, as on any international trip. Check that it covers medical treatment and cancellation, and keep the policy number somewhere other than the phone it is saved on."],

      ["h2", "Is any one of the three cities less safe than the others?"],
      ["p", "Not in a way that should change your plans. Delhi is the largest and busiest and so has the most of everything, crowds and opportunists included; Agra has the most concentrated tout activity because it has the single most visited monument in the country; Jaipur sits somewhere between and feels the easiest to walk in. All three are heavily travelled by visitors every day of the year."],
      ["p", "The place-by-place worry that people arrive with is usually misplaced. What makes a day go wrong is almost never which city you are in — it is an unplanned arrival, an unlicensed guide, or a stomach upset on a driving day."],

      ["h2", "What a private tour does and does not fix"],
      ["p", "It fixes the operational risks: transport, directions, fake tickets, unlicensed guides, commission stops, and arriving at an airport at two in the morning with nobody expecting you. It does not fix traffic you are walking through, food you choose on your own time, or crowds in a market. Those stay yours to manage, and the ordinary precautions above are enough for them."],
      ["p", "If you are assembling your own trip, our [guide to choosing an operator](journal/how-to-choose-an-agra-tour-company.html) covers the questions that separate a real company from a reseller — which is itself a safety question, not just a quality one."],

      ["h2", "Money and payment safety"],
      ["p", "Pay in ways that leave a record. Bank transfer, card and a documented cash payment against an invoice are all normal here, and our own accepted methods are bank transfer, UPI for guests with an Indian account, cash on arrival, card at our Agra office and SWIFT from abroad."],
      ["p", "The single clearest warning sign in this industry is a request to send money to a personal account, or to a name that does not match the company. It has no innocent explanation, and it is the common thread in most of the stories we hear from travellers who lost money before they ever arrived."],

      ["tours", ["3-days-golden-triangle-private-tour", "taj-mahal-day-tour-from-delhi", "6-days-golden-triangle-heritage-tour"]],

      ["faq", [
        ["Is India safe for tourists?", "Yes, with ordinary big-city caution. Serious crime against tourists is uncommon on the Golden Triangle; the real risks are traffic, touts and an upset stomach."],
        ["Is the Golden Triangle safe for solo female travellers?", "Yes, and many do it. Dressing modestly, avoiding walking alone late at night and using a pre-arranged private car rather than street taxis all help."],
        ["Is it safe to eat street food in India?", "It can be, if you choose stalls that are busy and cooking fresh. Drink only bottled or filtered water, and be careful with ice and raw salads."],
        ["Is Agra safe to visit?", "Yes. The main nuisance in Agra is touts around the Taj Mahal selling fake tickets or pushing shops, not danger. A licensed guide removes it."],
        ["Do I need travel insurance for the Golden Triangle?", "It is strongly recommended, as for any international trip, to cover medical costs and cancellations. It is sensible planning rather than a safety issue."],
        ["What should women wear in Delhi, Agra and Jaipur?", "Shoulders and knees covered is the practical standard, with loose cotton in the warm months. Religious sites may ask for more, including a head covering at gurdwaras."]
      ]]
    ]
  },
  
  {
    slug: "same-day-agra-tour-from-delhi",
    title: "Same day Agra tour from Delhi: itinerary, cost and car vs train",
    date: "2026-10-10", readMins: 8, img: "tajGarden",
    excerpt: "Yes, you can see the Taj Mahal and Agra Fort and be back in Delhi for dinner. Here is how the day actually runs, what it costs and whether to go by car or by the Gatimaan Express.",
    keywords: "same day agra tour by car, same day agra tour from delhi, taj mahal day trip from delhi, agra day trip, delhi to agra one day tour",
    body: [
      ["p", "A same day Agra tour is the most popular trip we run. Delhi to Agra is about 230 km, and since the Yamuna Expressway opened the drive takes three to three and a half hours each way. That leaves five or six hours in Agra — enough for the Taj Mahal, Agra Fort and lunch without rushing, provided the day is planned properly."],
      ["h2", "A typical same day Agra itinerary"],
      ["ol", [
        "6:00–7:00 am — pickup from your hotel or the airport in Delhi, Noida or Gurgaon",
        "10:00 am — meet your guide in Agra and enter the Taj Mahal",
        "1:00 pm — lunch, at a five-star hotel buffet or a local restaurant",
        "2:00 pm — Agra Fort, the Mughal emperors' red sandstone palace-fortress",
        "3:30 pm — the Baby Taj (Itimad-ud-Daulah) or a marble inlay workshop, if time allows",
        "4:00 pm — start back on the expressway",
        "7:30 pm — drop-off at your Delhi hotel"
      ]],
      ["p", "If you can face an earlier start, the [Taj Mahal sunrise tour](tours/taj-mahal-sunrise-tour-from-delhi.html) leaves Delhi at 3 am and puts you at the gate as it opens. It is the better experience — fewer people, softer light — and you are back in Delhi by mid-afternoon."],
      ["h2", "By car or by train?"],
      ["h3", "Private car"],
      ["p", "A private car picks you up at your door and drops you back at it. You choose when to leave, when to stop and how long to linger. It suits families, people with luggage, anyone flying in or out that day, and groups of three or more, where a car costs less per head than train tickets. See our [same day Agra tour by car](tours/taj-mahal-day-tour-from-delhi.html)."],
      ["h3", "Gatimaan Express"],
      ["p", "The Gatimaan Express leaves Hazrat Nizamuddin at 8:10 am and reaches Agra Cantt in about 100 minutes. You skip the expressway, get breakfast on board, and a car and guide meet you at the station. It does not run on Fridays — which does not matter, since the Taj is closed then anyway. Read our full [Gatimaan Express guide](journal/gatimaan-express-delhi-to-agra.html) or book the [Taj Mahal tour by Gatimaan Express](tours/taj-mahal-tour-by-gatimaan-express.html)."],
      ["h2", "How much does a same day Agra tour cost?"],
      ["p", "The price depends on the car, the group size and what is included. As a guide, our private tours with car, driver, licensed guide and monument tickets start at:"],
      ["ul", [
        "Same day Agra tour by car: from ₹7,900 per person",
        "Taj Mahal sunrise tour: from ₹9,400 per person",
        "Taj Mahal tour by Gatimaan Express: from ₹11,500 per person",
        "Luxury car tour with a five-star lunch: from ₹16,500 per person"
      ]],
      ["p", "Every quote we send is fixed before you pay — tolls, parking, driver allowance and taxes included. Compare like with like: a cheap quote that leaves out monument tickets, the guide or tolls is not cheaper by the end of the day."],
      ["h2", "Five things that make the day go well"],
      ["ul", [
        "Never plan it for a Friday — the Taj Mahal is closed",
        "Carry your passport or ID; it is checked at the gate",
        "Wear comfortable shoes and clothes that cover shoulders and knees",
        "Keep the day bag small — large bags, food and tripods are not allowed inside",
        "Say no to anyone who approaches you at the parking area offering tickets or 'faster entry'"
      ]],
      ["tours", ["taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tour-by-gatimaan-express", "taj-mahal-luxury-car-tour-from-delhi"]],
      ["faq", [
        ["Can I visit Agra from Delhi in one day?", "Yes. With the Yamuna Expressway or the Gatimaan Express, a day trip comfortably covers the Taj Mahal and Agra Fort and gets you back to Delhi in the evening."],
        ["How long is the drive from Delhi to Agra?", "About three to three and a half hours each way on the Yamuna Expressway, depending on where in Delhi you start."],
        ["Is a same day tour too tiring?", "It is a long day — twelve to thirteen hours — but most of it is spent sitting in an air-conditioned car. If you can spare it, our [2 days Taj Mahal overnight tour](tours/2-days-taj-mahal-overnight-tour.html) is gentler."],
        ["Can the tour start from the airport?", "Yes. Many guests come straight off an overnight flight. Tell us the flight number and we will be waiting at arrivals."]
      ]]
    ]
  },
  {
    slug: "gatimaan-express-delhi-to-agra",
    title: "Gatimaan Express from Delhi to Agra: timings, booking and a day plan",
    date: "2026-10-06", readMins: 6, img: "agraFort",
    excerpt: "India's first semi-high-speed train gets you from Delhi to Agra in about 100 minutes. Timings, classes, the Friday rule and how to fit the Taj Mahal and Agra Fort into the day.",
    keywords: "gatimaan express timings, gatimaan express delhi to agra, taj mahal tour by train, delhi to agra train, gatiman express",
    body: [
      ["p", "The Gatimaan Express was India's first semi-high-speed train when it started running in 2016, and it is still the quickest way from Delhi to Agra. It turns a long road day into a short train ride, which is why our [Taj Mahal tour by Gatimaan Express](tours/taj-mahal-tour-by-gatimaan-express.html) is one of the most booked trips on this site."],
      ["h2", "Gatimaan Express timings"],
      ["ul", [
        "Delhi to Agra (train 12050): leaves Hazrat Nizamuddin at 8:10 am, reaches Agra Cantt at about 9:50 am",
        "Agra to Delhi (train 12049): leaves Agra Cantt at about 5:35 pm, reaches Hazrat Nizamuddin at 7:30 pm",
        "Runs six days a week — not on Fridays",
        "Journey time: roughly 1 hour 40 minutes each way"
      ]],
      ["tip", "Railway timetables change. We check the current timings on IRCTC when we book your tickets, and plan the day around them."],
      ["h2", "Which station in Delhi?"],
      ["p", "The train starts from Hazrat Nizamuddin, not New Delhi station. It is in south-east Delhi, about 30–45 minutes from Connaught Place in early-morning traffic and a little more from Gurgaon or the airport. On our tours a driver collects you around 7 am and walks you to your coach."],
      ["h2", "Classes and meals"],
      ["p", "There are two classes, both air-conditioned: Chair Car (CC) and Executive Class (EC). Executive has wider seats with more legroom. A meal or snack is served on board in both, so breakfast on the way out and a snack on the way back are taken care of."],
      ["h2", "How the day runs"],
      ["ol", [
        "7:00 am — hotel pickup and transfer to Hazrat Nizamuddin",
        "8:10 am — the Gatimaan Express leaves Delhi; breakfast on board",
        "9:50 am — your guide meets you at the coach in Agra Cantt",
        "10:00 am — the Taj Mahal, with time for photographs",
        "1:00 pm — lunch",
        "2:00 pm — Agra Fort, then the Baby Taj if time allows",
        "5:35 pm — the evening train back to Delhi",
        "7:30 pm — your driver meets you at Nizamuddin and drops you at your hotel"
      ]],
      ["h2", "Train or car — which is better?"],
      ["p", "The train is faster and more interesting, and you avoid six hours on the road. The car is more flexible — you can leave earlier for sunrise, stop at Mathura or Sikandra, and travel door to door. For couples and solo travellers the train is usually our recommendation; for families and groups of four or more, the [same day tour by car](journal/same-day-agra-tour-from-delhi.html) works out better value."],
      ["tours", ["taj-mahal-tour-by-gatimaan-express", "taj-mahal-day-tour-from-delhi"]],
      ["faq", [
        ["Does the Gatimaan Express run on Fridays?", "No. It runs six days a week and rests on Fridays — the same day the Taj Mahal is closed."],
        ["How long does the Gatimaan Express take from Delhi to Agra?", "About 100 minutes from Hazrat Nizamuddin to Agra Cantt."],
        ["How do I book Gatimaan Express tickets?", "Through IRCTC, Indian Railways' booking site, or let us book them as part of the tour so tickets, transfers and the guide are all lined up."],
        ["Is food included on the Gatimaan Express?", "Yes, a meal or snack is served on board in both classes."]
      ]]
    ]
  },
  {
    slug: "best-places-to-visit-in-agra",
    title: "12 best places to visit in Agra, from the Taj Mahal to the quiet tombs",
    date: "2026-10-02", readMins: 9, img: "babyTaj",
    excerpt: "Agra is more than one monument. Here is our local list — what each place is, how long to give it and how to fit it around the Taj Mahal.",
    keywords: "places to visit in agra, agra sightseeing, things to do in agra, agra tourist places, agra local sightseeing",
    body: [
      ["p", "Agra was the capital of the Mughal empire for most of the 16th and 17th centuries, and the city is full of what the emperors left behind. Most visitors see two places and leave. If you have a full day, or better two, this is the order we would put them in. Our [Agra tours](agra-tours.html) page lists every trip that covers the city."],
      ["h2", "1. The Taj Mahal"],
      ["p", "Built by Shah Jahan between 1631 and 1648 for his wife Mumtaz Mahal, and one of the most recognised buildings on earth. Give it at least two to three hours, and go at sunrise if you possibly can. Before you go, read our guide to [Taj Mahal ticket prices and timings](journal/how-to-book-taj-mahal-tickets-online.html). Closed on Fridays."],
      ["h2", "2. Agra Fort"],
      ["p", "A UNESCO World Heritage Site in its own right: a mile and a half of red sandstone walls enclosing the palaces of Akbar, Jahangir and Shah Jahan. Look for the Musamman Burj, the octagonal tower where Shah Jahan spent his last years looking across the river at the Taj. Allow 90 minutes."],
      ["h2", "3. Itimad-ud-Daulah (the Baby Taj)"],
      ["p", "A small marble tomb on the far bank of the Yamuna, built by Empress Nur Jahan for her father. Its inlay work came before the Taj Mahal's and is just as fine. It is rarely crowded — one of our favourite hours in Agra."],
      ["h2", "4. Mehtab Bagh"],
      ["p", "The 'moonlight garden' directly across the river from the Taj Mahal. Come for sunset, when the marble turns gold and the crowds are on the other side. It is also the best place to see the Taj on a Friday."],
      ["h2", "5. Akbar's Tomb, Sikandra"],
      ["p", "On the Delhi road, ten kilometres from the centre. A vast gateway, a five-storey tomb mixing Hindu, Islamic and Christian motifs, and gardens full of blackbuck and peacocks. It is an easy stop on the way in from Delhi."],
      ["h2", "6. Fatehpur Sikri"],
      ["p", "Akbar's abandoned red sandstone capital, 40 km west of Agra. It deserves half a day; it features in our guide to [the best places to visit in Agra](journal/best-places-to-visit-in-agra.html)."],
      ["h2", "7. Jama Masjid, Agra"],
      ["p", "Built in 1648 by Shah Jahan's daughter Jahanara, facing the Agra Fort across the old city. Step inside for the courtyard, then walk out into the bazaars around it."],
      ["h2", "8. Kinari Bazaar and the old city"],
      ["p", "Lanes of wedding trims, spices, shoes and sweets. Go with someone who knows the way and try the petha and dalmoth Agra is known for — see our [guide to the best places in Agra](journal/best-places-to-visit-in-agra.html)."],
      ["h2", "9. Chini ka Rauza"],
      ["p", "A tomb covered in glazed Persian tiles, rare in India and mostly overlooked. Ten minutes from the Baby Taj."],
      ["h2", "10. Ram Bagh"],
      ["p", "Thought to be the oldest Mughal garden in India, laid out by Babur in the 1520s. Quiet, green and a glimpse of where the Mughal garden idea began."],
      ["h2", "11. A marble inlay workshop"],
      ["p", "The descendants of the craftsmen who decorated the Taj still practise pietra dura in Agra. Watching a piece being cut and set takes twenty minutes and explains a great deal about what you have just seen."],
      ["h2", "12. The elephant and bear rescue centres"],
      ["p", "Wildlife SOS runs an elephant conservation centre near Mathura and a sloth bear rescue facility near Agra, both open to visitors by booking. Our [Taj Mahal sunrise tour with elephant conservation](tours/taj-mahal-sunrise-with-elephant-conservation.html) pairs the Taj with an afternoon there."],
      ["h2", "How many days do you need in Agra?"],
      ["p", "One day covers the Taj Mahal, Agra Fort and one more stop. Two days lets you see the Taj at sunrise, add the Baby Taj and Mehtab Bagh, and give Fatehpur Sikri a proper morning. Our [2 days Taj Mahal overnight tour](tours/2-days-taj-mahal-overnight-tour.html) is built exactly that way."],
      ["tours", ["agra-local-sightseeing-tour", "2-days-taj-mahal-overnight-tour", "taj-mahal-sunrise-with-elephant-conservation"]],
      ["faq", [
        ["What are the top places to visit in Agra?", "The Taj Mahal, Agra Fort, Itimad-ud-Daulah (the Baby Taj), Mehtab Bagh, Akbar's Tomb at Sikandra and Fatehpur Sikri."],
        ["Can I see Agra in one day?", "Yes — the Taj Mahal, Agra Fort and one smaller monument fit comfortably into a day."],
        ["What is open in Agra on a Friday?", "Everything except the Taj Mahal: Agra Fort, Fatehpur Sikri, the Baby Taj, Sikandra and Mehtab Bagh are all open."]
      ]]
    ]
  },
  
  
  
  
  
  {
    slug: "taj-mahal-guide-and-avoiding-touts",
    title: "Hiring a Taj Mahal guide in Agra, and how to avoid the touts",
    date: "2026-09-08", readMins: 6, img: "tajSunrise",
    excerpt: "How to tell a licensed guide from a tout, the five scams we see most often at the Taj Mahal, and what a good guide actually adds to your visit.",
    keywords: "taj mahal guide, agra tour guide, licensed guide agra, taj mahal scams, agra touts, government approved guide agra",
    body: [
      ["p", "A good guide turns the Taj Mahal from a beautiful building into a story — about a grieving emperor, twenty thousand craftsmen, a river that moved and an optical trick at the main gate. A bad one, or a fake one, can turn your day into a sequence of shops. Here is how to get the first and avoid the second."],
      ["h2", "How to recognise a licensed guide"],
      ["ul", [
        "Licensed guides carry a photo identity card issued by the Ministry of Tourism or the state tourism department, and will show it without being asked twice",
        "They meet you at an agreed place — not by approaching you in the car park",
        "They agree the fee and the duration before the visit starts",
        "They do not need to 'quickly show you a workshop' before the monument"
      ]],
      ["h2", "Five scams we see most often"],
      ["ol", [
        "'The online tickets are not working today' — they are; buy at the counter or online yourself",
        "'The Taj is closed this morning, but I can take you to a viewpoint' — it is only closed on Fridays",
        "Fake guides who walk with you uninvited and ask for money at the end",
        "Auto-rickshaws and 'helpers' who insist the parking is far and you need their ride",
        "Long detours to marble and carpet showrooms that pay commission on whatever you buy"
      ]],
      ["tip", "Nobody inside the Taj Mahal complex is allowed to sell you anything. If someone offers tickets, guides or shortcuts at the gate, walk on."],
      ["h2", "What a good guide adds"],
      ["ul", [
        "Faster, calmer entry: the right gate, the right queue, the right time",
        "The history — Shah Jahan, Mumtaz Mahal, the Mughal garden plan and the river front",
        "The details most people miss: the calligraphy that grows larger as it rises, the inlay up close, the deliberate asymmetry of Shah Jahan's tomb",
        "The best photo spots, and the patience to take the photo for you"
      ]],
      ["h2", "Why book through a local company"],
      ["p", "We have been running tours from Agra since 2000. Every guide we use is licensed and known to us personally, and every [Taj Mahal tour](taj-mahal-tour-packages.html) includes one, along with tickets, transport and a fixed price agreed in writing before you pay. If shopping is not on your list, it is not on ours."],
      ["tours", ["agra-local-sightseeing-tour", "taj-mahal-day-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi"]],
      ["faq", [
        ["Is a guide compulsory at the Taj Mahal?", "No, but a licensed guide makes the visit far richer and quicker."],
        ["How long does a guided Taj Mahal tour take?", "Two to three hours is the usual length, including time for photographs."],
        ["Will the guide take us shopping?", "Not on our tours unless you ask. Shopping stops are never added without your agreement."]
      ]]
    ]
  },
  {
    slug: "ranthambore-safari-guide",
    title: "Ranthambore safari guide: zones, jeep vs canter, season and booking",
    date: "2026-09-04", readMins: 7, img: "ranthambore",
    excerpt: "How Ranthambore's safari zones work, whether to book a jeep or a canter, the best months for tigers and how to fit the park between Agra and Jaipur.",
    keywords: "ranthambore safari, ranthambore safari booking, ranthambore zones, ranthambore tiger safari, ranthambore jeep safari",
    body: [
      ["p", "Ranthambore National Park in Rajasthan is one of the best places in the world to see a wild Bengal tiger. It is also an easy addition to a Golden Triangle trip: Sawai Madhopur, the town beside the park, is about five to six hours from Agra and three and a half from Jaipur."],
      ["h2", "How the safari zones work"],
      ["p", "The park is divided into numbered zones, and each safari vehicle is assigned to one. The central zones around the lakes and the old fort are the most famous for sightings; the outer zones are quieter and can be just as rewarding. You cannot choose to wander between zones once inside, so the zone allotted with your permit matters."],
      ["h2", "Jeep (gypsy) or canter?"],
      ["ul", [
        "Gypsy: an open six-seat jeep — quieter, more manoeuvrable and better for photography",
        "Canter: an open bus for about twenty people — cheaper and fine for a first look",
        "A private gypsy for your own group can be booked, subject to the forest department's daily quota"
      ]],
      ["h2", "Safari timings"],
      ["p", "There are two safaris a day, each lasting about three hours: one starting at first light and one in the afternoon. Exact times shift with the season. Two or three safaris give you a far better chance of a tiger than one."],
      ["h2", "The best time to visit"],
      ["p", "The park's core zones close for the monsoon, roughly July to September, and reopen in October. October to March is pleasant and green; April to June is very hot, but the best time for tiger sightings as the animals come to the water."],
      ["h2", "Booking safaris"],
      ["p", "Permits are released online by the Rajasthan forest department well in advance and the popular zones sell out, especially in winter and over Indian holidays. Send us your dates early and we book the permits along with your lodge and transfers."],
      ["tip", "Bring a warm layer for winter mornings — an open jeep at 7 am in January is cold — and a scarf for the dust."],
      ["tours", ["3-days-ranthambore-safari-tour", "7-days-golden-triangle-with-ranthambore", "8-days-north-india-wildlife-tour"]],
      ["faq", [
        ["How far is Ranthambore from Agra?", "About 5 to 6 hours by road. Many guests travel Agra – Ranthambore – Jaipur as part of a Golden Triangle tour."],
        ["Is a tiger sighting guaranteed?", "No — they are wild animals in a large park. Two to four safaris give you a good chance."],
        ["Which is better, a gypsy or a canter?", "A gypsy, if your budget allows. It is quieter, holds fewer people and can get into narrower tracks."]
      ]]
    ]
  },
  {
    slug: "best-time-to-visit-taj-mahal",
    title: "The best time to visit the Taj Mahal, hour by hour",
    date: "2026-09-18", readMins: 6, img: "tajSunrise",
    excerpt: "Sunrise is the honest answer, but it depends on the month, the fog and whether you mind getting up at four.",
    body: [
      ["p", "The Taj Mahal opens thirty minutes before sunrise and closes thirty minutes before sunset. Within those hours the building changes more than most visitors expect, and when you arrive shapes the whole visit."],
      ["h2", "The first hour"],
      ["p", "Between opening and about 8 am the marble runs pink, then gold, then white. The crowd is a fraction of what it becomes, the light is soft enough to photograph without blown highlights, and the platform in front of the mausoleum is empty enough to stand still on."],
      ["p", "The cost is the alarm clock. From Delhi that means leaving at 2 am. From a hotel in Agra it means 5:30. Almost everyone who does it says it was worth it; almost nobody says it twice in one trip."],
      ["h2", "Mid-morning"],
      ["p", "From nine the coach groups arrive and the queue at the mausoleum entrance builds. The light goes hard and white. This is the worst time to come and, because it suits bus schedules, the time most people do."],
      ["h2", "Late afternoon"],
      ["p", "After four the crowd thins again and the marble warms. It is a good second visit if you are staying overnight — the building looks different enough from the morning to be worth the second ticket."],
      ["h2", "By month"],
      ["p", "October and November are the best combination of clear air and comfortable temperature. December and January bring fog that can hide the dome until ten or eleven, which catches out a lot of sunrise visitors. February and March are excellent. From April the heat makes anything after ten unpleasant, and by May the stone is too hot to walk on barefoot in the inner areas."],
      ["h2", "The one fixed rule"],
      ["p", "The Taj Mahal is closed every Friday for prayers. Plan around it, because no amount of planning gets you in."]
    ]
  },
  {
    slug: "golden-triangle-how-many-days",
    title: "How many days does the Golden Triangle actually need?",
    date: "2026-12-30", readMins: 9, img: "amber",
    excerpt: "Three days is sold hardest. Five is where the trip stops feeling like a transfer schedule with monuments attached. What each length actually buys you, day by day.",
    keywords: "golden triangle how many days, golden triangle 3 days or 5 days, how long golden triangle tour, delhi agra jaipur how many days, golden triangle itinerary length",
    body: [
      ["p", "Five days is the length most people should book. Three works and is genuinely popular, but it buys the monuments and almost nothing else. Delhi, Agra and Jaipur sit roughly four hours apart by road, and that geometry decides everything about how long the route needs."],
      ["table", {
        caption: "What each length buys",
        head: ["Length", "Nights per city", "Hours in the car", "Suits"],
        rows: [
          ["[3 days](tours/3-days-golden-triangle-private-tour.html)", "One each, roughly", "About twelve", "Fixed dates, early risers"],
          ["[4 days](tours/4-days-golden-triangle-classic-tour.html)", "One, with a fuller Agra", "About twelve", "A little breathing room"],
          ["[5 days](tours/5-days-golden-triangle-discovery-tour.html)", "Close to two in each", "About twelve, spread out", "Most first-time visitors"],
          ["[7 days](tours/7-days-golden-triangle-tour.html)", "Two in every city", "The same, well spread", "Slower travel, families"]
        ]
      }],

      ["h2", "Three days"],
      ["p", "Workable, and genuinely popular. Day one is Delhi and the drive to Agra. Day two is the Taj Mahal, Agra Fort and the drive to Jaipur. Day three is Jaipur and the drive back. You see all the headline sights and you spend about twelve hours in the car."],
      ["p", "Choose it if your time is fixed. Do not choose it if you dislike early mornings, because it only works with them."],

      ["h2", "Four days"],
      ["p", "The cheapest useful upgrade. The extra day almost always goes to Agra, which turns the Taj Mahal from a morning into a day and makes room for Agra Fort without hurrying, or for Fatehpur Sikri on the way to Jaipur. Our [Fatehpur Sikri guide](journal/fatehpur-sikri-worth-stopping.html) explains why that stop is the one worth the time."],

      ["h2", "Five days"],
      ["p", "This is the version we recommend most. Each city gets a full day rather than the gaps between drives. You can see the Taj at both sunrise and sunset, walk through Old Delhi properly, and have an afternoon in Jaipur with nothing booked."],
      ["p", "It is also the shortest length at which a delay stops ruining the trip. A puncture, a protest, a late flight: on three days that costs you a monument, on five it costs you an afternoon. If you are weighing lengths and want them priced side by side, [ask for a free itinerary](contact.html?tour=5-days-golden-triangle-discovery-tour)."],

      ["h2", "Seven days"],
      ["p", "Two nights in every city. The extra time becomes free time rather than more monuments, which is exactly what most people want by day five of an India trip."],
      ["p", "This is the length families ask for most, and the one where Jaipur finally gets the two days it deserves rather than a morning at Amber Fort and a dash to the airport — see [Jaipur in 2 days](journal/jaipur-in-2-days.html)."],

      ["h2", "Longer"],
      ["p", "Beyond a week you are no longer doing the Golden Triangle; you are doing the Golden Triangle plus something. Ranthambore for tigers, Udaipur for lakes, Varanasi for the river, Amritsar for the Golden Temple. Each adds two to three days."],
      ["p", "Ranthambore is the cheapest addition in route terms, because it sits on the road between Agra and Jaipur rather than off it. Varanasi needs a train east and a flight back. We set both out in [adding Ranthambore or Varanasi](journal/adding-ranthambore-or-varanasi-to-the-golden-triangle.html)."],

      ["h2", "What a day on the road actually looks like"],
      ["p", "This is the part that decides whether three days feels brisk or brutal. A transfer day starts with hotel checkout and breakfast, puts you in the car by eight or nine, and covers 230 to 270 kilometres in four to six hours with a stop for tea and whatever sits on that stretch. You arrive in the afternoon, which is enough for one monument or a market, not both."],
      ["p", "A sightseeing day is the opposite shape: an early start to beat the heat and the crowds, two or three sites with a guide, a long lunch in the middle, and the late afternoon free. The reason five days reads so differently from three is simply that it has more of the second kind of day and the same number of the first."],
      ["p", "Distances for the record: Delhi to Agra is about 230 km and three to four hours on the Yamuna Expressway, Agra to Jaipur about 240 km and four to five hours, Jaipur back to Delhi about 270 km and five to six."],

      ["h2", "Does the direction matter?"],
      ["p", "A little. Delhi to Agra to Jaipur to Delhi is the common order and keeps the Taj Mahal early, which matters if fog or a closure forces a second attempt. Running it the other way is equally valid and sometimes cheaper on flights. The one fixed point is the Friday closure at the Taj Mahal, which the plan has to dodge whichever direction you travel."],

      ["h2", "Could you use the train instead?"],
      ["p", "On one leg, usefully. The Gatimaan Express leaves Hazrat Nizamuddin at 8:10 am and reaches Agra in about a hundred minutes, which beats the car on time and comfort — though it does not run on Fridays, when the Taj Mahal is closed anyway. Agra to Jaipur and Jaipur to Delhi are better by road, partly because Fatehpur Sikri and Chand Baori sit on the way."],
      ["p", "Taking the train for Delhi to Agra does not shorten the trip, because the time saved goes into the monuments rather than back into your week. Our [Delhi to Agra comparison](journal/delhi-to-agra-car-train-or-bus.html) puts the options side by side."],

      ["h2", "The mistake worth avoiding"],
      ["p", "Trying to fit the three cities into two days. It can be done and we will quote for it, but the day starts at 6 am, ends at 10 pm, and the thing people remember afterwards is the car."],
      ["p", "The second mistake is quieter: booking five days and then filling the spare time with extra monuments until it reads like three days again. The point of the fifth day is that nothing is on it."],

      ["h2", "How the season changes the answer"],
      ["p", "Only at the margins, but they matter. From December to January, fog on the Delhi–Agra road can push a morning departure back an hour or two, and a three-day plan has nowhere to absorb that. April to June, the heat shortens what anyone wants to do between noon and four, so a day with three monuments on it quietly becomes a day with two."],
      ["p", "October to March is the season for the route, and within it February and March ask least of your schedule. Outside it, give yourself the extra day."],

      ["tours", ["3-days-golden-triangle-private-tour", "5-days-golden-triangle-discovery-tour", "7-days-golden-triangle-tour"]],

      ["faq", [
        ["Is 3 days enough for the Golden Triangle?", "Enough for the headline monuments, yes. You will spend about twelve hours in the car and the days start early. Five days is the version most first-time visitors prefer."],
        ["How many days do you recommend for Delhi, Agra and Jaipur?", "Five. Each city gets a full day instead of the gap between drives, and a delay costs you an afternoon rather than a monument."],
        ["Can you do the Golden Triangle in 2 days?", "It is possible and we will quote for it, but the day runs from about 6 am to 10 pm and most of the memory is of the road."],
        ["Is 7 days too long for the Golden Triangle?", "No. The seventh day becomes free time rather than another fort, which is what most people want by the end of a week in India."],
        ["What can I add if I have more than a week?", "Ranthambore for tigers, Varanasi for the Ganga, Udaipur for the lakes or Amritsar for the Golden Temple. Each adds two to three days."],
        ["Which city needs the most time?", "Agra surprises people — a second day there costs one hotel night and turns a monument visit into a city. Jaipur needs two days if you want more than Amber Fort."]
      ]]
    ]
  },
  {
    slug: "india-tour-scams-to-avoid",
    title: "Six things that go wrong on India tours, and how to avoid them",
    date: "2026-08-21", readMins: 8, img: "craftsShop",
    excerpt: "Commission shops, fake e-Visa sites, the 'your hotel is closed' routine — most of it is avoidable if you know the shape of it.",
    body: [
      ["p", "India is not a dangerous place to travel. It is, in a few specific situations, a place where travellers get quietly relieved of money. Almost all of it follows a handful of patterns."],
      ["h2", "1. The commission shop"],
      ["p", "Your driver suggests a carpet showroom or a gem emporium. The visit lasts an hour, the prices are several times the market rate, and the driver takes a cut of whatever you spend. It is the single most common complaint about Indian tours."],
      ["p", "Ask any operator directly whether their drivers take shop commission. If the answer is vague, assume yes."],
      ["h2", "2. Fake e-Visa websites"],
      ["p", "Search for an Indian e-Visa and the first results are often lookalike sites charging three or four times the official fee for the same form. Apply only through the Government of India portal."],
      ["h2", "3. 'Your hotel is closed'"],
      ["p", "A driver or a helpful stranger tells you the hotel you booked has shut, flooded or burnt down, and offers an alternative where they earn a commission. Call the hotel yourself. It is open."],
      ["h2", "4. The unofficial guide"],
      ["p", "Men outside monuments offering guided tours are rarely licensed. A licensed guide carries a Ministry of Tourism badge with a photograph, and will show it without being asked."],
      ["h2", "5. The cheapest quotation"],
      ["p", "An unusually low tour price is not generosity. The money comes back through shop commissions, a worse hotel than the one named, or extras added later. Ask what is excluded, in writing."],
      ["h2", "6. Paying everything in advance"],
      ["p", "A deposit is normal. Paying the full cost of a two-week tour before you arrive is not. Reputable operators take a deposit and the balance at or near the start."],
      ["h2", "What a good operator looks like"],
      ["p", "A written itinerary with named hotels before any payment. A clear list of exclusions. A phone number that a person answers. And a straight answer about commissions."]
    ]
  },
  {
    slug: "what-to-pack-for-north-india",
    title: "What to pack for North India, by season",
    date: "2026-08-07", readMins: 5, img: "jaliScreen",
    excerpt: "Layers in winter, less than you think in summer, and one pair of shoes you can get on and off quickly.",
    body: [
      ["p", "North India is not one climate. December mornings in Jaisalmer are genuinely cold; May afternoons in Delhi are above 45°C. Pack for the month, not for the country."],
      ["h2", "October to March"],
      ["p", "Layers. Days are warm enough for short sleeves, mornings and evenings need a fleece or a jacket, and desert nights in December and January need more than people expect. A scarf does double duty — warmth in the morning, head covering at religious sites."],
      ["h2", "April to June"],
      ["p", "Loose cotton and long sleeves, which protect from the sun better than bare arms. A hat, sunglasses and more water than you think. Sightseeing shifts to early morning and late afternoon by necessity."],
      ["h2", "July to September"],
      ["p", "Quick-drying clothes and sandals you do not mind getting wet. An umbrella is more useful than a raincoat in the humidity."],
      ["h2", "All year"],
      ["ul", ["Shoes that slip on and off — temples, mosques and gurudwaras all require removing them",
              "Clothes covering shoulders and knees for religious sites",
              "A scarf for covering your head at Sikh and Muslim sites",
              "Hand sanitiser and any medication you rely on, in original packaging",
              "A power bank; long sightseeing days drain phones fast",
              "Copies of your passport and e-Visa, printed as well as on your phone"]],
      ["h2", "What to leave behind"],
      ["p", "Drones, which need permits almost nobody gets. A tripod, unless you have checked each monument's rules. And most of the clothes you packed — Indian laundry is same-day and costs very little."]
    ]
  },
  {
    slug: "agra-beyond-the-taj-mahal",
    title: "Agra beyond the Taj Mahal: five places most visitors skip",
    date: "2026-12-30", readMins: 9, img: "babyTaj",
    excerpt: "Most people give Agra four hours. The city rewards two days, and the quietest monuments are the best ones — the Baby Taj, Mehtab Bagh, Akbar's tomb, the inlay workshops and Fatehpur Sikri.",
    keywords: "things to do in agra besides taj mahal, agra beyond the taj mahal, baby taj agra, mehtab bagh sunset, akbar tomb sikandra, agra two day itinerary",
    body: [
      ["p", "Five places in and around Agra are worth your time after the Taj Mahal: Itimad-ud-Daulah, Mehtab Bagh, Akbar's tomb at Sikandra, the marble inlay workshops and Fatehpur Sikri. All five are quiet, because almost nobody stays the night. Agra is treated as a stop rather than a destination: in at nine, Taj Mahal, Agra Fort, out by three. The city holds a good deal more."],
      ["table", {
        caption: "The five, at a glance",
        head: ["Place", "How far from the Taj", "Time needed", "Best for"],
        rows: [
          ["Itimad-ud-Daulah (Baby Taj)", "Across the river, a short drive", "An hour", "Inlay work, morning quiet"],
          ["Mehtab Bagh", "Across the river, opposite the Taj", "An hour", "Sunset, photography"],
          ["Akbar's tomb, Sikandra", "Ten minutes out of town", "An hour", "Stonework, deer park, emptiness"],
          ["Marble inlay workshops", "In the city", "An hour", "Understanding how the Taj was made"],
          ["Fatehpur Sikri", "About 40 km, on the Jaipur road", "Two to three hours", "A whole abandoned Mughal capital"]
        ]
      }],

      ["h2", "Itimad-ud-Daulah, the Baby Taj"],
      ["p", "Built twenty years before the Taj Mahal and the first Mughal structure faced entirely in white marble. The inlay work is finer than anything on the Taj itself, and on most mornings there are perhaps a dozen people inside."],
      ["p", "It is the single best argument for staying over, because it shows you where the Taj Mahal came from. Go early, before the day-trip traffic crosses the river."],

      ["h2", "Mehtab Bagh"],
      ["p", "The garden directly across the river from the Taj Mahal, aligned exactly with it. Sunset here gives you the view in the warm light with the river in front of it, and no crowd."],
      ["p", "This is also the answer for anyone who has already seen the Taj at sunrise and wonders what to do with the evening — the same building, the same light, from the other bank, with perhaps thirty people instead of thousands."],

      ["h2", "Akbar's tomb at Sikandra"],
      ["p", "Ten minutes out of town, set in a deer park, and almost always quiet. The gateway is some of the best inlay stonework in North India."],
      ["p", "It is on the road in from Delhi, which makes it the natural first stop of a two-day Agra plan rather than something squeezed in later."],

      ["h2", "The marble inlay workshops"],
      ["p", "Pietra dura is still practised in Agra by families descended from the craftsmen who worked on the Taj Mahal. Watching a flower take shape from cut semi-precious stone explains the monument better than any guidebook. Visit a workshop, not an emporium."],
      ["p", "That distinction is the whole point. A workshop is where the cutting happens and nobody is on commission to sell you a tabletop; an emporium is a showroom a driver is paid to deliver you to. We take nothing from any shop, which is why our drivers have no reason to stop at one — the difference is set out in our [guide to choosing an operator](journal/how-to-choose-an-agra-tour-company.html)."],

      ["h2", "Fatehpur Sikri"],
      ["p", "Forty kilometres out: a complete Mughal capital, built by Akbar and abandoned within fifteen years for lack of water. Red sandstone, largely intact, and far emptier than it deserves to be."],
      ["p", "It sits on the Agra–Jaipur road, so on a Golden Triangle route it costs you almost nothing in driving. We make the case for it at length in [is Fatehpur Sikri worth stopping for](journal/fatehpur-sikri-worth-stopping.html)."],

      ["h2", "How to fit them into two days"],
      ["p", "Day one, arriving from Delhi: Akbar's tomb on the way in, the Taj Mahal in the afternoon if you have the light, Mehtab Bagh for sunset. Day two: the Taj at sunrise if you have not already seen it, then the Baby Taj, a workshop, Agra Fort after lunch, and Fatehpur Sikri on the drive out towards Jaipur."],
      ["p", "That is a full but not punishing two days, and it is what our [two-day overnight tour](tours/2-days-taj-mahal-overnight-tour.html) is built around at {inr:18500}. If you want it shaped around your own dates, [ask for a free itinerary](contact.html?tour=2-days-taj-mahal-overnight-tour)."],

      ["h2", "Which of the five to drop if you only have half a day"],
      ["p", "Mehtab Bagh, if the Taj Mahal is already on your plan for the morning, because it gives you the same building again rather than something new. Keep the Baby Taj: it is an hour, it is close, and it is the one that changes how you read the Taj Mahal afterwards."],
      ["p", "If you are driving on to Jaipur, Fatehpur Sikri costs you nothing in route and should stay in regardless. The workshops are the easiest to defer, because they are in the city and can be slotted into any spare hour on a later day."],

      ["h2", "What about Agra Fort?"],
      ["p", "Not skipped, which is why it is not on the list — almost every day tour includes it. Worth knowing is that it is large, and the half-hour most itineraries give it is not enough. On a two-day plan it gets an afternoon, which is when the section where Shah Jahan spent his last years, looking downriver at the Taj Mahal, stops being a line from the guide and starts being a view."],

      ["h2", "Where to stay if you give it two days"],
      ["p", "Anywhere within reach of the East Gate, which is the practical consideration rather than the view. A hotel ten minutes from the gate is the difference between a sunrise visit that starts with a short drive and one that starts with a long one, and on the second morning of a two-day plan that matters more than a window facing the river."],
      ["p", "We book hotels with breakfast at the category you choose as part of a tour, so this is usually a conversation about budget rather than geography — the [cost guide](journal/golden-triangle-tour-cost.html) sets out how much hotel category moves the price."],

      ["h2", "Why it matters"],
      ["p", "A second day in Agra costs one hotel night and turns a monument visit into a city. Most of our guests who stay over say it was the best decision of the trip."],
      ["p", "The honest counter-argument is in [is one day enough for Agra](journal/is-one-day-enough-for-agra.html): if your week is fixed and something has to give, a day trip genuinely delivers the Taj Mahal. The five places above are what you are trading away, and now you know what they are."],

      ["tours", ["2-days-taj-mahal-overnight-tour", "agra-local-sightseeing-tour", "taj-mahal-sunrise-tour-from-delhi"]],

      ["faq", [
        ["What is there to do in Agra besides the Taj Mahal?", "Itimad-ud-Daulah, Mehtab Bagh, Akbar's tomb at Sikandra, the marble inlay workshops and Fatehpur Sikri, as well as Agra Fort, which most tours include but rush."],
        ["Is the Baby Taj worth visiting?", "Yes. It predates the Taj Mahal by about twenty years, was the first Mughal building faced entirely in white marble, and its inlay work is finer. It is also usually almost empty."],
        ["What is the best place to photograph the Taj Mahal from outside?", "Mehtab Bagh, directly across the river and aligned with it, especially at sunset when the light is warm and the crowd is small."],
        ["Do you need two days in Agra?", "Not for the Taj Mahal alone. For the rest of the city, yes — a second day costs one hotel night and is what most of our guests who stay over say was the best decision of the trip."],
        ["Is Fatehpur Sikri on the way to Jaipur?", "Yes, about 40 km from Agra on the Jaipur road, which is why it costs very little driving time on a Golden Triangle route."],
        ["Should I visit a marble workshop or a showroom?", "A working workshop, where the cutting happens. Commission-paying emporiums are a different thing, and we take nothing from any shop."]
      ]]
    ]
  }
];

/* -------------------------------------------------------------- tours -- */
const TOURS = [
  {
    slug: "taj-mahal-day-tour-from-delhi",
    title: "Taj Mahal day tour from Delhi by car",
    cat: "taj-mahal",
    catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Delhi",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 7900,
    img: IMG.tajGarden,
    summary: "Leave Delhi after dawn, spend the day with the Taj Mahal and Agra Fort, and sleep in your own hotel the same night.",
    highlights: [
      "Private AC car and chauffeur from your Delhi hotel or the airport",
      "Up to three hours inside the Taj Mahal with a licensed guide",
      "Agra Fort, the Mughal emperors' red sandstone palace-fortress",
      "Lunch stop at a five-star hotel in Agra, if you want it",
      "Optional stop at Itimad-ud-Daulah, the Baby Taj",
      "Back at your Delhi address by about 7 pm"
    ],
    itinerary: [
      { time: "7:00 AM", title: "Pickup in Delhi and the expressway to Agra",
        text: "Your chauffeur collects you from your hotel, the airport or any address in Delhi, Noida or Gurgaon. About three hours to Agra on the Yamuna Expressway." },
      { time: "10:00 AM", title: "The Taj Mahal with your guide",
        text: "Meet your licensed guide at the gate and spend up to three hours inside — the story of Shah Jahan and Mumtaz Mahal, the inlay work up close, and time for photographs." },
      { time: "1:00 PM", title: "Lunch in Agra",
        text: "Lunch break at a five-star hotel buffet with Indian and continental food, or a simpler local restaurant if you prefer." },
      { time: "2:00 PM", title: "Agra Fort",
        text: "A guided walk through Agra Fort — the halls of public and private audience, the palaces of the zenana, and the terrace that looks down the river to the Taj." },
      { time: "3:00 PM", title: "The Baby Taj, if time allows",
        text: "Itimad-ud-Daulah, the small marble tomb known for its inlay and garden, often called the draft for the Taj Mahal. Optional." },
      { time: "4:00 PM", title: "Back to Delhi",
        text: "Back on the expressway, with drop-off at your hotel, the airport or any address in Delhi NCR at around 7 pm." }
    ],
    includes: [
      "Private AC car and chauffeur",
      "English-speaking licensed guide",
      "Taj Mahal and Agra Fort entry tickets",
      "Bottled water",
      "Tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Meals and beverages (five-star buffet lunch can be added)",
      "Baby Taj ticket",
      "Camera and video fees",
      "Tips"
    ],
    facts: [
      ["Duration", "About 12 hours"],
      ["Departure", "Delhi, Noida or Gurgaon"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Guide", "Licensed, English speaking"],
      ["Pickup", "7 am, hotel or airport"],
      ["Return", "Around 7 pm"]
    ],
    faqs: [
      ["Is this a private tour or a shared group tour?", "It is completely private: just your group, with your own AC car, driver and licensed English-speaking guide. Nobody else joins, so the day moves at your pace and the plan can flex around you."],
      ["How long does the Delhi to Agra drive take?", "Around three hours each way on the Yamuna Expressway. With sightseeing and a lunch stop, most guests should plan on a day of about 12 hours from pickup to drop-off."],
      ["How much does a Taj Mahal trip from Delhi cost, and what's included?", "The price on this page is per person for two sharing and depends on group size, car and hotel category; we confirm a fixed quote before you pay. The private car, driver and guide are always covered, and the inclusions list shows whether lunch and monument tickets are part of your option."],
      ["Can I start this tour from Delhi airport?", "Yes. If you land in Delhi that morning, your driver can meet you at the airport and head straight to Agra. We also pick up from any hotel in Delhi NCR."],
      ["What is the best time to visit Agra Fort from Delhi?", "October to March brings the most comfortable weather. An early start means thinner crowds and softer light for photos at both the Taj Mahal and Agra Fort; just remember the Taj Mahal is closed on Fridays."],
      ["Is a guide included in this tour?", "Yes. A licensed English-speaking guide walks you through both the Taj Mahal and Agra Fort, and guides in several other languages can be arranged on request."],
      ["Can this tour be combined with a Golden Triangle trip?", "Absolutely. Many guests start with this day trip and then add Jaipur and more of Rajasthan as a Golden Triangle tour; share your dates and we will plan it as one smooth itinerary."],
      ["What should I wear for the Taj Mahal and Agra Fort visit?", "Comfortable walking shoes and modest clothing that covers shoulders and knees. Light, breathable fabrics make the warmer months much easier."]
    ],
    gallery: ["tajGarden", "agraFort", "jaliScreen"]
  },
  {
    slug: "taj-mahal-sunrise-tour-from-delhi",
    title: "Taj Mahal sunrise tour from Delhi",
    cat: "taj-mahal",
    catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Sunrise",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 9400,
    img: IMG.tajSunrise,
    summary: "A 3 am start from Delhi puts you at the Taj Mahal for first light, the thinnest crowds and the softest photographs — and back in Delhi by mid-afternoon.",
    highlights: [
      "Inside the Taj Mahal at sunrise, before the crowds",
      "Up to three hours at the Taj with a licensed guide",
      "Breakfast at a five-star hotel in Agra",
      "Agra Fort, with the optional Baby Taj after",
      "Back in Delhi by about 3 pm"
    ],
    itinerary: [
      { time: "3:00 AM", title: "Pickup in Delhi",
        text: "Your driver collects you from your hotel in Delhi, Noida or Gurgaon and takes the empty expressway to Agra — about three hours." },
      { time: "6:00 AM", title: "The Taj Mahal at sunrise",
        text: "Meet your guide and go in with the first visitors of the day. Up to three hours for the history, the architecture and the best photo spots while the marble changes colour." },
      { time: "9:00 AM", title: "Breakfast at a five-star hotel",
        text: "Breakfast in Agra, with Indian and continental choices." },
      { time: "10:00 AM", title: "Agra Fort",
        text: "A guided tour of the 16th-century red sandstone fort — its palaces, its courtyards and its views of the Taj across the river." },
      { time: "11:00 AM", title: "The Baby Taj, if time allows",
        text: "An optional stop at Itimad-ud-Daulah for its marble inlay and symmetrical garden." },
      { time: "12:00 PM", title: "Back to Delhi",
        text: "The drive back to Delhi, with drop-off at your hotel or chosen address at around 3 pm." }
    ],
    includes: [
      "Private AC car and chauffeur",
      "Licensed guide in Agra",
      "Sunrise-slot Taj Mahal ticket",
      "Agra Fort ticket",
      "Bottled water, tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Breakfast and lunch (five-star breakfast can be added)",
      "Baby Taj ticket",
      "Camera fees",
      "Tips"
    ],
    facts: [
      ["Duration", "About 11 hours"],
      ["Departure", "Delhi, Noida or Gurgaon"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Pickup", "3 am, hotel or airport"],
      ["Return", "Around 3 pm"]
    ],
    faqs: [
      ["Is this a private tour?", "Yes, fully private. You have your own AC car, driver and licensed English-speaking guide for the whole day, with no other travellers joining."],
      ["Is the Taj Mahal open for sunrise visits?", "Yes, the gates open shortly before sunrise, which is one of the most beautiful times to see it. We pick you up in Delhi NCR around 3 am to reach Agra in time; the Taj Mahal is closed on Fridays, so sunrise tours run on the other six days."],
      ["Are entrance tickets included?", "Yes. Sunrise-slot Taj Mahal ticket are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["What should I carry?", "Your passport or photo ID, comfortable walking shoes, sunglasses and a camera. Keep bags small, as large bags are not allowed inside the Taj Mahal complex."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["What should I wear for the Taj Mahal visit?", "Comfortable clothes and good walking shoes. Modest dress that covers shoulders and knees is respectful, and a light layer helps on cool winter mornings."],
      ["Is the tour wheelchair accessible?", "The Taj Mahal is largely wheelchair accessible, though a few spots have steps or uneven paths where some help is needed. Tell us in advance and your guide will plan the route and assist."],
      ["Is breakfast included on the sunrise tour?", "Breakfast is not in the base price, but a five-star hotel breakfast in Agra with Indian and continental choices can be added when you book. If you prefer, your guide can suggest a simpler local place instead."],
      ["What happens if it is foggy at sunrise?", "Fog is common on winter mornings from about mid-December to January, and your driver will take the expressway carefully and leave a little earlier if needed. We cannot promise a clear sunrise, but the Taj in soft mist is beautiful in its own way, and your guide will still find the best viewpoints as it lifts."]
    ],
    gallery: ["tajSunrise", "mehtabBagh", "agraFortPalace"]
  },
  {
    slug: "taj-mahal-tour-by-gatimaan-express",
    viator: "https://www.viator.com/tours/New-Delhi/Private-Taj-Mahal-Day-Tour-from-Delhi-by-Superfast-Train/d804-5680550P5",
    title: "Taj Mahal tour by Gatimaan Express train",
    cat: "same-day",
    catLabel: "Same day tour packages",
    route: "Delhi · Train · Agra",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 11500,
    img: IMG.taj,
    summary: "India's fastest train covers Delhi to Agra in 100 minutes, so the whole monument day happens without a long road run.",
    highlights: [
      "India's first semi-high-speed train, about 100 minutes each way",
      "Breakfast on the morning train and a snack on the way back",
      "Your guide waiting at the coach door in Agra",
      "Up to three hours at the Taj Mahal, then Agra Fort",
      "Optional Baby Taj before the evening train"
    ],
    itinerary: [
      { time: "7:00 AM", title: "Pickup and Hazrat Nizamuddin station",
        text: "Your driver collects you from your hotel and takes you to Hazrat Nizamuddin station, and helps you find your coach." },
      { time: "8:10 AM", title: "The Gatimaan Express to Agra",
        text: "The train leaves Delhi at 8:10 am. Breakfast is served on board." },
      { time: "9:50 AM", title: "Arrive at Agra Cantt",
        text: "Your licensed guide meets you at the coach and your private car is waiting outside." },
      { time: "10:00 AM", title: "The Taj Mahal",
        text: "Up to three hours at the Taj Mahal — its history, its architecture and time for photographs." },
      { time: "1:00 PM", title: "Lunch break",
        text: "Lunch at a five-star hotel buffet or a local restaurant, your choice." },
      { time: "2:00 PM", title: "Agra Fort",
        text: "About an hour in Agra Fort — the Diwan-i-Am, the Diwan-i-Khas, the Moti Masjid and the private Mughal chambers." },
      { time: "3:00 PM", title: "The Baby Taj, if time allows",
        text: "An optional visit to Itimad-ud-Daulah for its marble inlay." },
      { time: "5:30 PM", title: "Back to the station",
        text: "Your guide sees you onto the evening Gatimaan Express, with a snack served on board." },
      { time: "7:30 PM", title: "Arrive in Delhi",
        text: "Your driver meets you at the station and drops you at your hotel." }
    ],
    includes: ["Return Gatimaan Express tickets, executive class", "Station transfers in Delhi and Agra", "Private car in Agra with chauffeur", "Licensed guide", "All monument tickets"],
    excludes: ["Lunch", "Camera fees", "Tips", "Items of a personal nature"],
    facts: [
      ["Duration", "About 12 hours"],
      ["Train", "Gatimaan Express, about 100 minutes each way"],
      ["Class", "Executive or standard AC chair car"],
      ["Tour type", "Private"],
      ["Runs", "Saturday to Thursday"],
      ["Pickup", "7 am, hotel in Delhi NCR"]
    ],
    faqs: [
      ["What is the Gatimaan Express?", "It is India's first semi-high-speed train, introduced in 2016. It runs between Delhi and Agra at up to 160 km/h and covers the journey in about 100 minutes."],
      ["How long does a Taj Mahal tour by train from Delhi take?", "The train takes roughly 100 minutes each way. Add guided visits to the Taj Mahal and Agra Fort and the whole day runs about 12 hours, with the return train reaching Delhi in the evening."],
      ["Which station do I depart from in Delhi?", "The Gatimaan Express leaves Hazrat Nizamuddin station at 8:10 am. Our driver collects you from your hotel in Delhi NCR and gets you to the platform with time to spare."],
      ["Is the Taj Mahal open every day of the week?", "No, the Taj Mahal is closed on Fridays, and the Gatimaan Express does not run on Fridays either. This tour therefore operates Saturday to Thursday."],
      ["What class options are there on the Gatimaan Express?", "There are two air-conditioned classes, Executive Chair Car and Standard Chair Car. Both serve food on board, usually breakfast on the way to Agra and a snack on the way back."],
      ["Can this Delhi to Taj Mahal train tour be private?", "Yes. Your guide and AC car in Agra are reserved for your group alone, so you can linger at the Taj Mahal, skip a stop or change the pace as you like."],
      ["What's included in the package?", "Hotel pickup and drop-off in Delhi, Gatimaan Express tickets, and a private AC car with a licensed English-speaking guide in Agra are the core of the tour. Your written quote lists exactly what else is covered, such as monument tickets and lunch; tips and personal expenses are not included."],
      ["What happens if the train runs late?", "Your guide and driver in Agra keep track of the train and wait for you at Agra Cantt, and the day's timings are adjusted so you still get your full visit at the Taj Mahal. On the way back, your Delhi driver checks the arrival time and meets you at the station whenever the train comes in."],
      ["Are vegetarian options available at lunch?", "Yes. Lunch is paid separately, and whether you choose a five-star hotel buffet or a local restaurant, there are plenty of vegetarian dishes. Just tell your guide about any dietary needs and they will recommend the right place."]
    ],
    gallery: ["taj", "agraFort", "babyTaj"]
  },
  {
    slug: "2-days-taj-mahal-overnight-tour",
    title: "2 days Taj Mahal overnight tour",
    cat: "taj-mahal",
    catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Overnight",
    days: 2, nights: 1,
    durationLabel: "2 days",
    price: 18500,
    img: IMG.mehtabBagh,
    summary: "Agra at a human pace from Delhi: the Baby Taj and sunset at Mehtab Bagh on day one, the Taj Mahal at sunrise on day two, and home by evening.",
    highlights: [
      "Pickup from Delhi, Noida or Gurgaon and back again",
      "Sunset over the Taj from Mehtab Bagh",
      "The Taj Mahal at sunrise with your guide",
      "Itimad-ud-Daulah, the Baby Taj, and Agra Fort",
      "One night in Agra, so nothing is rushed"
    ],
    itinerary: [
      { time: "Day 1 · 8:00 AM", title: "Delhi to Agra",
        text: "Pickup from your Delhi hotel or the airport and about three hours to Agra on the Yamuna Expressway. Check in and rest." },
      { time: "Day 1 · Afternoon", title: "The Baby Taj and Mehtab Bagh",
        text: "Itimad-ud-Daulah, the quieter marble tomb known for its inlay, then Mehtab Bagh across the river to watch the sun go down behind the Taj." },
      { time: "Day 2 · Sunrise", title: "The Taj Mahal at first light",
        text: "Back at the Taj Mahal gate before sunrise with your guide, for the monument at its quietest." },
      { time: "Day 2 · Morning", title: "Agra Fort",
        text: "Breakfast and checkout, then Agra Fort — the Mughal palaces and the terraces that look out over the river to the Taj." },
      { time: "Day 2 · Afternoon", title: "Back to Delhi",
        text: "The drive back to Delhi, arriving late afternoon or early evening at your hotel, the airport or any address you choose." }
    ],
    includes: [
      "One night in a 4-star hotel with breakfast",
      "Private AC car and chauffeur from Delhi and back",
      "Licensed guide for both days",
      "Taj Mahal and Agra Fort tickets",
      "Bottled water, tolls, parking and taxes"
    ],
    excludes: [
      "Lunch and dinner",
      "Baby Taj and Mehtab Bagh tickets",
      "Camera fees",
      "Tips"
    ],
    facts: [
      ["Duration", "2 days, 1 night"],
      ["Destinations", "Agra"],
      ["Transport", "Private AC car"],
      ["Accommodation", "1 night in Agra"],
      ["Tour type", "Private"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Return", "Day 2, late afternoon"]
    ],
    faqs: [
      ["What hotel categories are available for this tour?", "You can choose a three-star, four-star or five-star hotel in Agra. If you would rather book your own room, we can run the tour without a hotel."],
      ["How many nights of accommodation are included?", "One night in Agra when you pick a hotel option, with breakfast and taxes included."],
      ["Are monument entrance fees included in the tour price?", "Yes. Taj Mahal and Agra Fort tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Can I customise the hotel or upgrade my stay?", "Yes. We can match the hotel to your taste and budget, and upgrades to a higher category are available on request when booking, subject to availability."],
      ["Is this a private overnight tour from Delhi to Agra?", "Yes, it is completely private, with a dedicated AC car, driver and licensed English-speaking guide on both days and no shared groups."],
      ["What time does the tour start and how long is the drive?", "We usually collect you at about 8 am from your Delhi hotel or the airport, and the drive to Agra on the Yamuna Expressway takes around three hours. That leaves time to check in and rest before the afternoon sightseeing."],
      ["Are the Baby Taj and Mehtab Bagh tickets included?", "No, those two tickets are not included and are paid at the gate; your guide will help you buy them. Taj Mahal and Agra Fort tickets are included."],
      ["Which days can we take this tour?", "Any day, as long as day two does not fall on a Friday, because the Taj Mahal is closed on Fridays. In practice that means starting on any day except Thursday, and we will check your dates when you enquire."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."]
    ],
    gallery: ["mehtabBagh", "tajSunrise", "agraFortPalace"]
  },
  {
    slug: "3-days-golden-triangle-private-tour",
    title: "3 days Golden Triangle private tour",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur",
    days: 3, nights: 2,
    durationLabel: "3 days",
    price: 32500,
    img: IMG.amber,
    summary: "The classic route at its briskest: Delhi's monuments, a sunrise Taj Mahal and Jaipur's forts in three well-planned days.",
    highlights: [
      "Old and New Delhi in one guided day",
      "The Taj Mahal at sunrise",
      "Agra Fort and Fatehpur Sikri on the road to Jaipur",
      "Amber Fort, Hawa Mahal, City Palace and Jantar Mantar",
      "Two nights in handpicked hotels, pickup and drop in Delhi"
    ],
    itinerary: [
      { time: "Day 1", title: "Delhi sightseeing, then on to Agra",
        text: "Pickup at 9 am from your hotel or the airport. Old Delhi first — Jama Masjid, a cycle-rickshaw through Chandni Chowk, a walk through the Khari Baoli spice market and a photo stop outside the Red Fort. Then New Delhi — Humayun's Tomb, India Gate, a drive past Parliament House and Rashtrapati Bhavan, Qutub Minar and the Lotus Temple. In the evening, about three hours on the expressway to Agra. Overnight in Agra." },
      { time: "Day 2", title: "Taj Mahal at sunrise, Agra Fort and the road to Jaipur",
        text: "The Taj Mahal at first light, then back to the hotel for breakfast and checkout. Agra Fort — its palaces, audience halls and views of the Taj — then west towards Jaipur with a stop at Fatehpur Sikri and the Buland Darwaza. About four hours in all. Overnight in Jaipur." },
      { time: "Day 3", title: "Jaipur, then back to Delhi",
        text: "Breakfast and checkout. Amber Fort on its hill above the Aravallis, a photo stop at Jal Mahal on Man Sagar Lake, the Hawa Mahal and its 953 windows, the City Palace and the Jantar Mantar observatory. Then about four hours back to Delhi, with drop-off around 8 pm." }
    ],
    includes: [
      "2 nights in deluxe boutique hotels with breakfast",
      "Private AC car and chauffeur for 3 days",
      "Licensed guides in each city",
      "All monument tickets",
      "Rickshaw ride in Old Delhi",
      "Bottled water, tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Lunch and dinner",
      "Amber Fort jeep or elephant ride",
      "Camera fees",
      "Tips"
    ],
    facts: [
      ["Duration", "3 days, 2 nights"],
      ["Destinations", "Delhi · Agra · Jaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "1 night Agra, 1 night Jaipur"],
      ["Tour type", "Private"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Return", "Day 3, around 8 pm"]
    ],
    faqs: [
      ["Is this a private 3 Days Golden Triangle Tour?", "Yes, completely private, with your own AC car, driver and licensed English-speaking local guides in each city."],
      ["Are monument entrance fees included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included?", "Yes, two nights are included, with a choice of three-star, four-star or five-star hotels. You can also book the tour without hotels and arrange your own stay."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Can I customise this itinerary?", "Yes. Timings, hotels and stops can all be tailored to the way you like to travel; just tell us when you enquire."],
      ["What is the best time to do this tour?", "The tour runs all year, but October to March offers the most pleasant sightseeing weather. Keep in mind the Taj Mahal is closed on Fridays, so we plan your Agra day around that."],
      ["How far is Delhi from Agra and Jaipur?", "Delhi to Agra is about 230 km, roughly three hours on the expressway, and Agra to Jaipur is about 240 km, around four to five hours by road."],
      ["What should I pack?", "Comfortable clothes, good walking shoes, sunscreen, sunglasses and your passport and travel documents. Modest outfits that cover shoulders and knees are handy for temples and mosques."],
      ["What cultural experiences can I expect?", "Grand Mughal and Rajput architecture, lively local bazaars, regional food and centuries-old heritage sites across all three cities."],
      ["Do I need to book tickets in advance?", "It is wise to book early, especially in the October to March peak season. Once your tour is confirmed we reserve the hotels, car and guides, so the logistics are handled for you."],
      ["What are the main attractions?", "The Taj Mahal and Agra Fort in Agra, Amber Fort and the City Palace in Jaipur, and India Gate, Qutub Minar and the Red Fort in Delhi."]
    ],
    gallery: ["amber", "tajSunrise", "hawaMahal"]
  },
  {
    slug: "4-days-golden-triangle-classic-tour",
    title: "4 days Golden Triangle classic tour",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur",
    days: 4, nights: 3,
    durationLabel: "4 days",
    price: 41900,
    img: IMG.hawaMahalClose,
    summary: "The three cities with a full day for Jaipur — Delhi on the way out, the Taj at sunrise, Fatehpur Sikri on the road, and the drive home timed to your flight.",
    highlights: [
      "Old and New Delhi with a rickshaw ride through Chandni Chowk",
      "The Taj Mahal at sunrise and Agra Fort",
      "Fatehpur Sikri, Akbar's red sandstone capital",
      "A full day in Jaipur, Amber Fort to Patrika Gate",
      "Drop at Delhi airport timed to your flight — or end in Jaipur"
    ],
    itinerary: [
      { time: "Day 1", title: "Old and New Delhi, then Agra",
        text: "Breakfast and checkout at 9 am. New Delhi in the morning — Qutub Minar, Humayun's Tomb, the Lotus Temple, India Gate and a drive past Parliament House. Lunch, then Old Delhi — Jama Masjid, a cycle-rickshaw through Chandni Chowk, a walk through the Khari Baoli spice market and a photo stop outside the Red Fort. About three hours to Agra. Overnight in Agra." },
      { time: "Day 2", title: "Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri",
        text: "The Taj Mahal at sunrise, then breakfast and checkout. Agra Fort, once the emperors' residence, then on to Jaipur with a stop at Fatehpur Sikri, the city Akbar built and left. Overnight in Jaipur." },
      { time: "Day 3", title: "A full day in Jaipur",
        text: "Breakfast at 8 am or later. Amber Fort, a photo stop at Jal Mahal, the Hawa Mahal, the City Palace, the Jantar Mantar observatory and the painted arches of Patrika Gate. Overnight in Jaipur." },
      { time: "Day 4", title: "Back to Delhi",
        text: "Breakfast and checkout timed to your flight, then five to six hours back to Delhi with drop-off at the airport or your hotel. You can also finish in Jaipur — just tell us." }
    ],
    includes: [
      "3 nights in 4-star hotels with breakfast",
      "Private AC car and chauffeur",
      "Licensed guides in all three cities",
      "All monument tickets",
      "Rickshaw ride in Old Delhi",
      "Bottled water, tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Lunch and dinner",
      "Camera fees",
      "Elephant ride at Amber",
      "Tips"
    ],
    facts: [
      ["Duration", "4 days, 3 nights"],
      ["Destinations", "Delhi · Agra · Jaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "1 night Agra, 2 nights Jaipur"],
      ["Tour type", "Private"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Return", "Delhi airport or hotel, or end in Jaipur"]
    ],
    faqs: [
      ["Is this a private 4 Days Golden Triangle Tour?", "Yes. You have your own AC car, driver and licensed English-speaking local guides, never shared with other travellers, and the pace can be adjusted to suit your group."],
      ["Are monument entrance fees included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included?", "Yes, three nights are included, with a choice of three-star, four-star or five-star hotels. There is also a without-hotels option if you prefer to book your own rooms."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Can I customise the itinerary?", "Yes. We can shift timings, change hotel categories or add stops, as long as you share your preferences in advance."],
      ["Can this tour run throughout the year?", "Yes, it is available year-round. October to March has the nicest weather for sightseeing, but the route is open in every season, and we always plan around the Taj Mahal's Friday closure."],
      ["Is 4 days enough for the Golden Triangle?", "For most travellers, yes. Some days are full, but four days comfortably covers the headline monuments of Delhi, Agra and Jaipur."],
      ["How far are Delhi, Agra and Jaipur from each other?", "Delhi to Agra is about 230 km (around 3 to 4 hours), Agra to Jaipur about 240 km (around 4 to 5 hours), and Jaipur back to Delhi about 270 km (around 5 to 6 hours), depending on traffic."],
      ["Can the Golden Triangle be done by car?", "Yes, and a private car is the most popular and comfortable way to do it. Good highways, including the Yamuna Expressway between Delhi and Agra, keep the drives smooth."],
      ["Is this suitable for first-time visitors to India?", "Very much so. It is one of the most popular first trips to India, bringing together history, food and architecture in a single well-organised tour."]
    ],
    gallery: ["hawaMahalClose", "fatehpurSikri", "agraFort"]
  },
  {
    slug: "5-days-golden-triangle-discovery-tour",
    title: "5 days Golden Triangle discovery tour",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur",
    days: 5, nights: 4,
    durationLabel: "5 days",
    price: 52400,
    img: IMG.indiaGate,
    summary: "An arrival day to land properly, then Delhi, the Taj at sunrise, Fatehpur Sikri and two nights in Jaipur — the three cities without the rush.",
    highlights: [
      "An easy first day to recover from the flight",
      "Old and New Delhi with a rickshaw ride through Chandni Chowk",
      "The Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri",
      "Two nights and a full sightseeing day in Jaipur",
      "Drop at Delhi airport timed to your flight — or end in Jaipur"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Our representative meets you at the airport and takes you to your hotel. The evening is yours. Overnight in Delhi." },
      { time: "Day 2", title: "Old and New Delhi, then Agra",
        text: "Breakfast and checkout at 9 am. New Delhi — Qutub Minar, Humayun's Tomb, the Lotus Temple, India Gate and a drive past Parliament House. Lunch, then Old Delhi — Jama Masjid, a cycle-rickshaw through Chandni Chowk, a walk through the Khari Baoli spice market and a photo stop outside the Red Fort. About three hours to Agra. Overnight in Agra." },
      { time: "Day 3", title: "Taj Mahal at sunrise and the road to Jaipur",
        text: "The Taj Mahal at sunrise, then back for breakfast and checkout. Agra Fort, then about four hours to Jaipur with a stop at Fatehpur Sikri. Overnight in Jaipur." },
      { time: "Day 4", title: "Jaipur city tour",
        text: "Breakfast at 8 am or later. Amber Fort, a photo stop at Jal Mahal, the Hawa Mahal, the City Palace, the Jantar Mantar and Patrika Gate. Overnight in Jaipur." },
      { time: "Day 5", title: "Back to Delhi",
        text: "Breakfast and checkout timed to your flight, then the drive to Delhi and drop-off at the airport. Finishing in Jaipur instead is easy to arrange." }
    ],
    includes: [
      "4 nights in 4-star hotels with breakfast",
      "Airport pickup on arrival",
      "Private AC car and chauffeur",
      "Licensed guides in all cities",
      "All monument tickets",
      "Rickshaw ride in Old Delhi",
      "Bottled water, tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Lunch and dinner",
      "Camera fees",
      "Shopping",
      "Tips"
    ],
    facts: [
      ["Duration", "5 days, 4 nights"],
      ["Destinations", "Delhi · Agra · Jaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "1 night Delhi, 1 night Agra, 2 nights Jaipur"],
      ["Tour type", "Private"],
      ["Pickup", "Delhi airport"],
      ["Return", "Delhi airport, or end in Jaipur"]
    ],
    faqs: [
      ["Is this a private 5 Days Golden Triangle Tour?", "Yes. The tour is private, with your own AC car, driver and licensed English-speaking local guides."],
      ["Are monument entrance fees included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included in the tour?", "Yes, four nights with breakfast and taxes, in a three-star, four-star or five-star hotel of your choice. You can also take the tour without hotels if you have your own accommodation."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Can this Delhi Agra Jaipur 5 Days Tour be customised?", "Yes, completely. Tell us how you like to travel and we will adjust the timings, hotels and stops to match."],
      ["Is this tour available throughout the year?", "Yes, it runs all year round. October to March brings the most comfortable sightseeing weather, and we schedule your Agra day around the Taj Mahal's Friday closure."],
      ["How much time is spent driving?", "About three hours from Delhi to Agra, around four hours from Agra to Jaipur with a stop at Fatehpur Sikri on the way, and the drive from Jaipur back to Delhi on the last day. Your driver stops for tea and rest breaks whenever you like."],
      ["What if my flight lands late at night?", "That is fine. Airport pickup is included, and our representative meets you whatever time you land; day one has no sightseeing, so you can go straight to the hotel and rest."],
      ["Will we be taken to shopping stops?", "Only if you ask. We never force shopping on our guests, and if you would like to buy something specific, such as textiles in Jaipur, your guide can suggest honest places to look."]
    ],
    gallery: ["indiaGate", "jalMahal", "tajGarden"]
  },
  {
    slug: "6-days-golden-triangle-heritage-tour",
    title: "6 days Golden Triangle heritage tour",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur",
    days: 6, nights: 5,
    durationLabel: "6 days",
    price: 64800,
    img: IMG.humayun,
    summary: "Six days and heritage hotels: a full day for Delhi, sunset and sunrise at the Taj, Fatehpur Sikri on the way west and a whole day in Jaipur.",
    highlights: [
      "Heritage and palace-style hotels throughout",
      "A full guided day across Old and New Delhi",
      "Sunset at Mehtab Bagh and sunrise at the Taj Mahal",
      "The Baby Taj, Agra Fort and Fatehpur Sikri",
      "A full day in Jaipur ending at Patrika Gate"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Our representative meets you and takes you to your hotel. Time to rest. Overnight in Delhi." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "Pickup at 9 am. Old Delhi — Jama Masjid, a cycle-rickshaw through Chandni Chowk, a walk through the Khari Baoli spice market and a photo stop outside the Red Fort. Then New Delhi — Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple. Overnight in Delhi." },
      { time: "Day 3", title: "To Agra — the Baby Taj and Mehtab Bagh",
        text: "Breakfast and checkout at 10 am, about three hours to Agra. Itimad-ud-Daulah in the afternoon, then sunset at Mehtab Bagh with the Taj across the Yamuna. Overnight in Agra." },
      { time: "Day 4", title: "Sunrise Taj Mahal, Agra Fort and Fatehpur Sikri",
        text: "The Taj Mahal at sunrise, breakfast and checkout, then Agra Fort. On to Jaipur — about four hours — stopping at Fatehpur Sikri, the old Mughal capital. Overnight in Jaipur." },
      { time: "Day 5", title: "Jaipur city tour",
        text: "Amber Fort on its hill, a photo stop at Jal Mahal, the Hawa Mahal, the City Palace and the Jantar Mantar, with Patrika Gate in the late-afternoon light. Overnight in Jaipur." },
      { time: "Day 6", title: "Back to Delhi",
        text: "Checkout at 11 am and four to five hours back to Delhi, arriving around 3 to 4 pm at your hotel or the airport." }
    ],
    includes: [
      "5 nights in heritage hotels with breakfast",
      "Private AC car and chauffeur",
      "Licensed guides in all cities",
      "All monument tickets",
      "Rickshaw ride in Old Delhi",
      "Bottled water, tolls, parking, driver allowance and taxes"
    ],
    excludes: [
      "Lunch and dinner",
      "Camera fees",
      "Tips",
      "Personal expenses"
    ],
    facts: [
      ["Duration", "6 days, 5 nights"],
      ["Destinations", "Delhi · Agra · Jaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "2 nights Delhi, 1 night Agra, 2 nights Jaipur"],
      ["Tour type", "Private"],
      ["Pickup", "Delhi airport"],
      ["Return", "Day 6, around 3 to 4 pm"]
    ],
    faqs: [
      ["Is this a private 6 Days Golden Triangle Tour?", "Yes, it is fully private, with your own AC car, driver and licensed English-speaking local guides throughout."],
      ["Are monument entrance fees included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included in the tour?", "Yes. You can choose three-star, four-star or five-star hotels, or book the tour without hotels if you prefer to arrange your own."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Can this Delhi Agra Jaipur 6 Days Tour be customised?", "Yes. The itinerary can be shaped around your interests and pace, from timings and hotels to extra stops."],
      ["Is this tour available throughout the year?", "Yes, it runs year-round. October to March is the most comfortable season for sightseeing, and we always plan around the Taj Mahal being closed on Fridays."],
      ["How long are the drives between cities?", "About three hours from Delhi to Agra, around four hours from Agra to Jaipur with the Fatehpur Sikri stop, and four to five hours from Jaipur back to Delhi on the last day. Your driver will stop for breaks whenever you need one."],
      ["What if our Delhi sightseeing day falls on a Monday?", "The Lotus Temple is closed on Mondays, so we either swap it for another sight or move the days around so you can still see it. The Red Fort is a photo stop from outside on this tour, so its Monday closure makes no difference."],
      ["Are lunch and dinner included?", "Breakfast is included at every hotel, while lunch and dinner are paid as you go. Your guide and driver will point you to clean, well-loved restaurants, with good vegetarian choices in every city."]
    ],
    gallery: ["humayun", "amber", "babyTaj"]
  },
  {
    slug: "new-delhi-private-city-tour",
    title: "New Delhi private city tour",
    cat: "delhi",
    catLabel: "New Delhi tour packages",
    route: "Old Delhi · New Delhi",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 6500,
    img: IMG.qutub,
    summary: "Mughal Delhi in the morning, colonial and modern Delhi in the afternoon, with a rickshaw ride through Chandni Chowk in between.",
    highlights: [
      "Jama Masjid and the view from its steps",
      "A cycle-rickshaw through Chandni Chowk and the spice market",
      "Humayun's Tomb, Qutub Minar and the Lotus Temple",
      "Photo stops at India Gate and Parliament House"
    ],
    itinerary: [
      { time: "9:00 AM", title: "Pickup and into Old Delhi",
        text: "Your driver and guide collect you from your hotel or chosen address in Delhi, Noida or Gurgaon." },
      { time: "Morning", title: "Jama Masjid",
        text: "One of India's largest mosques, built under Shah Jahan between 1650 and 1656. A pause on the steps for the view over the old city." },
      { time: "Morning", title: "Chandni Chowk by rickshaw",
        text: "A cycle-rickshaw through the 17th-century lanes of Chandni Chowk." },
      { time: "Late morning", title: "Spice market and the Red Fort",
        text: "A walk through the Khari Baoli spice market and a look at the Red Fort walls from outside." },
      { time: "Midday", title: "Lunch break",
        text: "Lunch at a restaurant your guide recommends." },
      { time: "Afternoon", title: "Humayun's Tomb and Qutub Minar",
        text: "Humayun's Tomb, the UNESCO-listed garden tomb that inspired the Taj Mahal, then the 12th-century Qutub Minar, over 70 metres tall." },
      { time: "Late afternoon", title: "Lotus Temple, India Gate and Parliament",
        text: "The white marble Lotus Temple, then photo stops at India Gate and Parliament House before drop-off at your hotel." }
    ],
    includes: ["Private AC car and chauffeur for the day", "Licensed Delhi guide", "Rickshaw ride in Chandni Chowk", "All monument tickets", "Bottled water and taxes"],
    excludes: ["Meals", "Camera fees", "Tips"],
    facts: [
      ["Duration", "About 8 hours"],
      ["Starts", "9 am"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Guide", "Licensed, English speaking"],
      ["Pickup", "Hotel or airport in Delhi NCR"]
    ],
    faqs: [
      ["Is this a private or shared Delhi city tour?", "It is completely private: just you and your own group, travelling in an AC car with your own driver and a licensed English-speaking guide. No other travellers are added to your car or your plan for the day."],
      ["What time does the tour start and end?", "We usually collect you from your hotel or the airport in Delhi NCR at about 9:00 AM, and the tour runs for around 8 hours. When you get back depends on traffic and how long you choose to spend at each stop. Please note the Red Fort is closed on Mondays, so on that day we only see it from outside."],
      ["Are monument entrance tickets included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Are food and drinks included?", "Meals are not part of the tour, but we keep bottled water in the car for you. Your guide is happy to suggest clean, well-loved places to eat in Old and New Delhi, so lunch is easy to sort out."],
      ["Is the Chandni Chowk rickshaw ride safe and included?", "Yes, the cycle-rickshaw ride through Chandni Chowk is included and is one of the highlights of the day. The riders know these lanes well, and your guide stays close to you the whole time."],
      ["Is this tour suitable for families and senior travellers?", "Yes. We keep the pace easy and the walking short, and your guide can add rest stops or change the order of sights for children, older travellers or anyone who needs extra breaks."],
      ["Do I need a visa?", "Most foreign visitors, including those from the US, UK, Canada, UAE and Mexico, need a valid Indian visa or e-Visa before they travel. Please check the latest rules on the official Indian government visa website before you book flights."],
      ["What should I wear, especially at Jama Masjid?", "Clothes that cover your shoulders and legs are best, and you will remove your shoes before entering the mosque, so slip-on footwear is handy. Women may want to carry a scarf for their head, and loose robes are usually available at the gate if needed."],
      ["Can I do this tour during a long layover?", "Yes. We can collect you from Delhi airport, keep your luggage locked in the car with the driver while you sightsee, and drop you back at the airport in good time for your flight."]
    ],
    gallery: ["qutub", "redFort", "lotusTemple"]
  },
  {
    slug: "jaipur-luxury-private-tour",
    title: "Jaipur luxury private tour",
    cat: "jaipur",
    catLabel: "Jaipur tour packages",
    route: "Amber · City Palace",
    days: 2, nights: 1,
    durationLabel: "2 days",
    price: 21900,
    img: IMG.amber,
    summary: "Jaipur with the good timings: Amber Fort at opening, the stepwell before the coaches, and sunset from the hills above the city.",
    highlights: [
      "Amber Fort at opening time",
      "Panna Meena ka Kund and Jal Mahal",
      "City Palace, Jantar Mantar and Hawa Mahal",
      "Sunset at Nahargarh Fort"
    ],
    itinerary: [
      { time: "Day 1", title: "Amber Fort, the stepwell and the City Palace",
        text: "Amber Fort as the gates open, Panna Meena stepwell, Jal Mahal and an afternoon in the City Palace complex." },
      { time: "Day 2", title: "Hawa Mahal, the bazaars and sunset at Nahargarh",
        text: "Hawa Mahal at first light, the old city bazaars, a craft workshop, and sunset at Nahargarh before departure." }
    ],
    includes: ["One night in a heritage hotel with breakfast", "Private AC car and chauffeur", "Licensed Jaipur guide", "All monument tickets", "Taxes and parking"],
    excludes: ["Lunch and dinner", "Elephant ride at Amber", "Shopping", "Tips"],
    faqs: [
      ["Where does the tour start?", "We collect you from your hotel, the railway station or the airport in Jaipur in your private AC car. If you are coming from Delhi or Agra, tell us and we can plan the transfer as part of your trip."],
      ["Are monument tickets included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Why do we visit Amber Fort so early?", "Arriving as the gates open means cooler air, softer light for photographs and the courtyards before the big groups arrive. It is the best way to enjoy the fort at an unhurried pace."],
      ["Is the elephant ride at Amber Fort included?", "No, the elephant ride is not included. If you would like it, let us know in advance; otherwise you go up to the fort by jeep or on foot along the ramparts."],
      ["Will the craft workshop turn into a shopping stop?", "No. The workshop is there so you can watch Jaipur's craftspeople at work, and buying anything is entirely up to you. We never force shopping on our guests."],
      ["Can I upgrade the hotel or add another night?", "Yes. One night in a heritage hotel with breakfast is included, and we can upgrade the category or add nights on request, subject to availability. Your written quote will show any change before you pay."],
      ["What is the best time of year for this tour?", "October to March brings the most comfortable weather for forts and bazaars. In the hot months of April to June we keep the sightseeing to the cooler early mornings and late afternoons, which this itinerary already favours."],
      ["Is there much walking, and is it suitable for older travellers?", "Amber Fort and Nahargarh involve slopes, steps and uneven stone, so comfortable shoes help. Your guide sets an easy pace, adds rest stops and can skip the steepest parts for anyone who needs to take it gently."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."]
    ],
    gallery: ["amber", "hawaMahalClose", "jalMahal"]
  },
  {
    slug: "same-day-agra-tour-from-jaipur",
    title: "Same day Agra tour from Jaipur",
    cat: "same-day",
    catLabel: "Same day tour packages",
    route: "Jaipur · Agra",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 10800,
    img: IMG.fatehpurSikri,
    summary: "A one-way day: start in Jaipur, see Agra properly on the way, and finish in Delhi — useful if you are moving cities anyway.",
    highlights: [
      "Fatehpur Sikri and Chand Baori en route",
      "Taj Mahal and Agra Fort with a guide",
      "Drop in Agra or continue to Delhi at no extra cost",
      "Luggage stays in the car all day"
    ],
    itinerary: [
      { time: "6:00 AM", title: "Leave Jaipur via Chand Baori and Fatehpur Sikri",
        text: "Leave Jaipur at 6 am, stopping at Chand Baori stepwell and Fatehpur Sikri." },
      { time: "1:00 PM", title: "Taj Mahal and Agra Fort",
        text: "Taj Mahal and Agra Fort with your Agra guide." },
      { time: "5:00 PM", title: "Drop in Agra, or continue to Delhi",
        text: "Drop at your Agra hotel, or continue to Delhi, arriving around 10 pm." }
    ],
    includes: ["Private AC car and chauffeur", "Licensed guide in Agra", "Taj Mahal and Agra Fort tickets", "Tolls, parking and taxes"],
    excludes: ["Meals", "Fatehpur Sikri tickets", "Camera fees", "Tips"],
    faqs: [
      ["How long is the drive from Jaipur to Agra?", "With the stops at Chand Baori and Fatehpur Sikri, leaving Jaipur at 6 am gets you to the Taj Mahal around 1 pm. If you continue to Delhi afterwards, expect to arrive around 10 pm."],
      ["Does this tour run on Fridays?", "No. The Taj Mahal is closed on Fridays, so we run this tour on the other six days of the week."],
      ["Which tickets are included?", "Taj Mahal and Agra Fort tickets are included. The Fatehpur Sikri ticket is not, and is paid at the gate on the day."],
      ["Can the tour finish in Delhi instead of Agra?", "Yes. You can be dropped at your Agra hotel around 5 pm, or carry on to Delhi in the same car, arriving around 10 pm at your hotel or chosen address."],
      ["What do we do with our luggage while sightseeing?", "Since you are moving cities, your bags travel with you in the car. They stay locked in the boot and your driver stays with the car while you visit each monument."],
      ["What about meals along the way?", "Meals are not included, but your driver will stop for breakfast and lunch at clean roadside restaurants or in Agra. Vegetarian food is easy to find everywhere on this route."],
      ["Is this long day suitable for children or older travellers?", "It is a long day, so we add rest stops whenever needed and keep the walking unhurried. If you would rather not travel on to Delhi the same night, ending in Agra makes the day much more comfortable."],
      ["What should I carry for the day?", "Your passport or photo ID, comfortable walking shoes, sunglasses and a small day bag. Large bags, food and some other items are not allowed inside the Taj Mahal, so leave those in the car."],
      ["How do I book this tour?", "We send you a written itinerary and a fixed price before any payment. The booking is confirmed with a deposit, and the balance is paid on arrival or as agreed."]
    ],
    gallery: ["fatehpurSikri", "taj", "fatehpurRuins"]
  },
  {
    slug: "taj-mahal-luxury-car-tour-from-delhi",
    viator: "https://www.viator.com/tours/New-Delhi/Private-Taj-Mahal-and-Agra-Day-Tour-from-Delhi-with-5-Star-Lunch/d804-5680550P6",
    title: "Taj Mahal luxury car tour from Delhi",
    cat: "taj-mahal",
    catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Delhi",
    days: 1, nights: 0,
    durationLabel: "1 day",
    price: 16500,
    img: IMG.tajPool,
    summary: "The same-day Agra run in a chauffeur-driven luxury car, with a 5-star lunch and door-to-door pickup anywhere in Delhi NCR.",
    facts: [
      ["Duration", "Same day, about 12 to 14 hours"],
      ["Departure city", "Delhi NCR — Delhi, Noida, Ghaziabad, Gurugram, Faridabad"],
      ["Transport", "Private luxury AC car"],
      ["Tour type", "Private"],
      ["Language", "English, other languages on request"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Return", "Around 7:30 to 8:30 pm"]
    ],
    highlights: [
      "Private luxury car — BMW, Mercedes or Audi — with a professional chauffeur",
      "Licensed local guide at the Taj Mahal and Agra Fort",
      "Premium lunch at a 5-star hotel or fine-dining restaurant in Agra",
      "Itimad-ud-Daulah, the Baby Taj, for its marble inlay work",
      "Door-to-door pickup and drop anywhere in Delhi NCR"
    ],
    itinerary: [
      { time: "7:00 AM", title: "Pickup in a chauffeured luxury car",
        text: "Pickup from your Delhi or NCR address in a luxury car with a professional chauffeur, then the drive to Agra on the Yamuna Expressway." },
      { time: "10:00 AM", title: "Taj Mahal with your guide",
        text: "Arrive in Agra, meet your guide and tour the Taj Mahal — its history, architecture and the story behind it." },
      { time: "1:00 PM", title: "Premium lunch in Agra",
        text: "Premium lunch at a selected 5-star hotel or fine-dining restaurant." },
      { time: "2:00 PM", title: "Agra Fort",
        text: "Agra Fort with your private guide, through its Mughal halls and courtyards." },
      { time: "3:30 PM", title: "Itimad-ud-Daulah, the Baby Taj",
        text: "Itimad-ud-Daulah, the Baby Taj, known for the finest marble inlay in Agra." },
      { time: "4:30 PM", title: "The drive back to Delhi",
        text: "The drive back to Delhi." },
      { time: "7:30 PM", title: "Private drop-off in Delhi",
        text: "Drop at your hotel, residence or airport." }
    ],
    includes: ["Private luxury AC car, Delhi to Agra and back", "Professional chauffeur", "Licensed local guide in Agra", "Hotel or airport pickup and drop in Delhi NCR", "Taj Mahal and Agra Fort entry tickets, if selected", "Bottled water during sightseeing", "All tolls, parking, fuel and driver allowances"],
    excludes: ["Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["What makes this a luxury Taj Mahal tour?", "You travel in a premium Mercedes or BMW with a private chauffeur, enjoy guided sightseeing with a licensed English-speaking guide, and stop for a meal at a five-star hotel in Agra, all designed for extra comfort and privacy."],
      ["Is this a private tour or a shared tour?", "It is fully private. The car, chauffeur, guide and schedule are reserved for you and your group only."],
      ["How long does it take to reach Agra from Delhi by luxury car?", "About three hours each way on the Yamuna Expressway. The full day, including the Taj Mahal, lunch and Agra Fort, runs around 12 hours."],
      ["Are Taj Mahal and Agra Fort entry tickets included?", "Yes. Taj Mahal and Agra Fort entry tickets, if selected are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["What should I wear during the tour?", "Comfortable clothes and walking shoes work best. Modest attire covering shoulders and knees is advised at the monuments."],
      ["Is hotel pickup and drop-off included?", "Yes, door-to-door pickup and drop-off at your hotel anywhere in Delhi NCR is included, and we can also collect you from the airport."],
      ["Does this tour run on Fridays?", "No. The Taj Mahal is closed on Fridays, so this tour runs on the other six days of the week."],
      ["Can I have a guide who speaks my language?", "Your guide speaks English as standard, and guides in other languages can be arranged on request. Please tell us your language when you book so we can confirm availability."],
      ["Will we be taken to shopping stops?", "Only if you ask. We never force shopping on our guests; the day is planned around the monuments, and any stop for marble inlay or souvenirs is entirely your choice."]
    ],
    gallery: ["tajPool", "babyTaj", "marbleInlay"]
  },
  {
    slug: "delhi-and-agra-2-day-private-tour",
    title: "Delhi and Agra 2 day private tour by car",
    cat: "taj-mahal",
    catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Delhi",
    days: 2, nights: 1,
    durationLabel: "2 days",
    price: 24500,
    img: IMG.indiaGate,
    summary: "One day for Delhi, one for Agra, with a sunset at Mehtab Bagh in between and the Taj Mahal at sunrise the next morning.",
    facts: [
      ["Duration", "2 days, 1 night"],
      ["Destinations", "Delhi and Agra"],
      ["Departure city", "Delhi NCR"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Language", "English, other languages on request"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Return", "Day 2, evening"]
    ],
    highlights: [
      "A full day across Delhi's landmarks with a private guide",
      "Sunset over the Taj Mahal from Mehtab Bagh",
      "Sunrise at the Taj Mahal on day two, before the crowds",
      "Agra Fort with time to actually walk it",
      "One night in Agra, so neither city gets rushed"
    ],
    itinerary: [
      { time: "Day 1 · 8:00 AM", title: "Delhi sightseeing with your guide",
        text: "Pickup in Delhi, then India Gate, Rashtrapati Bhavan, Parliament House and the city's other landmarks with your guide." },
      { time: "Day 1 · 12:30 PM", title: "The drive to Agra",
        text: "Drive to Agra on the Yamuna Expressway, arriving mid-afternoon to check in." },
      { time: "Day 1 · 5:00 PM", title: "Sunset on the Taj from Mehtab Bagh",
        text: "Mehtab Bagh across the river for sunset on the Taj, then an evening free in Agra." },
      { time: "Day 2 · 6:00 AM", title: "Sunrise at the Taj Mahal",
        text: "Sunrise at the Taj Mahal, when the marble turns and the complex is at its quietest." },
      { time: "Day 2 · 10:00 AM", title: "Breakfast, checkout and Agra Fort",
        text: "Breakfast and checkout, then Agra Fort with your guide." },
      { time: "Day 2 · 1:30 PM", title: "Lunch and the drive back to Delhi",
        text: "Lunch in Agra, then the drive back to Delhi, arriving around 5 pm." }
    ],
    includes: ["Private AC car for both days", "Professional chauffeur", "Licensed local guides in Delhi and Agra", "Hotel or airport pickup and drop in Delhi NCR", "Monument entry tickets, if selected", "Bottled water during sightseeing", "All tolls, parking, fuel and driver allowances"],
    excludes: ["Hotel in Agra unless added to your package", "Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["Is the hotel included?", "One night can be included depending on the package you choose, and you pick the hotel category."],
      ["Which Delhi monuments can we see?", "Red Fort, Jama Masjid, India Gate, Humayun's Tomb and Qutub Minar are all possible — how many depends on the time we have."],
      ["Can the tour end in Agra instead of Delhi?", "Yes. It is a private tour, so the drop can be wherever your onward travel needs it."],
      ["Can we start from Delhi airport?", "Yes, airport pickup works the same as hotel pickup."],
      ["Which days can we start this tour?", "Day two includes sunrise at the Taj Mahal, which is closed on Fridays, so the tour should not start on a Thursday. Any other start day works, and we will check your dates when you enquire."],
      ["How long is the drive from Delhi to Agra?", "About three to four hours on the Yamuna Expressway. We leave Delhi around 12:30 pm on day one and reach Agra by mid-afternoon, in time for sunset at Mehtab Bagh."],
      ["Are monument entry tickets included?", "Monument tickets are included when you select them in your package, and your written quote shows exactly which ones. If you leave them out, your guide will help you buy them at each gate."],
      ["Can I have a guide who speaks another language?", "Your guides speak English as standard, and guides in other languages can be arranged on request. Let us know when booking so we can confirm availability for both Delhi and Agra."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."]
    ],
    gallery: ["indiaGate", "tajSunrise", "agraFort"]
  },
  {
    slug: "7-days-golden-triangle-with-ranthambore",
    title: "7 days Golden Triangle tour with Ranthambore",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Ranthambore · Jaipur",
    days: 7, nights: 6,
    durationLabel: "7 days",
    price: 86500,
    img: IMG.jaswantThada,
    summary: "The classic route with two tiger safaris folded in — Delhi, the Taj Mahal, Ranthambore National Park and Jaipur, in one private journey.",
    facts: [
      ["Duration", "7 days, 6 nights"],
      ["Destinations", "Delhi · Agra · Ranthambore · Jaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "6 nights hotel stay"],
      ["Tour type", "Private"],
      ["Safari", "Two Ranthambore wildlife safaris"],
      ["Pickup", "Hotel or airport in Delhi NCR"]
    ],
    highlights: [
      "Old and New Delhi — Red Fort, Jama Masjid, India Gate, Qutub Minar",
      "Taj Mahal at sunrise and Agra Fort with a licensed guide",
      "Two safaris in Ranthambore National Park, morning and afternoon",
      "Amber Fort, City Palace and Hawa Mahal in Jaipur",
      "Fatehpur Sikri on the drive out of Agra"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, meet our representative and transfer to your hotel. Evening at leisure." },
      { time: "Day 2", title: "Old and New Delhi with your guide",
        text: "New Delhi from 9 am — Humayun's Tomb, Qutub Minar, Lotus Temple, India Gate and a drive past Parliament House. After lunch, Old Delhi: Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market and the Red Fort from outside." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout at 10 am and drive to Agra. Itimad-ud-Daulah, the Baby Taj, then Mehtab Bagh for sunset across the river." },
      { time: "Day 4", title: "Sunrise Taj Mahal, Agra Fort, on to Ranthambore",
        text: "Taj Mahal at sunrise. After breakfast and checkout, Agra Fort, then the drive to Ranthambore with a stop at Fatehpur Sikri." },
      { time: "Day 5", title: "Two tiger safaris in Ranthambore",
        text: "Morning and afternoon safaris in Ranthambore National Park by shared Gypsy, looking for Bengal tigers, deer and wild boar." },
      { time: "Day 6", title: "To Jaipur — City Palace and Hawa Mahal",
        text: "Drive to Jaipur, about 150 km. On arrival, City Palace, Hawa Mahal, Jantar Mantar and Patrika Gate." },
      { time: "Day 7", title: "Amber Fort, Jal Mahal and the return to Delhi",
        text: "Amber Fort and Jal Mahal, time for gemstones, block print and blue pottery, then the drive back to Delhi by 7 or 8 pm." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "4 nights in Delhi, Agra and Jaipur with breakfast", "2 nights in Ranthambore with breakfast, lunch and dinner", "Two tiger safaris by shared Gypsy", "Rickshaw ride in Old Delhi", "Bottled water, tolls, parking and taxes"],
    excludes: ["Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["What is the best time to visit Ranthambore National Park?", "October to March brings pleasant weather and good tiger sightings, while April to June is hot but tigers often gather near waterholes, which can make spotting easier. The park closes for the monsoon from 1 July to 30 September."],
      ["Can I do a private safari instead of a shared one?", "Yes. Shared safaris are standard on this tour, but we can book a private Gypsy for your group at an extra cost, subject to availability with the forest department."],
      ["What are the current Ranthambore safari gate and zone prices for 2026?", "Safari fees are set by the Rajasthan Forest Department, are revised from time to time and are higher for foreign nationals than for Indian citizens. We confirm the current rate and your zone when you book."],
      ["How far is Ranthambore from Agra, and how long is the drive?", "Ranthambore is about 180 km from Agra, roughly a 4 to 5 hour drive in your private AC car. We break the journey with a visit to Fatehpur Sikri along the way."],
      ["How do I get from Jaipur to Ranthambore, or Ranthambore to Jaipur?", "The two are about 150 km apart, a 2 to 3 hour drive by road. On this itinerary you drive to Jaipur after your final safari, and sightseeing there starts the same day."],
      ["What wildlife resort options are available in Ranthambore?", "We offer handpicked 3, 4 and 5-star stays, from comfortable lodges close to the park gate to resorts with gardens and swimming pools."],
      ["Is there a family-friendly version of this itinerary?", "Yes. The pace is relaxed and the safaris are a big hit with children, and we can arrange extra beds or connecting rooms on request."],
      ["Do you offer honeymoon packages?", "Yes. We keep the same route and add special touches such as a candlelit dinner, a room upgrade or a private safari for the two of you."],
      ["What does the cost depend on?", "The price on the page is per person for two people sharing, and it depends on group size, car and hotel category, and whether you choose shared or private safaris. We confirm a fixed quote with you before you pay anything."],
      ["Is a luxury version available?", "Yes. We can run the same route with 5-star heritage hotels, a private Gypsy safari and a private car for every transfer."]
    ],
    gallery: ["ranthambore", "amber", "tajGarden"]
  },
  {
    slug: "8-days-golden-triangle-with-udaipur",
    title: "8 days Golden Triangle tour with Udaipur",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur · Udaipur",
    days: 8, nights: 7,
    durationLabel: "8 days",
    price: 98000,
    img: IMG.udaipurLake,
    summary: "Delhi, Agra and Jaipur at a steady pace, then Udaipur's lakes and palaces to finish, with the flight home from there.",
    facts: [
      ["Duration", "8 days, 7 nights"],
      ["Destinations", "Delhi · Agra · Jaipur · Udaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "7 nights hotel stay"],
      ["Tour type", "Private"],
      ["Sightseeing", "Private guided"],
      ["Pickup", "Hotel or airport in Delhi NCR"]
    ],
    highlights: [
      "Old and New Delhi with a rickshaw ride through Chandni Chowk",
      "Taj Mahal at sunrise, Agra Fort and the Baby Taj",
      "Amber Fort, Hawa Mahal, City Palace and Jantar Mantar in Jaipur",
      "Boat ride on Lake Pichola past the Taj Lake Palace and Jag Mandir",
      "Udaipur to Delhi by flight, so no long drive back"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, private transfer to your hotel, check in and relax." },
      { time: "Day 2", title: "Old and New Delhi with your guide",
        text: "Pickup at 9 am for Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market and the Red Fort from outside. Then Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout at 10 am, drive to Agra. Itimad-ud-Daulah, then sunset at Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal and on to Jaipur",
        text: "Taj Mahal at sunrise, breakfast and checkout, Agra Fort, then on to Jaipur stopping at Fatehpur Sikri." },
      { time: "Day 5", title: "Jaipur forts, palaces and Patrika Gate",
        text: "Amber Fort, a photo stop at Jal Mahal, Hawa Mahal, City Palace, Jantar Mantar and Patrika Gate." },
      { time: "Day 6", title: "The scenic drive to Udaipur",
        text: "A scenic six-hour drive to Udaipur through the Rajasthan countryside, then check in and relax." },
      { time: "Day 7", title: "Udaipur, the City Palace and Lake Pichola",
        text: "Jagdish Temple and the City Palace, a boat ride on Lake Pichola, then Fateh Sagar Lake, Saheliyon Ki Bari and Bagore Ki Haveli." },
      { time: "Day 8", title: "Departure from Udaipur",
        text: "Breakfast, checkout and transfer to Udaipur airport for your flight to Delhi or onward." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "7 nights hotel accommodation with breakfast and taxes", "Boat ride in Udaipur", "Udaipur to Delhi flight", "Rickshaw ride in Old Delhi", "Bottled water, tolls, parking and taxes"],
    excludes: ["Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["Is this Golden Triangle with Udaipur a private tour?", "Yes, it is fully private, with your own AC car, a professional driver and licensed English-speaking local guides in each city."],
      ["Are monument entrance fees included?", "No, monument tickets are not included and are paid directly at each site. Your guide will help you with the tickets on the day."],
      ["Is hotel accommodation included?", "Yes, 7 nights with breakfast in handpicked 3, 4 or 5-star hotels of your choice. A without-hotel option is also available."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Is the Lake Pichola boat ride included?", "Yes, a boat ride on Lake Pichola is part of your Udaipur sightseeing, with lovely views of the City Palace and the island palaces on the water."],
      ["Can the Delhi Agra Jaipur Udaipur tour be customized?", "Yes. We can adjust the route, pace and hotels to fit your preferences and travel dates, and we plan your Agra visit around the Taj Mahal's Friday closure."],
      ["Is the flight from Udaipur to Delhi included?", "Yes. The Udaipur to Delhi flight is included, so there is no long drive back at the end of the trip. If you are flying onward from Udaipur instead, tell us and we will adjust the plan."],
      ["How long is the drive from Jaipur to Udaipur?", "About six hours through the Rajasthan countryside. Your driver stops for meals and breaks along the way, and the rest of that day is free to settle in."],
      ["What is the best time of year for this tour?", "October to March is the most comfortable season, with pleasant days for sightseeing in all four cities. Udaipur's lakes are also usually at their fullest in the months after the monsoon."]
    ],
    gallery: ["udaipurLake", "amber", "tajGarden"]
  },
  {
    slug: "8-days-golden-triangle-with-pushkar-jodhpur",
    title: "8 days Golden Triangle tour with Pushkar and Jodhpur",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur · Pushkar · Jodhpur",
    days: 8, nights: 7,
    durationLabel: "8 days",
    price: 96500,
    img: IMG.umaidBhawan,
    summary: "The classic three cities, then the temple town of Pushkar and the blue streets below Mehrangarh Fort in Jodhpur.",
    facts: [
      ["Duration", "8 days, 7 nights"],
      ["Destinations", "Delhi · Agra · Jaipur · Pushkar · Jodhpur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "7 nights hotel stay"],
      ["Tour type", "Private"],
      ["Sightseeing", "Private guided"],
      ["Return", "Jodhpur or Delhi, as selected"]
    ],
    highlights: [
      "Pushkar Lake and the Brahma Temple, one of very few in the world",
      "Mehrangarh Fort, among the best-kept forts in India",
      "Jaswant Thada and Umaid Bhawan Palace",
      "A walk through the blue streets below the fort",
      "Taj Mahal at sunrise and Fatehpur Sikri on the Agra to Jaipur road"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, transfer to your hotel, check in and relax." },
      { time: "Day 2", title: "Old and New Delhi with your guide",
        text: "Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market and the Red Fort from outside, then Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout at 10 am, drive to Agra. Itimad-ud-Daulah, then sunset at Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal and on to Jaipur",
        text: "Taj Mahal at sunrise, then Agra Fort, then on to Jaipur via Fatehpur Sikri." },
      { time: "Day 5", title: "Jaipur, then the drive to Pushkar",
        text: "Amber Fort, Jal Mahal, Hawa Mahal, City Palace and Jantar Mantar, time in the markets, then the drive to Pushkar." },
      { time: "Day 6", title: "Pushkar Lake, then on to Jodhpur",
        text: "Pushkar Lake and the Brahma Temple, time in the local streets, then on to Jodhpur." },
      { time: "Day 7", title: "Mehrangarh Fort and the Blue City",
        text: "Mehrangarh Fort, Jaswant Thada and Umaid Bhawan Palace, then the Clock Tower market and a walk through the Blue City." },
      { time: "Day 8", title: "Departure from Jodhpur",
        text: "Breakfast, checkout and transfer to Jodhpur airport for your flight to Delhi or onward." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "7 nights hotel accommodation with breakfast and taxes", "Jodhpur to Delhi flight", "Rickshaw ride in Old Delhi", "Bottled water, tolls, parking and taxes"],
    excludes: ["Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["What cities are covered on this eight-day tour?", "You will visit Delhi, Agra, Jaipur, Pushkar and Jodhpur, combining the classic Golden Triangle with two of Rajasthan's most atmospheric towns."],
      ["Is this a private tour?", "Yes. Only your group travels, with your own AC car, driver and licensed English-speaking guides, so you never join a shared sightseeing group."],
      ["Is Pushkar suitable for families?", "Yes. We pace the Pushkar visit around your family's interests, and its holy lake, temples and colourful markets make a relaxing change from the bigger cities."],
      ["What is the best time to visit?", "October to March is generally the most comfortable time, though December and January can bring chilly, foggy mornings in Delhi and Agra. April to June is very hot, and the monsoon months bring rain and humidity."],
      ["Can I customize the itinerary?", "Yes. Talk to us about changing hotels, adding nights or reshaping the sightseeing schedule, and we will adjust the plan for you."],
      ["Is a camel safari available in Pushkar?", "Camel rides and desert-style experiences can be arranged in Pushkar, depending on the season and local availability. Just mention it when you ask for your quote."],
      ["What is the Mehrangarh Fort elevator ticket cost?", "Mehrangarh Fort has a lift for visitors who would rather not walk the steep uphill path, for a small separate charge. The fee changes from time to time, so we will confirm the current rate before your visit."],
      ["Can I extend the tour beyond eight days?", "Yes. If you have more time, we can build a longer Rajasthan journey, for example a 10-day version or one that adds other destinations you are keen to see."]
    ],
    gallery: ["umaidBhawan", "blueCity", "amber"]
  },
  {
    slug: "10-days-golden-triangle-with-jodhpur-udaipur",
    title: "10 days Golden Triangle tour with Jodhpur and Udaipur",
    cat: "golden-triangle",
    catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur · Pushkar · Jodhpur · Udaipur",
    days: 10, nights: 9,
    durationLabel: "10 days",
    price: 124000,
    img: IMG.blueCity,
    summary: "Ten days from the Taj Mahal to Lake Pichola, through Pushkar, Mehrangarh and the Ranakpur temples, finishing with a flight out of Udaipur.",
    facts: [
      ["Duration", "10 days, 9 nights"],
      ["Destinations", "Delhi · Agra · Jaipur · Pushkar · Jodhpur · Udaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "9 nights hotel stay"],
      ["Tour type", "Private"],
      ["Sightseeing", "Private guided"],
      ["Return", "Udaipur or Delhi, as selected"]
    ],
    highlights: [
      "The full Golden Triangle without rushing any of it",
      "Pushkar Lake, the Brahma Temple and an optional camel ride",
      "Mehrangarh Fort, Mandore Gardens and the Blue City markets",
      "Ranakpur Jain Temple on the road to Udaipur",
      "Boat ride on Lake Pichola past Jag Mandir and the Taj Lake Palace"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, private transfer to your hotel, check in and rest." },
      { time: "Day 2", title: "A full day across Delhi",
        text: "Full day in Delhi from 9 am — Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market, the Red Fort from outside, then Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout at 10 am, three hours to Agra. Itimad-ud-Daulah, then sunset on the Taj from Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal and on to Jaipur",
        text: "Taj Mahal at sunrise, breakfast and checkout, Agra Fort, then on to Jaipur stopping at Fatehpur Sikri." },
      { time: "Day 5", title: "Jaipur, then the drive to Pushkar",
        text: "Amber Fort, Jal Mahal, Hawa Mahal, City Palace and Jantar Mantar, the Monkey Temple if time allows, then the drive to Pushkar." },
      { time: "Day 6", title: "Pushkar Lake, then on to Jodhpur",
        text: "Pushkar Lake, the Brahma Temple and Man Mahal, time in the markets with an optional camel ride, then on to Jodhpur." },
      { time: "Day 7", title: "Mehrangarh Fort and Mandore Gardens",
        text: "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Mandore Gardens and the Clock Tower market." },
      { time: "Day 8", title: "Ranakpur Temple and on to Udaipur",
        text: "Drive to Udaipur, stopping at the Ranakpur Jain Temple for its marble carving." },
      { time: "Day 9", title: "Udaipur and a boat on Lake Pichola",
        text: "Jagdish Temple, City Palace, Fateh Sagar Lake, Saheliyon Ki Bari, a boat ride on Lake Pichola and Bagore Ki Haveli." },
      { time: "Day 10", title: "Departure from Udaipur",
        text: "Breakfast, checkout and transfer to Udaipur airport for your flight to Delhi or onward." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "9 nights hotel accommodation with breakfast and taxes", "Udaipur to Delhi flight", "Rickshaw ride in Old Delhi", "Bottled water, tolls, parking and taxes"],
    excludes: ["Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["Which cities does this Delhi Agra Jaipur Jodhpur Udaipur tour cover?", "The tour takes in six stops: Delhi, Agra, Jaipur, Pushkar, Jodhpur and Udaipur, pairing the classic Golden Triangle with the royal cities of Rajasthan."],
      ["What is the cost of a 10-day India tour with Udaipur and Jodhpur?", "The price on the page is per person for two people sharing, and it depends on group size, car and hotel category, as well as the season you travel. We confirm a fixed quote with you before you pay anything."],
      ["Is the elephant ride at Amber Fort included in the price?", "No, the elephant ride is optional and not included as standard. We can add it on request, along with a camel ride in Pushkar."],
      ["Can this itinerary be extended beyond 10 days?", "Yes. Many guests stretch it to about 12 days by adding Ranthambore for a tiger safari or the desert city of Bikaner, and we are happy to plan a longer version for you."],
      ["Do I need a car, or can I use trains between cities?", "You will travel in a private AC car with a driver for the whole trip. It is more flexible than the train, reaches smaller stops like Pushkar and Ranakpur easily, and saves you waiting around at stations."],
      ["Is this tour suitable for first-time visitors to India?", "Yes, it is one of the best routes for a first trip to India, and your licensed English-speaking guides explain the history and local customs as you go."],
      ["How long are the drives in Rajasthan?", "Most drives take between three and six hours. The longest is the Jodhpur to Udaipur day, which is broken up by a stop at the Ranakpur Jain Temple, and your driver stops for breaks whenever you need one."],
      ["Is there a dress code at the Ranakpur Jain Temple?", "Yes. Shoulders and knees should be covered, shoes are removed at the entrance, and leather items such as belts, bags and wallets are not allowed inside, so leave them in the car."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."]
    ],
    gallery: ["blueCity", "udaipurLake", "mehrangarh"]
  },
  {
    slug: "12-days-rajasthan-heritage-wildlife-tour",
    title: "12 days Rajasthan heritage and wildlife tour",
    cat: "rajasthan",
    catLabel: "Rajasthan tour packages",
    route: "Delhi · Agra · Ranthambore · Jaipur · Jodhpur · Udaipur",
    days: 12, nights: 11,
    durationLabel: "12 days",
    price: 148000,
    img: IMG.umaidBhawan,
    summary: "Twelve days across Rajasthan with two tiger safaris in Ranthambore, three fort cities and the lakes at Udaipur.",
    facts: [
      ["Duration", "12 days, 11 nights"],
      ["Destinations", "Delhi · Agra · Ranthambore · Jaipur · Jodhpur · Udaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "11 nights hotel stay"],
      ["Tour type", "Private"],
      ["Wildlife", "Morning and afternoon safaris in Ranthambore"],
      ["Return", "Udaipur or Delhi, as selected"]
    ],
    highlights: [
      "Morning and afternoon tiger safaris in Ranthambore National Park",
      "Two full days in Jaipur rather than one",
      "Mehrangarh Fort, Jaswant Thada and Umaid Bhawan Palace",
      "Ranakpur Jain Temple between Jodhpur and Udaipur",
      "Boat ride on Lake Pichola at the end of the route"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, private transfer to your hotel, check in and unwind." },
      { time: "Day 2", title: "A full day across Delhi",
        text: "Delhi from 9 am — Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market, the Red Fort from outside, then Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout around 10 am, three hours to Agra. Itimad-ud-Daulah, then sunset over the Taj from Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal, then on to Ranthambore",
        text: "Taj Mahal at sunrise, breakfast and checkout, Agra Fort, then the drive to Ranthambore." },
      { time: "Day 5", title: "Two tiger safaris in Ranthambore",
        text: "Morning safari in Ranthambore National Park, breakfast and rest at the resort, then a second safari in the afternoon." },
      { time: "Day 6", title: "To Jaipur — City Palace and Jantar Mantar",
        text: "Drive to Jaipur, about four hours. City Palace and Jantar Mantar on arrival, with a photo stop at Hawa Mahal." },
      { time: "Day 7", title: "Amber Fort and the Albert Hall Museum",
        text: "Amber Fort, a photo stop at Jal Mahal, the Monkey Temple and the Albert Hall Museum." },
      { time: "Day 8", title: "The drive to Jodhpur",
        text: "Six hours to Jodhpur. Check in and take the rest of the day at your own pace." },
      { time: "Day 9", title: "Mehrangarh Fort and the Blue City",
        text: "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Mandore Gardens and the Clock Tower market." },
      { time: "Day 10", title: "Ranakpur Temple and on to Udaipur",
        text: "Five hours to Udaipur with a stop at the Ranakpur Jain Temple." },
      { time: "Day 11", title: "Udaipur and a boat on Lake Pichola",
        text: "City Palace and Jagdish Temple, a boat ride on Lake Pichola, then Fateh Sagar Lake, Saheliyon Ki Bari and Bagore Ki Haveli." },
      { time: "Day 12", title: "Departure from Udaipur",
        text: "Breakfast, checkout and transfer to Udaipur airport for your flight to Delhi or onward." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "11 nights hotel accommodation with breakfast and taxes", "Morning and afternoon safari in Ranthambore", "Boat ride on Lake Pichola", "Rickshaw ride in Old Delhi", "Udaipur to Delhi flight", "Bottled water, tolls, parking and taxes"],
    excludes: ["Travel insurance", "Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["Is this Rajasthan Heritage and Wildlife Tour private?", "Yes, it is fully private: only your group travels, with your own AC car, a professional driver and licensed English-speaking local guides throughout."],
      ["Are monument entrance fees included?", "No, monument entrance tickets are not included and are paid directly at each site. Your guide will help you with the tickets on the day."],
      ["Is hotel accommodation included?", "Yes, in handpicked 3, 4 or 5-star hotels of your choice. A without-hotel option is also available."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Is the Lake Pichola boat ride included?", "Yes, a boat ride on Lake Pichola is part of your Udaipur sightseeing."],
      ["Is the tiger safari included?", "Yes, you get two safaris in Ranthambore National Park, one in the morning and one in the afternoon. Safaris are in a shared Gypsy even though the rest of the tour is private."],
      ["Can the tour be customized?", "Yes. We can tailor the itinerary to your interests, pace and travel dates."],
      ["When is the best time to book this tour for tiger sightings?", "October to April suits the whole route, and sightings in Ranthambore tend to improve from February as the weather warms and animals come out to the waterholes. The park's core zones close during the monsoon, roughly July to September, so for those months we would suggest a version of the tour without the safaris."],
      ["What if one of the sightseeing days falls on a Friday or a Monday?", "The Taj Mahal is closed on Fridays and the Lotus Temple on Mondays, so we set your start date so that the sunrise Taj visit on day 4 and the Delhi day avoid those closures. If your dates are fixed, we simply reorder the stops and tell you in the written itinerary before you book."]
    ],
    gallery: ["ranthambore", "udaipurLake", "jaswantThada"]
  },
  {
    slug: "13-days-classic-rajasthan-cultural-tour",
    title: "13 days classic Rajasthan cultural tour",
    cat: "rajasthan",
    catLabel: "Rajasthan tour packages",
    route: "Delhi · Agra · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur",
    days: 13, nights: 12,
    durationLabel: "13 days",
    price: 162000,
    img: IMG.jaisalmerCity,
    summary: "The full desert circuit — Bikaner, a night in a Jaisalmer desert camp, Mehrangarh and Udaipur — with the Taj Mahal at the start.",
    facts: [
      ["Duration", "13 days, 12 nights"],
      ["Destinations", "Delhi · Agra · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur"],
      ["Transport", "Private AC car"],
      ["Accommodation", "12 nights, including one desert camp"],
      ["Tour type", "Private"],
      ["Desert safari", "Camel ride and a cultural evening"],
      ["Return", "Udaipur or Delhi, as selected"]
    ],
    highlights: [
      "Junagarh Fort, Lalgarh Palace and Karni Mata Temple in Bikaner",
      "Jaisalmer Fort and the Patwon Ki Haveli",
      "A night at a desert camp with a camel ride, folk music and dinner",
      "Mehrangarh Fort and the Blue City",
      "Ranakpur Jain Temple and a boat ride on Lake Pichola"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, private transfer to your hotel, check in and rest." },
      { time: "Day 2", title: "A full day across Delhi",
        text: "Delhi from 9 am — Jama Masjid, a rickshaw ride through Chandni Chowk, the spice market, the Red Fort from outside, then Humayun's Tomb, India Gate, Parliament House, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra, the Baby Taj and Mehtab Bagh",
        text: "Checkout around 10 am, three hours to Agra. Itimad-ud-Daulah, then sunset at Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal and on to Jaipur",
        text: "Taj Mahal at sunrise, breakfast and checkout, Agra Fort, then on to Jaipur stopping at Fatehpur Sikri." },
      { time: "Day 5", title: "Jaipur forts, palaces and Patrika Gate",
        text: "Amber Fort, a photo stop at Jal Mahal, Hawa Mahal, City Palace, Jantar Mantar and Patrika Gate." },
      { time: "Day 6", title: "The desert road to Bikaner",
        text: "Six hours to Bikaner through changing desert country. Check in and take the evening easy." },
      { time: "Day 7", title: "Junagarh Fort, then on to Jaisalmer",
        text: "Junagarh Fort, Lalgarh Palace, Karni Mata Temple, Gajner Lake and Lakshmi Niwas Palace, then on to Jaisalmer by evening." },
      { time: "Day 8", title: "Jaisalmer Fort and a night in the dunes",
        text: "Jaisalmer Fort, Salim Singh Haveli and Patwon Ki Haveli. In the afternoon, out to the Khuri dunes for a camel ride, sunset, folk music and dinner at the desert camp." },
      { time: "Day 9", title: "The drive to Jodhpur",
        text: "Five hours to Jodhpur. Check in and spend the rest of the day at your own pace." },
      { time: "Day 10", title: "Mehrangarh Fort and the Blue City",
        text: "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, the Sardar Government Museum, Mandore Gardens and the Clock Tower market." },
      { time: "Day 11", title: "Ranakpur Temple and on to Udaipur",
        text: "Checkout around 9 am for Udaipur, stopping at the Ranakpur Jain Temple." },
      { time: "Day 12", title: "Udaipur and a boat on Lake Pichola",
        text: "Jagdish Temple and City Palace, a boat ride on Lake Pichola, then Fateh Sagar Lake, Saheliyon Ki Bari and Bagore Ki Haveli." },
      { time: "Day 13", title: "Departure from Udaipur",
        text: "Breakfast, checkout and transfer to Udaipur airport for your flight to Delhi or onward." }
    ],
    includes: ["Airport and hotel pickup and drop", "Private AC car with professional driver", "Licensed live guides in each city", "12 nights hotel accommodation with breakfast and taxes", "One night at a desert camp", "Jaisalmer desert safari and camel ride", "Folk music and cultural performance at the camp", "Boat ride on Lake Pichola", "Rickshaw ride in Old Delhi", "Udaipur to Delhi flight", "Bottled water, tolls, parking and taxes"],
    excludes: ["Travel insurance", "Personal expenses, shopping and extra beverages", "Tips for the guide and driver", "Optional activities not in the itinerary", "Camera and video fees at monuments", "Anything not listed under inclusions"],
    faqs: [
      ["Is hotel accommodation included in this 13-day Rajasthan tour?", "Yes, 12 nights with breakfast and taxes in handpicked 3, 4 or 5-star hotels of your choice. If you prefer to arrange your own stays, we can also quote the tour without hotels."],
      ["Is the Lake Pichola boat ride included?", "Yes. Your boat ride on Lake Pichola in Udaipur glides past Jag Mandir and the Lake Palace and is part of the tour."],
      ["Is the desert safari included in Jaisalmer?", "Yes. You will ride camels across the sand dunes, then enjoy a folk cultural programme and dinner at the desert camp."],
      ["Can this 13-day Rajasthan tour be customized?", "Yes, completely. We can change the hotel category, slow down or speed up the pace and add extra stops you would like to see."],
      ["What is the best time to visit Rajasthan on this route?", "October to March is the most comfortable time across all seven cities, with cool evenings in the Jaisalmer desert and clear skies for your Lake Pichola boat ride in Udaipur."],
      ["Is this a good route for a couples trip?", "Yes, it is a romantic route, and small upgrades such as a private sunset camel ride in Jaisalmer or a lake-view room in Udaipur make it extra special."],
      ["Do you offer Rajasthan luxury tour packages?", "Yes. We can upgrade this itinerary with heritage palace hotels, private desert camps and premium vehicles across all seven cities."],
      ["How long are the drives between cities?", "The longest stretches are Jaipur to Bikaner at about six hours and Jaisalmer to Jodhpur at about five, while Delhi to Agra is around three. Every long drive has comfortable breaks for tea, lunch and photos, and the Fatehpur Sikri and Ranakpur stops break up the Agra to Jaipur and Jodhpur to Udaipur days."],
      ["What should I pack for the night at the desert camp?", "Bring a warm layer, because desert nights from December to February can turn properly cold even after a warm day, plus a torch and comfortable shoes for the sand. A small overnight bag is handy too, so your main luggage can stay safely in the car."]
    ],
    gallery: ["jaisalmerCity", "haveli", "udaipurLake"]
  },
  {
    slug: "2-days-golden-triangle-tour",
    title: "2 days Golden Triangle tour",
    cat: "golden-triangle", catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur", days: 2, nights: 1, durationLabel: "2 days", price: 24900,
    img: IMG.fatehpurSikri,
    summary: "The tightest version of the route: Agra on day one, Jaipur on day two, back in Delhi by night. Long days, but all three cities in a weekend.",
    facts: [["Duration", "2 days, 1 night"], ["Destinations", "Delhi · Agra · Jaipur"], ["Transport", "Private AC car"],
            ["Accommodation", "1 night in Jaipur"], ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Return", "Day 2, late evening"]],
    highlights: [
      "Taj Mahal and Agra Fort on day one",
      "One hotel night in Jaipur with breakfast",
      "Amber Fort, with an elephant ride to the gate if available",
      "City Palace, Jantar Mantar and Hawa Mahal on day two"
    ],
    itinerary: [
      { time: "Day 1 · 7:00 AM", title: "Delhi to Agra",
        text: "Pickup from your hotel, the airport or any address in Delhi NCR, and about three hours to Agra in a private AC car." },
      { time: "Day 1 · 10:00 AM", title: "Taj Mahal and Agra Fort",
        text: "Meet your guide in Agra for the Taj Mahal, then Agra Fort, the red sandstone fortress of the Mughals." },
      { time: "Day 1 · Afternoon", title: "On to Jaipur",
        text: "About four hours west to Jaipur. Check in. Overnight in Jaipur." },
      { time: "Day 2 · 9:00 AM", title: "Amber Fort and Jal Mahal",
        text: "Breakfast and checkout. Amber Fort — with an elephant ride up to the gate if one is available — then a photo stop at Jal Mahal, the water palace." },
      { time: "Day 2 · Midday", title: "City Palace, Jantar Mantar and Hawa Mahal",
        text: "The City Palace, the Jantar Mantar observatory and the Hawa Mahal." },
      { time: "Day 2 · Afternoon", title: "Back to Delhi",
        text: "The drive back to Delhi, arriving in the evening at your hotel or chosen address." }
    ],
    includes: ["Private AC car and chauffeur for both days", "Licensed guides in Agra and Jaipur", "One night hotel with breakfast", "Monument tickets", "Tolls, parking and taxes"],
    excludes: [
      "Lunch and dinner",
      "Elephant ride at Amber",
      "Camera fees",
      "Tips"
    ],
    faqs: [
      ["Is this a private 2 Days Golden Triangle tour?", "Yes. You have your own AC car and driver for both days, plus licensed English-speaking local guides in Agra and Jaipur."],
      ["Are monument entrance tickets included?", "Yes. Monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included?", "Yes, one night in a Jaipur hotel with breakfast is included."],
      ["Can I be picked up from Delhi Airport?", "Yes. We can collect you from Delhi airport and drop you back there at the end, as well as from any hotel in Delhi NCR."],
      ["How much driving time is involved in this tour?", "Roughly three hours from Delhi to Agra and about four hours from Agra to Jaipur on day one, then around five to six hours back to Delhi on the evening of day two."],
      ["Can this tour start on a Friday?", "Day one cannot be a Friday, because the Taj Mahal is closed to visitors that day. Starting on any other day works well, and we will confirm the dates with you in the written itinerary before you pay anything."],
      ["Is the elephant ride at Amber Fort included?", "No, the elephant ride is not included and depends on availability and local rules on the day. If you would like one, you pay for it at the fort; otherwise you can go up by jeep or on foot with your guide."],
      ["Are meals included, and is vegetarian food easy to find?", "Breakfast at your Jaipur hotel is included, while lunch and dinner are paid as you go. Your driver will stop at clean, well-known restaurants, and vegetarian food is easy to find all along this route."],
      ["Can we stretch this into a slower trip with an extra night?", "Yes. Adding a night in Agra or Jaipur turns the long days into a far more relaxed pace, and we will send you a revised itinerary and fixed price for the extra night before you book."]
    ],
    gallery: ["fatehpurSikri", "taj", "hawaMahalClose"]
  },
  {
    slug: "7-days-golden-triangle-tour",
    title: "7 days Golden Triangle tour",
    cat: "golden-triangle", catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur", days: 7, nights: 6, durationLabel: "7 days", price: 74500,
    img: IMG.amber,
    summary: "Three cities over a full week, with two nights in each and days that end before dark. The version for people who dislike being hurried.",
    facts: [["Duration", "7 days, 6 nights"], ["Destinations", "Delhi · Agra · Jaipur"], ["Transport", "Private AC car"],
            ["Accommodation", "6 nights, two in each city"], ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Return", "Delhi"]],
    highlights: ["Two nights in every city, so nothing is a half-day", "Taj Mahal at both sunrise and sunset",
                 "A free afternoon in each city", "Fatehpur Sikri and Chand Baori on the road legs",
                 "Craft workshops in Agra and Jaipur rather than commission shops"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Arrive in Delhi, transfer to your hotel, evening at leisure." },
      { time: "Day 2", title: "Old Delhi in the morning, New Delhi after lunch",
        text: "Old Delhi in the morning — Jama Masjid, a rickshaw through Chandni Chowk, the spice market — then New Delhi's monuments in the afternoon." },
      { time: "Day 3", title: "To Agra — Agra Fort and Mehtab Bagh",
        text: "Drive to Agra. Agra Fort in the afternoon, sunset at Mehtab Bagh." },
      { time: "Day 4", title: "Sunrise Taj Mahal and a free afternoon",
        text: "Taj Mahal at sunrise, Itimad-ud-Daulah after breakfast, and a free afternoon for the marble inlay workshops." },
      { time: "Day 5", title: "Fatehpur Sikri, Chand Baori and on to Jaipur",
        text: "To Jaipur via Fatehpur Sikri and the Chand Baori stepwell." },
      { time: "Day 6", title: "Amber Fort, the stepwell and Nahargarh at sunset",
        text: "Amber Fort at opening, Panna Meena stepwell, City Palace and Jantar Mantar, sunset at Nahargarh." },
      { time: "Day 7", title: "A free morning, then back to Delhi",
        text: "A free morning for the bazaars, then the drive back to Delhi." }
    ],
    includes: ["Private AC car and chauffeur for 7 days", "Licensed guides in all three cities", "6 nights hotel with breakfast", "All monument tickets", "Rickshaw ride in Old Delhi", "Tolls, parking and taxes"],
    excludes: ["Lunch and dinner", "Camera fees", "Tips", "Anything not listed under inclusions"],
    faqs: [
      ["How is this different from the 6 day tour?", "The extra day becomes free time rather than more sightseeing — an afternoon in each city with nothing booked."],
      ["Can we add Ranthambore?", "Yes, that becomes the 7 day tour with Ranthambore, which swaps the free time for two tiger safaris."],
      ["Do you meet us at Delhi Airport on arrival?", "Yes. Your driver meets you at the airport on day one, whatever time your flight lands, and takes you straight to your Delhi hotel. On day seven we can drop you back at the airport or at any address in Delhi."],
      ["What happens if the sunrise Taj Mahal day falls on a Friday?", "The Taj Mahal is closed on Fridays, so we plan your start date to keep day four off a Friday. If your dates are fixed, we rearrange the Agra days so you still see the Taj at sunrise."],
      ["Which hotel category can we choose?", "The six nights can be booked in 3, 4 or 5-star hotels, and we can quote heritage properties in Jaipur if you would like something special. Breakfast is included whichever category you pick."],
      ["Will we be taken to shops during the free afternoons?", "Only if you want to go. The marble inlay workshops in Agra and the Jaipur bazaars are there as an option, and we never force shopping stops or pressure you to buy."],
      ["Is winter fog a problem on this route?", "Dense fog can settle over Delhi and Agra on some mornings from late December to mid-January, which can slow the highway drives and soften the sunrise view of the Taj. Your driver builds in extra time on those days, and October to March is still the most comfortable season overall."],
      ["Are meals included, and is vegetarian food available?", "Breakfast is included at every hotel; lunch and dinner are paid as you go, so you can eat wherever you like. Your guide and driver know clean, reliable restaurants in each city, and vegetarian food is easy to find everywhere."],
      ["How do booking and payment work?", "We send you a written itinerary and a fixed price before any payment. Your booking is confirmed with a deposit, and the balance is paid on arrival or as agreed."]
    ],
    gallery: ["amber", "tajSunrise", "jaliScreen"]
  },
  {
    slug: "half-day-delhi-city-tour",
    title: "Half day Delhi city tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Old or New Delhi", days: 1, nights: 0, durationLabel: "4 to 6 hours", price: 3800,
    img: IMG.qutub,
    summary: "Four to six hours covering one half of the city — the Mughal old town or the colonial and modern south. Built for layovers and spare afternoons.",
    facts: [["Duration", "4 to 6 hours"], ["Transport", "Private AC car"], ["Tour type", "Private"],
            ["Guide", "Licensed, English speaking"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Best for", "Layovers and half-free days"]],
    highlights: [
      "Choose Old Delhi (4 hours) or New Delhi (6 hours)",
      "Rickshaw ride through Chandni Chowk on the Old Delhi route",
      "Humayun's Tomb, Qutub Minar and the Lotus Temple on the New Delhi route",
      "Pickup between 9 and 11 am, or around your flight"
    ],
    itinerary: [
      { time: "9 – 11 AM", title: "Pickup",
        text: "Pickup from your hotel, the airport or any address in Delhi, Noida or Gurgaon, with your guide on board." },
      { time: "Option A · 4 hours", title: "Old Delhi — the Mughal city",
        text: "Jama Masjid, built in the 1650s and still a working mosque; a rickshaw through the lanes of Chandni Chowk; the Khari Baoli spice market; and the Red Fort, home of the Mughal emperors for nearly two centuries, from outside." },
      { time: "Option B · 6 hours", title: "New Delhi — monuments and gardens",
        text: "Humayun's Tomb from the 1560s; India Gate, the 42-metre memorial to more than 70,000 soldiers of the First World War; a drive past Parliament House; Qutub Minar, begun in 1193; and the Lotus Temple, completed in 1986." },
      { time: "End", title: "Drop-off",
        text: "Back to your hotel, the airport or wherever you need to be next." }
    ],
    includes: [
      "Private AC car for the duration",
      "Licensed Delhi guide",
      "Rickshaw ride on the Old Delhi route",
      "Monument tickets",
      "Bottled water",
      "Parking, driver allowance and taxes"
    ],
    excludes: ["Meals", "Camera fees", "Tips"],
    faqs: [
      ["Can I choose between the Old Delhi and New Delhi tour?", "Yes. Old Delhi takes about 4 hours and New Delhi about 6 hours; just tell us which one you would like when you book."],
      ["Is this a private half-day Delhi tour?", "Yes, it is fully private. You have your own AC car, driver and licensed English-speaking guide, and no other travellers join your group."],
      ["Is airport pickup available for this tour?", "Yes. We pick you up and drop you back at your hotel in Delhi NCR or at Delhi Airport. Simply share your pickup address or flight details when you confirm."],
      ["Are monument entry tickets included in the price?", "Yes. Monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is the rickshaw ride through Chandni Chowk safe?", "Yes. The rickshaw ride is a normal part of the Old Delhi route, it is included at no extra cost, and your guide stays with you throughout."],
      ["What is the best time to start this half-day Delhi tour?", "Morning is best for the New Delhi route because it is cooler and quieter. Old Delhi works well any time from about 10 AM, and we can set the pickup time to suit you. Remember the Red Fort is closed on Mondays."],
      ["Can I follow this half-day Delhi tour itinerary if I only have a layover?", "Yes, the 4 to 6 hour format fits well into a long layover. Just make sure you leave enough time to clear immigration and to get back to the airport before your next flight, and we will plan around it."],
      ["Does this Delhi half-day tour by car include a guide who speaks other languages?", "Our guides are licensed and English-speaking. If you would prefer Spanish, French or German, tell us when you book and we will try to arrange it, subject to availability."],
      ["What should I wear for a half day in Delhi?", "Light, comfortable clothes and good walking shoes are ideal. For Jama Masjid and other religious sites, cover your shoulders and knees, and a scarf or shawl is handy; robes are also available at the mosque entrance."],
      ["Can families with children join this half-day tour?", "Absolutely. The pace is relaxed, the car is private, and your guide can adjust stops and breaks for children or older family members."]
    ],
    gallery: ["qutub", "humayun", "redFort"]
  },
  {
    slug: "evening-delhi-city-tour",
    title: "Evening Delhi city tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Old Delhi · Evening", days: 1, nights: 0, durationLabel: "4 hours", price: 3500,
    img: IMG.lotusNight,
    summary: "Four hours as the heat drops: Jama Masjid and Chandni Chowk at their busiest, the spice market, and India Gate lit up on the drive back.",
    facts: [
      ["Duration", "About 4 hours"],
      ["Starts", "3 to 4 pm"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Guide", "Licensed, English speaking"],
      ["Pickup", "Hotel or airport in Delhi NCR"]
    ],
    highlights: [
      "Jama Masjid and the skyline from its courtyard",
      "Chandni Chowk by rickshaw as the shops light up",
      "The Khari Baoli spice market",
      "Red Fort photo stop and India Gate lit up after dark"
    ],
    itinerary: [
      { time: "3 – 4 PM", title: "Pickup",
        text: "Pickup from your hotel, the airport or any address in Delhi NCR, and into Old Delhi." },
      { time: "Late afternoon", title: "Jama Masjid",
        text: "One of India's largest mosques, with views across the rooftops of the old city." },
      { time: "Early evening", title: "Chandni Chowk by rickshaw",
        text: "A rickshaw ride through the bazaars, the old shops and the evening crowds." },
      { time: "Evening", title: "The spice market and the Red Fort",
        text: "A walk through Khari Baoli, Asia's largest wholesale spice market, then a photo stop outside the Red Fort while your guide tells its story." },
      { time: "After dark", title: "India Gate and Parliament, lit up",
        text: "A drive past India Gate and Parliament House under the lights, then drop-off at your hotel." }
    ],
    includes: ["Private AC car", "Licensed Delhi guide", "Rickshaw ride", "Bottled water", "Parking and taxes"],
    excludes: ["Food and drinks", "Camera fees", "Tips"],
    faqs: [
      ["What time does the evening Old Delhi tour start?", "We normally pick you up between 3:00 PM and 4:00 PM, depending on what suits you, and the tour lasts about 4 hours."],
      ["Is this a private tour or a group tour?", "It is a private tour. You have your own AC car, driver and licensed English-speaking guide, so the evening is planned around your interests."],
      ["Is the rickshaw ride included in the tour?", "Yes, a cycle-rickshaw ride through the busy lanes of Chandni Chowk is part of the experience."],
      ["Can I get picked up from Delhi Airport?", "Yes. We offer pickup and drop-off at Delhi Airport as well as at hotels across Delhi NCR."],
      ["Are monument entry tickets included?", "No, monument entry fees are not included in the standard price. You pay at the gate, and your guide helps you get tickets quickly."],
      ["Is the evening tour safe for tourists?", "Yes. You are with an experienced driver and a professional local guide the whole time, and you travel in a private car, so you can enjoy the evening with peace of mind."],
      ["What should I wear to visit Jama Masjid?", "Clothes that cover shoulders and knees are best, and you will remove your shoes before entering the mosque courtyard. Covering robes are usually available at the gate if you need one, and women may want a scarf for the head."],
      ["Can I take this tour on a Monday?", "Yes. The Red Fort is closed on Mondays, but on this tour it is a photo stop from outside, so the evening runs as planned on any day of the week. Jama Masjid briefly closes to visitors during prayer times, and your guide times the visit around them."],
      ["Can we try street food along the way?", "Yes. Food and drinks are not included, but your guide can point you to clean, popular stalls in Chandni Chowk where you pay as you go. If food is your main interest, our Old Delhi food tasting tour builds the whole evening around it."]
    ],
    gallery: ["lotusNight", "redFort", "indiaGate"]
  },
  {
    slug: "delhi-temples-and-spiritual-sites-tour",
    title: "Delhi spiritual sites and temple tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Akshardham · Lotus Temple · ISKCON · Bangla Sahib", days: 1, nights: 0, durationLabel: "10 hours", price: 6200,
    img: IMG.lotusTemple,
    summary: "One full day through the many faiths of Delhi — Akshardham, the Lotus Temple, ISKCON, Birla Mandir, Gurudwara Bangla Sahib and the Jama Masjid quarter.",
    facts: [["Duration", "About 10 hours, 8 am to 6 pm"], ["Transport", "Private AC car"], ["Tour type", "Private"],
            ["Guide", "Licensed, English speaking"], ["Pickup", "Hotel or any address in Delhi NCR"], ["Dress code", "Covered shoulders and knees; heads covered at the gurudwara"]],
    highlights: [
      "Akshardham's carved stone complex and gardens",
      "Quiet time inside the Lotus Temple",
      "ISKCON temple and the Krishna traditions behind it",
      "Birla Mandir, dedicated to Vishnu and Lakshmi",
      "Gurudwara Bangla Sahib and its community kitchen",
      "Old Delhi and the Jama Masjid at the end of the day"
    ],
    itinerary: [
      { time: "8:00 AM", title: "Pickup",
        text: "Your driver and guide collect you from your hotel or chosen address in Delhi." },
      { time: "8:30 AM", title: "Akshardham",
        text: "The vast carved temple complex, its gardens and exhibitions, with your guide on the traditions it celebrates. Phones and bags stay in the lockers." },
      { time: "10:30 AM", title: "Lotus Temple",
        text: "The Baha'i house of worship shaped like a lotus, open to people of every faith. Time to sit in silence in the prayer hall." },
      { time: "12:00 PM", title: "ISKCON Temple",
        text: "The Krishna temple at East of Kailash — the morning devotions, the art and the stories of Krishna." },
      { time: "1:00 PM", title: "Lunch break",
        text: "Lunch at a vegetarian restaurant your guide recommends, and a short rest." },
      { time: "2:00 PM", title: "Birla Mandir",
        text: "The Laxminarayan temple, built by the Birla family and dedicated to Vishnu and Lakshmi." },
      { time: "3:30 PM", title: "Gurudwara Bangla Sahib",
        text: "Delhi's best-known Sikh shrine — the sarovar, the prayers and the langar kitchen that feeds thousands every day." },
      { time: "5:00 PM", title: "Old Delhi and Jama Masjid",
        text: "A drive into Old Delhi and time around the Jama Masjid for photographs, depending on prayer times." },
      { time: "6:00 PM", title: "Drop-off",
        text: "Back to your hotel or chosen address." }
    ],
    includes: ["Private AC car and driver", "Licensed English-speaking guide", "Hotel pickup and drop", "Bottled water", "Parking, tolls and taxes"],
    excludes: ["Meals and drinks", "Donations at temples", "Camera fees where charged", "Tips"],
    faqs: [
      ["Is this a private spiritual tour in Delhi?", "Yes. It is a private tour for your group only, with your own AC car, driver and licensed English-speaking guide, and pickup from your hotel or the airport in Delhi NCR."],
      ["How long does the Delhi temple tour last?", "About 10 hours, from roughly 8 am to 6 pm, which covers the time at each temple and the drives between them."],
      ["Are entry tickets included for temples and monuments?", "Most temples and places of worship in Delhi are free to enter. Paid extras, such as special exhibitions or shows, are not included unless they are listed in your quote."],
      ["Is this tour suitable for senior citizens?", "Yes. You travel in a private car door to door, and we can slow the pace, cut down on walking or add rest breaks whenever needed."],
      ["What should I wear during temple visits?", "Please wear modest clothes that cover your shoulders and knees. You will remove your shoes at most temples, and at the Sikh gurudwara both men and women need to cover their heads; scarves are usually available there, but bringing your own helps."],
      ["Are photography and videography allowed at all sites?", "You can take photos at most places, but some temples do not allow cameras inside the main shrine. At Akshardham, phones and cameras are not allowed at all and must be left at the cloakroom, and Akshardham and the Lotus Temple are closed on Mondays. Your guide will tell you the rules at each stop."],
      ["Where do we have lunch, and is it vegetarian?", "Around 1 pm your guide takes you to a well-regarded vegetarian restaurant near the temples, which suits the day well. Lunch is not included, so you pay at the restaurant and can order whatever you like."],
      ["Can we eat at the langar at Gurudwara Bangla Sahib?", "Yes. The langar is open to everyone regardless of faith and is served free, seated on the floor with the community. Your guide will show you how it works, and you can also see the kitchen where volunteers cook for thousands every day."],
      ["Are we expected to make donations at the temples?", "No, donations are entirely optional and are not part of the tour price. If you would like to leave an offering, a little small cash is handy, and your guide can explain the customs at each place."]
    ],
    gallery: ["lotusTemple", "lotusNight", "redFort"]
  },
  {
    slug: "private-delhi-shopping-tour",
    title: "Private Delhi shopping tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Connaught Place · Janpath · Chandni Chowk · Dilli Haat", days: 1, nights: 0, durationLabel: "8 hours", price: 4900,
    img: IMG.craftsShop,
    summary: "Delhi's best markets in one day with a car that carries the bags — Connaught Place, Janpath, Chandni Chowk and the craft stalls of Dilli Haat.",
    facts: [["Duration", "About 8 hours, 10 am to 6 pm"], ["Transport", "Private AC car"], ["Tour type", "Private"],
            ["Guide", "Shopping assistance by your driver; a guide can be added"], ["Pickup", "Hotel, airport or any address in Delhi"], ["Shops", "Your choice — we take no commission"]],
    highlights: [
      "Connaught Place for brands, clothing and souvenirs",
      "Janpath for textiles, jewellery and Rajasthani crafts",
      "Chandni Chowk for spices, dry fruit, fabric and silver",
      "Dilli Haat — handlooms and crafts from every Indian state",
      "Free time at the end to go back for what you missed"
    ],
    itinerary: [
      { time: "10:00 AM", title: "Pickup",
        text: "Pickup from your hotel, the airport or any address in Delhi." },
      { time: "10:30 AM", title: "Connaught Place",
        text: "The colonnaded circle at the heart of New Delhi — brand stores, handicraft emporiums, clothing and souvenirs." },
      { time: "12:00 PM", title: "Janpath Market",
        text: "The street stalls for textiles, jewellery, traditional clothes, bags and Rajasthani crafts. Bargaining is expected." },
      { time: "1:00 PM", title: "Lunch break",
        text: "Lunch at a local restaurant and a breather." },
      { time: "2:00 PM", title: "Chandni Chowk",
        text: "The old bazaars of Shah Jahan's city — wedding wear, jewellery, spices, dry fruit and fabric, lane by lane." },
      { time: "3:30 PM", title: "Dilli Haat",
        text: "The open-air crafts market where artisans from every state sell handlooms, textiles and jewellery at fixed prices." },
      { time: "5:00 PM", title: "Free shopping time",
        text: "Go back to the market you liked best, or finish the list." },
      { time: "6:00 PM", title: "Drop-off",
        text: "Back to your hotel or chosen address, bags and all." }
    ],
    includes: ["Private AC car and driver for the day", "Hotel pickup and drop", "Shopping assistance and flexible stops", "Bottled water", "Parking and tolls"],
    excludes: ["Your shopping", "Meals and drinks", "Licensed guide, unless added", "Dilli Haat entry ticket", "Tips"],
    faqs: [
      ["Will you take us to commission shops?", "No. You choose where to go and we take no cut from any shop."],
      ["Can we add a guide?", "Yes — a licensed guide can join for a small extra charge, useful in Chandni Chowk."],
      ["Do shops take cards?", "Connaught Place and Dilli Haat mostly do. Janpath and Chandni Chowk stalls prefer cash or UPI."],
      ["Which days are best for this shopping tour?", "Monday to Saturday works best, as many shops in Chandni Chowk close on Sundays. If Sunday is your only free day, we can replace Chandni Chowk with markets that stay open."],
      ["Should we bargain, and how much?", "At the Janpath stalls and in Chandni Chowk, bargaining is normal and expected, so start well below the first price and settle somewhere in the middle. Dilli Haat stalls and the government emporiums in Connaught Place sell at fixed prices."],
      ["Can we visit other markets instead of these four?", "Yes. The stops are flexible, so we can swap in places such as Khan Market, Sarojini Nagar or Lajpat Nagar depending on what is on your list. Just tell us when you book or on the morning itself."],
      ["Can you drop us at the airport after shopping?", "Yes. Many guests book this on their last day, keep their luggage in the car and finish at Delhi Airport instead of the hotel. Let us know your flight time and we will plan the day so you reach the airport with plenty of time."],
      ["Is lunch included?", "No, meals and drinks are not included. Your driver will suggest a clean local restaurant near the markets around 1 pm, with plenty of vegetarian and non-vegetarian choices."],
      ["Is it safe to leave our shopping bags in the car?", "Yes, your driver stays with the car and your bags while you shop, which is the main point of the tour. We still suggest you keep passports, cash and valuables with you in the busy markets."]
    ],
    gallery: ["craftsShop", "haveli", "indiaGate"]
  },
  {
    slug: "delhi-luxury-tour-2-days",
    title: "Delhi luxury tour – 2 days",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "New Delhi · Old Delhi", days: 2, nights: 1, durationLabel: "2 days", price: 32500,
    img: IMG.humayun,
    summary: "Delhi at its most comfortable — a premium chauffeured car, a night in a luxury hotel, fine dining, and both halves of the city at an easy pace.",
    facts: [["Duration", "2 days, 1 night"], ["Destinations", "New Delhi · Old Delhi"], ["Transport", "Premium chauffeur-driven car"],
            ["Accommodation", "1 night in a luxury hotel"], ["Tour type", "Private"], ["Pickup", "Hotel, airport or railway station"]],
    highlights: [
      "A premium car and professional chauffeur for both days",
      "Qutub Minar and Humayun's Tomb with a licensed guide",
      "Lunch and dinner at premium restaurants",
      "India Gate, Rashtrapati Bhavan and a walk in Lodhi Garden",
      "Jama Masjid, Chandni Chowk, the Lotus Temple and Akshardham",
      "An evening of shopping for crafts, textiles and jewellery"
    ],
    itinerary: [
      { time: "Day 1 · 9:00 AM", title: "Pickup in a premium car",
        text: "Your chauffeur meets you at your hotel, the airport or the station." },
      { time: "Day 1 · 9:30 AM", title: "Qutub Minar",
        text: "An hour and a half at the UNESCO-listed tower and its carved courtyards." },
      { time: "Day 1 · 11:30 AM", title: "Humayun's Tomb",
        text: "The Mughal garden tomb that shaped the Taj Mahal, and its quiet lawns." },
      { time: "Day 1 · 1:15 PM", title: "Lunch",
        text: "Lunch at a premium restaurant, Indian or international." },
      { time: "Day 1 · 2:45 PM", title: "India Gate and Lutyens' Delhi",
        text: "A photo stop at India Gate and a drive past Rashtrapati Bhavan and Parliament House." },
      { time: "Day 1 · 4:30 PM", title: "Lodhi Garden",
        text: "An unhurried walk among the 15th-century tombs and gardens." },
      { time: "Day 1 · Evening", title: "Hotel and dinner",
        text: "Check in to your luxury hotel, then dinner at a premium restaurant." },
      { time: "Day 2 · 9:00 AM", title: "Jama Masjid and Old Delhi",
        text: "After breakfast, the great mosque of Shah Jahan and the lanes around it." },
      { time: "Day 2 · 10:30 AM", title: "Chandni Chowk",
        text: "The old bazaars for textiles, spices, jewellery and street food, with a rickshaw ride if you want one." },
      { time: "Day 2 · 12:30 PM", title: "Lunch",
        text: "Lunch at a restaurant known for classic North Indian cooking." },
      { time: "Day 2 · 2:00 PM", title: "Lotus Temple and Akshardham",
        text: "The Lotus Temple and its gardens, then Akshardham's carved stone halls." },
      { time: "Day 2 · 5:30 PM", title: "Shopping, then drop-off",
        text: "Time for crafts, textiles, jewellery and designer stores, then drop-off at your hotel, the airport or the station around 7 pm." }
    ],
    includes: ["Premium chauffeur-driven car for both days", "1 night in a luxury hotel with breakfast", "Licensed English-speaking guide",
               "Airport or station pickup and drop", "Fuel, tolls, parking and driver allowance"],
    excludes: ["Monument entry tickets", "Lunches and dinner", "Shopping and personal expenses", "Tips"],
    faqs: [
      ["Which hotel do we stay in?", "A five-star or luxury heritage hotel of your choice — we send two or three options with the quotation."],
      ["Is Akshardham open every day?", "It is closed on Mondays. On a Monday we move it to day one or swap in another site."],
      ["Can it start from the airport?", "Yes. Day one can begin straight off your flight."],
      ["What kind of car do we travel in?", "A premium, air-conditioned sedan or SUV with a professional chauffeur, chosen to suit the size of your group and your luggage. The same car and chauffeur stay with you for both days."],
      ["Are the lunches and dinner included?", "No, meals are paid as you go, so you can choose the cuisine and the budget. Breakfast at the hotel is included, and we are happy to recommend and reserve premium restaurants for you."],
      ["Are monument entry tickets included?", "No, monument tickets are paid at each site. Your guide handles the purchase for you so you are not left waiting in queues."],
      ["Is there a dress code for Jama Masjid and the temples?", "Clothes that cover shoulders and knees are best, and you will remove your shoes at Jama Masjid, the Lotus Temple and Akshardham. Covering robes are usually available at the Jama Masjid gate if you need one."],
      ["Can we take photos at Akshardham?", "No. Phones, cameras and bags are not allowed inside Akshardham and are left at the cloakroom, so your guide will make sure you have photos from the other stops of the day."],
      ["Can we add Agra or an extra night?", "Yes. We can add another night in Delhi or extend the trip to include the Taj Mahal in Agra, and we will send a revised itinerary with a fixed price before you book."]
    ],
    gallery: ["humayun", "qutub", "redFort"]
  },
  {
    slug: "old-delhi-food-tasting-tour",
    title: "Old Delhi food tasting tour with Chandni Chowk",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Chandni Chowk", days: 1, nights: 0, durationLabel: "4 hours", price: 4500,
    img: IMG.redFort,
    summary: "Four hours and roughly eight stops through the lanes of Chandni Chowk, eating at shops that have been doing one dish for a century.",
    facts: [["Duration", "About 4 hours"], ["Food", "8 to 10 tastings, enough for a meal"], ["Transport", "Private AC car plus walking and rickshaw"],
            ["Tour type", "Private"], ["Guide", "Local food guide"], ["Best time", "Late afternoon into the evening"]],
    highlights: [
      "Chaat, stuffed parathas, sweets and savoury snacks at stalls your guide trusts",
      "A rickshaw through the narrowest lanes of Chandni Chowk",
      "Jama Masjid and the spice, dry fruit, silver and attar markets",
      "Red Fort and India Gate photo stops",
      "Vegetarian versions arranged on request"
    ],
    itinerary: [
      { time: "10 AM – 3 PM", title: "Pickup at a time that suits you",
        text: "Pickup from your hotel or chosen address in Delhi NCR, and into Old Delhi." },
      { time: "First hour", title: "Jama Masjid",
        text: "A short guided visit to the great mosque of Shah Jahan and its history." },
      { time: "By rickshaw", title: "Chandni Chowk",
        text: "A rickshaw ride through the bazaars and heritage lanes." },
      { time: "On foot", title: "The old markets",
        text: "Spice, dry fruit, silver jewellery, attar and fabric markets, with the Khari Baoli spice lanes at the centre." },
      { time: "Tasting stops", title: "Street food",
        text: "Chaat, stuffed parathas, Indian sweets and savoury snacks at stalls chosen for hygiene and popularity, with your guide on how each one is made." },
      { time: "To finish", title: "Red Fort, India Gate and Parliament",
        text: "A photo stop outside the Red Fort, India Gate, and a drive past Parliament House before drop-off." }
    ],
    includes: ["All food tastings on the route", "Local food guide", "Rickshaw ride", "Private AC car for pickup and drop", "Bottled water"],
    excludes: ["Alcohol", "Extra portions beyond the tasting route", "Tips"],
    faqs: [
      ["Is this a private food tour in Old Delhi?", "Yes. It is a private, guided food walk with your own AC car for transfers and a dedicated local guide, with pickup from hotels or the airport in Delhi NCR."],
      ["What type of food is included during the tour?", "You will taste a mix of Old Delhi favourites, from crispy street snacks and chaat to traditional sweets and local dishes. Let us know about any allergies or dietary needs before the day."],
      ["Is the rickshaw ride included in the tour?", "Yes, a rickshaw ride through Chandni Chowk is included and is a fun way to move between food stops."],
      ["Are monument entry tickets included?", "No, entry tickets for any monuments are not part of this tour; if you want to visit one, you pay at the gate."],
      ["Is this tour suitable for vegetarians?", "Yes, very much so. Old Delhi has a huge range of vegetarian food, and we can make the whole tour vegetarian if you prefer."],
      ["Is the food safe for tourists?", "Your guide takes you only to clean, popular and well-known stalls that locals and visitors trust, and you can always try a smaller portion if you are unsure."],
      ["Should we skip a meal before the tour?", "Yes, come hungry. The eight to ten tastings add up to a full meal, so most guests skip lunch or have only a light breakfast if they are starting early."],
      ["Is the food very spicy, and is it suitable for children?", "Your guide can ask for milder versions wherever possible and will steer you towards sweets, parathas and gentler snacks if spice is a worry. Children usually love the rickshaw ride and the sweets, and you can always share portions."],
      ["How much walking is there, and what should I wear?", "There is a fair amount of walking through narrow, crowded lanes, broken up by the rickshaw ride. Wear comfortable closed shoes and light clothes that cover shoulders and knees, which also suits the visit to Jama Masjid."]
    ],
    gallery: ["redFort", "craftsShop", "qutub"]
  },
  {
    slug: "delhi-2-days-city-tour",
    title: "2 days Old and New Delhi city tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Old Delhi · New Delhi", days: 2, nights: 1, durationLabel: "2 days", price: 14500,
    img: IMG.indiaGate,
    summary: "Forty-eight hours in Delhi done properly — the Mughal city one day, the colonial and modern city the next, with the markets and temples in between.",
    facts: [["Duration", "2 days, 1 night"], ["Transport", "Private AC car"], ["Tour type", "Private"],
            ["Guide", "Licensed, English speaking"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Accommodation", "Optional, your choice of category"]],
    highlights: [
      "A full day each for Old and New Delhi",
      "Rickshaw ride and spice market in Chandni Chowk",
      "Raj Ghat and Akshardham Temple",
      "Humayun's Tomb, Qutub Minar and the Lotus Temple",
      "Gurudwara Bangla Sahib"
    ],
    itinerary: [
      { time: "Day 1", title: "Old Delhi",
        text: "Jama Masjid, a rickshaw ride through Chandni Chowk, a walk through the spice market, the Red Fort, Raj Ghat — Mahatma Gandhi's memorial — and the carved halls and exhibitions of Akshardham Temple. Back to your hotel." },
      { time: "Day 2", title: "New Delhi",
        text: "After breakfast: Humayun's Tomb and Qutub Minar, both UNESCO sites; the Lotus Temple; Gurudwara Bangla Sahib; and photo stops at India Gate and Parliament House. Drop-off at your hotel or chosen address." }
    ],
    includes: ["Private AC car for both days", "Licensed Delhi guide", "All monument tickets", "Rickshaw ride in Old Delhi", "Bottled water, parking and taxes"],
    excludes: ["Hotel unless added to your package", "Meals", "Camera fees", "Tips"],
    faqs: [
      ["Is this a private Delhi sightseeing tour?", "Yes. Only your group takes part, travelling in your own AC car with a driver and a licensed English-speaking guide."],
      ["Are monument entrance tickets included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is airport pick-up and drop-off available?", "Yes. We pick you up and drop you off at your hotel in Delhi NCR or at Delhi Airport on both days."],
      ["Does the tour include hotel accommodation?", "No, hotels are not part of this tour. You can book your own, or ask us and we will be glad to suggest and arrange a stay to suit your budget."],
      ["Is the rickshaw ride in Chandni Chowk included?", "Yes, it is part of the Old Delhi day. Since the Red Fort is closed on Mondays, we plan the Old Delhi day for another day of the week."],
      ["Is this tour suitable for families and senior travelers?", "Yes. Spreading Delhi over two days keeps the pace gentle, and the private car and flexible timings make it comfortable for all ages."],
      ["Can we take phones and cameras into Akshardham?", "No. Phones, cameras and bags must be left at the cloakroom at Akshardham, so we allow a little extra time for that. Akshardham, like the Red Fort, is closed on Mondays, which is another reason we plan the Old Delhi day for a different day of the week."],
      ["What should we wear for the mosques and temples?", "Clothes that cover shoulders and knees work for every stop, and you will remove your shoes at Jama Masjid, Akshardham, the Lotus Temple and Gurudwara Bangla Sahib. At the gurudwara everyone covers their head, so a scarf is useful."],
      ["Are meals included, and where do we eat?", "Meals are not included, so you can eat wherever you like. Your guide will suggest clean, popular places along the way, from Old Delhi favourites to vegetarian restaurants, and you can even join the free langar at Bangla Sahib."]
    ],
    gallery: ["indiaGate", "qutub", "lotusTemple"]
  },
  {
    slug: "jaipur-day-tour-from-delhi-by-car",
    title: "Jaipur day tour from Delhi by car",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Delhi · Jaipur · Delhi", days: 1, nights: 0, durationLabel: "1 day", price: 11500,
    img: IMG.hawaMahal,
    summary: "A long but workable day: leave Delhi before dawn, see Amber Fort and the city palaces, and be back the same night.",
    facts: [
      ["Duration", "Same day, about 15 hours"],
      ["Departure city", "Delhi NCR"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Guide", "Licensed Jaipur guide"],
      ["Return", "Between 8 and 9 pm"]
    ],
    highlights: ["Amber Fort before the coaches arrive", "Jal Mahal and the Hawa Mahal facade",
                 "City Palace and Jantar Mantar", "A stop for gemstones or block print if you want one"],
    itinerary: [
      { time: "5:00 AM", title: "Pickup in Delhi",
        text: "Pickup from your hotel in Delhi, Noida or Gurgaon, then four to five hours to Jaipur." },
      { time: "10:00 AM", title: "Amber Fort",
        text: "Meet your Jaipur guide. Up to two hours in Amber Fort's courtyards and halls, with an elephant ride up to the gate if one is available." },
      { time: "12:00 PM", title: "Jal Mahal",
        text: "A photo stop at the water palace in Man Sagar Lake." },
      { time: "12:30 PM", title: "Lunch",
        text: "Lunch at a local restaurant — Indian, Rajasthani or continental." },
      { time: "1:30 PM", title: "City Palace",
        text: "The City Palace of Sawai Jai Singh II, with its courtyards, museums and royal collections." },
      { time: "2:30 PM", title: "Jantar Mantar",
        text: "The UNESCO-listed observatory and its giant stone sundial." },
      { time: "3:30 PM", title: "Hawa Mahal",
        text: "The pink sandstone honeycomb of the Palace of Winds." },
      { time: "4:00 PM", title: "Back to Delhi",
        text: "The drive back, with drop-off at your chosen address between 8 and 9 pm." }
    ],
    includes: ["Private AC car and chauffeur", "Licensed Jaipur guide", "All monument tickets", "Bottled water, tolls, parking and taxes"],
    excludes: ["Meals", "Elephant or jeep ride at Amber", "Camera fees", "Tips"],
    faqs: [
      ["Is this a private tour?", "Yes, it is fully private. You have your own AC car, driver and licensed English-speaking guide, and we never add other travellers to your group."],
      ["What time is pickup?", "We pick you up early, usually around 5:00 AM, from your hotel or the airport in Delhi NCR, though we can adjust this to suit you. The drive to Jaipur takes about 4 to 5 hours each way."],
      ["Are monument tickets included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["What should I wear for the Jaipur city tour?", "Wear comfortable, light clothes and good walking shoes, as the forts involve slopes and steps. Modest clothing that covers shoulders and knees is best for forts, palaces and temples."],
      ["Is the tour wheelchair accessible?", "Parts of it are, but Amber Fort has steep ramps, uneven stone paths and many steps, and some areas of the City Palace and Hawa Mahal are hard to reach without help. Tell us about any mobility needs when you book and we will plan the route and any assistance around them."],
      ["Is the elephant ride at Amber Fort included?", "No, the elephant ride is not included and depends on availability and local rules on the day. If it is running you can pay for it at the fort; otherwise a jeep or a walk up the ramparts with your guide gets you to the gate."],
      ["Where do we have lunch?", "Around 12:30 pm your guide takes you to a clean local restaurant serving Indian, Rajasthani or continental food, with plenty of vegetarian options. Lunch is not included, so you pay for what you order."],
      ["What is the best time of year for this day trip?", "October to March is the most comfortable, with mild days for walking around the forts. On some winter mornings fog can slow the early drive, and in May and June the midday heat is intense, so we start early and keep you in the shade where we can."]
    ],
    gallery: ["hawaMahal", "amber", "jalMahal"]
  },
  {
    slug: "jaipur-day-tour-by-superfast-train",
    title: "Jaipur day tour from Delhi by superfast train",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Delhi · Train · Jaipur", days: 1, nights: 0, durationLabel: "1 day", price: 13500,
    img: IMG.jalMahal,
    summary: "The same Jaipur day without the long drive — a morning train out, a car and guide waiting at the station, and the evening train back.",
    facts: [
      ["Duration", "Same day, about 17 hours"],
      ["Transport", "Fast train both ways plus a private car in Jaipur"],
      ["Class", "AC chair car, meals on board"],
      ["Tour type", "Private"],
      ["Guide", "Licensed Jaipur guide"],
      ["Return", "Around 10:30 pm"]
    ],
    highlights: ["Train both ways, so nobody spends ten hours on the road", "Breakfast and dinner served on board",
                 "Private car and guide waiting at Jaipur Junction", "Amber Fort, City Palace and Hawa Mahal"],
    itinerary: [
      { time: "5:00 AM", title: "Pickup and New Delhi station",
        text: "Pickup from your hotel and transfer to New Delhi railway station. We help you find your coach and seats." },
      { time: "6:00 AM", title: "Morning train to Jaipur",
        text: "The fast morning train to Jaipur, with breakfast on board." },
      { time: "10:40 AM", title: "Arrive in Jaipur — Amber Fort",
        text: "Your guide meets you at the coach. Straight to Amber Fort for up to two hours, with an elephant ride to the gate if one is available." },
      { time: "1:00 PM", title: "Jal Mahal",
        text: "A photo stop at the Lake Palace." },
      { time: "1:30 PM", title: "Lunch",
        text: "Lunch at a local restaurant — Indian, Rajasthani or continental." },
      { time: "2:30 PM", title: "City Palace",
        text: "The palace built by Maharaja Sawai Jai Singh II between 1729 and 1732 — its courtyards and museums." },
      { time: "3:30 PM", title: "Jantar Mantar",
        text: "The UNESCO-listed observatory and its great stone sundial." },
      { time: "4:30 PM", title: "Hawa Mahal",
        text: "The pink sandstone facade and its latticed windows." },
      { time: "5:00 PM", title: "Back to the station",
        text: "Your guide and driver take you to Jaipur station and see you to your seats." },
      { time: "5:30 PM", title: "Evening train to Delhi",
        text: "The return train, arriving in Delhi around 10:30 pm, where your driver is waiting to take you home." }
    ],
    includes: ["Return train tickets, AC chair car", "Station transfers in Delhi and Jaipur", "Private car in Jaipur", "Licensed guide", "All monument tickets", "Taxes"],
    excludes: ["Lunch in Jaipur", "Camera fees", "Tips"],
    faqs: [
      ["Is this a private Jaipur tour or a shared tour?", "It is private. We handle your station transfers in a private AC car, and in Jaipur you have your own car, driver and licensed English-speaking guide."],
      ["Are train tickets included in the tour?", "Yes. Return train tickets in AC chair car are included, and we book the seats for you in advance so you simply board with your guide's help."],
      ["How fast is the train from Delhi to Jaipur?", "The fastest trains take around 4 to 4.5 hours, which makes this the quickest way to see Jaipur in a single day. The morning train usually leaves New Delhi around 6:00 AM and reaches Jaipur around 10:30 AM, and the evening train back gets you to Delhi at about 10:30 PM, so we pick you up at around 5:00 AM."],
      ["Is the elephant ride at Amber Fort guaranteed?", "No. Elephant rides depend on availability and local rules on the day, so we cannot promise one. If they are not running, you can go up to the fort by jeep or on foot instead."],
      ["Is this tour suitable for senior travelers?", "Yes. The train is comfortable and quick, you have private help at both stations, and we keep the sightseeing at a balanced, unhurried pace."],
      ["What should I carry for the tour?", "Please bring a valid photo ID or passport (needed for train travel), comfortable walking shoes, sunglasses and light clothes suited to the weather. A scarf or shawl is useful for temples."],
      ["Is food served on the train?", "Yes, breakfast is served on board on the morning train, and meals are usually served on the evening train back as well. Lunch in Jaipur is not included, and your guide will take you to a clean local restaurant with vegetarian options."],
      ["What happens if the train is running late?", "Your guide and driver track the train and wait for you at the Jaipur coach, and your Delhi driver does the same at night. If the morning train is delayed, we adjust the order of the sightseeing so you still see the main sites."],
      ["Can I bring large luggage on this day trip?", "It is best to travel light with a day bag, since you will be moving between stations, the car and the sights. If you are checking out of your Delhi hotel that day, ask the hotel to hold your bags, or tell us in advance and we will plan around it."]
    ],
    gallery: ["jalMahal", "amber", "hawaMahalClose"]
  },
  {
    slug: "jaipur-private-sightseeing-tour",
    title: "Jaipur private sightseeing with a professional guide",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Jaipur city", days: 1, nights: 0, durationLabel: "1 day", price: 6500,
    img: IMG.hawaMahalClose,
    summary: "A full day in Jaipur for travellers already in the city — car, guide and an order of stops that keeps you a step ahead of the crowds.",
    facts: [
      ["Duration", "About 8 hours"],
      ["Starts", "Your Jaipur hotel, 9 am"],
      ["Transport", "Private AC car"],
      ["Tour type", "Private"],
      ["Guide", "Licensed Jaipur guide"],
      ["Best for", "Travellers already in Jaipur"]
    ],
    highlights: [
      "Up to two hours in Amber Fort",
      "Jal Mahal photo stop on Man Sagar Lake",
      "City Palace and the 19 instruments of the Jantar Mantar",
      "Hawa Mahal and the painted arches of Patrika Gate"
    ],
    itinerary: [
      { time: "9:00 AM", title: "Pickup",
        text: "Your driver and guide collect you from your Jaipur hotel." },
      { time: "9:30 AM", title: "Amber Fort",
        text: "Up to two hours in the hilltop fort's courtyards, halls and mirror work." },
      { time: "12:30 PM", title: "Jal Mahal",
        text: "A photo stop at the Lake Palace from the lakeside." },
      { time: "1:00 PM", title: "Lunch",
        text: "Lunch at a local restaurant — Indian, Rajasthani or continental." },
      { time: "2:00 PM", title: "City Palace",
        text: "The palace built by Maharaja Sawai Jai Singh II between 1729 and 1732, with its museums and courtyards." },
      { time: "3:30 PM", title: "Jantar Mantar",
        text: "The UNESCO-listed observatory — 19 instruments, including the world's largest stone sundial." },
      { time: "4:30 PM", title: "Hawa Mahal",
        text: "The Palace of Winds, built so the royal women could watch the street unseen." },
      { time: "5:00 PM", title: "Patrika Gate and drop-off",
        text: "A photo stop at the painted Patrika Gate, then back to your hotel." }
    ],
    includes: ["Private AC car for the day", "Licensed Jaipur guide", "All monument tickets", "Bottled water, parking and taxes"],
    excludes: ["Meals", "Elephant or jeep ride at Amber", "Shopping", "Tips"],
    faqs: [
      ["Is this a private tour?", "Yes. Your AC car, driver and licensed English-speaking guide are reserved only for your group, with pickup from your hotel or the airport in Jaipur."],
      ["How long does the Jaipur city tour last?", "About 8 hours, usually from a 9:00 AM pickup to around 5:00 PM, including sightseeing, a lunch break and hotel pick-up and drop-off."],
      ["Are monument entrance tickets included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is this tour suitable for families and senior travelers?", "Yes. With a private car, a flexible pace and walking kept to a minimum, the day suits families with children and older travellers alike."],
      ["What should I wear during the Jaipur city tour?", "Choose comfortable, light clothes and walking shoes, as Amber Fort has slopes and steps. Modest clothing that covers shoulders and knees is best for forts, palaces and temples."],
      ["Can we go inside Jal Mahal?", "No, the Lake Palace is not open to visitors, so it is a photo stop from the lakeside promenade. Your guide will point out the best angle, and the light is lovely around midday when we pass."],
      ["How do we get up to Amber Fort?", "Most guests walk up the stone path from the lake, which takes about 15 minutes at an easy pace, or take a jeep, paid locally since it is not included. Your guide will suggest whichever suits your group best."],
      ["Will we be taken to shops along the way?", "Only if you ask. We never force shopping stops, and if you would like to see block printing, gems or textiles, your guide can add a stop at a place that makes its own work."],
      ["Where do we have lunch, and are there vegetarian options?", "Your guide suggests a clean local restaurant serving Indian, Rajasthani or continental food, and vegetarian dishes are easy to find everywhere in Jaipur. Lunch is not included, so you order and pay for what you like."]
    ],
    gallery: ["hawaMahalClose", "amber", "jalMahal"]
  },
  {
    slug: "jaipur-shopping-tour",
    title: "Private Jaipur shopping tour",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Jaipur bazaars", days: 1, nights: 0, durationLabel: "Half day", price: 4200,
    img: IMG.craftsShop,
    summary: "Half a day through the bazaars and workshops with someone who knows which places make their own work and which just resell it.",
    facts: [["Duration", "4 to 5 hours"], ["Transport", "Private AC car"], ["Tour type", "Private"],
            ["Guide", "Local guide, no commission arrangements"], ["Best time", "Late afternoon, when the bazaars fill"], ["Starts", "Your Jaipur hotel"]],
    highlights: ["Block printing workshops at Sanganer or Bagru", "Blue pottery studios in the old city",
                 "Johari Bazaar for gemstones, with advice on what to check",
                 "Bapu Bazaar for textiles, juttis and bangles", "No commission stops — we do not take a cut from any shop"],
    itinerary: [
      { time: "Part 1", title: "A block printing or blue pottery workshop",
        text: "A block printing or blue pottery workshop, where the work is actually made rather than sold." },
      { time: "Part 2", title: "Johari Bazaar for gemstones and silver",
        text: "Johari Bazaar for gemstones and silver, with your guide explaining what to ask and what to avoid." },
      { time: "Part 3", title: "Bapu and Tripolia bazaars",
        text: "Bapu and Tripolia bazaars for textiles, juttis, bangles and whatever else catches you, then back to your hotel." }
    ],
    includes: ["Private AC car for the duration", "Local guide", "Bottled water", "Parking and taxes"],
    excludes: ["Anything you buy", "Shipping costs", "Meals", "Tips"],
    faqs: [
      ["Do you take commission from the shops?", "No. That is the point of this tour. Your guide is paid by us, not by the shopkeepers, so the recommendations are honest."],
      ["Can you arrange shipping?", "Most established shops ship internationally and will handle it. Your guide checks the paperwork before you pay."],
      ["Are gemstones in Jaipur a good buy?", "They can be, and they can also be a trap. Buy from certified dealers, ask for the certificate in writing, and never buy a 'resale at home' story."],
      ["Do we have to buy anything?", "Not at all. You can browse, watch the artisans at work and walk away from any shop, and your guide will never push you towards a purchase."],
      ["What time does the tour start?", "Late afternoon is best, when the bazaars are busiest and cooler, but as a private tour we can start whenever suits you. Your driver and guide pick you up from your Jaipur hotel."],
      ["Should I bring cash or a card?", "Bring both. Established shops and workshops take cards, while smaller bazaar stalls prefer cash or UPI, and your guide can point you to an ATM if you run short."],
      ["Is bargaining expected?", "In the open bazaars, yes, politely. Your guide gives you a sense of the fair price before you start, so you know when a deal is reasonable."],
      ["Can we focus on just one thing, like textiles or jewellery?", "Yes. Tell us what you are after when you book and your guide will shape the afternoon around it, whether that is block-printed fabric, silver, juttis or blue pottery."],
      ["Can we combine this with a sightseeing tour?", "Yes. Many guests do Amber Fort and the palaces in the morning and the bazaars in the late afternoon, and we can plan both into one day or two."]
    ],
    gallery: ["craftsShop", "hawaMahal", "marbleInlay"]
  },
  {
    slug: "2-days-taj-mahal-and-jaipur-tour",
    title: "2 days Taj Mahal and Jaipur tour by car",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Delhi · Agra · Jaipur", days: 2, nights: 1, durationLabel: "2 days", price: 26500,
    img: IMG.taj,
    summary: "Agra on day one, Jaipur on day two, one night in between — the two big destinations without the Delhi sightseeing day.",
    facts: [["Duration", "2 days, 1 night"], ["Destinations", "Agra and Jaipur"], ["Transport", "Private AC car"],
            ["Accommodation", "1 night, Agra or Jaipur"], ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi NCR"]],
    highlights: ["Taj Mahal and Agra Fort with a licensed guide", "Fatehpur Sikri on the drive between the two cities",
                 "Amber Fort and the Jaipur city palaces", "Only one hotel change in two days"],
    itinerary: [
      { time: "Day 1", title: "Agra, the Taj Mahal and on to Jaipur",
        text: "Early pickup in Delhi, drive to Agra. Taj Mahal and Agra Fort with your guide, then on to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
      { time: "Day 2", title: "Amber Fort, the Jaipur palaces and back to Delhi",
        text: "Amber Fort at opening, Jal Mahal, City Palace, Jantar Mantar and Hawa Mahal, then the drive back to Delhi." }
    ],
    includes: ["Private AC car for both days", "Licensed guides in Agra and Jaipur", "One night hotel with breakfast", "All monument tickets", "Tolls, parking and taxes"],
    excludes: ["Lunch and dinner", "Camera fees", "Tips", "Anything not listed under inclusions"],
    faqs: [
      ["Why skip Delhi?", "Many travellers have already seen Delhi or are flying in and out of it. This route spends the time on Agra and Jaipur instead."],
      ["Which city should we stay in?", "Jaipur, usually. It makes day two start at the fort rather than in the car."],
      ["How long are the drives?", "Delhi to Agra takes about three to four hours, Agra to Jaipur about four to five hours with the stop at Fatehpur Sikri, and Jaipur back to Delhi about five hours. Day one starts early, so the car is a good place to rest between sights."],
      ["Can we start this tour on a Friday?", "Not for day one, because the Taj Mahal is closed on Fridays. Start on any other day, or tell us your dates and we will reshape the route around the closure."],
      ["Is lunch included?", "No, lunch and dinner are not included, but your driver stops at clean restaurants on the highway and in each city. Vegetarian food is easy to find all along the route."],
      ["Are there extra camera fees?", "Phone photography is generally free, but a few monuments charge a small fee for video cameras, which you pay on the spot. Your guide will tell you where it applies."],
      ["Can we end the tour in Jaipur instead of driving back to Delhi?", "Yes. We can drop you at Jaipur airport or station on day two, or add a night so you are not rushing, and we will adjust the quote before you book."],
      ["Can we choose a better hotel?", "Yes. We offer 3, 4 and 5-star options for your night, and the category you pick is reflected in the fixed price we send you."],
      ["How do booking and payment work?", "We send you a written itinerary and a fixed price before you pay anything. The tour is confirmed with a deposit, and the balance is paid on arrival or as agreed."]
    ],
    gallery: ["taj", "amber", "fatehpurSikri"]
  },
  {
    slug: "taj-mahal-sunrise-with-elephant-conservation",
    title: "Taj Mahal sunrise tour with elephant conservation centre",
    cat: "same-day", catLabel: "Same day tour packages",
    route: "Delhi · Agra · Mathura", days: 1, nights: 0, durationLabel: "1 day", price: 12900,
    img: IMG.tajSunrise,
    summary: "Sunrise at the Taj Mahal, then an afternoon at the elephant conservation centre near Mathura, where rescued working elephants are rehabilitated.",
    facts: [["Duration", "Same day, about 15 hours"], ["Destinations", "Agra and the conservation centre near Mathura"],
            ["Transport", "Private AC car"], ["Tour type", "Private"], ["Guide", "Licensed guide in Agra"], ["Return", "Around 8 pm"]],
    highlights: ["First entry at the Taj Mahal, before the crowds reach the platform",
                 "Agra Fort after breakfast", "An afternoon with rescued elephants at a no-riding, no-performance sanctuary",
                 "Back in Delhi the same evening"],
    itinerary: [
      { time: "2:30 AM", title: "Pickup in Delhi",
        text: "Pickup in Delhi and the quiet drive to Agra." },
      { time: "6:00 AM", title: "Sunrise at the Taj Mahal",
        text: "Sunrise at the Taj Mahal with your guide, in the first group through the gate." },
      { time: "9:00 AM", title: "Breakfast, then Agra Fort",
        text: "Breakfast, then Agra Fort." },
      { time: "12:30 PM", title: "The elephant conservation centre",
        text: "Drive towards Mathura to the elephant conservation centre, with time to walk the enclosures and hear each animal's history." },
      { time: "4:00 PM", title: "The drive back to Delhi",
        text: "The drive back to Delhi, arriving around 8 pm." }
    ],
    includes: ["Private AC car and chauffeur", "Licensed guide in Agra", "Taj Mahal and Agra Fort tickets", "Conservation centre entry and donation", "Bottled water, tolls and taxes"],
    excludes: ["Meals", "Camera fees", "Tips", "Anything not listed under inclusions"],
    faqs: [
      ["Can we ride the elephants?", "No, and that is deliberate. The centre rehabilitates elephants rescued from riding and begging work; riding and performances are not part of the visit."],
      ["Is the centre suitable for children?", "Yes. It is an observation visit with keepers explaining each animal's history, and children generally take to it."],
      ["How long is the day?", "About fifteen hours door to door, starting at 2:30 am. It is a long one — the sunrise is what makes it worth it."],
      ["Can we do this tour on a Friday?", "No, the Taj Mahal is closed to visitors every Friday. Any other day of the week works."],
      ["What if it is foggy at sunrise?", "In December and January the Taj can sit in mist at dawn, and nobody can control that. It is still a quiet, beautiful hour, and the haze usually lifts by the time you reach Agra Fort."],
      ["Is breakfast included?", "Meals are not included, but after the Taj we stop at a good restaurant for breakfast, and vegetarian options are always on the menu. You order and pay for what you like."],
      ["What can we take into the Taj Mahal?", "Keep it light: phone, camera, water and a small bag. Food, tripods, drones and large bags are not allowed, and your guide will tell you what to leave in the car."],
      ["How should we prepare for a 2:30 am pickup?", "Sleep early, lay out warm layers, and bring a small pillow or shawl so you can doze on the drive to Agra. The roads are empty at that hour, so the journey is quiet and smooth."],
      ["Can we stay overnight in Agra instead of returning the same day?", "Yes. We can turn this into a two-day trip with a night in Agra, which makes the day far less tiring, and we will send you a revised itinerary and price."]
    ],
    gallery: ["tajSunrise", "agraFort", "mehtabBagh"]
  },
  {
    slug: "8-days-golden-triangle-with-varanasi",
    title: "8 days Golden Triangle tour with Varanasi",
    cat: "golden-triangle", catLabel: "Golden Triangle tour packages",
    route: "Delhi · Jaipur · Agra · Varanasi", days: 8, nights: 7, durationLabel: "8 days", price: 104000,
    img: IMG.varanasi,
    summary: "Delhi, Jaipur and a full day in Agra, then the Vande Bharat east to the Ganga — the evening aarti, a sunrise boat and Sarnath — and a flight home.",
    facts: [
      ["Duration", "8 days, 7 nights"],
      ["Destinations", "Delhi · Jaipur · Agra · Varanasi"],
      ["Transport", "Private AC car, Vande Bharat train to Varanasi, flight back to Delhi"],
      ["Accommodation", "7 nights with breakfast"],
      ["Tour type", "Private"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Ends", "Delhi"]
    ],
    highlights: [
      "Old and New Delhi with a rickshaw ride",
      "Amber Fort and the Jaipur city palaces",
      "A full day in Agra — Taj Mahal at sunrise, Agra Fort, the Baby Taj and Mehtab Bagh",
      "Vande Bharat Express from Agra to Varanasi",
      "Ganga aarti at Dashashwamedh Ghat and a sunrise boat on the river",
      "Kashi Vishwanath, Sarnath and Banaras Hindu University"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Our representative meets you and takes you to your hotel. Evening at leisure. Overnight in Delhi." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "A full day with your guide — Jama Masjid, a rickshaw ride through Chandni Chowk and the spice market, a photo stop outside the Red Fort, then Humayun's Tomb, India Gate, a drive past Parliament House, Qutub Minar and the Lotus Temple. Overnight in Delhi." },
      { time: "Day 3", title: "Delhi to Jaipur",
        text: "Breakfast and about four hours to Jaipur. Check in and rest, then the City Palace and Patrika Gate in the evening. Overnight in Jaipur." },
      { time: "Day 4", title: "Jaipur, then on to Agra",
        text: "Amber Fort, a photo stop at Jal Mahal, the Hawa Mahal and the Jantar Mantar, then about four hours to Agra. Overnight in Agra." },
      { time: "Day 5", title: "A full day in Agra",
        text: "The Taj Mahal at sunrise, back for breakfast, then Agra Fort, Itimad-ud-Daulah — the Baby Taj — and sunset from Mehtab Bagh across the river. Overnight in Agra." },
      { time: "Day 6", title: "Vande Bharat to Varanasi, the evening aarti",
        text: "An early transfer to the station for the 6 am Vande Bharat Express, arriving in Varanasi around 1:30 pm. Check in, then the Ganga aarti on the river bank in the evening. Overnight in Varanasi." },
      { time: "Day 7", title: "Varanasi and Sarnath",
        text: "A boat along the ghats before sunrise, then Kashi Vishwanath Temple, Sarnath — where the Buddha first taught — the Durga temple, Banaras Hindu University and the old markets. Overnight in Varanasi." },
      { time: "Day 8", title: "Fly back to Delhi",
        text: "Breakfast and transfer to Varanasi airport for the flight to Delhi. Timings can move around your onward flight." }
    ],
    includes: [
      "Private AC car in Delhi, Jaipur, Agra and Varanasi",
      "Agra to Varanasi train, Vande Bharat chair car",
      "Varanasi to Delhi flight",
      "Licensed guides in each city",
      "7 nights hotel with breakfast",
      "Rickshaw ride in Old Delhi",
      "Boat ride in Varanasi",
      "All monument tickets",
      "Bottled water, tolls, parking and taxes"
    ],
    excludes: ["Lunch and dinner", "Camera fees", "Tips", "Anything not listed under inclusions"],
    faqs: [
      ["Is the Ganga Aarti included in the package?", "Yes. You will watch the evening Ganga Aarti at Dashashwamedh Ghat as part of your Varanasi sightseeing, and an early morning boat ride on the Ganges is included as well."],
      ["Is hotel accommodation included?", "Yes, 7 nights across Delhi, Jaipur, Agra and Varanasi in handpicked 3, 4 or 5-star hotels of your choice. If you would rather book your own rooms, we can also quote the tour without hotels."],
      ["How many days do I need for the Golden Triangle and Varanasi?", "Eight days works well and gives each city enough time without rushing. If you prefer a gentler pace, we can stretch it to around 10 days with a few rest days."],
      ["What does the cost depend on?", "The price on the page is per person for two people sharing, and it depends on group size, car and hotel category, as well as the class of train travel you choose. We confirm a fixed quote with you before you pay anything."],
      ["What time does the Varanasi morning boat ride happen?", "The boat sets off early, usually before sunrise, so you can watch the ghats wake up as the sun rises over the river. The ride is included in your tour."],
      ["Is Sarnath included in the Varanasi sightseeing?", "Yes. Sarnath, a short drive from the city and one of the most important Buddhist sites in the world, is part of your Varanasi sightseeing day."],
      ["Which days of the week affect the plan?", "The Taj Mahal is closed on Fridays and the Lotus Temple on Mondays, while the Red Fort is a photo stop from outside anyway. We arrange your dates so each sight falls on an open day."],
      ["How much luggage can we bring on the train and flight?", "The Vande Bharat chair car has overhead racks, so medium suitcases work better than very large ones. Domestic economy flights usually allow 15 kg checked baggage, and any excess is paid at the airport."],
      ["Can we add an extra night anywhere?", "Yes. Many guests add a night in Varanasi or Jaipur for a slower pace, and we will send you a revised written itinerary and price before you confirm."]
    ],
    gallery: ["gangaAarti", "tajSunrise", "amber"]
  },
  {
    slug: "varanasi-2-days-spiritual-tour",
    title: "2 days Varanasi spiritual tour",
    cat: "varanasi", catLabel: "Varanasi tour packages",
    route: "Varanasi", days: 2, nights: 1, durationLabel: "2 days", price: 16500,
    img: IMG.gangaAarti,
    summary: "Two days on the Ganga — the great temples and the old lanes, the evening aarti, a boat at first light and the silk weavers of Banaras.",
    facts: [
      ["Duration", "2 days, 1 night"],
      ["Destinations", "Varanasi"],
      ["Transport", "Private AC car plus boats"],
      ["Tour type", "Private"],
      ["Guide", "Licensed Varanasi guide"],
      ["Starts", "Your Varanasi hotel, 9 am"]
    ],
    highlights: [
      "Kashi Vishwanath, Annapurna, Durga and Tulsi Manas temples",
      "Banaras Hindu University and the New Vishwanath temple",
      "Evening Ganga aarti at Dashashwamedh Ghat",
      "Sunrise boat past Dashashwamedh, Assi and Manikarnika ghats",
      "Sankat Mochan temple and a Banarasi silk weaving centre"
    ],
    itinerary: [
      { time: "Day 1 · 9:00 AM", title: "The temples of Varanasi",
        text: "Your driver and guide meet you at the hotel. Kashi Vishwanath, the Annapurna and Durga temples, Tulsi Manas temple, Banaras Hindu University with its New Vishwanath (Birla) temple, and the Bharat Mata temple, with time in the lanes and markets of the old city." },
      { time: "Day 1 · 5:30 PM", title: "Ganga aarti",
        text: "The evening aarti at Dashashwamedh Ghat, watched from the steps or from a boat on the river. Back to the hotel." },
      { time: "Day 2 · 5:30 AM", title: "Sunrise on the Ganga",
        text: "A boat past Dashashwamedh, Assi and Manikarnika ghats as the morning rituals begin. Back for breakfast." },
      { time: "Day 2 · 9:30 AM", title: "Sankat Mochan and the silk weavers",
        text: "The Sankat Mochan Hanuman temple, an optional visit to Ramnagar Fort, a Banarasi silk weaving centre and the handicraft markets." },
      { time: "Day 2 · 3:00 PM", title: "Drop-off",
        text: "Back to your hotel, or to the airport or station for your onward journey." }
    ],
    includes: ["Private AC car", "Licensed Varanasi guide", "Two private boat rides", "One night hotel with breakfast", "All entry tickets", "Taxes"],
    excludes: ["Flights or trains to Varanasi", "Meals other than breakfast", "Camera fees", "Tips"],
    faqs: [
      ["How early is the sunrise boat?", "On the water by 5:30 am in summer, closer to 6 in winter. It is the best hour of the day here."],
      ["Is there a dress code?", "Modest clothing, and shoes come off at the temples. The lanes are uneven, so wear something you can walk in."],
      ["Can we photograph the cremation ghats?", "No. Your guide will be direct about this. Everywhere else is fine."],
      ["Should we watch the aarti from the steps or from a boat?", "Either works, and the choice is yours. The boat gives you a calm view away from the crowds, while the steps put you right in the energy of the ceremony."],
      ["Can we take phones into Kashi Vishwanath Temple?", "No. Phones, bags and cameras go into lockers outside, and your guide will help you with them before you go in."],
      ["Can we stay close to the ghats?", "Yes, if you choose a riverside hotel, though most are reached on foot through narrow lanes the car cannot enter. A city hotel is easier for luggage and access, and we will suggest what suits you."],
      ["Can you meet us at the airport or station?", "Yes. Getting to Varanasi is not included, but we can add an arrival transfer if you send us your flight or train details, and on day two we drop you at the airport or station."],
      ["Is vegetarian food easy to find?", "Very. The old city around the temples is largely vegetarian, and your guide can point you to good places for kachori, chaat and a proper thali."],
      ["When is the best time to visit Varanasi?", "October to March is the most comfortable, with mild days and cool mornings on the river. In the monsoon the Ganga can rise high enough that boats are suspended for safety, so we plan around that if needed."]
    ],
    gallery: ["varanasi", "gangaAarti", "craftsShop"]
  },
  {
    slug: "8-days-golden-triangle-with-amritsar",
    title: "8 days Golden Triangle tour with Amritsar",
    cat: "golden-triangle", catLabel: "Golden Triangle tour packages",
    route: "Delhi · Agra · Jaipur · Amritsar", days: 8, nights: 7, durationLabel: "8 days", price: 99500,
    img: IMG.amritsar,
    summary: "The classic route plus two days in Amritsar — a flight from Jaipur, the Wagah border ceremony that evening, then the Golden Temple and Jallianwala Bagh.",
    facts: [
      ["Duration", "8 days, 7 nights"],
      ["Destinations", "Delhi · Agra · Jaipur · Amritsar"],
      ["Transport", "Private AC car, flight Jaipur to Amritsar"],
      ["Accommodation", "7 nights with breakfast"],
      ["Tour type", "Private"],
      ["Pickup", "Hotel or airport in Delhi NCR"],
      ["Ends", "Amritsar airport"]
    ],
    highlights: [
      "Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri",
      "Amber Fort and the Jaipur city palaces",
      "Flight from Jaipur straight to Amritsar",
      "The flag-lowering ceremony at the Wagah border",
      "The Golden Temple, Jallianwala Bagh and Durgiana Temple"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Our representative meets you and takes you to your hotel. Free evening. Overnight in Delhi." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "Pickup at 9 am — Jama Masjid, a rickshaw ride through Chandni Chowk and the spice market, a photo stop outside the Red Fort, then Humayun's Tomb, India Gate, a drive past Parliament House, Qutub Minar and the Lotus Temple. Overnight in Delhi." },
      { time: "Day 3", title: "To Agra — the Baby Taj and Mehtab Bagh",
        text: "Checkout at 10 am and about three hours to Agra. Itimad-ud-Daulah, then sunset at Mehtab Bagh. Overnight in Agra." },
      { time: "Day 4", title: "Sunrise Taj Mahal and the road to Jaipur",
        text: "The Taj Mahal at sunrise, breakfast and checkout, Agra Fort, then about four hours to Jaipur with a stop at Fatehpur Sikri. Overnight in Jaipur." },
      { time: "Day 5", title: "Jaipur city tour",
        text: "Amber Fort, a photo stop at Jal Mahal, the Hawa Mahal, the City Palace, the Jantar Mantar and Patrika Gate. Overnight in Jaipur." },
      { time: "Day 6", title: "Fly to Amritsar, Wagah in the evening",
        text: "Transfer to Jaipur airport for the flight to Amritsar. You are met and taken to your hotel, then out to the Wagah border for the evening retreat ceremony. Overnight in Amritsar." },
      { time: "Day 7", title: "The Golden Temple and old Amritsar",
        text: "The Golden Temple and its langar kitchen, Jallianwala Bagh, the Durgiana Temple and the Maharaja Ranjit Singh Museum, finishing around 3 pm. Overnight in Amritsar." },
      { time: "Day 8", title: "Departure from Amritsar",
        text: "Breakfast, checkout and drop-off at Amritsar airport in time for your flight." }
    ],
    includes: [
      "Private AC car throughout",
      "Jaipur to Amritsar flight",
      "Licensed guides in each city",
      "7 nights hotel with breakfast",
      "Rickshaw ride in Old Delhi",
      "All monument tickets",
      "Wagah border transfers",
      "Tolls, parking and taxes"
    ],
    excludes: ["Lunch and dinner", "Camera fees", "Tips", "Anything not listed under inclusions"],
    faqs: [
      ["Is this Golden Triangle with Amritsar a private tour?", "Yes, it is completely private: only your group travels, with your own AC car, a professional driver and licensed English-speaking local guides."],
      ["Are monument entrance fees included?", "Yes. All monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Is hotel accommodation included in the tour?", "Yes, 7 nights with breakfast and taxes in handpicked 3, 4 or 5-star hotels of your choice. A without-hotel option is also available."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Can this Delhi Agra Jaipur Amritsar tour be customized?", "Yes. We can change the order of cities, add nights or switch hotels to suit your plans, keeping in mind that the Taj Mahal is closed on Fridays when we schedule your Agra day."],
      ["What should we wear at the Golden Temple?", "Cover your head with a scarf or cloth, remove your shoes and socks, and wash your feet at the entrance. Modest clothing is best, and headscarves are available at the temple if you forget."],
      ["How does the Wagah border ceremony work?", "The ceremony is held just before sunset, and we leave Amritsar early so you can find a good seat, as seating is first come, first served. Carry your passport and leave bags in the car, as they are not allowed inside."],
      ["Can we eat at the langar in the Golden Temple?", "Yes. The langar serves a free vegetarian meal to everyone, all day, and sitting on the floor to eat with thousands of others is one of the most moving parts of the visit."],
      ["How much luggage can we take on the flight to Amritsar?", "Domestic economy flights usually allow 15 kg of checked baggage plus a small cabin bag. Any excess is paid at the airport, so pack light or tell us in advance."]
    ],
    gallery: ["amritsar", "tajSunrise", "hawaMahal"]
  },
  {
    slug: "3-days-ranthambore-safari-tour",
    title: "3 days Ranthambore tiger safari tour",
    cat: "rajasthan", catLabel: "Rajasthan tour packages",
    route: "Ranthambore National Park", days: 3, nights: 2, durationLabel: "3 days", price: 32500,
    img: IMG.ranthambore,
    summary: "Four safaris across two full days in Ranthambore, with a resort beside the park and the tenth-century fort inside it.",
    facts: [["Duration", "3 days, 2 nights"], ["Destination", "Ranthambore National Park"], ["Safaris", "Four, morning and afternoon"],
            ["Vehicle", "Shared Gypsy, private on request"], ["Accommodation", "2 nights with all meals"],
            ["Tour type", "Private"], ["Nearest station", "Sawai Madhopur"]],
    highlights: ["Four safaris, which is where the odds of a tiger sighting become reasonable",
                 "Ranthambore Fort inside the park, a thousand years old and open to visitors",
                 "Padam Talao and the Jogi Mahal lakeside", "Resort stay with breakfast, lunch and dinner included",
                 "Easily added between Agra and Jaipur"],
    itinerary: [
      { time: "Day 1", title: "Arrival and the first safari",
        text: "Arrive at Sawai Madhopur, check in and relax. Afternoon safari into the park." },
      { time: "Day 2", title: "Morning and afternoon safaris",
        text: "Morning safari at first light, breakfast and rest, then a second safari in the afternoon." },
      { time: "Day 3", title: "A final safari, then departure",
        text: "A final morning safari, breakfast, and departure — or on towards Jaipur if this sits inside a longer route." }
    ],
    includes: ["2 nights resort accommodation with all meals", "Four safaris by shared Gypsy", "Park entry and permits",
               "Private AC car transfers", "Bottled water", "Taxes"],
    excludes: ["Private Gypsy upgrade", "Camera fees charged by the park", "Tips", "Travel to and from Sawai Madhopur unless added"],
    faqs: [
      ["How likely is a tiger sighting?", "With four safaris, reasonable — but it is a wild animal in 1,300 square kilometres and nobody can promise it."],
      ["Which months are best?", "October to April. Visibility improves through the dry months as animals come to the water."],
      ["Can children go on safari?", "Yes. The Gypsy is open and the drives are two to three hours, which most children manage well."],
      ["Is the park open all year?", "No. The core safari zones close for the monsoon, usually from July to the end of September. Outside that, safaris run in the morning and afternoon."],
      ["What are the safari timings?", "The morning safari starts around sunrise and the afternoon safari a few hours before sunset, each lasting about three hours. Exact times shift with the season, and we confirm them when you book."],
      ["Can we choose the safari zone or vehicle?", "Zones are allotted by the forest department, so nobody can promise a specific one. Safaris are by shared Gypsy, and a private Gypsy can be arranged on request at extra cost."],
      ["What should we wear on safari?", "Earthy colours like green, khaki and brown, and layers you can peel off. Winter mornings in an open Gypsy are genuinely cold, so bring a warm jacket, cap and gloves, and sunscreen for the afternoons."],
      ["Do we need ID for the safari?", "Yes. Permits are issued in each guest's name with an ID number, so carry the same passport or ID you send us when booking."],
      ["How do we get to Ranthambore?", "Sawai Madhopur is well connected by train from Delhi and Jaipur, and we meet you there. Travel to and from Sawai Madhopur is not included, but we can add a private car from Jaipur or Delhi."]
    ],
    gallery: ["ranthambore", "chittorgarh", "amber"]
  },
  {
    slug: "7-days-kerala-backwaters-tour",
    title: "7 days Kerala backwaters and hills tour",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Munnar · Thekkady · Alleppey", days: 7, nights: 6, durationLabel: "7 days", price: 78500,
    img: IMG.kerala,
    summary: "Kerala at its own pace — colonial Kochi, tea estates at Munnar, spice hills at Thekkady and a night on a houseboat in the backwaters.",
    facts: [
      ["Duration", "7 days, 6 nights"],
      ["Destinations", "Kochi · Munnar · Thekkady · Alleppey · Kumarakom"],
      ["Transport", "Private AC car"],
      ["Accommodation", "5 nights hotel, 1 night houseboat"],
      ["Tour type", "Private"],
      ["Starts and ends", "Kochi"],
      ["Best season", "October to March"]
    ],
    highlights: [
      "Fort Kochi, Jew Town and a Kerala cooking class with dinner",
      "Two nights in Munnar — Eravikulam, Top Station and the tea estates",
      "A boat on Periyar Lake and a Kathakali show in Thekkady",
      "A night on a private kettuvallam houseboat",
      "Kumarakom bird sanctuary and a sunset cruise on Vembanad Lake"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Kochi",
        text: "Arrival and transfer to your hotel. The Chinese fishing nets, St Francis Church, Mattancherry and the Dutch Palace, the Jewish synagogue, Jew Town and the spice market, then a cooking class with dinner. Overnight in Kochi." },
      { time: "Day 2", title: "Kochi to Munnar",
        text: "About 133 km and five hours into the hills. Check in, then the tea and coffee gardens and the shops for tea, coffee, cashews and chocolate. Overnight in Munnar." },
      { time: "Day 3", title: "Munnar",
        text: "The Tata Tea Museum, the views of Anamudi peak, Mattupetty Dam, Eravikulam National Park for the Nilgiri tahr, and Top Station. Overnight in Munnar." },
      { time: "Day 4", title: "Munnar to Thekkady",
        text: "About 94 km and four hours to Thekkady. A boat on Periyar Lake through the tiger reserve and a Kathakali performance in the evening; a spice plantation, trekking or bamboo rafting if you want more. Overnight in Thekkady." },
      { time: "Day 5", title: "Onto the houseboat at Alleppey",
        text: "About 140 km to Alleppey and aboard a traditional kettuvallam for an afternoon and night on the canals, with meals cooked on board." },
      { time: "Day 6", title: "Kumarakom",
        text: "Breakfast on board, then 45 minutes to Kumarakom on Vembanad Lake. The bird sanctuary and a sunset cruise. Overnight in Kumarakom." },
      { time: "Day 7", title: "Departure from Kochi",
        text: "Transfer to Kochi airport or railway station for your onward journey." }
    ],
    includes: [
      "Private AC car for the whole route",
      "5 nights hotel with breakfast",
      "1 night private houseboat with all meals",
      "Cooking class with dinner in Kochi",
      "Kathakali tickets",
      "Periyar boat ride",
      "Kumarakom sunset cruise",
      "Local guides in Kochi and Thekkady",
      "Tolls, parking and taxes"
    ],
    excludes: ["Flights to and from Kochi", "Lunch and dinner outside the houseboat", "Camera fees", "Tips"],
    faqs: [
      ["When is Eravikulam closed?", "Every year from 1 February to around the end of March, for the Nilgiri tahr calving season. We swap in other Munnar viewpoints then."],
      ["When is the bird sanctuary at its best?", "November to February, when the migrants are in."],
      ["Is the monsoon a bad time?", "June to September is green and quiet, with rain most afternoons. It works if you do not mind getting wet."],
      ["Is the houseboat private?", "Yes. The kettuvallam is yours alone, with a crew and a cook on board, and all meals on the houseboat night are included."],
      ["What is the food like, and can you cater to dietary needs?", "Kerala food is rich in coconut, rice and fresh fish, with plenty of vegetarian dishes. Tell us about any diet or allergy and we will pass it on to the houseboat crew and the cooking class."],
      ["Are the roads to Munnar and Thekkady winding?", "Yes, the hill roads have plenty of bends. If you are prone to motion sickness, sit in front, take something beforehand and ask your driver for stops whenever you need them."],
      ["What should we pack?", "Light cotton for Kochi and the backwaters, plus a sweater for Munnar's cool evenings. Comfortable walking shoes, an umbrella and insect repellent are worth packing too."],
      ["Can we add a few days at the beach?", "Yes. Many guests add two or three nights at a beach after Kumarakom, and we will send you a revised itinerary and price before you confirm."],
      ["How do booking and payment work?", "We send you a written itinerary and a fixed price before you pay anything. The tour is confirmed with a deposit, and the balance is paid on arrival or as agreed."]
    ],
    gallery: ["kochiNets", "munnarTea", "kerala"]
  },
  {
    slug: "10-days-south-india-temples-and-backwaters",
    title: "10 days South India temples and backwaters tour",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Chennai · Mahabalipuram · Thanjavur · Madurai · Kerala", days: 10, nights: 9, durationLabel: "10 days", price: 118000,
    img: IMG.maduraiTemple,
    summary: "Dravidian temple towns down the Tamil coast, then across to Kerala for the hills and the backwaters — the south at full length.",
    facts: [
      ["Duration", "10 days, 9 nights"],
      ["Destinations", "Chennai · Kanchipuram · Mahabalipuram · Thanjavur · Trichy · Madurai · Munnar · Periyar · Alleppey · Kochi"],
      ["Transport", "Private AC car"],
      ["Accommodation", "8 nights hotel, 1 night houseboat"],
      ["Tour type", "Private"],
      ["Starts", "Chennai"],
      ["Ends", "Kochi"]
    ],
    highlights: [
      "Kanchipuram's temples and the shore temples of Mahabalipuram",
      "Brihadeeswarar Temple at Thanjavur",
      "Srirangam and the Rock Fort at Trichy",
      "Meenakshi Temple at Madurai and its evening rituals",
      "Munnar's tea estates and a boat on Lake Periyar",
      "A houseboat night and a Kathakali show in Kochi"
    ],
    itinerary: [
      { time: "Day 1", title: "Chennai",
        text: "Met on arrival and taken to your hotel. A city tour — Government House, San Thome Basilica, the lighthouse and Marina Beach. Overnight in Chennai." },
      { time: "Day 2", title: "Kanchipuram and Mahabalipuram",
        text: "About four hours via Kanchipuram for the Ekambaranathar and Kailasanathar temples, then on to Mahabalipuram. Overnight in Mahabalipuram." },
      { time: "Day 3", title: "Mahabalipuram to Thanjavur",
        text: "The Mahishasura Mardini cave, the Shore Temple and Krishna Mandapam, then about six hours to Thanjavur for the Brihadeeswarar Temple. Overnight in Thanjavur." },
      { time: "Day 4", title: "Trichy and on to Madurai",
        text: "Via Trichy for the Rock Fort and the Srirangam temple, then on to Madurai for the Meenakshi Sundareswarar Temple. Overnight in Madurai." },
      { time: "Day 5", title: "Madurai",
        text: "The Thirumalai Nayak Palace and the Meenakshi Amman Temple, returning in the evening for the night rituals. Overnight in Madurai." },
      { time: "Day 6", title: "Madurai to Munnar",
        text: "About five hours up into the hills. The tea estates, the Tea Museum (closed Mondays) and a working tea factory. Overnight in Munnar." },
      { time: "Day 7", title: "Munnar to Periyar",
        text: "About four hours via the Idukki dam, then a boat cruise on Lake Periyar looking for elephants and deer. Overnight in Periyar." },
      { time: "Day 8", title: "Onto the houseboat",
        text: "About three hours to the backwaters and aboard a houseboat cruising from Kumarakom to Alleppey, with all meals on board." },
      { time: "Day 9", title: "Alleppey to Kochi",
        text: "An hour to Kochi. A live Kathakali performance in the evening. Overnight in Kochi." },
      { time: "Day 10", title: "Kochi and departure",
        text: "The Jewish synagogue, Jew Town (closed Saturdays) and the spice market, then the airport." }
    ],
    includes: [
      "Private AC car for the whole route",
      "8 nights hotel with breakfast",
      "1 night houseboat with all meals",
      "Licensed guides at each temple town",
      "All monument and temple tickets where charged",
      "Lake Periyar boat cruise",
      "Kathakali performance in Kochi",
      "Tolls, parking and taxes"
    ],
    excludes: ["Flights into Chennai and out of Kochi", "Lunch and dinner outside the houseboat", "Camera fees at temples", "Tips"],
    faqs: [
      ["How many days does this tour cover?", "The tour runs for 10 days and 9 nights, starting in Chennai and ending in Cochin. It combines the great temple towns of Tamil Nadu with Kerala's hill stations and backwaters."],
      ["What is the best time to book?", "We recommend travelling between October and March, when Tamil Nadu and Kerala are cooler and drier. That makes temple visits, backwater cruises and wildlife viewing far more comfortable."],
      ["Is a houseboat stay included?", "Yes. You cruise from Kumarakom to Alleppey on a traditional rice-boat houseboat, with meals freshly cooked on board."],
      ["Can the itinerary be customised?", "Yes. We can change the hotel category, add nights or slow down the pace; just share your dates and preferences and we will tailor the plan."],
      ["Is this tour suitable for families with children?", "Yes. The schedule is relaxed, and boat rides and wildlife spotting are fun for children and adults alike, with a private AC car making the longer drives comfortable."],
      ["What wildlife can I see in Periyar?", "Periyar is home to elephants, sambar deer, wild boar and several kinds of monkeys, and tigers or leopards are occasionally spotted. A boat cruise on Lake Periyar gives you the best chance of seeing animals at the water's edge."],
      ["Do I need a visa?", "Most travellers from the US, UK, Canada, UAE and Mexico need an Indian e-Visa before arrival. Please check the latest rules on the official Government of India visa portal before booking your flights."],
      ["What should I pack?", "Pack light cotton clothing, comfortable shoes and a warm layer for cool Munnar evenings. For temples in Tamil Nadu, wear modest clothing that covers shoulders and knees, and be ready to remove your shoes."],
      ["Are meals included?", "Breakfast is included daily at all hotels, and all meals are included during the houseboat stay. Other lunches and dinners are left open so you can try local restaurants, and your guides are happy to recommend some."],
      ["How do I book?", "Send us an enquiry with your dates and we will send a written itinerary and fixed price before any payment is made. Your booking is then confirmed with a deposit, with the balance due on arrival or as agreed."]
    ],
    gallery: ["maduraiTemple", "munnarTea", "kerala"]
  },
  /* ---- Added: routes Tajview did not yet sell (short tours) ---- */
  {
    slug: "taj-mahal-sunrise-and-old-delhi-tour",
    title: "Taj Mahal sunrise and Old Delhi tour from Delhi",
    cat: "taj-mahal", catLabel: "Taj Mahal tour packages",
    route: "Delhi · Agra · Old Delhi", days: 1, nights: 0, durationLabel: "1 day", price: 10900,
    img: IMG.tajSunrise,
    summary: "Two cities in one long day: the Taj Mahal in the first light, Agra Fort after breakfast, and the lanes of Old Delhi on the way home.",
    facts: [["Duration", "About 16 hours"], ["Destinations", "Agra · Old Delhi"], ["Transport", "Private AC car"],
            ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi, Noida or Gurgaon"], ["Return", "Same evening, around 7 pm"]],
    highlights: ["Inside the Taj Mahal as the sun comes up", "Agra Fort with your guide after breakfast",
                 "A cycle-rickshaw through Chandni Chowk", "Jama Masjid and the spice market on the way back",
                 "One car and one driver for the whole day"],
    itinerary: [
      { time: "3:00 AM", title: "Early pickup in Delhi",
        text: "Your driver collects you from your hotel or the airport while the city is still asleep, and the expressway gets you to Agra in about three hours." },
      { time: "6:00 AM", title: "The Taj Mahal at sunrise",
        text: "Meet your guide at the gate and go in with the first visitors of the day, when the marble changes colour and the gardens are quiet." },
      { time: "9:00 AM", title: "Breakfast, then Agra Fort",
        text: "Breakfast at a restaurant or a five-star hotel in Agra, then a guided walk through Agra Fort and its river terraces facing the Taj." },
      { time: "12:00 PM", title: "Back towards Delhi",
        text: "Leave Agra around midday and drive back to Delhi on the expressway." },
      { time: "3:30 PM", title: "Old Delhi on the return",
        text: "Jama Masjid, a cycle-rickshaw through Chandni Chowk, the Khari Baoli spice market, and the Red Fort walls from outside." },
      { time: "7:00 PM", title: "Drop at your hotel or the airport",
        text: "Back at your Delhi hotel, or at the airport if you are flying out that night." }
    ],
    includes: ["Private AC car and driver for the day", "Licensed guide in Agra and Old Delhi", "Cycle-rickshaw ride in Chandni Chowk",
               "Bottled water", "Tolls, parking, driver allowance and taxes"],
    excludes: ["Monument tickets (can be added when you book)", "Breakfast and lunch (five-star breakfast can be added)", "Camera fees", "Tips"],
    faqs: [
      ["Is this a private tour?", "Yes, it is fully private. You have your own AC car, driver and licensed English-speaking guide all day, with no other travellers, so you decide the pace and the stops."],
      ["How early is the pickup from Delhi?", "Pickup is usually between 2:30 and 3:30 am, depending on where your hotel is. That leaves enough time to reach Agra before the Taj Mahal opens at sunrise, with a cushion for traffic."],
      ["Is the Taj Mahal open for sunrise visits?", "Yes, it opens shortly before sunrise every day except Friday, when it is closed. We plan your tour date around this automatically."],
      ["Is Old Delhi sightseeing included on the return journey?", "Yes. On the way back you get a cycle-rickshaw ride through Chandni Chowk, a visit to Jama Masjid and time in the nearby spice market, along with a view of the Red Fort area, before drop-off."],
      ["Are entrance tickets included?", "No. Monument entry tickets are paid at each site, and your guide buys them with you so you do not queue twice. Current fees are in our Taj Mahal ticket price guide."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["What should I wear?", "Comfortable clothes and walking shoes, since you will be on your feet for several hours. Modest dress covering shoulders and knees is best at both the Taj Mahal and Jama Masjid."],
      ["Is the tour wheelchair accessible?", "Most of the Taj Mahal is accessible, but Old Delhi's narrow, crowded lanes are much harder going. Let us know your needs in advance and we will arrange extra support or adjust the route."],
      ["Can I skip the Old Delhi portion if I'm tired?", "Of course. Because the tour is private, just tell your guide and the Old Delhi stop can be shortened or skipped at no penalty."]
    ],
    gallery: ["tajSunrise", "agraFort", "redFort"]
  },
  {
    slug: "varanasi-day-tour",
    title: "Varanasi full day tour",
    cat: "varanasi", catLabel: "Varanasi tour packages",
    route: "Varanasi ghats · Temples · BHU", days: 1, nights: 0, durationLabel: "1 day", price: 5900,
    img: IMG.varanasi,
    summary: "One day on the Ganga from dawn to the evening aarti — two boat rides, the old temples, the university and time for the silk shops.",
    facts: [["Duration", "About 14 hours"], ["Destinations", "Varanasi"], ["Transport", "Private AC car plus boats"],
            ["Tour type", "Private"], ["Guide", "Licensed Varanasi guide"], ["Pickup", "Your hotel in Varanasi"]],
    highlights: ["Sunrise boat past Assi, Dashashwamedh, Harishchandra and Manikarnika ghats",
                 "Kashi Vishwanath, Annapurna, Durga and Tulsi Manas temples",
                 "Banaras Hindu University and the Birla (New Vishwanath) temple",
                 "Bharat Mata temple and its marble relief map of India",
                 "The evening Ganga aarti watched from a boat"],
    itinerary: [
      { time: "5:00 AM", title: "Pickup and down to the river",
        text: "Your guide meets you at the hotel and walks you down to the ghats before the sun is up." },
      { time: "5:30 AM", title: "Sunrise boat along the ghats",
        text: "A rowing boat from Assi to Manikarnika as pilgrims bathe and the morning prayers begin." },
      { time: "7:30 AM", title: "Breakfast at the hotel",
        text: "Back to the hotel for breakfast and an hour's rest." },
      { time: "9:30 AM", title: "The temples, BHU and the old city",
        text: "Kashi Vishwanath corridor, Annapurna, Durga and Tulsi Manas temples, the Banaras Hindu University campus and its Birla temple, Bharat Mata temple, then the lanes and markets of the old city." },
      { time: "1:30 PM", title: "Lunch and free time",
        text: "Lunch at a place your guide recommends, then free time for Banarasi silk, handicrafts or a rest." },
      { time: "5:30 PM", title: "The Ganga aarti from the water",
        text: "A boat from Dashashwamedh Ghat to watch the evening aarti from the river, away from the crush on the steps." },
      { time: "7:30 PM", title: "Back to your hotel",
        text: "Drop at your hotel after the ceremony." }
    ],
    includes: ["Private AC car and driver", "Licensed English-speaking guide", "Sunrise and evening boat rides", "Entry tickets where charged",
               "Bottled water", "Tolls, parking and taxes"],
    excludes: ["Hotel stay", "Meals", "Shopping", "Tips"],
    faqs: [
      ["Can we photograph the cremation ghats?", "No. Manikarnika is seen from the boat, without cameras. Your guide will say when."],
      ["Are phones allowed inside Kashi Vishwanath?", "No. Phones, bags and cameras are left in lockers outside the temple. Your guide will help."],
      ["Is it a long day?", "It is, with a three-hour break in the middle. Anyone who wants to skip a part can do so."],
      ["Do we need to book our own hotel?", "Yes, a hotel stay is not part of this tour. We pick you up from wherever you stay in Varanasi, and we are happy to suggest options if you have not booked yet."],
      ["Is Sarnath included?", "No, this day stays in Varanasi itself. If you would like to see Sarnath, where the Buddha first taught, we can add it or swap it in for part of the afternoon."],
      ["What should we wear?", "Modest clothing that covers shoulders and knees, and shoes that slip off easily for the temples. Winter mornings on the river are cold, so bring a warm layer for the sunrise boat."],
      ["Is this tour suitable for older travellers?", "Yes, with some care. The ghat steps are steep and the old lanes uneven, so your guide sets an easy pace, and anyone can rest at the hotel during part of the day."],
      ["What is the best season for this tour?", "October to March is the most comfortable. In the peak monsoon the river can rise enough that boats are suspended, and winter dawns can be foggy, so we keep the plan flexible."],
      ["Is vegetarian food easy to find?", "Very. Much of old Varanasi is vegetarian, and your guide will recommend a good place for lunch, which you order and pay for yourself."]
    ],
    gallery: ["gangaAarti", "varanasi", "craftsShop"]
  },
  {
    slug: "3-days-varanasi-tour-from-delhi",
    title: "3 days Varanasi tour from Delhi by flight",
    cat: "varanasi", catLabel: "Varanasi tour packages",
    route: "Delhi · Varanasi · Delhi", days: 3, nights: 2, durationLabel: "3 days", price: 34500,
    img: IMG.gangaAarti,
    summary: "Fly from Delhi on the first morning, two nights on the Ganga with both aartis and a sunrise boat, and fly back in time for dinner.",
    facts: [["Duration", "3 days, 2 nights"], ["Destinations", "Varanasi"], ["Transport", "Domestic flights plus private AC car"],
            ["Accommodation", "2 nights in Varanasi"], ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Return", "Delhi hotel or airport"]],
    highlights: ["Return flights Delhi to Varanasi included", "Evening aarti at Dashashwamedh Ghat on the day you land",
                 "Sunrise boat along the ghats", "Kashi Vishwanath and the temples of the old city",
                 "A visit to a Banarasi silk weaving workshop"],
    itinerary: [
      { time: "Day 1", title: "Fly to Varanasi, the evening aarti",
        text: "Pickup from your Delhi hotel and transfer to the airport for the flight to Varanasi. Your driver meets you on arrival. Check in, then a boat on the Ganga ending at Dashashwamedh Ghat for the evening aarti." },
      { time: "Day 2", title: "Sunrise on the river and the old city",
        text: "A boat at dawn along the ghats, then breakfast. The rest of the day covers Kashi Vishwanath, Annapurna and Durga temples, Tulsi Manas temple, the BHU campus and its Birla temple, Bharat Mata temple, the old lanes and a silk weaving workshop." },
      { time: "Day 3", title: "Fly back to Delhi",
        text: "A free morning, then the transfer to Varanasi airport for the flight to Delhi. You are met on landing and dropped at your hotel, or at the international terminal if you are flying on." }
    ],
    includes: ["Return economy flights Delhi to Varanasi", "Airport transfers in Delhi and Varanasi", "Private AC car and driver in Varanasi",
               "Licensed guide in Varanasi", "Two boat rides", "2 nights hotel with breakfast and taxes", "Entry tickets where charged", "Bottled water, tolls and parking"],
    excludes: ["Lunch and dinner", "Excess baggage on flights", "Shopping", "Tips"],
    faqs: [
      ["Can we add Sarnath?", "Yes, it fits into the morning of day 3 if your flight is after 2 pm."],
      ["Which hotel do we stay in?", "A riverside or city hotel of the category you choose. We send the name with the quotation."],
      ["Is it possible by train instead?", "Yes, on the Vande Bharat Express. It saves money but adds a day of travel."],
      ["What time do we leave Delhi on day one?", "We pick you up about three hours before your morning flight, so the exact time depends on the flight we book. We confirm it with your itinerary."],
      ["How much luggage can we take on the flights?", "Economy fares usually allow 15 kg of checked baggage and a small cabin bag. Excess baggage is not included and is paid at the airport, so pack light for the short trip."],
      ["Can we take phones into Kashi Vishwanath Temple?", "No. Phones, bags and cameras go into lockers outside, and your guide will help you with them before you go in."],
      ["Can winter fog affect the flights?", "In December and January, morning fog sometimes delays flights in north India. We choose flight times with some margin and keep the Varanasi plan flexible if anything moves."],
      ["Can we connect from an international flight?", "Yes. We can collect you at Delhi airport on arrival and drop you at the international terminal on day three. Leave a few hours between flights to be safe."],
      ["How do booking and payment work?", "We send you a written itinerary and a fixed price before you pay anything. The tour is confirmed with a deposit, and the balance is paid on arrival or as agreed."]
    ],
    gallery: ["varanasi", "gangaAarti", "craftsShop"]
  },
  {
    slug: "2-days-jaipur-tour-from-delhi",
    title: "2 days Jaipur overnight tour from Delhi",
    cat: "jaipur", catLabel: "Jaipur tour packages",
    route: "Delhi · Jaipur · Delhi", days: 2, nights: 1, durationLabel: "2 days", price: 19500,
    img: IMG.hawaMahal,
    summary: "The Pink City without the rush of a day trip: the palaces on the first afternoon, Amber Fort the next morning, and home by evening.",
    facts: [["Duration", "2 days, 1 night"], ["Destinations", "Jaipur"], ["Transport", "Private AC car"],
            ["Accommodation", "1 night in Jaipur"], ["Tour type", "Private"], ["Pickup", "Hotel or airport in Delhi NCR"], ["Return", "Day 2, around 7 pm"]],
    highlights: ["City Palace and the Jantar Mantar observatory", "Hawa Mahal and Patrika Gate for photographs",
                 "Amber Fort in the morning, before the heat", "Jal Mahal and the Galta Ji monkey temple",
                 "One hotel night with breakfast"],
    itinerary: [
      { time: "Day 1 · 8:00 AM", title: "Delhi to Jaipur",
        text: "Pickup from your Delhi hotel or the airport and a four to five hour drive to Jaipur. Check in and rest." },
      { time: "Day 1 · 2:00 PM", title: "City Palace, Jantar Mantar and Hawa Mahal",
        text: "After lunch, the City Palace, the Jantar Mantar observatory, a photo stop at Hawa Mahal and the painted arches of Patrika Gate." },
      { time: "Day 2 · 8:00 AM", title: "Amber Fort, Jal Mahal and Galta Ji",
        text: "Breakfast and checkout, then Amber Fort, a stop at Jal Mahal and the Galta Ji temple in the hills, known for its monkeys." },
      { time: "Day 2 · 2:00 PM", title: "Back to Delhi",
        text: "Lunch, then the drive back to Delhi, arriving around 7 pm." }
    ],
    includes: ["Private AC car and driver for both days", "Licensed Jaipur guide", "1 night hotel with breakfast and taxes", "Monument tickets",
               "Bottled water, tolls, parking and driver allowance"],
    excludes: ["Lunch and dinner", "Elephant ride at Amber", "Camera fees", "Tips"],
    faqs: [
      ["Is this a private Jaipur overnight tour?", "Yes, it is completely private, with your own AC car, driver, licensed English-speaking guide and hotel stay, starting from your hotel or the airport in Delhi NCR."],
      ["Is hotel accommodation included in the tour price?", "Yes, one night in a Jaipur hotel with breakfast is included. The hotel category you choose affects the final price, which we confirm before you pay."],
      ["Are monument entrance tickets included?", "Yes. Monument tickets are included in the price, and your guide handles them at each gate so you skip the ticket queue."],
      ["Can I be picked up from Delhi Airport?", "Yes. We can pick you up from and drop you back at Delhi Airport, or at any hotel in Delhi NCR."],
      ["What is the total driving time between Delhi and Jaipur?", "The drive usually takes about 4 to 5 hours each way, depending on traffic. We normally leave Delhi around 8:00 AM on day one and get you back to Delhi by about 7:00 PM on day two."],
      ["Are the monkeys at Galta Ji safe?", "They are used to people and generally harmless if left alone. Keep food and loose items out of sight and follow your guide's lead."],
      ["How do we get up to Amber Fort?", "You can walk up the stone path in about 15 minutes or take a jeep, paid locally. The elephant ride is not included."],
      ["Where do we have lunch?", "Lunch is not included, but your driver and guide suggest clean restaurants on the highway and in Jaipur. Vegetarian food is easy to find everywhere."],
      ["When is the best time to do this tour?", "October to March, when the days are pleasant for walking around the forts. In summer we start early and keep the outdoor sights to the cooler hours."]
    ],
    gallery: ["hawaMahal", "amber", "jalMahal"]
  },
  /* ---- Added: Kerala and South India ---- */
  {
    slug: "5-days-kerala-tour",
    title: "5 days Kerala tour",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Munnar · Thekkady · Alleppey", days: 5, nights: 4, durationLabel: "5 days", price: 54500,
    img: IMG.kerala,
    summary: "Kerala's four classic stops in five days — the port at Kochi, the tea hills, the Periyar forest and a night on the backwaters.",
    facts: [["Duration", "5 days, 4 nights"], ["Destinations", "Kochi · Munnar · Thekkady · Alleppey"], ["Transport", "Private AC car"],
            ["Accommodation", "3 nights hotel, 1 night houseboat"], ["Tour type", "Private"], ["Starts", "Kochi airport"], ["Ends", "Kochi airport"]],
    highlights: ["Fort Kochi, the Chinese fishing nets and Mattancherry", "Tea Museum and Eravikulam National Park in Munnar",
                 "A Kalaripayattu martial arts show in Thekkady", "Boat safari on Periyar Lake and a spice garden walk",
                 "A night on a private houseboat with meals on board"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Kochi",
        text: "Airport pickup and check-in. Afternoon in Fort Kochi — the fishing nets, the old churches, Mattancherry Palace and the Jewish Synagogue — and an evening by the water." },
      { time: "Day 2", title: "Up to Munnar",
        text: "A drive into the hills past waterfalls and spice gardens, arriving in Munnar for the evening." },
      { time: "Day 3", title: "Munnar, then on to Thekkady",
        text: "Eravikulam National Park for the Nilgiri tahr, the Tea Museum, Mattupetty Dam and Echo Point, then down to Thekkady for a Kalaripayattu show." },
      { time: "Day 4", title: "Periyar Lake and the houseboat",
        text: "A morning boat on Periyar Lake, where elephants come down to drink, and a spice plantation walk. Then to Alleppey to board your houseboat for the night." },
      { time: "Day 5", title: "Back to Kochi",
        text: "Breakfast on board, then the drive to Kochi airport, with a market stop if your flight allows." }
    ],
    includes: ["Private AC car and driver throughout", "3 nights hotel with breakfast", "1 night private houseboat with all meals",
               "Guided sightseeing", "Periyar boat safari", "Spice plantation visit", "Kalaripayattu show", "Tolls, parking and taxes"],
    excludes: ["Flights to and from Kochi", "Lunch and dinner on land", "Eravikulam and museum tickets", "Tips"],
    faqs: [
      ["What does a 5-day Kerala tour package usually include?", "Your package includes handpicked hotels, a private AC car with driver throughout, an overnight houseboat cruise and guided sightseeing with licensed English-speaking guides. We give you a clear, fixed quote up front, so there are no hidden charges later."],
      ["What places are covered in a typical 5-day Kerala tour?", "The route covers Kochi, Munnar, Thekkady and Alleppey, giving you a mix of hill stations, wildlife and backwaters."],
      ["Is a 5-day Kerala trip enough time to see the state properly?", "Five days is enough to enjoy Kerala's most popular regions without feeling rushed. You get the hills, the wildlife and the backwaters in one short trip."],
      ["What makes this different from a standard 5-day Kerala vacation package?", "This is a fully private tour with your own AC car, driver and guides, so you are never grouped with other travellers. That gives you far more flexibility in your daily schedule."],
      ["Can I customise my 5-day Kerala itinerary?", "Yes. Let us know your preferred hotel style, activities and pace when you enquire, and we will shape the trip around them."],
      ["Is the houseboat part of every 5-day Kerala package?", "Yes, on this tour an overnight houseboat cruise in Alleppey is a core part of the trip. Your private crew cooks meals on board as you drift through the backwaters."],
      ["How does the cost of a 5-day package compare to longer trips?", "A shorter trip usually costs less overall because there are fewer nights and transfers, though the daily cost is similar. The price on the page is per person for two sharing and depends on group size, car and hotel category, and we confirm a fixed quote before you pay anything."],
      ["What does 4 nights mean in a 5-day Kerala tour package?", "It means four nights of accommodation, in hotels and on the houseboat, across five days of travel. This is the usual shape for a short Kerala itinerary."],
      ["What is the best time of year to visit Kerala?", "October to March has the most comfortable weather for sightseeing and cruises. Summers are humid, so we schedule outings for mornings and evenings, and the monsoon months are rainy but beautifully green."],
      ["Is this one of the best packages for first-time visitors?", "It is a very popular choice for first-timers, covering hills, wildlife and backwaters with little time on the road. Your licensed guides also explain local customs and history as you go."]
    ],
    gallery: ["kochiNets", "munnarTea", "kerala"]
  },
  {
    slug: "6-days-kerala-tour",
    title: "6 days Kerala tour with two nights in Munnar",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Munnar · Thekkady · Alleppey", days: 6, nights: 5, durationLabel: "6 days", price: 64500,
    img: IMG.munnarTea,
    summary: "The five-day Kerala route with a full day added in the tea hills, so Munnar is a stay rather than a stop.",
    facts: [["Duration", "6 days, 5 nights"], ["Destinations", "Kochi · Munnar · Thekkady · Alleppey"], ["Transport", "Private AC car"],
            ["Accommodation", "4 nights hotel, 1 night houseboat"], ["Tour type", "Private"], ["Starts", "Kochi airport"], ["Ends", "Kochi airport"]],
    highlights: ["Two nights in Munnar's tea country", "Eravikulam National Park and a short boat on Kundala Lake",
                 "Periyar Lake boat safari and a spice plantation", "Kalaripayattu martial arts show",
                 "A private houseboat night on the Alleppey backwaters"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Kochi",
        text: "Airport pickup and check-in. If you land early, Fort Kochi, Mattancherry Palace and the Jewish Synagogue, then a walk along the waterfront." },
      { time: "Day 2", title: "Kochi to Munnar",
        text: "Up into the hills through spice plantations and small towns, with stops at the waterfalls on the way." },
      { time: "Day 3", title: "A full day in Munnar",
        text: "The Tea Museum, Mattupetty Dam, Echo Point, Eravikulam National Park for the Nilgiri tahr, and a short boat ride on Kundala Lake." },
      { time: "Day 4", title: "Munnar to Thekkady",
        text: "Through tea country into the forest around Periyar. Kalaripayattu show in the evening." },
      { time: "Day 5", title: "Periyar Lake and onto the houseboat",
        text: "Morning boat safari on Periyar Lake and a spice plantation walk — cardamom, pepper, cinnamon — then to Alleppey to board your houseboat." },
      { time: "Day 6", title: "Back to Kochi airport",
        text: "Breakfast on board and the drive to Kochi airport." }
    ],
    includes: ["Private AC car and driver throughout", "4 nights hotel with breakfast", "1 night private houseboat with all meals",
               "Guided sightseeing", "Periyar boat safari", "Spice plantation visit", "Kalaripayattu show", "Tolls, parking and taxes"],
    excludes: ["Flights to and from Kochi", "Lunch and dinner on land", "Park and museum tickets", "Tips"],
    faqs: [
      ["What does a 6-day Kerala tour package usually include?", "Your package covers handpicked hotels, a private AC car with driver throughout, an overnight houseboat cruise and guided sightseeing with licensed English-speaking guides. We send you a clear, fixed quote up front, so there are no surprise charges later."],
      ["What places are covered in a typical 6-day Kerala tour package?", "The route takes in Kochi, Munnar, Thekkady and Alleppey, usually with an extra day in Munnar to enjoy the tea estates. You still get the wildlife of Thekkady and the backwaters of Alleppey."],
      ["Is a 6-day Kerala trip better than a shorter option?", "For most travellers, yes. The extra day, mostly spent in Munnar, lets you enjoy the hills and viewpoints at an easy pace rather than hurrying on to the next stop."],
      ["What makes this different from a standard 6-day Kerala vacation package?", "This is a fully private tour with your own AC car, driver and guides, and you are never grouped with strangers. That means the daily schedule can bend to suit you."],
      ["Can I customise my 6-day Kerala itinerary?", "Yes. Tell us your preferred hotel style, activities and pace, and we will build the itinerary around them."],
      ["Is the houseboat part of every 6-day Kerala holiday package?", "Yes, the overnight houseboat cruise in Alleppey is a core part of this tour. Meals are cooked on board by your private crew, and it makes a relaxing last stop before you leave."],
      ["How does the 6-day Kerala tour compare in cost to the 5-day option?", "The extra day adds one more night's stay and a little more driving, which most guests feel is well worth it for the extra time in the hills. The price on the page is per person for two sharing and depends on group size, car and hotel category, and we confirm a fixed quote before you pay anything."],
      ["What does a 5-night, 6-day Kerala tour package mean?", "It simply means five nights of accommodation, in hotels and on the houseboat, spread across six days of travel. This is the standard shape of this itinerary."],
      ["What is the best time of year to visit Kerala?", "October to March is the most pleasant time for sightseeing and houseboat cruises. Summers are hot and humid, so we plan outings for early morning or late afternoon, and the monsoon brings lush green scenery with heavy showers."],
      ["Is this one of the best Kerala tour packages for first-time visitors?", "It is a great first trip, covering hills, wildlife and backwaters without long hours on the road. Your licensed guides also help you understand local customs and history along the way."]
    ],
    gallery: ["munnarTea", "wildElephant", "kerala"]
  },
  {
    slug: "6-days-south-india-wildlife-safari-from-bangalore",
    title: "6 days South India wildlife safari from Bangalore",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Bangalore · Mysore · Nagarhole · Bandipur · Ooty", days: 6, nights: 5, durationLabel: "6 days", price: 72500,
    img: IMG.wildElephant,
    summary: "Two of India's best elephant and tiger forests, Mysore's palaces on the way in and the Nilgiri hills at the end.",
    facts: [["Duration", "6 days, 5 nights"], ["Destinations", "Mysore · Nagarhole · Bandipur · Ooty"], ["Transport", "Private AC car plus safari vehicles"],
            ["Accommodation", "5 nights: Mysore 2, Bandipur 1, Ooty 2"], ["Tour type", "Private"], ["Starts", "Bangalore"], ["Ends", "Coimbatore"]],
    highlights: ["Srirangapatna, St. Philomena's Church and Brindavan Gardens", "A safari in Nagarhole National Park",
                 "A guided morning walk on the edge of Bandipur forest", "Mudumalai sanctuary on the drive up to Ooty",
                 "Ooty Lake, the Botanical Garden and Dodabetta Peak"],
    itinerary: [
      { time: "Day 1", title: "Bangalore to Mysore",
        text: "Pickup in Bangalore and about four hours to Mysore, stopping at Srirangapatna. St. Philomena's Church and Brindavan Gardens in the evening." },
      { time: "Day 2", title: "Safari in Nagarhole",
        text: "Three hours to Nagarhole for a safari by jeep or canter — elephants, gaur and spotted deer are common, tigers and leopards possible. Back to Mysore for the night." },
      { time: "Day 3", title: "Mysore to Bandipur",
        text: "A short drive to a lodge at the edge of Bandipur forest. Afternoon safari." },
      { time: "Day 4", title: "Bandipur to Ooty",
        text: "A guided morning walk at the forest edge, then up through Mudumalai sanctuary and the hairpin bends to Ooty." },
      { time: "Day 5", title: "A day in Ooty",
        text: "The Government Botanical Garden, the Rose Garden, Ooty Lake, the Deer Park and the view from Dodabetta Peak." },
      { time: "Day 6", title: "Down to Coimbatore",
        text: "About three hours down to Coimbatore for your onward flight or train." }
    ],
    includes: ["Private AC car and driver throughout", "5 nights hotel and lodge with breakfast", "Two safaris by jeep or canter",
               "Guided forest walk at Bandipur", "Licensed guide", "Tolls, parking and taxes"],
    excludes: ["Flights or trains to Bangalore and from Coimbatore", "Lunch and dinner", "Extra safaris", "Camera fees in the parks", "Tips"],
    faqs: [
      ["How many days do I need for this tour?", "Six days and five nights is enough to see Mysore, Nagarhole, Bandipur and Ooty without rushing. That leaves time for sightseeing, the safaris and some rest along the way."],
      ["What animals can I expect to see?", "These forests are home to tigers, elephants, gaur, spotted deer, sloth bears and a huge variety of birds. The animals roam free, so sightings depend on the season and a bit of luck."],
      ["Is the tour suitable for families with children?", "Yes. The pace is gentle, the hotels are comfortable, and a jungle safari is a wonderful way for children to learn about wildlife and conservation."],
      ["What is the best time of year for a safari?", "October to May is ideal, as the weather is drier and animals gather near water holes, which makes them easier to spot. We suggest avoiding the peak monsoon months, when some parks restrict or close safari zones."],
      ["How many safaris are included?", "Two safaris by jeep or canter are included, mainly in Nagarhole and Bandipur. If you would like more, extra safaris can be booked locally at an additional cost."],
      ["Do I need a visa?", "Most international travellers, including those from the US, UK, Canada, UAE and Mexico, need a valid Indian visa. You can check the rules and apply online through the official Government of India visa portal before you fly."],
      ["Can the tour be customised?", "Absolutely. We can add extra nights, include places like Coorg or Wayanad, or change the hotel category; just tell us what you have in mind and we will shape the plan around it."],
      ["Are the hotels close to the national parks?", "Our handpicked stays near Bandipur and Nagarhole sit close to the forest edge, so early-morning safaris need only a short drive. In Mysore and Ooty we choose hotels closer to the town centre for easy sightseeing."],
      ["Is it safe for children or elderly parents?", "Yes. Roads on this route are good, drives are kept reasonably short in our private AC car, and safaris are seated and guided, so they suit older travellers and children with an adult."],
      ["What should I pack?", "Bring light cotton clothes, a warm layer for cool Ooty evenings, comfortable walking shoes, sunscreen, insect repellent and a camera. Neutral or earthy colours are best on forest safaris."]
    ],
    gallery: ["ranthambore", "mysorePalace", "wildElephant"]
  },
  {
    slug: "9-days-best-of-kerala-tour",
    title: "9 days best of Kerala with backwaters and beach",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Munnar · Thekkady · Kumarakom · Alleppey · Kovalam", days: 9, nights: 8, durationLabel: "9 days", price: 96500,
    img: IMG.kerala,
    summary: "All of Kerala top to bottom: the port, the hills, the forest, the lake, the houseboat and two easy nights on the beach at Kovalam.",
    facts: [["Duration", "9 days, 8 nights"], ["Destinations", "Kochi · Munnar · Thekkady · Kumarakom · Alleppey · Kovalam"],
            ["Transport", "Private AC car"], ["Accommodation", "7 nights hotel, 1 night houseboat"],
            ["Tour type", "Private"], ["Starts", "Kochi"], ["Ends", "Trivandrum airport"]],
    highlights: ["A Kathakali performance in Kochi", "Two nights in Munnar with Eravikulam and the tea estates",
                 "Periyar Lake boat ride and a spice garden", "Kumarakom bird sanctuary on Vembanad Lake",
                 "A houseboat night, then two nights at Kovalam beach"],
    itinerary: [
      { time: "Day 1", title: "Kochi",
        text: "Arrive and check in. Fort Kochi, Mattancherry Palace and the old synagogue, and a Kathakali performance in the evening." },
      { time: "Day 2", title: "Kochi to Munnar",
        text: "About four hours into the hills, through tea gardens for the last stretch." },
      { time: "Day 3", title: "Munnar",
        text: "Tea plantations and the Tea Museum, Eravikulam National Park for the Nilgiri tahr, and Mattupetty Dam." },
      { time: "Day 4", title: "Munnar to Thekkady",
        text: "Three hours to Thekkady. A spice plantation walk, a boat on Periyar Lake, and a Kalaripayattu show in the evening." },
      { time: "Day 5", title: "Thekkady to Kumarakom",
        text: "Down to Kumarakom on Vembanad Lake. The bird sanctuary in the late afternoon." },
      { time: "Day 6", title: "Onto the houseboat at Alleppey",
        text: "An hour to Alleppey and onto your private houseboat for a day and night on the backwaters, meals cooked on board." },
      { time: "Day 7", title: "Alleppey to Kovalam",
        text: "Breakfast on board, then south along the coast to Kovalam." },
      { time: "Day 8", title: "A free day at the beach",
        text: "Nothing planned. The beach, an Ayurveda massage at the hotel, or the local market — your choice." },
      { time: "Day 9", title: "Departure from Trivandrum",
        text: "Half an hour to Trivandrum airport. With a later flight, the Padmanabhaswamy temple area and the Napier Museum fit in first." }
    ],
    includes: ["Private AC car and driver throughout", "7 nights hotel with breakfast", "1 night private houseboat with all meals",
               "English-speaking guide for sightseeing", "Kathakali and Kalaripayattu shows", "Periyar boat ride", "Tolls, parking and taxes"],
    excludes: ["Flights", "Lunch and dinner on land", "Ayurveda treatments", "Park and museum tickets", "Tips"],
    faqs: [
      ["What does this 9-day Kerala tour package cover?", "Over eight nights you visit Cochin, Munnar, Thekkady, Kumarakom, Alleppey and Kovalam. Handpicked hotels, a private AC car with driver, licensed English-speaking guides and one night on a private houseboat in Alleppey are all included."],
      ["Is this tour suitable for first-time visitors?", "Yes. The pace is relaxed and the route gives you hills, wildlife, backwaters and beaches in one trip, while your driver and guides take care of all the logistics."],
      ["What is included in the Kerala houseboat tour?", "You spend one night on a private houseboat in Alleppey, with breakfast, lunch and dinner freshly cooked on board. The crew steers you through quiet canals lined with coconut palms and paddy fields."],
      ["Can this itinerary be customised?", "Yes. We can fit it to your dates and interests, for example by adding nights in Munnar or Kovalam, changing hotel categories or allowing more time for a spice plantation visit."],
      ["Is Ayurveda treatment part of the plan?", "It is not included in the tour price, but there is a free day in Kovalam that is perfect for it. Most guests book an Ayurvedic massage directly with their resort's spa."],
      ["Do I need a visa from the US or UK?", "Yes, most travellers from the US, UK, Canada, UAE and Mexico need an Indian visa. Apply online through the official portal, indianvisaonline.gov.in, well before your trip."],
      ["What's the best way to see wildlife?", "Thekkady is the wildlife highlight, where a boat ride on Lake Periyar in the Periyar Wildlife Sanctuary gives you a good chance of seeing elephants and birds. Early-morning outings are usually the most rewarding."],
      ["Are meals included?", "Breakfast is included at every hotel, and all meals are included on the houseboat night. For other lunches and dinners, your driver and guides can suggest good local restaurants to suit your taste."],
      ["How much walking is involved?", "Walking is light to moderate, mostly short, easy strolls through tea gardens, palaces and backwater villages. There are no long treks, so the tour suits most ages and fitness levels."],
      ["When is the best time to go?", "October to March is the best time, with warm days and lower humidity. The monsoon months bring heavy rain but very green landscapes and quieter roads."]
    ],
    gallery: ["kochiNets", "munnarTea", "wildElephant"]
  },
  {
    slug: "10-days-luxury-kerala-heritage-hotels",
    title: "10 days luxury Kerala tour in heritage hotels",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Munnar · Thekkady · Kumarakom · Marari", days: 10, nights: 9, durationLabel: "10 days", price: 215000,
    img: IMG.kochiNets,
    summary: "Kerala at an unhurried pace in restored heritage properties — two nights at every stop, a lake resort, and a beach to finish.",
    facts: [["Duration", "10 days, 9 nights"], ["Destinations", "Kochi · Munnar · Thekkady · Kumarakom · Marari"], ["Transport", "Private AC car"],
            ["Accommodation", "9 nights in heritage and boutique hotels"], ["Tour type", "Private, luxury"], ["Starts", "Kochi"], ["Ends", "Kochi airport"],
            ["Hotels", "Brunton Boatyard, Lockhart Bungalow, Spice Village, Coconut Lagoon, Marari Beach class — confirmed at booking"]],
    highlights: ["Heritage hotels chosen for character, not size", "Kathakali in Kochi and a Fort Kochi cooking lunch",
                 "A tea estate walk and Eravikulam in Munnar", "Periyar Lake and a guided spice garden in Thekkady",
                 "A sunset backwater cruise at Kumarakom and two beach days at Marari"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Kochi",
        text: "Meet at the airport and transfer to a heritage hotel in Fort Kochi. Kathakali performance in the evening." },
      { time: "Day 2", title: "Kochi city, then up to Munnar",
        text: "The Dutch Palace, Santa Cruz Basilica, the synagogue and the fishing nets in the morning, then four hours up to a planter's bungalow in Munnar." },
      { time: "Day 3", title: "Munnar",
        text: "Eravikulam National Park beneath Anamudi peak, Mattupetty Dam, Echo Point, Kundala Lake and a walk through a working tea estate." },
      { time: "Day 4", title: "Munnar to Thekkady",
        text: "Three hours to Thekkady. A stop at an elephant camp on the way and a Kalaripayattu show in the evening." },
      { time: "Day 5", title: "Periyar and the spice gardens",
        text: "A boat on Periyar Lake inside the sanctuary and a guided walk through a spice plantation." },
      { time: "Day 6", title: "Thekkady to Kumarakom",
        text: "Down to a lakeside resort on Vembanad Lake. An optional village walk in the afternoon." },
      { time: "Day 7", title: "Kumarakom",
        text: "The bird sanctuary in the early morning and a sunset cruise on the backwaters." },
      { time: "Day 8", title: "Kumarakom to Marari",
        text: "An hour to a beach resort at Marari. Sunset on the sand." },
      { time: "Day 9", title: "A free day at Marari",
        text: "Beach, yoga, or Ayurveda at the resort — nothing scheduled." },
      { time: "Day 10", title: "Cooking lunch and departure",
        text: "Back to Fort Kochi for a home-style cooking demonstration and lunch, then the airport." }
    ],
    includes: ["Private AC car and driver throughout", "9 nights in heritage and boutique hotels with breakfast", "Guided sightseeing",
               "Kathakali and Kalaripayattu shows", "Periyar boat ride and spice garden tour", "Kumarakom sunset cruise",
               "Fort Kochi cooking demonstration with lunch", "Airport transfers, tolls and taxes"],
    excludes: ["International and domestic flights", "Ayurveda treatments and water sports", "Lunch and dinner except where stated", "Tips"],
    faqs: [
      ["What does this luxury Kerala tour include in terms of hotels?", "You stay in handpicked heritage and boutique hotels full of character — a colonial-era hotel in Kochi, a tea-estate bungalow in Munnar, a spice-country lodge in Thekkady, a lakeside resort in Kumarakom and a beach resort at Marari. The exact hotels are named in your written itinerary before you pay."],
      ["How long does this Kerala luxury holiday package run?", "The tour lasts 10 days and 9 nights, travelling from Cochin to Munnar, Thekkady, Kumarakom and Marari before returning to Cochin."],
      ["Is this tour suitable for honeymoon couples?", "Very much so. Many couples choose it because it avoids crowded tourist spots and blends misty hills, backwater cruises and quiet beach days at an unhurried pace."],
      ["What wildlife can I see in Thekkady?", "Periyar Wildlife Sanctuary, part of the UNESCO-listed Western Ghats, is home to Asian elephants, tigers and lion-tailed macaques. The boat ride on the lake is also excellent for birdwatching."],
      ["Are Ayurvedic treatments part of this experience?", "They are optional and not included in the price. Marari has a free day when you can book Ayurvedic therapies directly with the resort, or simply relax on the beach."],
      ["Do I need a visa?", "Most travellers from the US, UK, Canada, UAE and Mexico need an Indian e-Visa before arrival. Please check the official Government of India visa portal before booking flights."],
      ["What is the best time to take this tour?", "October to March brings pleasant weather across Kerala, ideal for backwater cruises, wildlife viewing and time on the beach."],
      ["Can the tour be customised?", "Yes. We can change the number of nights at each stop, adjust the hotel choices or add activities to suit your interests and travel dates."],
      ["Is airfare included?", "No, flights to and from India and any travel outside the itinerary are booked separately. The tour covers your hotels, private AC car with driver, transfers, guided sightseeing and the listed activities."],
      ["How do I book?", "Send us an enquiry with your dates and we will send a written itinerary and fixed price before any payment is made. Your booking is then confirmed with a deposit, with the balance due on arrival or as agreed."]
    ],
    gallery: ["kerala", "munnarTea", "wildElephant"]
  },
  {
    slug: "13-days-south-india-temple-tour",
    title: "13 days South India temple tour",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Chennai · Tirupati · Madurai · Rameswaram · Kanyakumari · Trivandrum", days: 13, nights: 12, durationLabel: "13 days", price: 142000,
    img: IMG.maduraiTemple,
    summary: "The great temples of the south in order — Tirupati, Kanchipuram, Chidambaram, Thanjavur, Srirangam, Madurai, Rameswaram — down to the tip of India.",
    facts: [["Duration", "13 days, 12 nights"], ["Destinations", "Chennai · Tirupati · Kanchipuram · Mahabalipuram · Pondicherry · Kumbakonam · Trichy · Madurai · Rameswaram · Kanyakumari · Kovalam"],
            ["Transport", "Private AC car"], ["Accommodation", "12 nights hotel"], ["Tour type", "Private"], ["Starts", "Chennai"], ["Ends", "Trivandrum airport"]],
    highlights: ["Darshan at Tirumala (Tirupati Balaji), with help arranging tickets", "Brihadeeswara and Airavatesvara, two of the Great Living Chola Temples",
                 "The night ceremony at Meenakshi Amman Temple", "Ramanathaswamy Temple and the ruins of Dhanushkodi",
                 "Sunset at Kanyakumari and the Vivekananda Rock Memorial", "Padmanabhaswamy Temple in Trivandrum"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Chennai",
        text: "Airport pickup and check-in. An evening walk in the T Nagar market." },
      { time: "Day 2", title: "Chennai temples, then to Tirupati",
        text: "Fort St. George, Kapaleeshwarar and Parthasarathy temples, then about three and a half hours to Tirupati." },
      { time: "Day 3", title: "Tirumala and back to Chennai",
        text: "Darshan at the Venkateswara temple on Tirumala hill, Kapila Theertham and the Padmavati temple, then back to Chennai for sunset on Marina Beach." },
      { time: "Day 4", title: "Kanchipuram and Mahabalipuram",
        text: "The Ekambaranathar, Kamakshi Amman and Varadharaja Perumal temples at Kanchipuram, then the shore temples and rock carvings of Mahabalipuram." },
      { time: "Day 5", title: "Down the coast to Pondicherry",
        text: "Two hours along the East Coast Road. Sri Aurobindo Ashram, Auroville, the French Quarter and the promenade." },
      { time: "Day 6", title: "Chidambaram and Kumbakonam",
        text: "The Nataraja temple at Chidambaram, then Kumbakonam and the Oppiliappan temple." },
      { time: "Day 7", title: "Darasuram, Thanjavur and on to Trichy",
        text: "Adi Kumbeswarar, the Airavatesvara temple at Darasuram, the Brihadeeswara temple and the Maratha palace at Thanjavur, then Trichy for the night." },
      { time: "Day 8", title: "Srirangam, Rock Fort and Madurai",
        text: "Sri Ranganathaswamy at Srirangam, the Rock Fort temple and Jambukeswarar, then four hours to Madurai." },
      { time: "Day 9", title: "Madurai",
        text: "Meenakshi Amman Temple, the Thirumalai Nayak palace and the Gandhi Memorial Museum. An auto-rickshaw back to the temple at night for the closing ceremony." },
      { time: "Day 10", title: "Rameswaram and Dhanushkodi",
        text: "Over the Pamban bridge to Rameswaram for the Ramanathaswamy temple and Agni Theertham, then out to Dhanushkodi at the end of the land." },
      { time: "Day 11", title: "Tiruchendur and Kanyakumari",
        text: "A long day's drive with a stop at the Murugan temple in Tiruchendur, arriving at Kanyakumari for sunset." },
      { time: "Day 12", title: "Kanyakumari to Kovalam",
        text: "Kumari Amman temple, the meeting of three seas, the ferry to Vivekananda Rock and the Thiruvalluvar statue, then two hours to Kovalam for sunset on the beach." },
      { time: "Day 13", title: "Trivandrum and departure",
        text: "Padmanabhaswamy temple (Hindus only inside), the Napier Museum and the Sri Chitra Art Gallery, then the airport." }
    ],
    includes: ["Private AC car and driver throughout", "12 nights hotel with breakfast", "English-speaking guide at each temple town",
               "Help with darshan tickets at Tirupati and other major temples", "Vivekananda Rock ferry", "Night auto-rickshaw in Madurai", "Tolls, parking and taxes"],
    excludes: ["Flights to Chennai and from Trivandrum", "Lunch and dinner", "Special darshan and temple fees", "Camera fees", "Tips"],
    faqs: [
      ["Is this South India temple tour private?", "Yes, it is completely private. You travel in your own AC car with a dedicated driver, with licensed English-speaking guides at each stop, and you are never tied to a fixed group schedule."],
      ["Is VIP darshan included at Tirupati?", "Yes, we include assistance with VIP darshan at major temples, including Tirupati Balaji. It helps you avoid the longest general queues during your visit."],
      ["Can this South Indian temple itinerary be customised?", "Yes. We can adjust the route to your pace, interests and hotel preferences, for example spending longer in Madurai or shortening the stop in Kanyakumari."],
      ["What is the best time for this tour?", "October to March offers the most comfortable weather across Tamil Nadu and Kerala. Coastal towns like Kanyakumari and Rameswaram are pleasant most of the year, but inland places such as Madurai, Trichy and Tirupati get very hot and humid in summer."],
      ["Is the night ceremony at Madurai included?", "Yes. We take you by tuk-tuk to watch the evening ceremony at the Meenakshi Amman Temple, one of the most memorable moments of the trip."],
      ["Do I need a visa to join from the USA, UK or Canada?", "Most travellers from these countries need an Indian e-Visa, which you can apply for online well before you travel. Rules can change, so please check the latest requirements before booking flights."],
      ["Are entry rules strict at these temples?", "Yes, some temples are strict. A few, such as Sree Padmanabhaswamy Temple in Trivandrum, allow only Hindu visitors into certain areas, and many enforce a dress code covering shoulders and knees, with a traditional dhoti required for men at some shrines; your guide explains each temple's rules before you arrive."],
      ["How much walking is involved?", "Expect a fair amount of walking across large temple complexes with open courtyards and many gateway towers. Wear comfortable footwear that slips on and off easily, as shoes must be removed at almost every temple."],
      ["Is this route suitable for a combined Tamil Nadu and Kerala temple tour?", "Yes. The first eleven days cover Tamil Nadu's great shrines, and the last two days cross into Kerala, finishing in Kovalam and Trivandrum."],
      ["Can this tour be extended?", "Yes. It links easily with longer South India journeys, such as Karnataka's heritage sites or a few extra days on Kerala's backwaters."]
    ],
    gallery: ["maduraiTemple", "kerala", "craftsShop"]
  },
  {
    slug: "14-days-kerala-karnataka-wildlife-tour",
    title: "14 days Kerala and Karnataka wildlife tour",
    cat: "south-india", catLabel: "South India tour packages",
    route: "Kochi · Periyar · Munnar · Ooty · Nagarhole · Coorg · Bandipur", days: 14, nights: 13, durationLabel: "14 days", price: 158000,
    img: IMG.wildElephant,
    summary: "A two-week loop through the forests of the Western Ghats — Periyar, Eravikulam, Nagarhole and Bandipur — with tea hills and Coorg in between.",
    facts: [["Duration", "14 days, 13 nights"], ["Destinations", "Kochi · Periyar · Munnar · Ooty · Nagarhole · Madikeri · Mysore · Bandipur"],
            ["Transport", "Private AC car plus safari jeeps"], ["Accommodation", "13 nights hotel and jungle lodge"],
            ["Tour type", "Private"], ["Starts", "Kochi"], ["Ends", "Kochi"]],
    highlights: ["Boat safari on Periyar Lake", "Eravikulam National Park and the Nilgiri tahr",
                 "Jeep safaris in Nagarhole and Bandipur", "Coorg's coffee hills, Abbey Falls and Raja's Seat",
                 "Mysore Palace and Chamundi Hill on the way"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Kochi", text: "Airport pickup and check-in." },
      { time: "Day 2", title: "Kochi, then to Periyar",
        text: "The synagogue, Dutch Palace, St. Francis Church and the fishing nets in the morning, then four hours to Periyar." },
      { time: "Day 3", title: "Periyar Wildlife Sanctuary",
        text: "A boat on Periyar Lake in the early morning and a guided nature walk." },
      { time: "Day 4", title: "Periyar to Munnar",
        text: "Three hours into the tea hills. The Tea Museum and a working tea factory." },
      { time: "Day 5", title: "Eravikulam National Park",
        text: "A morning in Eravikulam for the Nilgiri tahr and the high grasslands, the afternoon free." },
      { time: "Day 6", title: "Munnar to Ooty",
        text: "A long, scenic drive across the hills into the Nilgiris. Ooty Lake in the evening." },
      { time: "Day 7", title: "Ooty to Nagarhole",
        text: "Through Mudumalai to a jungle lodge at the edge of Nagarhole." },
      { time: "Day 8", title: "Nagarhole National Park",
        text: "A morning jeep safari, birdwatching from the lodge and a guided nature walk." },
      { time: "Day 9", title: "Nagarhole to Coorg",
        text: "Three hours to Madikeri. Raja's Seat, the fort, Omkareshwara temple and Abbey Falls." },
      { time: "Day 10", title: "A free day in Coorg",
        text: "Coffee estates, viewpoints and markets at your own pace." },
      { time: "Day 11", title: "Coorg to Bandipur via Mysore",
        text: "Mysore Palace and Chamundeshwari temple on the way to Bandipur." },
      { time: "Day 12", title: "Bandipur National Park",
        text: "A jeep safari in Bandipur, with time for birdwatching and a walk around the lodge." },
      { time: "Day 13", title: "Back to Kochi",
        text: "The longest day — about nine hours back to Kochi. An early start and a comfortable car." },
      { time: "Day 14", title: "Departure", text: "Transfer to Kochi airport." }
    ],
    includes: ["Private AC car and driver throughout", "13 nights hotel and jungle lodge with breakfast", "Periyar boat ride",
               "Jeep safaris in Nagarhole and Bandipur", "Forest entry permits", "English-speaking guide", "Tolls, parking and taxes"],
    excludes: ["Flights to and from Kochi", "Lunch and dinner except at jungle lodges", "Extra safaris", "Camera fees in the parks", "Tips"],
    faqs: [
      ["How long is this Kerala wildlife tour package?", "The tour runs for 14 days and 13 nights. It covers Cochin, Periyar, Munnar, Ooty, Nagarhole, Madikeri, Mysore and Bandipur."],
      ["What animals can I see during this Kerala wildlife safari?", "Elephants, gaur, sambar deer and langurs are commonly seen, with a chance of tigers in Periyar and Bandipur. Nagarhole is especially known for its large elephant herds and rich birdlife."],
      ["Is a boat ride included at Periyar Tiger Reserve?", "Yes, a boat ride on Periyar lake is part of the itinerary. It is a peaceful way to watch elephants, deer and birds along the shoreline."],
      ["Can I customise this itinerary?", "Yes. We can add nights, include places like Wayanad or the Alleppey backwaters, or change the hotel category; just tell us your preferences and we will tailor the plan."],
      ["Do I need a visa?", "Most travellers from the US, UK, Canada, UAE and Mexico need a valid Indian visa. Please check the current requirements on the official Indian visa portal before booking."],
      ["What is the best season for a Periyar Wildlife Sanctuary tour?", "October to April brings cooler, drier weather and better wildlife viewing. In the hotter months elephants often gather near water, which can make sightings easier, while some safari zones may close during the monsoon."],
      ["Is this tour suitable for elderly travellers or families with kids?", "Yes. The pace is gentle, drives are broken up in a comfortable private AC car, hotels are handpicked, and safaris are guided, so it works well for seniors and children alike."],
      ["How many safaris are included in the Bandipur National Park section?", "One jeep safari at Bandipur is included. Extra safaris at Bandipur or Nagarhole can be arranged locally at an additional cost."],
      ["Are inner line permits or special approvals needed?", "No special permits are needed on this route beyond a standard Indian tourist visa. We arrange the forest entry passes for your safaris."],
      ["What should I pack?", "Bring light cotton clothes for the plains and a warm layer for the hill towns of Munnar and Ooty. Comfortable shoes, sunscreen, insect repellent and a good camera for wildlife are also worth packing."]
    ],
    gallery: ["ranthambore", "munnarTea", "mysorePalace"]
  },
  /* ---- Added: long Rajasthan journeys ---- */
  {
    slug: "14-days-rajasthan-tour-with-mumbai",
    title: "14 days Rajasthan tour with Mumbai",
    cat: "rajasthan", catLabel: "Rajasthan tour packages",
    route: "Delhi · Agra · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur · Mumbai", days: 14, nights: 13, durationLabel: "14 days", price: 178000,
    img: IMG.udaipurLake,
    summary: "The Golden Triangle, the whole desert circuit and the lakes of Udaipur — then a flight to Mumbai to finish by the Arabian Sea.",
    facts: [["Duration", "14 days, 13 nights"], ["Destinations", "Delhi · Agra · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur · Mumbai"],
            ["Transport", "Private AC car, one domestic flight"], ["Accommodation", "13 nights, including a desert camp evening"],
            ["Tour type", "Private"], ["Starts", "Delhi"], ["Ends", "Mumbai airport"]],
    highlights: ["Sunrise at the Taj Mahal", "Junagarh Fort and the camel breeding farm at Bikaner",
                 "Jaisalmer's fort and havelis, and sunset on the Sam dunes", "Mehrangarh, the Blue City and Ranakpur's Jain temple",
                 "A boat on Lake Pichola", "Mumbai's Gateway of India, Marine Drive and the CST station"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi", text: "Airport pickup and transfer to your hotel." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "Jama Masjid, a rickshaw through Chandni Chowk and the spice market, the Red Fort from outside, then Humayun's Tomb, India Gate, the Parliament area, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra",
        text: "Three hours to Agra. The Baby Taj in the afternoon and sunset at Mehtab Bagh across the river." },
      { time: "Day 4", title: "Taj Mahal at sunrise, then Jaipur",
        text: "The Taj Mahal at first light, Agra Fort after breakfast, then to Jaipur with a stop at Fatehpur Sikri." },
      { time: "Day 5", title: "Jaipur",
        text: "Amber Fort, Jal Mahal, Hawa Mahal, the City Palace, Jantar Mantar and the Galta Ji monkey temple." },
      { time: "Day 6", title: "Jaipur to Bikaner", text: "Five hours west into the desert. Evening free." },
      { time: "Day 7", title: "Bikaner, then Jaisalmer",
        text: "Junagarh Fort, Lalgarh Palace, Karni Mata temple, Gajner Lake and the national camel research farm, then on to Jaisalmer." },
      { time: "Day 8", title: "Jaisalmer and the Sam dunes",
        text: "The living fort, Patwon Ki Haveli and Nathmal Ki Haveli, then out to Sam for a camel ride, sunset, folk music and dinner at a desert camp." },
      { time: "Day 9", title: "Jaisalmer to Jodhpur", text: "Four hours to Jodhpur. Evening at the Clock Tower market." },
      { time: "Day 10", title: "Jodhpur, Ranakpur and Udaipur",
        text: "Mehrangarh Fort, Jaswant Thada and a look at Umaid Bhawan, then south to Udaipur stopping at the Ranakpur Jain temple." },
      { time: "Day 11", title: "Udaipur",
        text: "City Palace, Jagdish temple, a boat on Lake Pichola past the Lake Palace and Jag Mandir, Fateh Sagar, Saheliyon Ki Bari and the evening show at Bagore Ki Haveli." },
      { time: "Day 12", title: "Fly to Mumbai", text: "Transfer to Udaipur airport for the flight to Mumbai. Check in and rest." },
      { time: "Day 13", title: "Mumbai",
        text: "Gateway of India, Colaba Causeway, the CST station, Marine Drive, Haji Ali Dargah and Siddhivinayak temple." },
      { time: "Day 14", title: "Departure", text: "Transfer to Mumbai airport." }
    ],
    includes: ["Private AC car and driver in Rajasthan, Delhi and Agra", "Car and guide in Mumbai", "13 nights hotel with breakfast and taxes",
               "Licensed guides in each city", "Rickshaw ride in Old Delhi", "Camel ride and desert camp evening at Sam", "Boat ride on Lake Pichola",
               "Udaipur to Mumbai flight", "Bottled water, tolls, parking and driver allowance"],
    excludes: ["International flights", "Monument entry tickets", "Lunch and dinner except at the desert camp", "Camera fees", "Tips"],
    faqs: [
      ["Is this Rajasthan Tour with Mumbai City a private tour?", "Yes, it is fully private, with your own AC car, a professional driver and licensed English-speaking guides."],
      ["Are monument entrance fees included?", "No. Monument entry tickets are paid at each site, and your guide buys them with you so you do not queue twice. Current fees are in our Taj Mahal ticket price guide."],
      ["Is hotel accommodation included?", "Yes, 13 nights with breakfast in handpicked 3, 4 or 5-star hotels of your choice. A without-hotel option is also available."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Is the Lake Pichola boat ride included?", "Yes, a boat ride on Lake Pichola in Udaipur is included."],
      ["Is the desert safari included in Jaisalmer?", "Yes. Your Jaisalmer desert experience includes a camel ride on the dunes, a folk cultural programme and dinner at the desert camp."],
      ["Can the tour be customized, for example starting from Mumbai and going in reverse?", "Yes. We can reverse the route to start in Mumbai or adjust it in other ways to fit your flights and plans."],
      ["What is the best time of year for this tour?", "October to March is ideal, with warm sunny days and pleasant evenings in the desert. December and January nights at the Sam dunes can be cold, so pack a warm layer, and April to June is very hot across Rajasthan."],
      ["What if our Taj Mahal day falls on a Friday?", "The Taj Mahal is closed on Fridays, so we plan your start date to keep the Agra days clear of it. If your dates are fixed, we rearrange the Agra visit so you still see the Taj at sunrise on another morning."]
    ],
    gallery: ["jaisalmerCity", "mehrangarh", "mumbai"]
  },
  {
    slug: "15-days-royal-rajasthan-wildlife-camel-safari",
    title: "15 days royal Rajasthan wildlife and camel safari tour",
    cat: "rajasthan", catLabel: "Rajasthan tour packages",
    route: "Delhi · Agra · Ranthambore · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur", days: 15, nights: 14, durationLabel: "15 days", price: 189000,
    img: IMG.jaisalmer,
    summary: "Tigers to the Thar Desert: two safaris in Ranthambore, a night under canvas in the dunes, and every great fort between Agra and Udaipur.",
    facts: [["Duration", "15 days, 14 nights"], ["Destinations", "Delhi · Agra · Ranthambore · Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur"],
            ["Transport", "Private AC car, safari gypsy, one domestic flight"], ["Accommodation", "14 nights, including one desert camp"],
            ["Tour type", "Private"], ["Starts", "Delhi"], ["Ends", "Udaipur airport"]],
    highlights: ["Morning and afternoon tiger safaris in Ranthambore", "Sunrise at the Taj Mahal",
                 "A camel ride and a night at a desert camp near Khuri", "Junagarh, Jaisalmer and Mehrangarh forts",
                 "Ranakpur Jain temple and a boat on Lake Pichola"],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi", text: "Airport pickup and transfer to your hotel." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "Jama Masjid, a rickshaw through Chandni Chowk, the spice market and the Red Fort walls, then Humayun's Tomb, India Gate, Qutub Minar and the Lotus Temple." },
      { time: "Day 3", title: "To Agra", text: "Three hours to Agra. The Baby Taj and sunset at Mehtab Bagh." },
      { time: "Day 4", title: "Taj Mahal at sunrise, then Ranthambore",
        text: "The Taj Mahal at sunrise and Agra Fort, then via Fatehpur Sikri to Ranthambore — about six hours." },
      { time: "Day 5", title: "Two safaris in Ranthambore",
        text: "A morning and an afternoon game drive in the national park, with the hours between at the lodge." },
      { time: "Day 6", title: "Ranthambore to Jaipur",
        text: "Four hours to Jaipur. The City Palace, Jantar Mantar and a photo stop at Hawa Mahal." },
      { time: "Day 7", title: "Jaipur",
        text: "Amber Fort, Jal Mahal, the Galta Ji monkey temple and the Albert Hall Museum." },
      { time: "Day 8", title: "Jaipur to Bikaner", text: "Five hours into the desert. Evening free." },
      { time: "Day 9", title: "Bikaner, then Jaisalmer",
        text: "Junagarh Fort, Lalgarh and Lakshmi Niwas palaces, Karni Mata temple and Gajner Lake, then on to Jaisalmer." },
      { time: "Day 10", title: "Jaisalmer and a night in the dunes",
        text: "Jaisalmer Fort, Salim Singh Ki Haveli and Patwon Ki Haveli, then out to Khuri for a camel ride, sunset, folk dance, dinner and a night at the camp." },
      { time: "Day 11", title: "To Jodhpur", text: "Five hours to Jodhpur. Evening at the Clock Tower market." },
      { time: "Day 12", title: "Jodhpur",
        text: "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan, the Sardar Government Museum and Mandore Gardens." },
      { time: "Day 13", title: "Ranakpur and Udaipur", text: "South through the Aravallis, stopping at the Ranakpur Jain temple, to Udaipur." },
      { time: "Day 14", title: "Udaipur",
        text: "Jagdish temple, the City Palace, a boat on Lake Pichola, Fateh Sagar, Saheliyon Ki Bari and Bagore Ki Haveli." },
      { time: "Day 15", title: "Fly out of Udaipur", text: "Transfer to Udaipur airport for your flight to Delhi or onward." }
    ],
    includes: ["Private AC car and driver throughout", "14 nights hotel with breakfast and taxes, including one desert camp night with dinner",
               "Licensed guides in each city", "Two Ranthambore safaris in a shared gypsy", "Rickshaw ride in Old Delhi",
               "Camel ride at Khuri", "Boat ride on Lake Pichola", "Udaipur to Delhi flight", "Bottled water, tolls, parking and driver allowance"],
    excludes: ["International flights", "Monument and park entry tickets beyond the safaris", "Lunch and dinner except at the camp", "Camera fees", "Tips"],
    faqs: [
      ["Is this Rajasthan Wildlife and Camel Safari Tour private?", "Yes, it is fully private, with your own AC car, a professional driver and licensed English-speaking local guides for the whole journey."],
      ["Are monument entrance fees included?", "No. Monument entry tickets are paid at each site, and your guide buys them with you so you do not queue twice. Current fees are in our Taj Mahal ticket price guide."],
      ["Is hotel accommodation included in the tour?", "Yes, 14 nights with breakfast and taxes in handpicked 3, 4 or 5-star hotels of your choice. A without-hotel option is also available."],
      ["What is the cancellation policy?", "Cancel more than seven days before travel for a full refund of the deposit; closer to the date, costs already committed with hotels and transport are deducted. Our terms page has the details."],
      ["Is the Lake Pichola boat ride included?", "Yes, a boat ride on Lake Pichola is part of your Udaipur sightseeing."],
      ["Is the tiger safari included in the tour?", "Yes, you get two safaris in Ranthambore National Park, one in the morning and one in the afternoon, in a shared Gypsy."],
      ["Is the camel safari included in the tour?", "Yes. In Jaisalmer you will ride camels over the dunes at sunset, followed by folk dance and dinner at the desert camp."],
      ["Can this tour be customized?", "Yes. We can adjust the itinerary to your interests, pace and travel dates."]
    ],
    gallery: ["ranthambore", "jaisalmerCity", "udaipurLake"]
  }
  ,
  {
    slug: "8-days-north-india-wildlife-tour",
    title: "8 days North India wildlife tour",
    cat: "wildlife", catLabel: "Wildlife tour packages",
    route: "Delhi · Jaipur · Ranthambore · Bharatpur · Agra",
    days: 8, nights: 7, durationLabel: "8 days",
    price: 104000,
    img: IMG.tigerPortrait,
    summary: "Tigers in Ranthambore, migratory birds at Bharatpur and the Taj Mahal at the end — North India's best wildlife and its best-known sights in one private week.",
    facts: [["Duration", "8 days, 7 nights"], ["Start / end", "Delhi / Delhi"], ["Parks", "Ranthambore, Keoladeo (Bharatpur)"],
            ["Safaris", "Two jeep safaris in Ranthambore"], ["Transport", "Private AC car throughout"], ["Tour type", "Private"],
            ["Best season", "October to April"]],
    highlights: [
      "Morning and afternoon jungle safaris in Ranthambore, home of the Bengal tiger",
      "Keoladeo bird sanctuary at Bharatpur with a naturalist — over 350 species in winter",
      "Amber Fort, City Palace and Hawa Mahal in Jaipur",
      "Fatehpur Sikri, the Taj Mahal and Agra Fort",
      "Mathura and Vrindavan on the way back to Delhi"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi, city sightseeing",
        text: "Airport pickup and hotel check-in. Guided sightseeing of Raj Ghat, India Gate, the President's House, Humayun's Tomb, the Lotus Temple, Qutub Minar and Chhatarpur Temple." },
      { time: "Day 2", title: "Delhi to Jaipur",
        text: "About five hours to Jaipur. Check in, then an evening at Chokhi Dhani for Rajasthani folk music, dance and a village-style dinner." },
      { time: "Day 3", title: "Jaipur sightseeing",
        text: "Amber Fort on the hill, then the City Palace, Jantar Mantar, Birla Temple and a photo stop at Hawa Mahal." },
      { time: "Day 4", title: "Jaipur to Ranthambore",
        text: "About three and a half hours to Sawai Madhopur. Check in at a jungle resort beside the park and spend a quiet evening there." },
      { time: "Day 5", title: "Ranthambore safari day",
        text: "A morning and an afternoon jeep safari into the national park — Bengal tigers, leopards, sloth bears, sambar and a ruined thousand-year-old fort above the lakes." },
      { time: "Day 6", title: "Ranthambore to Bharatpur",
        text: "About four and a half hours to Bharatpur. In the afternoon, explore Keoladeo bird sanctuary with a naturalist by cycle-rickshaw — painted storks, sarus cranes and winter migrants." },
      { time: "Day 7", title: "Bharatpur to Agra via Fatehpur Sikri",
        text: "Early birding if you want it, then the deserted Mughal capital of Fatehpur Sikri on the way to Agra. Evening free." },
      { time: "Day 8", title: "Taj Mahal, Mathura, Vrindavan and Delhi",
        text: "The Taj Mahal and Agra Fort, a stop at Akbar's tomb at Sikandra, then Mathura and Vrindavan before the drive to Delhi and drop-off at your hotel or the airport." }
    ],
    includes: ["7 nights hotel with daily breakfast", "Private AC car and driver from Delhi and back",
               "Licensed English-speaking guides for sightseeing", "Two jeep safaris in Ranthambore with park permits",
               "Naturalist and rickshaw at Bharatpur", "Tolls, parking, fuel, driver allowance and taxes"],
    excludes: ["Flights", "Monument entry tickets", "Lunch and dinner", "Camera fees in the parks", "Tips and personal expenses"],
    faqs: [
      ["Is a tiger sighting guaranteed?", "No one can promise it, but Ranthambore is one of the best parks in India for tigers, and two safaris give you real chances."],
      ["When is Bharatpur best?", "November to February, when the migratory birds are in. The resident birds are there year-round."],
      ["Can we add more safaris?", "Yes. An extra night in Ranthambore adds two more drives — tell us when you enquire."],
      ["Is it suitable for children?", "Yes. The safaris are three hours each and the drives between parks are four to five hours at most."],
      ["What time do the Ranthambore safaris start?", "The morning drive leaves around sunrise and the afternoon drive a few hours before sunset, each lasting about three hours. Exact gate timings shift with the season, and your driver will have you at the gate in good time."],
      ["Is Ranthambore open all year?", "The core zones close for the monsoon, roughly July to September, which is why we run this tour from October to April. Within that window, the warmer months towards April often bring tigers out to the water."],
      ["What should we wear on safari?", "Neutral colours such as khaki, olive or beige, comfortable shoes, a hat and sunscreen. Winter mornings in an open jeep are surprisingly cold, so bring a warm jacket, gloves and a scarf for the dust."],
      ["Will we see the Taj Mahal if our last day is a Friday?", "The Taj Mahal is closed on Fridays, so we set your start date to keep Day 8 clear of it. If your dates cannot move, we adjust the Agra plan so you still see it on the way."],
      ["Are vegetarian meals easy to find on this tour?", "Very easy. Lunch and dinner are not included, so you eat where you like, and every hotel, jungle resort and roadside stop has plenty of vegetarian choice. Mathura and Vrindavan on the last day are almost entirely vegetarian."]
    ],
    gallery: ["ranthambore", "jungleSafari", "taj"]
  },
  {
    slug: "11-days-central-india-wildlife-tour",
    title: "11 days Central India wildlife tour",
    cat: "wildlife", catLabel: "Wildlife tour packages",
    route: "Delhi · Pench · Kanha · Bandhavgarh · Khajuraho · Agra",
    days: 11, nights: 10, durationLabel: "11 days",
    price: 168000,
    img: IMG.tigerGrass,
    summary: "Three of India's great tiger reserves — Pench, Kanha and Bandhavgarh — back to back, then the temples of Khajuraho and the Taj Mahal at sunrise.",
    facts: [["Duration", "11 days, 10 nights"], ["Start / end", "Delhi / Delhi"], ["Parks", "Pench, Kanha, Bandhavgarh"],
            ["Safaris", "Up to nine jeep safaris"], ["Transport", "Private AC car, flight to Nagpur, train to Agra"], ["Tour type", "Private"],
            ["Best season", "October to June; best tiger sightings March to May"]],
    highlights: [
      "Pench, Kanha and Bandhavgarh — the country that inspired The Jungle Book",
      "Bandhavgarh, with one of the highest densities of tigers in India",
      "Barasingha, the rare hard-ground swamp deer, in Kanha's meadows",
      "Leopards, sloth bears, wild dogs, gaur and over 250 bird species",
      "Khajuraho's UNESCO-listed temples and the Taj Mahal at sunrise"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Our representative meets you at the airport and drives you to your hotel. The rest of the day is yours." },
      { time: "Day 2", title: "Old and New Delhi",
        text: "A full day with your guide: Raj Ghat, Jama Masjid and the Red Fort in the old city, then Humayun's Tomb, Qutub Minar, India Gate and the government buildings of Lutyens' Delhi." },
      { time: "Day 3", title: "Fly to Nagpur, first safari in Pench",
        text: "Morning flight to Nagpur and about two hours by road to Pench Tiger Reserve. Check in and head out on your first evening jeep safari." },
      { time: "Day 4", title: "Pench safaris",
        text: "Morning and evening jeep safaris along the teak forests of the Pench river — tigers, leopards, wild dogs and rich birdlife." },
      { time: "Day 5", title: "Pench to Kanha",
        text: "A last morning safari in Pench, then about five hours to Kanha National Park. Evening at the lodge." },
      { time: "Day 6", title: "Kanha safaris",
        text: "Morning and evening safaris through Kanha's sal forests and open meadows, where the barasingha herds graze and tigers hunt." },
      { time: "Day 7", title: "Kanha to Bandhavgarh",
        text: "A final morning drive in Kanha, then about five hours to Bandhavgarh Tiger Reserve." },
      { time: "Day 8", title: "Bandhavgarh safaris",
        text: "Morning and evening jeep safaris in Bandhavgarh, below the old hill fort — the park best known for tiger sightings in Central India." },
      { time: "Day 9", title: "Bandhavgarh to Khajuraho",
        text: "About five hours to Khajuraho. The afternoon is free to rest after the early safari starts." },
      { time: "Day 10", title: "Khajuraho temples, train to Agra",
        text: "A guided morning at the Western and Eastern group of temples, famous for their carving. Drive to Jhansi and take the afternoon train to Agra." },
      { time: "Day 11", title: "Taj Mahal at sunrise, back to Delhi",
        text: "The Taj Mahal at first light and Agra Fort with your guide, then the expressway back to Delhi for your onward flight." }
    ],
    includes: ["10 nights in hotels and jungle lodges with daily breakfast", "Private AC car and driver for all transfers and road journeys",
               "Up to nine jeep safaris with park permits and a naturalist", "Licensed English-speaking guides for sightseeing",
               "Jhansi to Agra train tickets", "Tolls, parking, fuel, driver allowance and taxes"],
    excludes: ["Delhi to Nagpur flight (we book it at cost)", "Monument entry tickets", "Lunch and dinner", "Camera fees in the parks", "Tips"],
    faqs: [
      ["When are the parks closed?", "The core zones close for the monsoon, from July to mid-October. March to May gives the best tiger sightings as animals gather at water."],
      ["How many safaris are included?", "Up to nine — evening on arrival in Pench, then morning and evening drives in each park."],
      ["Is the flight included?", "We book the Delhi to Nagpur flight at cost so you can choose the timing. Everything on the ground is included."],
      ["Can we add Satpura or Panna?", "Yes. Both fit into this route with an extra two nights."],
      ["How long are the drives between the parks?", "About five hours each from Pench to Kanha, Kanha to Bandhavgarh and Bandhavgarh to Khajuraho, mostly on quiet rural roads through forest and villages. Your driver stops for tea and photographs whenever you like."],
      ["What do you need from us to book the safari permits?", "The name, passport number and nationality of each traveller, as the permits are issued in your name and released in advance in limited numbers. Carry the same passport on every safari, as it is checked at the gate."],
      ["What should we pack for the jungle?", "Neutral-coloured clothes, a hat, sunscreen, binoculars and a scarf for dust. From December to February the early drives in open jeeps are close to freezing, so warm layers and gloves matter; by April and May it is hot by mid-morning."],
      ["What is the train from Jhansi to Agra like?", "It is an afternoon train of a few hours, and the tickets are included. Your driver sees you onto the train at Jhansi and our representative meets you at Agra station to take you to your hotel."],
      ["What if our Taj Mahal morning falls on a Friday?", "The Taj Mahal is closed on Fridays, so we plan the dates to keep Day 11 clear of it. If your flights are fixed, we rearrange the Agra visit so you still see it before returning to Delhi."]
    ],
    gallery: ["jungleSafari", "khajuraho", "tajSunrise"]
  },
  {
    slug: "11-days-golden-triangle-with-jim-corbett",
    title: "11 days Golden Triangle with Jim Corbett tour",
    cat: "wildlife", catLabel: "Wildlife tour packages",
    route: "Delhi · Jaipur · Agra · Jim Corbett",
    days: 11, nights: 10, durationLabel: "11 days",
    price: 138000,
    img: IMG.corbettElephant,
    summary: "Delhi, Jaipur and Agra at an easy pace, then four days in the foothills of the Himalaya at Jim Corbett — India's oldest national park, with tigers, wild elephants and river forests.",
    facts: [["Duration", "11 days, 10 nights"], ["Start / end", "Delhi / Delhi"], ["Park", "Jim Corbett National Park"],
            ["Safaris", "Two jeep safaris and an elephant safari"], ["Transport", "Private AC car throughout"], ["Tour type", "Private"],
            ["Best season", "November to June"]],
    highlights: [
      "The full Golden Triangle — Delhi, Jaipur and Agra — with a guide in each city",
      "Jim Corbett, India's first national park, in the Himalayan foothills",
      "Jeep and elephant safaris for tigers, wild elephants, deer and crocodiles",
      "Over 600 species of birds along the Ramganga river",
      "The Taj Mahal at sunrise and Fatehpur Sikri on the way"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi",
        text: "Airport pickup and transfer to your hotel. The evening is free." },
      { time: "Day 2", title: "Delhi sightseeing",
        text: "Chandni Chowk, the Red Fort and Jama Masjid in Old Delhi, then Qutub Minar, the Lotus Temple and Akshardham." },
      { time: "Day 3", title: "Delhi to Jaipur",
        text: "About five hours to Jaipur. Check in and spend the evening at leisure." },
      { time: "Day 4", title: "Jaipur sightseeing",
        text: "Up to Amber Fort, then the City Palace, Jantar Mantar, Hawa Mahal and Birla Temple." },
      { time: "Day 5", title: "Jaipur to Agra via Fatehpur Sikri",
        text: "On the way to Agra, the abandoned Mughal city of Fatehpur Sikri — Salim Chishti's tomb and the Panch Mahal." },
      { time: "Day 6", title: "Taj Mahal and Agra",
        text: "The Taj Mahal at sunrise, Agra Fort and the Baby Taj with your guide." },
      { time: "Day 7", title: "Agra to Jim Corbett",
        text: "A long drive north to the foothills — about seven hours. Check in at your wildlife resort and rest." },
      { time: "Day 8", title: "Jeep safaris in Corbett",
        text: "Morning and afternoon jeep safaris through sal forest and grassland — tigers, elephants, spotted deer and the gharial in the Ramganga river." },
      { time: "Day 9", title: "Elephant safari and the outdoors",
        text: "An elephant safari, then a free afternoon for river walks, Corbett Falls or the Garjia temple on its rock in the Kosi river." },
      { time: "Day 10", title: "Corbett to Delhi",
        text: "A morning nature walk with a naturalist, then about six hours back to Delhi." },
      { time: "Day 11", title: "Departure",
        text: "Breakfast and transfer to the airport or station for your onward journey." }
    ],
    includes: ["10 nights in hotels and a wildlife resort with daily breakfast", "Private AC car and driver throughout",
               "Licensed English-speaking guides in Delhi, Jaipur and Agra", "Two jeep safaris and one elephant safari with permits",
               "Naturalist for the nature walk", "Tolls, parking, fuel, driver allowance and taxes"],
    excludes: ["Flights", "Monument entry tickets", "Lunch and dinner", "Camera fees in the park", "Adventure activities in Corbett", "Tips"],
    faqs: [
      ["Which zone of Corbett will we visit?", "Bijrani or Jhirna for day safaris, or Dhikala if you want to stay inside the park — Dhikala permits open 45 days ahead and go fast."],
      ["When is Corbett open?", "Dhikala and Bijrani close for the monsoon, roughly mid-June to mid-October. Jhirna stays open year-round."],
      ["Is the drive from Agra too long?", "It is the longest leg of the tour, about seven hours. We can break it with a night in Delhi if you prefer."],
      ["Can we skip Jaipur?", "Yes. A shorter seven-day version keeps Delhi, Agra and Corbett."],
      ["What if our Delhi sightseeing day is a Monday?", "The Red Fort and Akshardham are closed on Mondays, as is the Lotus Temple. We either plan your arrival so Day 2 is not a Monday, or swap them for Humayun's Tomb, India Gate and Raj Ghat."],
      ["What happens if our Agra day falls on a Friday?", "The Taj Mahal is closed on Fridays, so we set the dates to keep Day 6 clear. If your dates are fixed, we switch the Agra and Fatehpur Sikri days around so you still see the Taj at sunrise."],
      ["What time do the Corbett jeep safaris run?", "The morning safari starts around sunrise and the afternoon one in the mid-afternoon, each about three to four hours. Gate timings change with the season and your naturalist and driver handle the check-in."],
      ["What can we do in Corbett apart from the safaris?", "River walks, Corbett Falls and the Garjia temple are part of the free afternoon. Activities such as river rafting in season, ziplining or angling can be arranged locally and are paid separately."],
      ["What should we wear in Corbett?", "Neutral, earthy colours, comfortable shoes and a hat. From November to February the foothill mornings are cold, so bring a warm jacket and gloves for the open jeep; by May and June it is hot during the day."]
    ],
    gallery: ["tigerForest", "amber", "taj"]
  },
  {
    slug: "16-days-india-wildlife-tour",
    title: "16 days India wildlife tour, Corbett to Kanha",
    cat: "wildlife", catLabel: "Wildlife tour packages",
    route: "Delhi · Corbett · Ranthambore · Bharatpur · Agra · Khajuraho · Bandhavgarh · Kanha · Mumbai",
    days: 16, nights: 15, durationLabel: "16 days",
    price: 228000,
    img: IMG.tigerForest,
    summary: "The great wildlife journey of North and Central India — five national parks from the Himalayan foothills to the sal forests of Kanha, with the Taj Mahal and Khajuraho between them.",
    facts: [["Duration", "16 days, 15 nights"], ["Start / end", "Delhi / Mumbai"], ["Parks", "Corbett, Ranthambore, Bharatpur, Bandhavgarh, Kanha"],
            ["Safaris", "Jeep safaris in every tiger reserve"], ["Transport", "Private AC car, AC train, flight to Mumbai"], ["Tour type", "Private"],
            ["Best season", "November to May"]],
    highlights: [
      "Five parks: Corbett, Ranthambore, Bharatpur, Bandhavgarh and Kanha",
      "Bengal tigers, leopards, wild elephants, sloth bears and wild dogs",
      "Birding at Keoladeo, a UNESCO World Heritage wetland",
      "The Taj Mahal, Agra Fort and Akbar's tomb at Sikandra",
      "Khajuraho's Chandela temples on the way into Central India"
    ],
    itinerary: [
      { time: "Day 1", title: "Arrive in Delhi, city tour",
        text: "Airport pickup and check-in, then Old and New Delhi: Qutub Minar, Humayun's Tomb, the Red Fort, India Gate, Raj Ghat, Jama Masjid and Chandni Chowk." },
      { time: "Day 2", title: "Delhi to Corbett",
        text: "About six hours north to Corbett National Park. Evening at the resort." },
      { time: "Day 3", title: "Corbett safaris",
        text: "Jeep safaris through the Himalayan foothill forests — tigers, elephants and the birds of the Ramganga." },
      { time: "Day 4", title: "Another day in Corbett",
        text: "More time in the park for tigers, leopards, wild dogs, sloth bears and porcupines." },
      { time: "Day 5", title: "Corbett to Delhi",
        text: "Back to Delhi by road. Evening free." },
      { time: "Day 6", title: "Train to Ranthambore",
        text: "AC train from Delhi to Sawai Madhopur and a short drive to your lodge beside Ranthambore Tiger Reserve." },
      { time: "Day 7", title: "Ranthambore safaris",
        text: "A full day of game drives in Ranthambore, among lakes, ruins and the old fort." },
      { time: "Day 8", title: "Ranthambore to Bharatpur",
        text: "About four and a half hours to Bharatpur and an afternoon of birdwatching with a naturalist in Keoladeo National Park." },
      { time: "Day 9", title: "Bharatpur to Agra",
        text: "Early birding, then on to Agra for the Taj Mahal, Agra Fort and Sikandra." },
      { time: "Day 10", title: "Agra to Khajuraho",
        text: "A long drive south into Bundelkhand to Khajuraho. Evening free." },
      { time: "Day 11", title: "Khajuraho temples, on to Bandhavgarh",
        text: "The Western and Eastern temple groups in the morning, then about five hours to Bandhavgarh National Park." },
      { time: "Day 12", title: "Bandhavgarh safaris",
        text: "A full day of jeep safaris in one of the best parks in India for tiger sightings." },
      { time: "Day 13", title: "Bandhavgarh to Kanha",
        text: "About five hours to Kanha, the 1,945 square kilometre tiger reserve of the Maikal hills." },
      { time: "Day 14", title: "Kanha safaris",
        text: "Morning and evening drives through sal forest and meadows — tigers, barasingha, gaur and wild dogs." },
      { time: "Day 15", title: "Kanha to Nagpur, fly to Mumbai",
        text: "Drive to Nagpur and an evening flight to Mumbai. Transfer to your hotel." },
      { time: "Day 16", title: "Depart from Mumbai",
        text: "A free morning, then transfer to Mumbai airport for your flight home or back to Delhi." }
    ],
    includes: ["15 nights in hotels and jungle lodges with daily breakfast", "Private AC car and driver for all road journeys",
               "Jeep safaris in Corbett, Ranthambore, Bandhavgarh and Kanha with permits", "Naturalist at Bharatpur",
               "Delhi to Sawai Madhopur AC train tickets", "Licensed guides in Delhi, Agra and Khajuraho",
               "Tolls, parking, fuel, driver allowance and taxes"],
    excludes: ["Nagpur to Mumbai flight (booked at cost)", "International flights", "Monument entry tickets",
               "Lunch and dinner", "Camera fees in the parks", "Tips"],
    faqs: [
      ["Is sixteen days too long?", "It is a big trip, but the parks are spaced so there is never more than one long drive in a row, and each reserve gets at least one full day."],
      ["Can it end in Delhi instead of Mumbai?", "Yes. We change the last flight from Nagpur to Delhi."],
      ["When should we go?", "November to May. Central Indian parks close from July to mid-October, Corbett from mid-June."],
      ["Can we shorten it?", "Yes — the North India half (Corbett, Ranthambore, Bharatpur, Agra) or the Central India half both work on their own."],
      ["How long is the drive from Agra to Khajuraho?", "It is the longest day of the tour, roughly eight hours with stops for meals and tea. If you prefer, we can make part of the journey by train via Jhansi and meet you there with the car."],
      ["Do you book the Nagpur to Mumbai flight?", "Yes. We book it at cost once you confirm, so you can choose the timing, and it is added to your written price before you pay anything."],
      ["What do you need from us for the safari permits?", "The name, passport number and nationality of each traveller, as permits are issued in your name and released in limited numbers in advance. Carry the same passport on every safari, as it is checked at the gate."],
      ["What clothes should we pack for five different parks?", "Layers. Corbett and the winter months in Central India mean cold early mornings in open jeeps, while April and May are hot everywhere by mid-morning. Neutral colours, a hat, sunscreen, binoculars and a scarf for dust cover everything."],
      ["What if our Agra day is a Friday?", "The Taj Mahal is closed on Fridays, so we plan the dates to keep Day 9 clear. If your dates are fixed, we rearrange the order so you still see the Taj."]
    ],
    gallery: ["leopard", "corbettElephant", "khajuraho"]
  }
  ,
  {
    slug: "old-delhi-heritage-tour-by-rickshaw",
    title: "Old Delhi heritage tour by rickshaw and car",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Red Fort · Jama Masjid · Chandni Chowk · Raj Ghat",
    days: 1, nights: 0, durationLabel: "5 hours",
    price: 3900,
    img: IMG.redFort,
    summary: "Shah Jahan's walled city up close — the Red Fort, Jama Masjid, a cycle-rickshaw through the lanes of Chandni Chowk and the spice market, with a private car waiting at each end.",
    facts: [["Duration", "About 5 hours"], ["Start", "Your hotel in Delhi, Noida or Gurgaon"], ["Transport", "Private AC car and cycle-rickshaw"],
            ["Tour type", "Private"], ["Guide", "Licensed, English speaking"], ["Best time", "8:30 am start, before the lanes fill"]],
    highlights: [
      "Cycle-rickshaw ride through Chandni Chowk, Delhi's oldest market",
      "Jama Masjid, India's largest mosque, built by Shah Jahan",
      "The Red Fort, a UNESCO World Heritage Site",
      "Khari Baoli spice market and the lanes of Kinari Bazaar",
      "Raj Ghat, the memorial to Mahatma Gandhi"
    ],
    itinerary: [
      { time: "8:30 AM", title: "Pickup from your hotel",
        text: "Your driver and guide collect you from your hotel in an air-conditioned car." },
      { time: "9:15 AM", title: "Red Fort",
        text: "A guided walk through the Lahori Gate, the Diwan-i-Am and the Diwan-i-Khas of the Mughal emperors' palace-fortress." },
      { time: "10:30 AM", title: "Rickshaw through Chandni Chowk",
        text: "Swap the car for a cycle-rickshaw: Chandni Chowk, Kinari Bazaar's wedding stalls and the spice sacks of Khari Baoli." },
      { time: "11:30 AM", title: "Jama Masjid",
        text: "The great Friday mosque of Shah Jahan, with views over the old city from its courtyard." },
      { time: "12:30 PM", title: "Raj Ghat, then back to your hotel",
        text: "A quiet stop at Gandhi's memorial on the Yamuna, then the drive back to your hotel." }
    ],
    includes: ["Private AC car and driver", "Licensed English-speaking guide", "Cycle-rickshaw ride in Old Delhi",
               "Bottled water", "Parking, fuel and taxes"],
    excludes: ["Monument entry tickets", "Food and drinks", "Camera fees", "Tips"],
    faqs: [
      ["Is the Red Fort open every day?", "It is closed on Mondays. On Mondays we swap it for Humayun's Tomb."],
      ["Is the rickshaw ride safe?", "Yes. The rickshaw pullers work with us regularly and your guide rides alongside you."],
      ["What should we wear to Jama Masjid?", "Covered shoulders and knees. Robes are provided at the gate if needed, and shoes are left at the entrance."],
      ["Can you pick us up from Gurgaon or Noida?", "Yes, from any hotel in Delhi, Noida or Gurgaon. From Gurgaon or Noida we may collect you a little earlier to stay ahead of the traffic into Old Delhi."],
      ["Can we try street food in Chandni Chowk?", "Yes. Food is not included, but your guide knows the well-known, busy stalls where everything is cooked fresh in front of you, and can suggest gentler choices if you are new to Indian food."],
      ["Can we visit Jama Masjid on a Friday?", "Yes, but visitors are not allowed in during the midday Friday prayers. On Fridays we change the order and visit the mosque earlier in the morning."],
      ["Is this tour suitable for elderly travellers?", "Mostly, yes. The rickshaw does the work in the lanes, but the Red Fort involves some walking and Jama Masjid has a long flight of steps, so tell us and your guide will set an easy pace."],
      ["Is it safe for a solo woman traveller?", "Yes. It is a private tour with your own guide beside you throughout, and our team has been running it for years. The lanes are crowded, so keep your bag in front of you as you would in any busy market."],
      ["How much should we tip?", "Tips are not included and are entirely up to you. Many guests give something to the guide, the driver and the rickshaw puller if they have enjoyed the morning."]
    ],
    gallery: ["redFort", "humayun", "craftsShop"]
  },
  {
    slug: "new-delhi-sunrise-city-tour",
    title: "New Delhi sunrise city tour by car",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "India Gate · Humayun's Tomb · Qutub Minar · Lodhi Garden",
    days: 1, nights: 0, durationLabel: "6 hours",
    price: 4500,
    img: IMG.humayun,
    summary: "Delhi before the traffic: India Gate in the first light, a quiet walk in Lodhi Garden, and Humayun's Tomb and Qutub Minar as the gates open — back at your hotel by lunch.",
    facts: [["Duration", "About 6 hours"], ["Start", "5:30 am from your hotel"], ["Transport", "Private AC car"],
            ["Tour type", "Private"], ["Guide", "Licensed, English speaking"], ["Return", "Around noon"]],
    highlights: [
      "India Gate and Rajpath at sunrise, almost empty",
      "Morning walk in Lodhi Garden among the 15th-century tombs",
      "Humayun's Tomb, the Mughal garden tomb that inspired the Taj Mahal",
      "Qutub Minar, the 73-metre victory tower",
      "Breakfast stop and back at your hotel by midday"
    ],
    itinerary: [
      { time: "5:30 AM", title: "Pickup from your hotel", text: "An early start to beat Delhi's traffic and heat." },
      { time: "6:00 AM", title: "India Gate and Kartavya Path",
        text: "Sunrise at India Gate, with a drive past Rashtrapati Bhavan and the government buildings of Lutyens' Delhi." },
      { time: "7:00 AM", title: "Lodhi Garden", text: "A walk among the tombs of the Sayyid and Lodi sultans, with Delhi's morning walkers." },
      { time: "8:00 AM", title: "Breakfast and Humayun's Tomb",
        text: "A breakfast stop, then Humayun's Tomb as it opens — red sandstone, white marble and the first great Mughal garden." },
      { time: "10:00 AM", title: "Qutub Minar", text: "The tower, the iron pillar and the ruins of Delhi's first mosque." },
      { time: "12:00 PM", title: "Back to your hotel", text: "Drop-off at your hotel or anywhere in Delhi NCR." }
    ],
    includes: ["Private AC car and driver", "Licensed English-speaking guide", "Bottled water", "Parking, fuel and taxes"],
    excludes: ["Monument entry tickets", "Breakfast", "Camera fees", "Tips"],
    faqs: [
      ["Why start so early?", "Delhi's roads are empty at dawn, the light is best for photographs, and you are done before the midday heat."],
      ["Can we add Old Delhi?", "Yes. Add the Red Fort and a rickshaw through Chandni Chowk and the tour becomes a full day."],
      ["Is breakfast included?", "No. We stop at a café on the way to Humayun's Tomb and you choose and pay for what you like. Tell us if you prefer somewhere specific and we will plan around it."],
      ["Can we do this tour on any day of the week?", "Yes. India Gate, Lodhi Garden, Humayun's Tomb and Qutub Minar are all open every day, so it works well on a Monday when the Red Fort is closed."],
      ["What happens if it is foggy in winter?", "In December and January, Delhi mornings can be foggy and the sunrise at India Gate may be soft or hidden. The tour still runs, and your guide can shuffle the order so you reach the monuments as the light clears."],
      ["Can you pick us up from Gurgaon or Noida?", "Yes. Pickup is from your hotel anywhere in Delhi NCR, and the empty early-morning roads make the journey quick. Drop-off can also be anywhere in Delhi NCR."],
      ["How much walking is involved?", "A gentle walk in Lodhi Garden and easy, level paths at Humayun's Tomb and Qutub Minar. It suits most ages, and your guide will keep to your pace with plenty of rests."],
      ["Do we need to buy entry tickets in advance?", "No. Entry tickets are not included, but your guide helps you buy them at Humayun's Tomb and Qutub Minar on the spot. India Gate and Lodhi Garden are free."],
      ["Can you drop us at the airport after the tour?", "Yes. Bring your luggage in the car and we can finish at the airport instead of your hotel, which suits an afternoon or evening flight."]
    ],
    gallery: ["indiaGate", "humayun", "qutub"]
  },
  {
    slug: "new-delhi-luxury-car-tour",
    title: "New Delhi luxury car city tour",
    cat: "delhi", catLabel: "New Delhi tour packages",
    route: "Old and New Delhi · Full day",
    days: 1, nights: 0, durationLabel: "8 hours",
    price: 12500,
    img: IMG.lotusTemple,
    summary: "A full day of Old and New Delhi in a chauffeur-driven luxury car, with a senior guide, lunch at a five-star hotel and a pace set entirely by you.",
    facts: [["Duration", "About 8 hours"], ["Car", "Mercedes E-Class, BMW 5 Series or similar"], ["Tour type", "Private"],
            ["Guide", "Senior licensed guide"], ["Lunch", "Five-star hotel restaurant"], ["Pickup", "Hotel or airport in Delhi NCR"]],
    highlights: [
      "Chauffeur-driven Mercedes, BMW or similar for the whole day",
      "Red Fort, Jama Masjid and Chandni Chowk in Old Delhi",
      "Humayun's Tomb, Qutub Minar, the Lotus Temple and India Gate",
      "Lunch at a five-star hotel",
      "Senior guide and a flexible, unhurried schedule"
    ],
    itinerary: [
      { time: "9:00 AM", title: "Pickup in your luxury car", text: "Your chauffeur and senior guide meet you at your hotel." },
      { time: "9:30 AM", title: "Old Delhi", text: "The Red Fort, Jama Masjid and a short rickshaw through Chandni Chowk if you would like it." },
      { time: "12:00 PM", title: "Raj Ghat and India Gate", text: "Gandhi's memorial, then a drive down Kartavya Path past the President's House." },
      { time: "1:00 PM", title: "Lunch at a five-star hotel", text: "An unhurried lunch at one of New Delhi's leading hotels." },
      { time: "2:30 PM", title: "Humayun's Tomb and the Lotus Temple", text: "The Mughal garden tomb, then the Bahá'í Lotus Temple." },
      { time: "4:00 PM", title: "Qutub Minar and back", text: "The Qutub complex, then back to your hotel by about 5:30 pm." }
    ],
    includes: ["Luxury car with chauffeur for 8 hours", "Senior licensed guide", "Lunch at a five-star hotel",
               "Monument entry tickets", "Bottled water, parking and taxes"],
    excludes: ["Camera fees", "Shopping", "Tips"],
    faqs: [
      ["Which cars do you use?", "Mercedes E-Class, BMW 5 Series, Audi A6 or similar, depending on availability. Tell us if you have a preference."],
      ["Can the tour start from the airport?", "Yes. Many guests do this on a long layover — we meet you at arrivals."],
      ["Are monument entry tickets included?", "Yes. All entry tickets on the itinerary are included and your guide handles them, so you walk straight in. Only camera fees, shopping and tips are extra."],
      ["What if we take the tour on a Monday?", "The Red Fort and the Lotus Temple are closed on Mondays. We replace them with other highlights such as Lodhi Garden or a longer stop at Humayun's Tomb, so the day stays just as full."],
      ["Can the lunch cater for vegetarian or other diets?", "Yes. Five-star hotel restaurants handle vegetarian, vegan, Jain and gluten-free meals easily. Let us know when you book and we will pass it on."],
      ["Can we change the order or skip some places?", "Of course. The itinerary is a suggestion and the pace is yours, so your guide can spend longer where you are enjoying yourself and skip anything that does not interest you."],
      ["Will you take us shopping?", "Only if you ask. We never force shopping stops, but if you would like to visit a market or a craft store, your guide can suggest good places and fit them into the day."],
      ["Can we keep the car for longer than eight hours?", "Usually, yes. Let us know in advance or on the day and we will confirm the cost of the extra time before it starts."],
      ["Is there a dress code for the day?", "Smart casual works well for the five-star lunch. For Jama Masjid, covered shoulders and knees are needed and shoes are left at the entrance, so comfortable slip-on shoes help."]
    ],
    gallery: ["lotusTemple", "redFort", "indiaGate"]
  }
  ,
  {
    slug: "agra-local-sightseeing-tour",
    title: "Agra local sightseeing tour by car with guide",
    cat: "taj-mahal", catLabel: "Taj Mahal tour packages",
    route: "Taj Mahal · Agra Fort · Baby Taj · Mehtab Bagh",
    days: 1, nights: 0, durationLabel: "8 hours",
    price: 3500,
    img: IMG.agraFort,
    summary: "A full day of Agra sightseeing from your Agra hotel or the railway station: the Taj Mahal, Agra Fort, the Baby Taj and sunset at Mehtab Bagh, with a private car and a licensed local guide.",
    facts: [["Duration", "About 8 hours"], ["Start", "Your Agra hotel, Agra Cantt or Agra Fort station"], ["Transport", "Private AC car"],
            ["Tour type", "Private"], ["Guide", "Licensed, English speaking"], ["Closed", "Taj Mahal closed on Fridays"]],
    highlights: [
      "The Taj Mahal with a licensed local guide",
      "Agra Fort and the Musamman Burj, where Shah Jahan spent his last years",
      "Itimad-ud-Daulah, the 'Baby Taj', with inlay that came before the Taj Mahal's",
      "Sunset over the Taj from Mehtab Bagh across the river",
      "Pickup from any Agra hotel or railway station"
    ],
    itinerary: [
      { time: "7:00 AM", title: "Pickup in Agra", text: "Your driver and guide collect you from your hotel or the railway station." },
      { time: "7:30 AM", title: "The Taj Mahal", text: "Up to three hours inside the Taj Mahal — the story, the inlay, the best photograph points." },
      { time: "10:30 AM", title: "Breakfast break", text: "A break at your hotel or a local café." },
      { time: "11:30 AM", title: "Agra Fort", text: "The palaces of Akbar, Jahangir and Shah Jahan, and the view of the Taj from the Musamman Burj." },
      { time: "1:30 PM", title: "Lunch and a marble inlay workshop", text: "Lunch, then an optional twenty minutes with the inlay craftsmen — there is no obligation to buy." },
      { time: "3:30 PM", title: "The Baby Taj", text: "Itimad-ud-Daulah, the quiet marble tomb on the far bank of the Yamuna." },
      { time: "5:00 PM", title: "Sunset at Mehtab Bagh", text: "The Taj Mahal from the moonlight garden across the river, then back to your hotel or station." }
    ],
    includes: ["Private AC car and driver for the day", "Licensed English-speaking guide", "Bottled water", "Parking, fuel and taxes"],
    excludes: ["Monument entry tickets", "Meals", "Camera fees", "Tips"],
    faqs: [
      ["Is this tour for people already staying in Agra?", "Yes — it starts and ends in Agra. If you are coming from Delhi, see our same day Agra tour by car."],
      ["Can you pick us up from the railway station?", "Yes, from Agra Cantt, Agra Fort or Raja ki Mandi station. Send us your train number."],
      ["What if we are in Agra on a Friday?", "The Taj Mahal is closed, so we swap it for Fatehpur Sikri and Akbar's Tomb, and see the Taj from Mehtab Bagh."],
      ["Do we have to visit the marble inlay workshop?", "No. It is an optional twenty minutes to watch the craftsmen at work, and you can skip it entirely. We never force shopping and there is no obligation to buy."],
      ["What can we take inside the Taj Mahal?", "Keep it light: phones, cameras, a small bag and a bottle of water are fine. Food, tobacco, tripods, drones and large bags are not allowed, so leave them in the car."],
      ["Can we see the Taj Mahal at sunrise instead?", "Yes. We simply collect you earlier so you are at the gate when it opens around sunrise, and the rest of the day moves forward to match."],
      ["Do we need to book Taj Mahal tickets in advance?", "No. Entry tickets are not included, but your guide helps you buy them on the morning, usually online to skip the queue. Foreign visitors should carry their passport."],
      ["Is the Taj Mahal suitable for wheelchair users or elderly travellers?", "Largely, yes. Electric buses run from the parking area to the gate, and wheelchairs are available at the entrance, though the main mausoleum platform has steps. Tell us in advance and your guide will plan the easiest route."],
      ["What if it is foggy in winter?", "In December and January the Taj Mahal can sit in morning mist until the sun burns it off. Your guide can switch the order and return to the best viewpoints once it clears, and the Mehtab Bagh sunset gives you a second look."]
    ],
    gallery: ["taj", "agraFortPalace", "babyTaj"]
  },
  {
    slug: "mathura-vrindavan-day-tour-from-agra",
    title: "Mathura Vrindavan day tour from Agra",
    cat: "same-day", catLabel: "Same day tour packages",
    route: "Agra · Mathura · Vrindavan · Agra",
    days: 1, nights: 0, durationLabel: "10 hours",
    price: 4200,
    img: IMG.premMandir,
    summary: "Krishna's birthplace and the temple town where he grew up, in one private day from Agra — Krishna Janmabhoomi, Dwarkadhish, Banke Bihari, ISKCON and Prem Mandir lit up after dark.",
    facts: [["Duration", "About 10 hours"], ["Start", "Your Agra hotel or railway station"], ["Transport", "Private AC car"],
            ["Tour type", "Private"], ["Guide", "Local guide in Mathura and Vrindavan"], ["Distance", "About 55 km to Mathura"]],
    highlights: [
      "Shri Krishna Janmabhoomi, the birthplace of Lord Krishna",
      "Dwarkadhish Temple and Vishram Ghat in old Mathura",
      "Banke Bihari Temple, the most revered shrine in Vrindavan",
      "ISKCON's Krishna Balaram Mandir",
      "Prem Mandir lit up in colour after dark"
    ],
    itinerary: [
      { time: "8:00 AM", title: "Leave Agra", text: "About an hour and a quarter to Mathura by the expressway." },
      { time: "9:30 AM", title: "Krishna Janmabhoomi and Dwarkadhish", text: "The birthplace temple, then Dwarkadhish Temple and Vishram Ghat in the old city." },
      { time: "12:00 PM", title: "Lunch", text: "A vegetarian lunch — Braj is a vegetarian region." },
      { time: "1:30 PM", title: "Vrindavan", text: "ISKCON's Krishna Balaram Mandir and a walk through the old lanes while the bigger temples rest." },
      { time: "4:30 PM", title: "Banke Bihari", text: "Banke Bihari as it reopens for the evening darshan." },
      { time: "6:30 PM", title: "Prem Mandir", text: "The white marble temple as the evening lights come on, then the drive back to Agra." }
    ],
    includes: ["Private AC car and driver", "Local guide in Mathura and Vrindavan", "Bottled water", "Tolls, parking, fuel and taxes"],
    excludes: ["Meals", "Temple donations", "Tips"],
    faqs: [
      ["Can this tour start from Delhi?", "Yes. From Delhi we usually stop in Vrindavan and Mathura on the way and continue to Agra for the night."],
      ["Can we take phones into the temples?", "Not into all of them — the Krishna Janmabhoomi complex does not allow phones or cameras. Leave them in the car."],
      ["Can we add the elephant conservation centre?", "Yes. The Wildlife SOS elephant centre is just outside Mathura; it needs to be booked in advance."],
      ["What should we wear to the temples?", "Modest clothing that covers shoulders and knees. Shoes come off at every temple, so slip-on shoes and a pair of socks help, especially on hot marble in summer."],
      ["Why is Banke Bihari visited so late in the day?", "The major Vrindavan temples close in the early afternoon and reopen for evening darshan. We plan the day around those hours, so you reach Banke Bihari just as the doors open again."],
      ["Are non-Hindus welcome in the temples?", "Yes. Visitors of all faiths are welcome at every temple on this tour, and your guide explains the customs as you go."],
      ["Are the monkeys in Vrindavan a problem?", "They are famous for snatching glasses, phones and bags. Keep sunglasses and spectacles tucked away in the old lanes and follow your guide's advice, and you will be fine."],
      ["How crowded does it get?", "Weekends and festivals such as Janmashtami and Holi bring huge crowds, especially at Banke Bihari. A weekday is calmer, and with young children or elderly travellers your guide will pick quieter moments."],
      ["Will we be pressured to make donations?", "No. Donations are entirely your choice and not included in the price. Your guide will steer you away from anyone pushing for money at the temples."]
    ],
    gallery: ["premMandir", "jaliScreen", "taj"]
  }
];

/* Golden Triangle durations shown in the home-page selector */
const GT_OPTIONS = ["3 days", "4 days", "5 days", "6 days", "Custom"];

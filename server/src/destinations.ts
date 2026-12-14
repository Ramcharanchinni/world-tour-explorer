// Curated destination records. This file is the single source of truth: the app
// reads it through /api/destinations and the trip planner is grounded in it.
//
// Prices are rough per-night / per-day ranges in USD for planning only. They are
// estimates, not quotes — the app always asks the traveller to verify them.

export type Category = "nature" | "waterfall" | "historic";

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: "Africa" | "Asia" | "Europe" | "North America" | "South America" | "Oceania" | "Middle East";
  categories: Category[];
  /** English Wikipedia page title, used by the app to load a photo. */
  wikiTitle: string;
  /** Wikipedia page to read about the place, when the photo page is a single sight. */
  readTitle?: string;
  summary: string;
  highlights: string[];
  bestMonths: string;
  reach: {
    gateway: string;
    steps: string[];
  };
  stay: {
    base: string;
    budgetPerNightUSD: [number, number];
    midPerNightUSD: [number, number];
    tip: string;
  };
  /** Rough daily spend for a budget traveller, excluding long-haul flights. */
  dailyBudgetUSD: [number, number];
  cautions: string[];
  officialSite?: { label: string; url: string };
}

/** Date the records below were last reviewed by a person. Shown in the app. */
export const DATA_REVIEWED = "2026-12-13";

export const destinations: Destination[] = [
  {
    id: "banff",
    name: "Banff National Park",
    country: "Canada",
    region: "North America",
    categories: ["nature"],
    wikiTitle: "Banff_National_Park",
    summary:
      "Turquoise glacial lakes, Rocky Mountain peaks and easy-to-reach trailheads in Canada's oldest national park.",
    highlights: ["Lake Louise and Moraine Lake", "Icefields Parkway drive", "Johnston Canyon", "Banff Gondola"],
    bestMonths: "June–September for hiking; December–March for skiing",
    reach: {
      gateway: "Calgary International Airport (YYC)",
      steps: [
        "Fly to Calgary (YYC).",
        "Take an airport shuttle bus or rent a car: about 1.5 hours to Banff town.",
        "Use Roam Transit buses and Parks Canada shuttles for Lake Louise and Moraine Lake (private cars are restricted at Moraine Lake).",
      ],
    },
    stay: {
      base: "Banff town or Canmore (cheaper, 20 minutes away)",
      budgetPerNightUSD: [40, 90],
      midPerNightUSD: [150, 300],
      tip: "Hostels and Canmore motels are the affordable picks; summer sells out months ahead.",
    },
    dailyBudgetUSD: [80, 140],
    cautions: [
      "A Parks Canada pass is required to stop in the park.",
      "Bear country: carry bear spray on trails and check trail advisories.",
      "Lake shuttles need advance reservation in summer.",
    ],
    officialSite: { label: "Parks Canada – Banff", url: "https://parks.canada.ca/pn-np/ab/banff" },
  },
  {
    id: "milford-sound",
    name: "Milford Sound (Piopiotahi)",
    country: "New Zealand",
    region: "Oceania",
    categories: ["nature", "waterfall"],
    wikiTitle: "Milford_Sound",
    summary:
      "A fiord of sheer rock walls and waterfalls in Fiordland National Park, at its most dramatic right after rain.",
    highlights: ["Fiord cruise past Stirling Falls", "Mitre Peak views", "Milford Road stops (Mirror Lakes, The Chasm)", "Key Summit hike"],
    bestMonths: "November–April (warmer, longer days); it rains year-round",
    reach: {
      gateway: "Queenstown Airport (ZQN)",
      steps: [
        "Fly to Queenstown (ZQN), usually via Auckland or Christchurch.",
        "Bus or drive to Te Anau (about 2 hours).",
        "Continue on the Milford Road by coach or car (about 2 hours from Te Anau). Coach-and-cruise day trips also run from Queenstown.",
      ],
    },
    stay: {
      base: "Te Anau",
      budgetPerNightUSD: [25, 70],
      midPerNightUSD: [110, 220],
      tip: "Stay in Te Anau rather than Queenstown: it halves the drive and costs less.",
    },
    dailyBudgetUSD: [70, 120],
    cautions: [
      "The Milford Road can close for avalanche risk or snow in winter and spring — check road status on the day.",
      "No fuel or mobile coverage for most of the road past Te Anau.",
    ],
    officialSite: { label: "Department of Conservation – Fiordland", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/" },
  },
  {
    id: "ha-long-bay",
    name: "Ha Long Bay",
    country: "Vietnam",
    region: "Asia",
    categories: ["nature"],
    wikiTitle: "Hạ_Long_Bay",
    summary:
      "Nearly two thousand limestone islands rising from emerald water in the Gulf of Tonkin, best seen from a boat.",
    highlights: ["Overnight or day cruise", "Kayaking through karst lagoons", "Sung Sot cave", "Quieter Lan Ha Bay via Cat Ba island"],
    bestMonths: "October–December and March–May (clearer skies, fewer storms)",
    reach: {
      gateway: "Noi Bai International Airport, Hanoi (HAN)",
      steps: [
        "Fly to Hanoi (HAN).",
        "Take a limousine van or bus on the expressway to Ha Long (about 2.5 hours), or to Hai Phong for the Cat Ba ferry.",
        "Board your cruise at Tuan Chau or Ha Long International Cruise Port.",
      ],
    },
    stay: {
      base: "Cat Ba island (budget) or an overnight boat",
      budgetPerNightUSD: [10, 30],
      midPerNightUSD: [90, 200],
      tip: "Cat Ba guesthouses plus a day boat into Lan Ha Bay is the cheapest way to see the karsts.",
    },
    dailyBudgetUSD: [30, 60],
    cautions: [
      "Cruises are cancelled during typhoons (most likely July–September).",
      "Book boats with a licensed operator and check recent reviews; quality varies widely.",
    ],
  },
  {
    id: "torres-del-paine",
    name: "Torres del Paine National Park",
    country: "Chile",
    region: "South America",
    categories: ["nature"],
    wikiTitle: "Torres_del_Paine_National_Park",
    summary:
      "Granite towers, blue glaciers and windswept steppe at the southern tip of Patagonia, home of the W and O treks.",
    highlights: ["Base of the Towers hike", "Grey Glacier", "French Valley", "Guanaco and condor spotting"],
    bestMonths: "November–March (southern summer)",
    reach: {
      gateway: "Punta Arenas (PUQ) or Puerto Natales (PNT) airports",
      steps: [
        "Fly from Santiago to Punta Arenas (about 3.5 hours) or, in season, directly to Puerto Natales.",
        "Bus from Punta Arenas to Puerto Natales (about 3 hours).",
        "Morning bus from Puerto Natales to the park entrances (about 2 hours).",
      ],
    },
    stay: {
      base: "Puerto Natales, then campsites or refugios inside the park",
      budgetPerNightUSD: [15, 50],
      midPerNightUSD: [120, 280],
      tip: "Camping with your own gear is far cheaper than refugio beds; both must be booked in advance.",
    },
    dailyBudgetUSD: [60, 120],
    cautions: [
      "Campsites and refugios on the W and O treks must be reserved ahead; you can be turned back without bookings.",
      "Park entry tickets are bought online in advance.",
      "Wind is extreme and weather changes within minutes — pack layers and waterproofs.",
    ],
  },
  {
    id: "yosemite",
    name: "Yosemite National Park",
    country: "United States",
    region: "North America",
    categories: ["nature", "waterfall"],
    wikiTitle: "Yosemite_National_Park",
    summary:
      "A granite valley of giant cliffs, sequoias and some of the tallest waterfalls in North America.",
    highlights: ["Yosemite Falls and Bridalveil Fall", "Tunnel View", "Glacier Point", "Mist Trail to Vernal Fall"],
    bestMonths: "May–June for peak waterfalls; September–October for fewer crowds",
    reach: {
      gateway: "Fresno Yosemite (FAT), or San Francisco (SFO) / Oakland (OAK)",
      steps: [
        "Fly to Fresno (closest) or the San Francisco Bay Area.",
        "Drive 1.5 hours from Fresno or about 4 hours from San Francisco.",
        "Without a car: Amtrak train to Merced, then the YARTS bus into Yosemite Valley.",
      ],
    },
    stay: {
      base: "Yosemite Valley campgrounds, or Mariposa / El Portal outside the gate",
      budgetPerNightUSD: [30, 90],
      midPerNightUSD: [160, 320],
      tip: "Campgrounds are the affordable option and open for booking months ahead; gateway towns are cheaper than in-park lodges.",
    },
    dailyBudgetUSD: [70, 130],
    cautions: [
      "Entry reservations are required on some dates — check before you travel.",
      "Waterfalls can dry up by late summer.",
      "Tioga and Glacier Point roads close in winter.",
    ],
    officialSite: { label: "US National Park Service – Yosemite", url: "https://www.nps.gov/yose/" },
  },
  {
    id: "cappadocia",
    name: "Cappadocia",
    country: "Türkiye",
    region: "Middle East",
    categories: ["nature", "historic"],
    wikiTitle: "Cappadocia",
    summary:
      "Valleys of volcanic 'fairy chimneys', rock-cut churches and underground cities, famous for sunrise balloon flights.",
    highlights: ["Göreme Open-Air Museum", "Sunrise balloons over the valleys", "Derinkuyu underground city", "Rose and Red Valley hikes"],
    bestMonths: "April–June and September–October",
    reach: {
      gateway: "Kayseri (ASR) or Nevşehir Kapadokya (NAV) airports",
      steps: [
        "Fly from Istanbul to Kayseri or Nevşehir (about 1.5 hours).",
        "Pre-book an airport shuttle to Göreme (about 1 hour from Kayseri, 40 minutes from Nevşehir).",
        "Overnight buses from Istanbul are the cheapest option (10–12 hours).",
      ],
    },
    stay: {
      base: "Göreme",
      budgetPerNightUSD: [20, 50],
      midPerNightUSD: [80, 180],
      tip: "Simple cave guesthouses in Göreme are good value and walkable to the valleys.",
    },
    dailyBudgetUSD: [40, 80],
    cautions: [
      "Balloon flights depend on wind and are often cancelled; keep a spare morning.",
      "Fly only with a licensed balloon operator.",
    ],
  },
  {
    id: "iguazu-falls",
    name: "Iguazú Falls",
    country: "Argentina / Brazil",
    region: "South America",
    categories: ["waterfall", "nature"],
    wikiTitle: "Iguazu_Falls",
    summary:
      "A chain of roughly 275 falls across almost 3 km of subtropical rainforest on the Argentina–Brazil border.",
    highlights: ["Devil's Throat walkway", "Upper and Lower circuits (Argentina)", "Panoramic trail (Brazil)", "Coatis, toucans and butterflies"],
    bestMonths: "March–May and August–October (good flow, milder heat)",
    reach: {
      gateway: "Puerto Iguazú (IGR, Argentina) or Foz do Iguaçu (IGU, Brazil)",
      steps: [
        "Fly from Buenos Aires to Puerto Iguazú (about 2 hours) or from São Paulo / Rio to Foz do Iguaçu.",
        "Public buses run from each town's bus terminal to its park entrance (20–40 minutes).",
        "To see both sides, cross the border by bus or taxi — carry your passport.",
      ],
    },
    stay: {
      base: "Puerto Iguazú (Argentina) or Foz do Iguaçu (Brazil)",
      budgetPerNightUSD: [15, 45],
      midPerNightUSD: [70, 160],
      tip: "Both towns have plenty of hostels and guesthouses near the bus terminals.",
    },
    dailyBudgetUSD: [45, 90],
    cautions: [
      "Crossing between the two sides is an international border: visa rules differ by passport.",
      "Walkways to Devil's Throat sometimes close after floods.",
      "Do not feed the coatis; they bite.",
    ],
  },
  {
    id: "victoria-falls",
    name: "Victoria Falls (Mosi-oa-Tunya)",
    country: "Zambia / Zimbabwe",
    region: "Africa",
    categories: ["waterfall", "nature"],
    wikiTitle: "Victoria_Falls",
    summary:
      "The Zambezi drops more than 100 m along a 1.7 km edge, throwing up spray visible from kilometres away.",
    highlights: ["Rainforest viewpoints (Zimbabwe side)", "Knife-Edge Bridge (Zambia side)", "Victoria Falls Bridge", "Sunset on the upper Zambezi"],
    bestMonths: "February–May for peak flow; August–October for clearer views and lower water",
    reach: {
      gateway: "Victoria Falls (VFA, Zimbabwe) or Livingstone (LVI, Zambia)",
      steps: [
        "Fly to Victoria Falls or Livingstone, usually via Johannesburg, Nairobi or Addis Ababa.",
        "Both towns are a short taxi ride from their airports; the falls are walkable from Victoria Falls town.",
        "You can walk across the Victoria Falls Bridge between the two countries.",
      ],
    },
    stay: {
      base: "Victoria Falls town (Zimbabwe) or Livingstone (Zambia)",
      budgetPerNightUSD: [15, 50],
      midPerNightUSD: [90, 220],
      tip: "Backpacker lodges in both towns are cheap; Livingstone is usually a little less expensive.",
    },
    dailyBudgetUSD: [50, 100],
    cautions: [
      "Malaria area — ask a travel clinic about prevention before you go.",
      "Visa rules differ for each side; check whether a combined visa is available for your passport.",
      "Parts of the Zambian side can run nearly dry at the end of the dry season (October–November).",
    ],
  },
  {
    id: "plitvice-lakes",
    name: "Plitvice Lakes National Park",
    country: "Croatia",
    region: "Europe",
    categories: ["waterfall", "nature"],
    wikiTitle: "Plitvice_Lakes_National_Park",
    summary:
      "Sixteen terraced lakes linked by waterfalls and wooden boardwalks through beech forest.",
    highlights: ["Veliki Slap (Great Waterfall)", "Upper Lakes boardwalks", "Electric boat across Lake Kozjak", "Autumn colours"],
    bestMonths: "May–June and September–October",
    reach: {
      gateway: "Zagreb (ZAG) or Zadar (ZAD) airports",
      steps: [
        "Fly to Zagreb or Zadar.",
        "Direct buses run from both cities to the park entrances (about 2–2.5 hours from Zagreb, 1.5–2 hours from Zadar).",
        "A rental car makes it an easy stop between Zagreb and the Dalmatian coast.",
      ],
    },
    stay: {
      base: "Guesthouses in the villages around Entrance 1 and 2 (Mukinje, Jezerce, Rastovača)",
      budgetPerNightUSD: [35, 70],
      midPerNightUSD: [90, 170],
      tip: "Family-run rooms near the entrances let you start before the day-trip buses arrive.",
    },
    dailyBudgetUSD: [60, 110],
    cautions: [
      "Tickets are timed and limited in summer — buy online ahead.",
      "Swimming in the lakes is not allowed.",
      "Boardwalks can be icy or partly closed in winter.",
    ],
    officialSite: { label: "Plitvice Lakes National Park", url: "https://np-plitvicka-jezera.hr/en/" },
  },
  {
    id: "skogafoss",
    name: "Skógafoss and Iceland's South Coast",
    country: "Iceland",
    region: "Europe",
    categories: ["waterfall", "nature"],
    wikiTitle: "Skógafoss",
    summary:
      "A 60 m curtain of water on a coast lined with more falls, black-sand beaches and glacier tongues.",
    highlights: ["Skógafoss staircase viewpoint", "Seljalandsfoss (walk behind the falls)", "Reynisfjara black-sand beach", "Sólheimajökull glacier"],
    bestMonths: "June–August for long days; September–March for a chance of northern lights",
    reach: {
      gateway: "Keflavík International Airport (KEF)",
      steps: [
        "Fly to Keflavík (KEF).",
        "Rent a car and follow Route 1 east: about 2 hours from Reykjavík to Skógafoss.",
        "Without a car, join a South Coast day tour from Reykjavík.",
      ],
    },
    stay: {
      base: "Skógar, Vík or Hvolsvöllur",
      budgetPerNightUSD: [40, 100],
      midPerNightUSD: [170, 320],
      tip: "Hostels, campsites and self-catering keep costs down; Iceland is expensive to eat out in.",
    },
    dailyBudgetUSD: [100, 180],
    cautions: [
      "Reynisfjara has dangerous 'sneaker waves' — stay well back from the water.",
      "Winter driving needs experience; check road and weather conditions every morning.",
    ],
  },
  {
    id: "kuang-si",
    name: "Kuang Si Falls and Luang Prabang",
    country: "Laos",
    region: "Asia",
    categories: ["waterfall", "historic"],
    wikiTitle: "Kuang_Si_Falls",
    summary:
      "Milky-blue travertine pools below a three-tier waterfall, a short ride from the temple town of Luang Prabang.",
    highlights: ["Swimming in the lower pools", "Trail to the top of the falls", "Luang Prabang old town temples", "Mount Phousi at sunset"],
    bestMonths: "November–April (dry season, bluest water)",
    reach: {
      gateway: "Luang Prabang International Airport (LPQ)",
      steps: [
        "Fly to Luang Prabang from Bangkok, Hanoi or Vientiane, or take the Laos–China Railway from Vientiane (about 2 hours).",
        "Share a minivan or tuk-tuk from town to the falls (about 45 minutes).",
      ],
    },
    stay: {
      base: "Luang Prabang old town",
      budgetPerNightUSD: [8, 25],
      midPerNightUSD: [45, 110],
      tip: "Guesthouses on the peninsula's side streets are cheap and walkable to everything.",
    },
    dailyBudgetUSD: [25, 50],
    cautions: [
      "The water turns brown and swimming may be closed in the rainy season (roughly June–September).",
      "Dress modestly at temples and during the morning alms procession.",
    ],
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    region: "South America",
    categories: ["historic", "nature"],
    wikiTitle: "Machu_Picchu",
    summary:
      "A 15th-century Inca citadel on a ridge above the Urubamba River, ringed by cloud-forest peaks.",
    highlights: ["Classic viewpoint from the upper terraces", "Temple of the Sun", "Huayna Picchu climb", "Sacred Valley towns on the way"],
    bestMonths: "May–September (dry season)",
    reach: {
      gateway: "Cusco (CUZ), via Lima (LIM)",
      steps: [
        "Fly to Lima, then on to Cusco (about 1.5 hours). Spend a day or two acclimatising.",
        "Travel to Ollantaytambo by van or bus (about 2 hours).",
        "Take the train to Aguas Calientes (about 1.5–2 hours).",
        "Bus (25 minutes) or steep walk (about 1.5 hours) up to the site.",
      ],
    },
    stay: {
      base: "Cusco, then one night in Aguas Calientes or Ollantaytambo",
      budgetPerNightUSD: [12, 40],
      midPerNightUSD: [60, 150],
      tip: "Sleeping in Aguas Calientes the night before lets you take the first entry slot.",
    },
    dailyBudgetUSD: [45, 90],
    cautions: [
      "Entry is by timed ticket for a fixed circuit, with daily limits — buy tickets before booking trains.",
      "Cusco sits at about 3,400 m; altitude sickness is common in the first days.",
      "The Inca Trail needs a permit booked months ahead and closes in February.",
    ],
  },
  {
    id: "angkor-wat",
    name: "Angkor Wat",
    country: "Cambodia",
    region: "Asia",
    categories: ["historic"],
    wikiTitle: "Angkor_Wat",
    summary:
      "The largest religious monument in the world and the centrepiece of a vast Khmer temple city in the jungle.",
    highlights: ["Sunrise at Angkor Wat", "Faces of the Bayon", "Tree-wrapped Ta Prohm", "Banteay Srei carvings"],
    bestMonths: "November–February (cooler and dry)",
    reach: {
      gateway: "Siem Reap–Angkor International Airport (SAI)",
      steps: [
        "Fly to Siem Reap (SAI), often via Bangkok, Singapore or Phnom Penh.",
        "The airport is about an hour from town — take the shuttle bus or a taxi.",
        "Hire a tuk-tuk driver for the day, or cycle, to move between temples.",
      ],
    },
    stay: {
      base: "Siem Reap",
      budgetPerNightUSD: [8, 25],
      midPerNightUSD: [40, 100],
      tip: "Siem Reap has some of the best-value guesthouses and small hotels in Asia.",
    },
    dailyBudgetUSD: [30, 60],
    cautions: [
      "Buy the Angkor Pass only from the official ticket office or its website.",
      "Shoulders and knees must be covered at the temples.",
      "Heat is intense from March to May — start at dawn and carry water.",
    ],
    officialSite: { label: "Angkor Enterprise (official tickets)", url: "https://www.angkorenterprise.gov.kh/" },
  },
  {
    id: "petra",
    name: "Petra",
    country: "Jordan",
    region: "Middle East",
    categories: ["historic"],
    wikiTitle: "Petra",
    summary:
      "The Nabataean 'rose city', with tombs and temples carved straight into sandstone canyon walls.",
    highlights: ["The Siq canyon walk", "The Treasury (Al-Khazneh)", "The Monastery (Ad Deir)", "High Place of Sacrifice trail"],
    bestMonths: "March–May and September–November",
    reach: {
      gateway: "Queen Alia International Airport, Amman (AMM), or Aqaba (AQJ)",
      steps: [
        "Fly to Amman (AMM) or Aqaba (AQJ).",
        "Take the daily JETT coach from Amman to Wadi Musa (about 3.5–4 hours), or drive the Desert Highway (about 3 hours).",
        "From Aqaba it is about 2 hours by bus or taxi.",
        "The site entrance is a short walk from most Wadi Musa hotels.",
      ],
    },
    stay: {
      base: "Wadi Musa",
      budgetPerNightUSD: [20, 50],
      midPerNightUSD: [70, 160],
      tip: "Budget hotels in upper Wadi Musa often include a free shuttle down to the gate.",
    },
    dailyBudgetUSD: [50, 100],
    cautions: [
      "The Jordan Pass can bundle the visa fee with Petra entry — compare before buying tickets separately.",
      "Expect 15–20 km of walking on a full day; summer heat is severe.",
      "Flash floods occasionally close the Siq in winter.",
    ],
  },
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    country: "India",
    region: "Asia",
    categories: ["historic"],
    wikiTitle: "Taj_Mahal",
    summary:
      "The white-marble mausoleum built by Shah Jahan on the Yamuna, most luminous at sunrise.",
    highlights: ["Sunrise entry", "Mehtab Bagh view across the river", "Agra Fort", "Fatehpur Sikri day trip"],
    bestMonths: "October–March",
    reach: {
      gateway: "Indira Gandhi International Airport, Delhi (DEL)",
      steps: [
        "Fly to Delhi (DEL).",
        "Take an express train from Delhi to Agra (about 1.5–2 hours on the fastest services), or drive the Yamuna Expressway (about 3–4 hours).",
        "Auto-rickshaws and electric shuttles cover the last stretch; fuel vehicles are not allowed close to the monument.",
      ],
    },
    stay: {
      base: "Taj Ganj or Fatehabad Road, Agra",
      budgetPerNightUSD: [10, 30],
      midPerNightUSD: [40, 110],
      tip: "Guesthouses in Taj Ganj are a few minutes' walk from the east and west gates.",
    },
    dailyBudgetUSD: [25, 55],
    cautions: [
      "The Taj Mahal is closed to general visitors on Fridays.",
      "Winter fog (December–January) can hide the monument at sunrise and delay trains.",
      "Ignore touts offering 'skip the line' tickets; use the official counter or website.",
    ],
  },
  {
    id: "hampi",
    name: "Hampi",
    country: "India",
    region: "Asia",
    categories: ["historic", "nature"],
    wikiTitle: "Hampi",
    summary:
      "The ruined capital of the Vijayanagara Empire, scattered across a surreal landscape of giant granite boulders.",
    highlights: ["Virupaksha Temple", "Vittala Temple and its stone chariot", "Sunset from Matanga Hill", "Coracle ride on the Tungabhadra"],
    bestMonths: "October–February",
    reach: {
      gateway: "Hosapete (Hospet) Junction railway station; nearest large airports are Hubballi (HBX) and Bengaluru (BLR)",
      steps: [
        "Fly to Bengaluru (BLR) or Hubballi (HBX).",
        "Take an overnight train or bus from Bengaluru to Hosapete (about 7–9 hours); from Hubballi it is about 3–4 hours by road or rail.",
        "Local buses and auto-rickshaws cover the last 13 km from Hosapete to Hampi.",
      ],
    },
    stay: {
      base: "Hampi village guesthouses or hotels in Hosapete",
      budgetPerNightUSD: [8, 25],
      midPerNightUSD: [35, 90],
      tip: "Simple guesthouses near the bazaar are cheapest; Hosapete has more comfortable hotels.",
    },
    dailyBudgetUSD: [20, 45],
    cautions: [
      "From March to May daytime temperatures often pass 38 °C.",
      "The ruins are spread over a wide area — hire a bicycle, scooter or auto-rickshaw for the day.",
      "Hampi village is a temple town: alcohol and meat are restricted.",
    ],
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    categories: ["historic", "nature"],
    wikiTitle: "Fushimi_Inari-taisha",
    readTitle: "Kyoto",
    summary:
      "Japan's former imperial capital: more than a thousand temples, vermilion shrine gates, gardens and bamboo groves.",
    highlights: ["Fushimi Inari's torii gate trail", "Kinkaku-ji (Golden Pavilion)", "Arashiyama bamboo grove", "Kiyomizu-dera and Gion"],
    bestMonths: "Late March–April (cherry blossom) and November (autumn leaves)",
    reach: {
      gateway: "Kansai International Airport, Osaka (KIX)",
      steps: [
        "Fly to Kansai International (KIX).",
        "Take the Haruka limited express train direct to Kyoto Station (about 75–80 minutes).",
        "From Tokyo, the Tokaido Shinkansen reaches Kyoto in about 2 hours 15 minutes.",
        "Get around by subway, city bus and bicycle.",
      ],
    },
    stay: {
      base: "Around Kyoto Station or Kawaramachi / Gion",
      budgetPerNightUSD: [25, 60],
      midPerNightUSD: [90, 220],
      tip: "Hostels and business hotels near Kyoto Station are good value outside blossom and foliage weeks.",
    },
    dailyBudgetUSD: [70, 130],
    cautions: [
      "Prices roughly double and rooms sell out in cherry-blossom and autumn-leaf weeks.",
      "Photography of geiko and maiko is restricted on private streets in Gion.",
    ],
  },
  {
    id: "giza",
    name: "Pyramids of Giza",
    country: "Egypt",
    region: "Africa",
    categories: ["historic"],
    wikiTitle: "Giza_pyramid_complex",
    summary:
      "The Great Pyramid, the last surviving wonder of the ancient world, with the Sphinx on the edge of Cairo.",
    highlights: ["Great Pyramid of Khufu", "The Great Sphinx", "Panorama viewpoint over all three pyramids", "Grand Egyptian Museum next door"],
    bestMonths: "October–April",
    reach: {
      gateway: "Cairo International Airport (CAI) or Sphinx International Airport (SPX)",
      steps: [
        "Fly to Cairo (CAI); a few flights use Sphinx Airport (SPX), which is closer to Giza.",
        "Use a ride-hailing app or pre-booked taxi from the airport to Giza (about 1–1.5 hours depending on traffic).",
        "Many Giza guesthouses are within walking distance of the plateau entrance.",
      ],
    },
    stay: {
      base: "Giza (pyramid-view guesthouses) or downtown Cairo",
      budgetPerNightUSD: [15, 40],
      midPerNightUSD: [60, 150],
      tip: "Family-run guesthouses facing the plateau are inexpensive and have rooftop pyramid views.",
    },
    dailyBudgetUSD: [35, 70],
    cautions: [
      "Agree prices before any camel or horse ride, and be ready to decline persistent touts.",
      "Buy tickets only at the official ticket office or official website.",
      "Summer midday heat is extreme — go at opening time.",
    ],
  },
];

export function findDestination(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

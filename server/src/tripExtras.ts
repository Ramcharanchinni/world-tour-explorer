// Planning notes that sit beside each destination record: travelling with
// children, getting around locally, and how entry to the country generally works.
//
// Like the destination records these are planning notes, not rules. Entry
// systems in particular change, so the app always shows them as "general
// picture" and makes the traveller confirm them on the official site.

export interface LocalTransport {
  mode: string;
  bestFor: string;
  note: string;
}

export interface TripExtras {
  family: {
    /** How manageable the place is with children. */
    level: "easy" | "moderate" | "demanding";
    picks: string[];
    notes: string[];
  };
  gettingAround: LocalTransport[];
  /** How entry to the country generally works. Never a statement about one passport. */
  entry: string;
}

const SCHENGEN =
  "is in the Schengen area: short visits are limited to 90 days in any 180 across all Schengen countries. Some passports need a Schengen visa obtained in advance; visa-exempt passports are fingerprinted and photographed at the border, and an online travel authorisation (ETIAS) is being introduced for them, so check whether it applies on your dates.";

const INDIA =
  "India offers an e-Visa to most nationalities, applied for online before travel; some passports must use a regular visa from an embassy. Indian citizens and OCI card holders need no visa.";

export const tripExtras: Record<string, TripExtras> = {
  banff: {
    family: {
      level: "easy",
      picks: ["Flat lakeshore walk at Lake Louise", "Banff Gondola", "Lower falls catwalk at Johnston Canyon", "Canoeing on a calm lake"],
      notes: ["Bear country: keep children close and on the trail.", "Drives between sights are long; plan breaks."],
    },
    gettingAround: [
      { mode: "Roam Transit bus", bestFor: "Banff town, Canmore and Lake Louise", note: "Cheapest way around without a car." },
      { mode: "Parks Canada shuttle", bestFor: "Lake Louise and Moraine Lake", note: "Needs a reservation in summer; private cars are restricted at Moraine Lake." },
      { mode: "Rental car", bestFor: "Icefields Parkway and trailheads", note: "Most flexible; parking at the lakes fills early." },
    ],
    entry:
      "Canada asks visa-exempt visitors arriving by air for an Electronic Travel Authorization (eTA), applied for online; other passports need a visitor visa obtained in advance, usually with biometrics.",
  },
  "milford-sound": {
    family: {
      level: "moderate",
      picks: ["Fiord cruise (waterfalls, often seals)", "Mirror Lakes boardwalk", "Short forest walks along the Milford Road"],
      notes: ["The road from Te Anau is about 2 hours each way and winding; plan stops for motion sickness.", "Sandflies bite hard: bring repellent and long sleeves.", "It rains often; pack waterproofs for everyone."],
    },
    gettingAround: [
      { mode: "Coach and cruise day trip", bestFor: "Visitors without a car", note: "Runs from Te Anau and Queenstown; a very long day from Queenstown." },
      { mode: "Rental car", bestFor: "Stopping at viewpoints on your own schedule", note: "No fuel past Te Anau; check road status on the day." },
      { mode: "Cruise boat", bestFor: "Seeing the fiord itself", note: "Book a time that fits your drive or coach." },
    ],
    entry:
      "New Zealand asks visa-waiver passports for an NZeTA (an electronic travel authority) and a visitor levy before travel; other passports need a visitor visa applied for online.",
  },
  "ha-long-bay": {
    family: {
      level: "moderate",
      picks: ["Day or overnight cruise", "Double kayak with an adult", "Beach stop on an island", "Cat Ba island"],
      notes: ["Ask the boat operator for child-size life jackets before booking.", "Watch small children near deck railings.", "Midday heat and sun are strong on the water."],
    },
    gettingAround: [
      { mode: "Limousine van or bus", bestFor: "Hanoi to Ha Long or Hai Phong", note: "Hotel pick-up is common; book a day ahead." },
      { mode: "Cruise boat", bestFor: "The bay itself", note: "Use a licensed operator; many include transfers from Hanoi." },
      { mode: "Ferry or speedboat", bestFor: "Reaching Cat Ba island", note: "Runs from the Hai Phong side." },
      { mode: "Taxi or ride-hailing app", bestFor: "Short hops in Ha Long city", note: "Agree the fare or use the app price." },
    ],
    entry:
      "Vietnam issues an e-visa online through its official immigration portal, and a number of passports are visa-exempt for short stays. Apply only on the government site; many look-alike agent sites charge extra.",
  },
  "torres-del-paine": {
    family: {
      level: "demanding",
      picks: ["Short walk to the Salto Grande waterfall", "Lago Grey beach walk to see icebergs", "Spotting guanacos and condors from the road", "Boat trip on Lago Grey"],
      notes: ["The famous treks are long and exposed; choose short walks with young children.", "Gusts can knock a small child over: hold hands on open ground.", "Medical help is hours away."],
    },
    gettingAround: [
      { mode: "Scheduled bus", bestFor: "Puerto Natales to the park entrances", note: "Morning departures; buy the return when you book." },
      { mode: "Park shuttle and catamaran", bestFor: "Reaching trailheads such as Paine Grande", note: "Timed to connect with the buses; pay locally." },
      { mode: "Rental car", bestFor: "Viewpoints and short walks at your own pace", note: "Gravel roads and strong crosswinds; fuel up in Puerto Natales." },
    ],
    entry:
      "Chile lets many passports enter visa-free as tourists; others need a visa from a Chilean consulate before travel. Strict rules apply to bringing in food, plants and animal products.",
  },
  yosemite: {
    family: {
      level: "easy",
      picks: ["Paved loop to Lower Yosemite Fall", "Cycling the valley floor paths", "Junior Ranger programme", "Giant sequoias at Mariposa Grove"],
      notes: ["The Mist Trail is steep and slippery; not for small children.", "Rivers run fast and cold in spring: keep well back from the water."],
    },
    gettingAround: [
      { mode: "Free valley shuttle", bestFor: "Moving between sights in Yosemite Valley", note: "Saves hunting for parking." },
      { mode: "YARTS bus", bestFor: "Getting in from Merced, Mariposa and other gateway towns", note: "Connects with Amtrak at Merced." },
      { mode: "Rental car", bestFor: "Glacier Point, Tuolumne and Mariposa Grove", note: "Some roads close in winter; entry reservations apply on some dates." },
      { mode: "Bicycle", bestFor: "The flat valley floor", note: "Rentals are available in the valley in season." },
    ],
    entry:
      "The United States admits citizens of Visa Waiver Program countries with an approved ESTA obtained online; other passports need a visitor visa, which normally involves an interview at a US embassy or consulate.",
  },
  cappadocia: {
    family: {
      level: "moderate",
      picks: ["Göreme Open-Air Museum", "Fairy chimneys at Paşabağ", "Pottery workshop in Avanos", "Staying in a cave room"],
      notes: ["Balloon operators set a minimum age and height; ask before booking.", "Underground cities have low, narrow tunnels: no strollers, and not for anyone uneasy in tight spaces.", "Ground is uneven; a carrier works better than a stroller."],
    },
    gettingAround: [
      { mode: "Airport shuttle", bestFor: "Kayseri or Nevşehir airport to Göreme", note: "Pre-book through your hotel." },
      { mode: "Local minibus (dolmuş)", bestFor: "Hops between Göreme, Uçhisar, Ürgüp and Avanos", note: "Cheap; less frequent in the evening." },
      { mode: "Guided day tour", bestFor: "Underground cities and the farther valleys", note: "Covers places public transport does not reach easily." },
      { mode: "Rental car or taxi", bestFor: "A flexible day with children", note: "Agree taxi fares before setting off." },
    ],
    entry:
      "Türkiye lets some passports enter visa-free, offers an e-Visa online to others, and requires a consular visa for the rest. Use only the official e-Visa site.",
  },
  "iguazu-falls": {
    family: {
      level: "easy",
      picks: ["Jungle train on the Argentine side", "Lower circuit walkways", "Bird park near the Brazilian entrance", "Spotting coatis, toucans and butterflies"],
      notes: ["Boat rides under the falls have a minimum age.", "Keep food packed away: coatis snatch it and bite.", "Heat and humidity are high; some circuits have stairs."],
    },
    gettingAround: [
      { mode: "Public bus", bestFor: "Town bus terminal to each park entrance", note: "Frequent and cheap on both sides." },
      { mode: "Park train (Argentina)", bestFor: "Reaching the Devil's Throat walkway", note: "Included in the entry ticket." },
      { mode: "Park bus (Brazil)", bestFor: "Entrance to the panoramic trail", note: "Included in the entry ticket." },
      { mode: "Taxi or transfer", bestFor: "Crossing the border to the other side", note: "Carry passports; allow time for border checks." },
    ],
    entry:
      "The falls straddle two countries with separate entry rules. Argentina and Brazil each let many passports in visa-free and require a visa or e-visa for others, and the lists differ, so check both if you plan to see both sides.",
  },
  "victoria-falls": {
    family: {
      level: "moderate",
      picks: ["Rainforest viewpoint path on the Zimbabwe side", "Sunset cruise on the upper Zambezi", "Walking onto the Victoria Falls Bridge"],
      notes: ["Malaria area: ask a travel clinic about protection for each child.", "Some viewpoints have no barrier; hold small children's hands.", "Rafting, bungee and the edge pools have age limits or are unsuitable for children."],
    },
    gettingAround: [
      { mode: "Walking", bestFor: "Victoria Falls town to the park entrance", note: "Fine by day; take a taxi after dark because of wildlife." },
      { mode: "Taxi", bestFor: "Airport transfers and Livingstone to the falls", note: "Agree the fare first." },
      { mode: "Hotel or tour shuttle", bestFor: "Cruises and activities", note: "Usually included in the activity price." },
      { mode: "On foot across the bridge", bestFor: "Visiting the other country's side", note: "This is a border crossing: carry passports and check visa rules." },
    ],
    entry:
      "Zambia and Zimbabwe have separate entry rules. Many visitors get a visa on arrival or online, and a combined KAZA Univisa covering both countries has been offered to eligible passports; confirm it is currently available for yours.",
  },
  "plitvice-lakes": {
    family: {
      level: "easy",
      picks: ["Boardwalks over the lakes", "Electric boat across Lake Kozjak", "Panoramic park train", "The shorter marked routes"],
      notes: ["Boardwalks have no railings: hold small children's hands.", "Strollers are impractical; bring a carrier."],
    },
    gettingAround: [
      { mode: "Intercity bus", bestFor: "Zagreb or Zadar to the park entrances", note: "Book seats ahead in summer." },
      { mode: "Park boat and train", bestFor: "Linking the upper and lower lakes", note: "Included in the entry ticket." },
      { mode: "Rental car", bestFor: "Staying in nearby villages", note: "Paid parking at both entrances." },
    ],
    entry: `Croatia ${SCHENGEN}`,
  },
  skogafoss: {
    family: {
      level: "easy",
      picks: ["Flat walk to the base of Skógafoss", "Path behind Seljalandsfoss (wet and slippery)", "Turf houses at the Skógar museum", "Puffins at Dyrhólaey in summer"],
      notes: ["At Reynisfjara never let children near the water: waves surge without warning.", "Wind and cold are tiring; pack warm waterproof layers.", "Reserve child car seats with the rental car."],
    },
    gettingAround: [
      { mode: "Rental car", bestFor: "The whole South Coast on Route 1", note: "Check road and weather conditions each morning." },
      { mode: "Guided day tour", bestFor: "Visitors who do not want to drive", note: "Leaves from Reykjavík; long day." },
      { mode: "Scheduled bus", bestFor: "Reykjavík to Vík and Skógar", note: "Few departures a day; check the timetable." },
    ],
    entry: `Iceland ${SCHENGEN}`,
  },
  "kuang-si": {
    family: {
      level: "easy",
      picks: ["Swimming in the lower pools", "Bear rescue centre at the entrance", "Night market in Luang Prabang", "Boat trip on the Mekong"],
      notes: ["Rocks around the pools are slippery.", "The trail to the top is steep and muddy.", "Currents are stronger after rain; check which pools are open."],
    },
    gettingAround: [
      { mode: "Shared minivan", bestFor: "Luang Prabang to the falls", note: "Fixed departure and return times." },
      { mode: "Tuk-tuk", bestFor: "A private trip to the falls or short rides in town", note: "Agree the return price and waiting time first." },
      { mode: "Bicycle or on foot", bestFor: "The old town", note: "Flat and compact." },
      { mode: "Laos–China Railway", bestFor: "Arriving from Vientiane or Vang Vieng", note: "Stations are outside town; tickets sell out." },
    ],
    entry:
      "Laos offers an eVisa online and a visa on arrival at main entry points, including Luang Prabang airport, for many passports; some nationalities are visa-exempt and some must apply at an embassy.",
  },
  "machu-picchu": {
    family: {
      level: "demanding",
      picks: ["Train ride to Aguas Calientes", "Llamas on the terraces", "Sacred Valley markets and ruins at lower altitude"],
      notes: ["Ask a doctor about altitude before taking young children; starting in the Sacred Valley is gentler than Cusco.", "Strollers are not allowed in the site and there are steep steps with drops.", "The mountain climbs inside the site have a minimum age."],
    },
    gettingAround: [
      { mode: "Van or bus", bestFor: "Cusco to Ollantaytambo", note: "About 2 hours; shared vans leave when full." },
      { mode: "Train", bestFor: "Ollantaytambo to Aguas Calientes", note: "Book after you have your site entry ticket." },
      { mode: "Shuttle bus", bestFor: "Aguas Calientes up to the site", note: "Queues are long at dawn; buy the ticket the day before." },
      { mode: "Taxi", bestFor: "Getting around Cusco", note: "Use registered taxis or an app." },
    ],
    entry:
      "Peru lets many passports enter visa-free as tourists, with the length of stay set at the border; others need a visa from a Peruvian consulate before travel.",
  },
  "angkor-wat": {
    family: {
      level: "moderate",
      picks: ["Tree roots at Ta Prohm", "Stone faces of the Bayon", "Riding a tuk-tuk between temples"],
      notes: ["Heat is the main risk: go at dawn and rest at midday.", "Stairs are steep, and the top level of Angkor Wat has an age limit.", "Bring each child's passport: young children may get free entry."],
    },
    gettingAround: [
      { mode: "Tuk-tuk with driver", bestFor: "A day's circuit of the temples", note: "Agree the route and price the day before." },
      { mode: "Car with driver", bestFor: "Hot days and far temples such as Banteay Srei", note: "Air-conditioned; costs more." },
      { mode: "Bicycle or e-bike", bestFor: "The main temples at your own pace", note: "Start early; distances are bigger than they look." },
      { mode: "Airport shuttle or taxi", bestFor: "The airport, about an hour from town", note: "Check the shuttle timetable against your flight." },
    ],
    entry:
      "Cambodia offers an e-visa online and a visa on arrival for most passports, and asks arriving passengers to complete an arrival form. Use only the official government e-visa site.",
  },
  petra: {
    family: {
      level: "demanding",
      picks: ["Walk through the Siq to the Treasury", "Little Petra, smaller and quieter"],
      notes: ["Distances are long with little shade; carry more water than you think you need.", "The Monastery is a climb of several hundred steps.", "Think carefully about animal rides: there are no helmets and welfare concerns."],
    },
    gettingAround: [
      { mode: "JETT coach", bestFor: "Amman to Wadi Musa", note: "One daily service each way; book ahead." },
      { mode: "Rental car", bestFor: "Combining Petra with Wadi Rum and the Dead Sea", note: "Roads are good; avoid night driving." },
      { mode: "Taxi", bestFor: "Aqaba to Wadi Musa and short hops in town", note: "Agree the fare first." },
      { mode: "Walking", bestFor: "Everything inside the site", note: "Expect 15–20 km on a full day." },
    ],
    entry:
      "Jordan gives many passports a visa on arrival at Amman airport, and the Jordan Pass waives the visa fee for stays of at least three nights; some nationalities must get a visa in advance.",
  },
  "taj-mahal": {
    family: {
      level: "easy",
      picks: ["The Taj gardens at sunrise", "Mehtab Bagh across the river", "Agra Fort"],
      notes: ["Crowds build quickly; arrive at opening.", "Food is not allowed inside the complex.", "Children have had free entry up to a set age: check and bring proof of age."],
    },
    gettingAround: [
      { mode: "Express train", bestFor: "Delhi to Agra", note: "Fastest option; book reserved seats ahead." },
      { mode: "Car with driver", bestFor: "A day trip including Fatehpur Sikri", note: "Agree the full-day price and stops." },
      { mode: "Auto-rickshaw or app taxi", bestFor: "Getting around Agra", note: "Use app prices where you can." },
      { mode: "Electric shuttle", bestFor: "The last stretch to the gates", note: "Fuel vehicles are kept away from the monument." },
    ],
    entry: INDIA,
  },
  hampi: {
    family: {
      level: "moderate",
      picks: ["Coracle ride on the river", "Stone chariot at the Vittala Temple", "Scrambling on the boulders (supervised)"],
      notes: ["Midday heat is fierce: sightsee early and late.", "Monkeys grab food and bags.", "The ruins are spread out; hire an auto-rickshaw for the day."],
    },
    gettingAround: [
      { mode: "Overnight train or bus", bestFor: "Bengaluru to Hosapete", note: "Book sleeper berths ahead." },
      { mode: "Local bus", bestFor: "Hosapete to Hampi", note: "Frequent and very cheap." },
      { mode: "Auto-rickshaw for the day", bestFor: "Touring the ruins with children", note: "Agree the price and the list of stops." },
      { mode: "Bicycle or scooter", bestFor: "Exploring at your own pace", note: "Rent in Hampi village; roads are rough in places." },
    ],
    entry: INDIA,
  },
  kyoto: {
    family: {
      level: "easy",
      picks: ["Lower torii gates at Fushimi Inari", "Kyoto Railway Museum", "Arashiyama monkey park", "Day trip to see the deer in Nara"],
      notes: ["City buses get very crowded; trains and the subway are easier with children.", "Many temples ask for shoes off and quiet voices.", "Children usually travel at reduced fares; check the age bands."],
    },
    gettingAround: [
      { mode: "Haruka express train", bestFor: "Kansai airport to Kyoto Station", note: "Direct; discounted tickets exist for foreign visitors." },
      { mode: "Subway and JR lines", bestFor: "Fushimi Inari, Arashiyama and crossing the city", note: "An IC card saves buying tickets each time." },
      { mode: "City bus", bestFor: "Temples away from stations, such as Kinkaku-ji", note: "Crowded in peak seasons." },
      { mode: "Bicycle", bestFor: "The flat city centre", note: "Park only in marked areas." },
      { mode: "Taxi", bestFor: "Short trips for a family of three or four", note: "Often close to the bus cost when shared." },
    ],
    entry:
      "Japan lets many passports enter visa-free for short tourist stays; others must get a visa before travel through an embassy or, for some countries, an online eVisa.",
  },
  giza: {
    family: {
      level: "moderate",
      picks: ["Walking around the pyramids and the Sphinx", "Grand Egyptian Museum", "A short camel ride at an agreed price"],
      notes: ["Going inside the Great Pyramid is steep, cramped and hot; not for small children.", "There is almost no shade: go at opening with hats and water.", "Expect persistent touts; a firm no is fine."],
    },
    gettingAround: [
      { mode: "Ride-hailing app", bestFor: "Airport and trips across Cairo and Giza", note: "Price is fixed in the app; allow for traffic." },
      { mode: "Pre-booked car with driver", bestFor: "A day covering Giza, Saqqara and Dahshur", note: "Arrange through your hotel." },
      { mode: "Site shuttle bus", bestFor: "Moving around the plateau", note: "Check how the current visitor route works when you arrive." },
      { mode: "Cairo Metro", bestFor: "Cheap travel across the city", note: "You still need a taxi from the nearest station to the plateau." },
    ],
    entry:
      "Egypt offers an e-visa online and a visa on arrival at Cairo airport to many passports; others must get a visa from an Egyptian consulate before travel.",
  },
};

// ---------------------------------------------------------------------------
// Background for the "Learn about the place" section of a plan.
// ---------------------------------------------------------------------------

export interface LearnNotes {
  /** History, nature and culture worth knowing before you go. */
  facts: string[];
  /** How to behave as a respectful visitor. */
  etiquette: string[];
}

export const learnNotes: Record<string, LearnNotes> = {
  banff: {
    facts: [
      "Banff was established in 1885 and is Canada's first national park.",
      "It is part of the Canadian Rocky Mountain Parks UNESCO World Heritage Site.",
      "The lakes get their turquoise colour from rock flour, fine silt ground by glaciers and suspended in the meltwater.",
      "The area is the traditional territory of Indigenous peoples including the Stoney Nakoda, Blackfoot and Tsuut'ina.",
    ],
    etiquette: ["Never feed or approach wildlife; it is illegal in the park.", "Stay on marked trails and carry out all rubbish."],
  },
  "milford-sound": {
    facts: [
      "Despite its name it is a fiord, carved by glaciers, not a sound, which is a flooded river valley.",
      "Its Māori name, Piopiotahi, recalls the piopio, a now-extinct native bird.",
      "It lies within Te Wāhipounamu, a UNESCO World Heritage area covering south-west New Zealand.",
      "It is one of the wettest inhabited places on Earth, with several metres of rain a year, which is what feeds the waterfalls.",
    ],
    etiquette: ["Take all rubbish out with you.", "Give seals, penguins and dolphins space, on land and from boats."],
  },
  "ha-long-bay": {
    facts: [
      "Ha Long means 'descending dragon'; legend says dragons created the islands to defend Vietnam from invaders.",
      "The bay has been a UNESCO World Heritage Site since 1994.",
      "The islands are limestone karst, shaped by water over millions of years and riddled with caves.",
      "Fishing communities have lived on the water here for generations in floating villages.",
    ],
    etiquette: ["Do not drop litter or plastic into the bay.", "Dress modestly when visiting temples and pagodas on shore."],
  },
  "torres-del-paine": {
    facts: [
      "The three towers are granite spires exposed when glaciers scraped away the softer rock around them.",
      "'Paine' comes from a Tehuelche (Aonikenk) word usually translated as 'blue'.",
      "The national park was created in 1959 and has been a UNESCO Biosphere Reserve since 1978.",
      "Guanacos, pumas, Andean condors and rheas all live in the park.",
    ],
    etiquette: [
      "Open fires are banned: visitor-caused wildfires have burned large parts of the park. Use stoves only where allowed.",
      "Stay on marked trails and carry out everything you bring in.",
    ],
  },
  yosemite: {
    facts: [
      "In 1864 Abraham Lincoln signed the Yosemite Grant, the first time the US government set land aside for public enjoyment. It became a national park in 1890.",
      "The valley was carved by glaciers; El Capitan is a single granite face about 900 m high.",
      "Yosemite Falls drops about 739 m in three stages, among the tallest in North America.",
      "The Ahwahneechee people lived in the valley long before it became a park.",
    ],
    etiquette: ["Store all food in bear-proof lockers; it is required.", "Stay on trails in meadows, which are fragile."],
  },
  cappadocia: {
    facts: [
      "The 'fairy chimneys' are volcanic ash that hardened into soft tuff and was then eroded by wind and water.",
      "Early Christian communities carved churches and monasteries into the rock, many with medieval frescoes.",
      "Underground cities such as Derinkuyu go many levels deep and could shelter thousands of people with their animals.",
      "Göreme National Park and the Rock Sites of Cappadocia are a UNESCO World Heritage Site.",
    ],
    etiquette: ["Do not touch the frescoes, and follow the photography rules in rock churches.", "Cover shoulders and knees when visiting mosques."],
  },
  "iguazu-falls": {
    facts: [
      "Iguazú comes from Guaraní words meaning 'big water'.",
      "The national parks on both the Argentine and Brazilian sides are UNESCO World Heritage Sites.",
      "The Devil's Throat is a U-shaped chasm about 80 m high where roughly half the river's flow plunges.",
      "The surrounding Atlantic Forest is one of the most threatened rainforests in the world.",
    ],
    etiquette: ["Do not feed any animals.", "Stay on the walkways; the forest floor is protected."],
  },
  "victoria-falls": {
    facts: [
      "The local name, Mosi-oa-Tunya, means 'The Smoke That Thunders'.",
      "David Livingstone reached the falls in 1855 and named them after Queen Victoria.",
      "At about 1.7 km wide and more than 100 m high, it is often called the largest sheet of falling water in the world.",
      "The falls are a UNESCO World Heritage Site shared by Zambia and Zimbabwe.",
    ],
    etiquette: ["Ask before photographing people.", "Keep your distance from baboons, elephants and other wildlife around town."],
  },
  "plitvice-lakes": {
    facts: [
      "Plitvice became Croatia's first national park in 1949 and a UNESCO World Heritage Site in 1979.",
      "The lakes are separated by natural dams of travertine, built up by mosses, algae and bacteria, and still growing.",
      "The colour of the water shifts from green to blue with the minerals, organisms and angle of the light.",
      "The forests shelter brown bears, wolves and lynx, though visitors rarely see them.",
    ],
    etiquette: ["Stay on the boardwalks and do not touch the travertine.", "Swimming and feeding the fish are not allowed."],
  },
  skogafoss: {
    facts: [
      "Skógafoss is about 60 m high and 25 m wide; the cliffs it falls from were once the coastline.",
      "Legend says the Viking settler Þrasi hid a chest of treasure behind the waterfall.",
      "The Eyjafjallajökull volcano, which disrupted European air travel in 2010, rises just above this coast.",
      "The black sand on nearby beaches is ground-down volcanic basalt.",
    ],
    etiquette: ["Do not walk on the moss; it takes decades to recover.", "Driving off marked roads is illegal in Iceland."],
  },
  "kuang-si": {
    facts: [
      "The pools' milky blue comes from limestone: calcium carbonate in the water scatters the light.",
      "Luang Prabang was the royal capital of the Lan Xang kingdom and is a UNESCO World Heritage town.",
      "Each dawn monks walk the streets to collect alms, a Buddhist tradition called tak bat.",
      "The rescue centre at the falls cares for Asiatic black bears saved from the wildlife trade.",
    ],
    etiquette: [
      "Watch the alms procession quietly from a distance; no flash, and do not block the monks.",
      "Cover shoulders and knees at temples, and cover up when you leave the pools.",
    ],
  },
  "machu-picchu": {
    facts: [
      "It was built around 1450, probably as an estate for the Inca emperor Pachacuti, and abandoned about a century later.",
      "The Spanish never found it; it came to international attention through Hiram Bingham's 1911 expedition.",
      "The finest walls are cut stone fitted without mortar, which helps them survive earthquakes.",
      "It sits at about 2,430 m and is a UNESCO World Heritage Site.",
    ],
    etiquette: ["Do not climb or lean on the walls.", "Follow your ticket's circuit; guards will not let you walk back against it."],
  },
  "angkor-wat": {
    facts: [
      "Angkor Wat was built in the early 12th century under King Suryavarman II as a Hindu temple to Vishnu and later became Buddhist.",
      "It appears on Cambodia's national flag.",
      "Angkor was the capital of the Khmer Empire and one of the largest cities of the pre-industrial world.",
      "The Angkor archaeological park is a UNESCO World Heritage Site.",
    ],
    etiquette: [
      "Cover shoulders and knees; these are active religious sites.",
      "Do not touch the carvings or sit on fragile stonework.",
      "Do not give money or sweets to children; it keeps them out of school.",
    ],
  },
  petra: {
    facts: [
      "Petra was the capital of the Nabataeans, who grew rich on the incense and spice caravan trade.",
      "They engineered channels, dams and cisterns that let a city thrive in the desert.",
      "Rome annexed the kingdom in AD 106; Petra was introduced to the Western world by Johann Burckhardt in 1812.",
      "It is a UNESCO World Heritage Site. The Treasury's facade is about 40 m high and was carved from the top down.",
    ],
    etiquette: ["Dress modestly.", "Ask before photographing local Bedouin, and do not buy stones or antiquities from the site."],
  },
  "taj-mahal": {
    facts: [
      "Emperor Shah Jahan commissioned it in 1632 as the tomb of his wife Mumtaz Mahal.",
      "Some 20,000 craftsmen worked on it; the whole complex took about two decades.",
      "The white marble seems to change colour through the day, from pink at dawn to golden at dusk.",
      "The inlaid calligraphy around the arches is verses from the Qur'an. It is a UNESCO World Heritage Site.",
    ],
    etiquette: ["It is a tomb: keep voices low inside.", "Wear the shoe covers provided, and do not photograph inside the main chamber."],
  },
  hampi: {
    facts: [
      "Hampi was the capital of the Vijayanagara Empire from the 14th to the 16th century and one of the largest cities of its day.",
      "It was sacked and abandoned after the empire's defeat in 1565.",
      "The Virupaksha Temple has stayed in continuous worship through all of it.",
      "The site is linked with Kishkindha, the monkey kingdom of the Ramayana, and is a UNESCO World Heritage Site.",
    ],
    etiquette: ["Remove shoes before entering temples and dress modestly.", "Do not climb on the monuments."],
  },
  kyoto: {
    facts: [
      "Kyoto was Japan's imperial capital for more than a thousand years, from 794 to 1868.",
      "Seventeen temples, shrines and a castle make up its UNESCO World Heritage listing.",
      "It was spared heavy bombing in the Second World War, so much of its old wooden architecture survives.",
      "The thousands of torii gates at Fushimi Inari were each donated by a person or business giving thanks or hoping for prosperity.",
    ],
    etiquette: [
      "Take shoes off where asked, and keep quiet on trains and buses.",
      "Do not touch, follow or block geiko and maiko.",
      "Avoid eating while walking, and take rubbish with you; public bins are rare.",
    ],
  },
  giza: {
    facts: [
      "The Great Pyramid was built for the pharaoh Khufu about 4,500 years ago and was the tallest structure on Earth for nearly 4,000 years.",
      "It contains roughly 2.3 million stone blocks.",
      "Evidence from the workers' town nearby shows the builders were paid, fed labourers, not slaves.",
      "The Sphinx was carved from the bedrock and is generally thought to portray the pharaoh Khafre. Giza is a UNESCO World Heritage Site.",
    ],
    etiquette: ["Climbing the pyramids is illegal.", "Dress modestly, and expect to tip for small services."],
  },
};

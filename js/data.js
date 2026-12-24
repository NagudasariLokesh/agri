/* Company details, prices and content */

const COMPANY = {
  name: { en: "Raithu Drone Rentals", te: "రైతు డ్రోన్ రెంటల్స్" },
  phone: "+91 81797 75966",
  whatsapp: "918179775966",          // digits only, with country code
  city: { en: "Visakhapatnam, Andhra Pradesh", te: "విశాఖపట్నం, ఆంధ్రప్రదేశ్" },
  address: { en: "Visakhapatnam", te: "విశాఖపట్నం" }
};

const PRICING = {
  discountMinAcres: 10,
  discountPercent: 10,
  // crop id → ₹ per acre
  rates: { paddy: 500, cotton: 550, chilli: 400, maize: 550, groundnut: 500, redgram: 550, sugarcane: 500, turmeric: 400, mango: 700 }
};

const CROPS = [
  { id: "paddy",     en: "Paddy",     te: "వరి" },
  { id: "cotton",    en: "Cotton",    te: "పత్తి" },
  { id: "chilli",    en: "Chilli",    te: "మిర్చి" },
  { id: "maize",     en: "Maize",     te: "మొక్కజొన్న" },
  { id: "groundnut", en: "Groundnut", te: "వేరుశనగ" },
  { id: "redgram",   en: "Red gram",  te: "కందులు" },
  { id: "sugarcane", en: "Sugarcane", te: "చెరకు" },
  { id: "turmeric",  en: "Turmeric",  te: "పసుపు" },
  { id: "mango",     en: "Mango",     te: "మామిడి" }
];

const SERVICES = [
  { id: "pesticide",  icon: "bug", en: "Pesticide / Insecticide Spraying", te: "పురుగుమందు పిచికారీ",
    desc: {
      en: "Protect your crop from pests like stem borer, whitefly and bollworm. Even coverage in less time.",
      te: "కాండం తొలుచు పురుగు, తెల్లదోమ, కాయతొలుచు పురుగు వంటి వాటి నుండి పంటను కాపాడండి. తక్కువ సమయంలో సమానంగా పిచికారీ." },
    ben: {
      en: ["Covers many acres quickly", "Reaches tall and dense crops", "No need to enter the field"],
      te: ["ఎక్కువ ఎకరాలను త్వరగా", "ఎత్తైన, దట్టమైన పంటలకు కూడా", "పొలంలోకి దిగాల్సిన అవసరం లేదు"] } },
  { id: "fertilizer", icon: "flask", en: "Fertilizer & Nutrient Spraying", te: "ఎరువు & పోషకాల పిచికారీ",
    desc: {
      en: "Liquid fertilizer, micronutrients and growth boosters sprayed evenly over the whole canopy.",
      te: "ద్రవ ఎరువులు, సూక్ష్మపోషకాలు, ఎదుగుదల ఉద్దీపనలను పంట అంతటా సమానంగా పిచికారీ చేస్తాము." },
    ben: {
      en: ["Uniform nutrient spread", "Saves a lot of water", "Less chemical wastage"],
      te: ["పోషకాలు అంతటా సమానంగా", "నీరు చాలా ఆదా", "మందు వృథా తక్కువ"] } },
  { id: "herbicide",  icon: "leaf", en: "Herbicide (Weed) Spraying", te: "కలుపు మందు పిచికారీ",
    desc: {
      en: "Control weeds early and cheaply, without the heavy labour of manual weeding.",
      te: "కూలీల భారం లేకుండా, తక్కువ ఖర్చుతో కలుపును ముందే అదుపు చేయండి." },
    ben: {
      en: ["Saves labour cost", "Targeted, controlled spray", "Quick, same-day finish"],
      te: ["కూలీ ఖర్చు ఆదా", "నియంత్రిత పిచికారీ", "అదే రోజు పని పూర్తి"] } }
];

const FAQS = [
  { q: {
      en: "Is drone spraying safe for my crop?",
      te: "డ్రోన్ పిచికారీ నా పంటకు సురక్షితమేనా?" },
    a: {
      en: "Yes. Our pilots set the right height, speed and droplet size for your crop, so the spray is even and does not damage plants.",
      te: "అవును. మా పైలట్లు మీ పంటకు సరైన ఎత్తు, వేగం, తుంపర పరిమాణం సెట్ చేస్తారు. అందువల్ల పిచికారీ సమానంగా ఉండి మొక్కలకు హాని ఉండదు." } },
  { q: {
      en: "What if it rains or the wind is strong on my booked day?",
      te: "బుక్ చేసిన రోజు వర్షం పడినా, గాలి ఎక్కువగా ఉన్నా ఏమవుతుంది?" },
    a: {
      en: "Drones cannot spray safely in rain or strong wind. We will call you and reschedule to the next suitable day at no extra charge.",
      te: "వర్షం లేదా బలమైన గాలిలో డ్రోన్ సురక్షితంగా పిచికారీ చేయలేదు. మేము మీకు ఫోన్ చేసి, అదనపు ఛార్జీ లేకుండా తదుపరి అనుకూలమైన రోజుకు మారుస్తాము." } },
  { q: {
      en: "Who provides the chemicals?",
      te: "మందులు ఎవరు సమకూర్చాలి?" },
    a: {
      en: "You can use your own chemicals, or tell us in the booking form that you need help. We can arrange them and add the cost separately.",
      te: "మీరు సొంత మందులు వాడవచ్చు, లేదా బుకింగ్ ఫారంలో సహాయం కావాలని తెలపండి. మేము ఏర్పాటు చేసి ఖర్చును వేరుగా చేరుస్తాము." } },
  { q: {
      en: "How is the price calculated?",
      te: "ధర ఎలా లెక్కిస్తారు?" },
    a: {
      en: "Price is per acre and depends on the crop. Use the cost calculator on the Pricing page. Drone, pilot and travel are included.",
      te: "ధర ఎకరాకు, పంటను బట్టి ఉంటుంది. ధరల పేజీలోని ఖర్చు కాలిక్యులేటర్ వాడండి. డ్రోన్, పైలట్, ప్రయాణ ఖర్చు కలిపే ఉంటాయి." } },
  { q: {
      en: "Is there a discount for farmer groups?",
      te: "రైతు సంఘాలకు డిస్కౌంట్ ఉందా?" },
    a: {
      en: "Yes. Bookings of 10 acres or more get 10% off. Farmers in the same village can book together.",
      te: "ఉంది. 10 ఎకరాలు లేదా అంతకంటే ఎక్కువ బుకింగ్‌కు 10% తగ్గింపు. ఒకే గ్రామ రైతులు కలిసి బుక్ చేయవచ్చు." } },
  { q: {
      en: "When do I pay?",
      te: "డబ్బు ఎప్పుడు చెల్లించాలి?" },
    a: {
      en: "Payment terms (advance or after spraying) will be confirmed by the team when they call you.",
      te: "చెల్లింపు విధానం (ముందుగా లేదా పిచికారీ తర్వాత) బృందం మీకు ఫోన్ చేసినప్పుడు తెలియజేస్తుంది." } },
  { q: {
      en: "Can I cancel or change my booking?",
      te: "బుకింగ్ రద్దు చేయవచ్చా, మార్చవచ్చా?" },
    a: {
      en: "Yes. Call or WhatsApp us at least one day before your date and we will change or cancel it.",
      te: "చేయవచ్చు. మీ తేదీకి కనీసం ఒక రోజు ముందు మాకు ఫోన్ లేదా వాట్సాప్ చేస్తే మార్చి/రద్దు చేస్తాము." } }
];

// [English, Telugu]
const DISTRICTS = {
  ap: [
    ["Alluri Sitharama Raju","అల్లూరి సీతారామరాజు"],["Anakapalli","అనకాపల్లి"],["Ananthapuramu","అనంతపురం"],["Annamayya","అన్నమయ్య"],
    ["Bapatla","బాపట్ల"],["Chittoor","చిత్తూరు"],["Dr. B.R. Ambedkar Konaseema","డా. బి.ఆర్. అంబేడ్కర్ కోనసీమ"],["East Godavari","తూర్పు గోదావరి"],
    ["Eluru","ఏలూరు"],["Guntur","గుంటూరు"],["Kakinada","కాకినాడ"],["Krishna","కృష్ణా"],["Kurnool","కర్నూలు"],["Markapuram","మార్కాపురం"],["Nandyal","నంద్యాల"],
    ["NTR","ఎన్టీఆర్"],["Palnadu","పల్నాడు"],["Parvathipuram Manyam","పార్వతీపురం మన్యం"],["Polavaram","పోలవరం"],["Prakasam","ప్రకాశం"],
    ["Sri Potti Sriramulu Nellore","శ్రీ పొట్టి శ్రీరాములు నెల్లూరు"],["Sri Sathya Sai","శ్రీ సత్యసాయి"],["Srikakulam","శ్రీకాకుళం"],
    ["Tirupati","తిరుపతి"],["Visakhapatnam","విశాఖపట్నం"],["Vizianagaram","విజయనగరం"],["West Godavari","పశ్చిమ గోదావరి"],["YSR Kadapa","వైఎస్సార్ కడప"]
  ],
  ts: [
    ["Adilabad","ఆదిలాబాద్"],["Bhadradri Kothagudem","భద్రాద్రి కొత్తగూడెం"],["Hanumakonda","హనుమకొండ"],["Hyderabad","హైదరాబాద్"],
    ["Jagtial","జగిత్యాల"],["Jangaon","జనగాం"],["Jayashankar Bhupalpally","జయశంకర్ భూపాలపల్లి"],["Jogulamba Gadwal","జోగులాంబ గద్వాల"],
    ["Kamareddy","కామారెడ్డి"],["Karimnagar","కరీంనగర్"],["Khammam","ఖమ్మం"],["Kumuram Bheem Asifabad","కుమురం భీం ఆసిఫాబాద్"],
    ["Mahabubabad","మహబూబాబాద్"],["Mahabubnagar","మహబూబ్‌నగర్"],["Mancherial","మంచిర్యాల"],["Medak","మెదక్"],
    ["Medchal-Malkajgiri","మేడ్చల్-మల్కాజిగిరి"],["Mulugu","ములుగు"],["Nagarkurnool","నాగర్‌కర్నూల్"],["Nalgonda","నల్గొండ"],
    ["Narayanpet","నారాయణపేట"],["Nirmal","నిర్మల్"],["Nizamabad","నిజామాబాద్"],["Peddapalli","పెద్దపల్లి"],
    ["Rajanna Sircilla","రాజన్న సిరిసిల్ల"],["Rangareddy","రంగారెడ్డి"],["Sangareddy","సంగారెడ్డి"],["Siddipet","సిద్దిపేట"],
    ["Suryapet","సూర్యాపేట"],["Vikarabad","వికారాబాద్"],["Wanaparthy","వనపర్తి"],["Warangal","వరంగల్"],["Yadadri Bhuvanagiri","యాదాద్రి భువనగిరి"]
  ]
};

// Photo credits (shown in the footer). Remove an entry when its photo is replaced.
const CC4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const PHOTOS = [
  { by: "Christopher Hedreyd / IRRI", lic: "Public domain", file: "IRRI_BBM_rice_drone_demo_3.jpg" },
  { by: "Shreesha Sharma", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Agriculture_drone_new_technology.jpg" },
  { by: "Ramakrishna Reddy Y", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", file: "Farms_Agriculture_Paddy_fields_Nellore_Andhra_Pradesh_India.jpg" },
  { by: "IndianLocal", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Paddy_agricultural_field.jpg" },
  { by: "Ingo Mehling", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Anegundi_-_Rice_Farmers_-_1.jpg" },
  { by: "Timothy A. Gonsalves", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Sugarcane_Field_Srirangapatna_Karnataka_Jul22_R16_06192.jpg" },
  { by: "Nanditha Gogate, WELL Labs", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Woman_picking_cotton_in_Raichur,_Karnataka.jpg" },
  { by: "eclicks_by_bunny", lic: "CC BY-SA 4.0", licUrl: CC4, file: "Visakhapatnam_from_Simhachalam_hill.jpg" }
];

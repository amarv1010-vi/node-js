/*
 * Huawei Cloud — Global Data Center (Region) Footprint
 * -----------------------------------------------------
 * Dataset compiled for a data-sovereignty analysis. Each entry is a Huawei
 * Cloud *region* (a physical data-center cluster made up of one or more
 * Availability Zones). PoP / CDN edge nodes are far more numerous and are NOT
 * sovereign-grade data residency locations, so they are tracked separately
 * (see CDN_NOTE at the bottom).
 *
 * Scope per request: US, Canada and India are intentionally excluded.
 * Huawei Cloud operates no production regions in the US, Canada or India,
 * so the global region set below is effectively complete for sovereignty work.
 *
 * Sources (verified June 2026):
 *  - Huawei Cloud International "Supported Service Regions" FAQ
 *  - Huawei Cloud Global Infrastructure ("101 AZs across 34 regions")
 *  - Huawei Cloud "Regions and Locations of Data Centers" (data protection)
 *  - IDA Ireland / DCD (EU-Dublin), DCD (ME-Riyadh / Center3)
 *  - China "Eastern Data, Western Compute" reporting (Ulanqab, Gui'an, etc.)
 *
 * jurisdiction: the legal regime that primarily governs data stored in-region.
 * operatorLawReach: whether the Chinese parent (Huawei) may be subject to PRC
 *   extraterritorial data-access laws (DSL/NIL/CSL) regardless of region.
 *
 * az: known/approximate Availability Zone count (best-effort; "—" if unknown).
 */

const HUAWEI_DCS = [
  /* ───────────── Mainland China ───────────── */
  {
    id: "cn-north-beijing",
    name: "CN North-Beijing",
    codes: ["cn-north-1", "cn-north-2", "cn-north-4", "cn-north-9 (Ulanqab grouping)"],
    city: "Beijing",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 39.9042, lng: 116.4074,
    az: 3,
    launched: 2017,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Flagship northern cluster (Beijing1/2/4). Primary China control-plane region."
  },
  {
    id: "cn-north-ulanqab",
    name: "CN North-Ulanqab",
    codes: ["cn-north-9", "cn-north-ulanqab-1"],
    city: "Ulanqab (Inner Mongolia)",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 41.0233, lng: 113.1322,
    az: 3,
    launched: 2021,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Inner Mongolia hub node of 'Eastern Data, Western Compute'. One of Huawei's largest compute/AI clusters."
  },
  {
    id: "cn-east-shanghai",
    name: "CN East-Shanghai",
    codes: ["cn-east-2", "cn-east-3"],
    city: "Shanghai",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 31.2304, lng: 121.4737,
    az: 3,
    launched: 2017,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Eastern China financial/commercial hub (Shanghai1/Shanghai2)."
  },
  {
    id: "cn-east-qingdao",
    name: "CN East-Qingdao",
    codes: ["cn-east-5"],
    city: "Qingdao",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 36.0671, lng: 120.3826,
    az: 2,
    launched: 2020,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Shandong coastal region."
  },
  {
    id: "cn-south-guangzhou",
    name: "CN South-Guangzhou",
    codes: ["cn-south-1"],
    city: "Guangzhou",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 23.1291, lng: 113.2644,
    az: 3,
    launched: 2017,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Greater Bay Area / southern China hub."
  },
  {
    id: "cn-south-shenzhen",
    name: "CN South-Shenzhen",
    codes: ["cn-south-4 (Guangzhou-friendly grouping)"],
    city: "Shenzhen",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 22.5431, lng: 114.0579,
    az: 2,
    launched: 2019,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Tech-industry hub adjacent to Hong Kong; Huawei HQ city."
  },
  {
    id: "cn-southwest-guiyang",
    name: "CN Southwest-Guiyang / Gui'an",
    codes: ["cn-southwest-2"],
    city: "Guiyang (Gui'an)",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 26.6470, lng: 106.6302,
    az: 3,
    launched: 2018,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Huawei's single largest data-center campus (Gui'an), a national 'big data' hub."
  },
  {
    id: "cn-chengdu",
    name: "CN Southwest-Chengdu",
    codes: ["cn-southwest (Chengdu node)"],
    city: "Chengdu",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 30.5728, lng: 104.0668,
    az: 2,
    launched: 2020,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Sichuan compute node under Eastern Data, Western Compute."
  },
  {
    id: "cn-wuhu",
    name: "CN East-Wuhu",
    codes: ["cn-east (Wuhu node)"],
    city: "Wuhu",
    country: "China",
    iso2: "CN",
    continent: "China",
    lat: 31.3526, lng: 118.4329,
    az: 2,
    launched: 2022,
    jurisdiction: "People's Republic of China",
    operatorLawReach: "Primary — PRC CSL / DSL / PIPL apply directly",
    note: "Yangtze River Delta hub node (Anhui)."
  },

  /* ───────────── Hong Kong SAR ───────────── */
  {
    id: "cn-hongkong",
    name: "CN-Hong Kong",
    codes: ["ap-southeast-1"],
    city: "Hong Kong",
    country: "Hong Kong SAR (China)",
    iso2: "HK",
    continent: "Asia Pacific",
    lat: 22.3193, lng: 114.1694,
    az: 3,
    launched: 2017,
    jurisdiction: "Hong Kong SAR — separate legal system, PRC sovereignty",
    operatorLawReach: "Elevated — 'one country, two systems'; NSL and PRC influence relevant",
    note: "Main gateway region for international traffic into/out of mainland China."
  },

  /* ───────────── Asia Pacific (ex-China, ex-India) ───────────── */
  {
    id: "ap-bangkok",
    name: "AP-Bangkok",
    codes: ["ap-southeast-2"],
    city: "Bangkok",
    country: "Thailand",
    iso2: "TH",
    continent: "Asia Pacific",
    lat: 13.7563, lng: 100.5018,
    az: 3,
    launched: 2019,
    jurisdiction: "Thailand (PDPA)",
    operatorLawReach: "Secondary — local PDPA governs; Chinese-parent reach debated",
    note: "Southeast Asia hub serving Thailand and Mekong region."
  },
  {
    id: "ap-singapore",
    name: "AP-Singapore",
    codes: ["ap-southeast-3"],
    city: "Singapore",
    country: "Singapore",
    iso2: "SG",
    continent: "Asia Pacific",
    lat: 1.3521, lng: 103.8198,
    az: 3,
    launched: 2018,
    jurisdiction: "Singapore (PDPA)",
    operatorLawReach: "Secondary — local PDPA governs; Chinese-parent reach debated",
    note: "Primary international hub region for APAC; widest service catalogue outside China."
  },
  {
    id: "ap-jakarta",
    name: "AP-Jakarta",
    codes: ["ap-southeast-4"],
    city: "Jakarta",
    country: "Indonesia",
    iso2: "ID",
    continent: "Asia Pacific",
    lat: -6.2088, lng: 106.8456,
    az: 3,
    launched: 2021,
    jurisdiction: "Indonesia (PDP Law / PP71)",
    operatorLawReach: "Secondary — local PDP law governs; data-localisation rules apply",
    note: "Serves Indonesia data-localisation requirements for public/financial sectors."
  },
  {
    id: "ap-kualalumpur",
    name: "AP-Kuala Lumpur",
    codes: ["ap-southeast-5"],
    city: "Kuala Lumpur",
    country: "Malaysia",
    iso2: "MY",
    continent: "Asia Pacific",
    lat: 3.1390, lng: 101.6869,
    az: 2,
    launched: 2023,
    jurisdiction: "Malaysia (PDPA)",
    operatorLawReach: "Secondary — local PDPA governs; Chinese-parent reach debated",
    note: "Newer ASEAN region supporting Malaysian digital-economy localisation."
  },
  {
    id: "ap-manila",
    name: "AP-Manila",
    codes: ["ap-southeast-6"],
    city: "Manila",
    country: "Philippines",
    iso2: "PH",
    continent: "Asia Pacific",
    lat: 14.5995, lng: 120.9842,
    az: 2,
    launched: 2022,
    jurisdiction: "Philippines (Data Privacy Act)",
    operatorLawReach: "Secondary — local DPA governs; Chinese-parent reach debated",
    note: "Serves the Philippine market and BPO sector."
  },

  /* ───────────── Europe ───────────── */
  {
    id: "eu-dublin",
    name: "EU-Dublin",
    codes: ["eu-west-101", "eu-west-0"],
    city: "Dublin",
    country: "Ireland",
    iso2: "IE",
    continent: "Europe",
    lat: 53.3498, lng: -6.2603,
    az: 3,
    launched: 2023,
    jurisdiction: "Ireland / EU (GDPR)",
    operatorLawReach: "Contested — GDPR + EU data sovereignty vs. Chinese-parent obligations",
    note: "Huawei Cloud's first and primary European region (3rd AZ added 2026). Focal point for EU sovereignty scrutiny."
  },

  /* ───────────── Middle East ───────────── */
  {
    id: "me-riyadh",
    name: "ME-Riyadh",
    codes: ["me-east-1"],
    city: "Riyadh",
    country: "Saudi Arabia",
    iso2: "SA",
    continent: "Middle East",
    lat: 24.7136, lng: 46.6753,
    az: 3,
    launched: 2024,
    jurisdiction: "Saudi Arabia (PDPL)",
    operatorLawReach: "Secondary — local PDPL governs; hosted in Center3 facility",
    note: "Hosted in the Center3 data center; anchors Huawei's Middle East expansion."
  },
  {
    id: "tr-istanbul",
    name: "TR-Istanbul",
    codes: ["tr-west-1"],
    city: "Istanbul",
    country: "Türkiye",
    iso2: "TR",
    continent: "Middle East",
    lat: 41.0082, lng: 28.9784,
    az: 2,
    launched: 2023,
    jurisdiction: "Türkiye (KVKK)",
    operatorLawReach: "Secondary — local KVKK governs; data-localisation rules apply",
    note: "Transcontinental region; serves Türkiye localisation requirements."
  },

  /* ───────────── Africa ───────────── */
  {
    id: "af-johannesburg",
    name: "AF-Johannesburg",
    codes: ["af-south-1"],
    city: "Johannesburg",
    country: "South Africa",
    iso2: "ZA",
    continent: "Africa",
    lat: -26.2041, lng: 28.0473,
    az: 3,
    launched: 2019,
    jurisdiction: "South Africa (POPIA)",
    operatorLawReach: "Secondary — local POPIA governs; Chinese-parent reach debated",
    note: "First and primary Huawei Cloud region in Africa; hub for sub-Saharan markets."
  },
  {
    id: "af-cairo",
    name: "AF-Cairo",
    codes: ["af-north-1"],
    city: "Cairo",
    country: "Egypt",
    iso2: "EG",
    continent: "Africa",
    lat: 30.0444, lng: 31.2357,
    az: 2,
    launched: 2023,
    jurisdiction: "Egypt (PDPL)",
    operatorLawReach: "Secondary — local PDPL governs; data-localisation rules apply",
    note: "North Africa region serving Egypt and surrounding markets."
  },

  /* ───────────── Latin America (incl. Mexico — not US/Canada) ───────────── */
  {
    id: "la-mexicocity",
    name: "LA-Mexico City",
    codes: ["la-north-2"],
    city: "Mexico City",
    country: "Mexico",
    iso2: "MX",
    continent: "Latin America",
    lat: 19.4326, lng: -99.1332,
    az: 2,
    launched: 2020,
    jurisdiction: "Mexico (LFPDPPP)",
    operatorLawReach: "Secondary — local law governs; Chinese-parent reach debated",
    note: "North-American region (Mexico City1/2) — note: NOT US/Canada."
  },
  {
    id: "la-saopaulo",
    name: "LA-Sao Paulo",
    codes: ["la-south-2"],
    city: "São Paulo",
    country: "Brazil",
    iso2: "BR",
    continent: "Latin America",
    lat: -23.5505, lng: -46.6333,
    az: 3,
    launched: 2019,
    jurisdiction: "Brazil (LGPD)",
    operatorLawReach: "Secondary — local LGPD governs; Chinese-parent reach debated",
    note: "Largest Huawei Cloud region in South America."
  },
  {
    id: "la-santiago",
    name: "LA-Santiago",
    codes: ["la-south-1 (Santiago)"],
    city: "Santiago",
    country: "Chile",
    iso2: "CL",
    continent: "Latin America",
    lat: -33.4489, lng: -70.6693,
    az: 2,
    launched: 2021,
    jurisdiction: "Chile (Law 19.628 / new framework)",
    operatorLawReach: "Secondary — local law governs; Chinese-parent reach debated",
    note: "Andean region serving Chile and west-coast South America."
  },
  {
    id: "la-buenosaires",
    name: "LA-Buenos Aires",
    codes: ["la-southeast-1"],
    city: "Buenos Aires",
    country: "Argentina",
    iso2: "AR",
    continent: "Latin America",
    lat: -34.6037, lng: -58.3816,
    az: 2,
    launched: 2021,
    jurisdiction: "Argentina (PDPA 25.326)",
    operatorLawReach: "Secondary — local law governs; Chinese-parent reach debated",
    note: "Serves Argentina and the Southern Cone."
  },
  {
    id: "la-lima",
    name: "LA-Lima",
    codes: ["la-north-1 (Lima)"],
    city: "Lima",
    country: "Peru",
    iso2: "PE",
    continent: "Latin America",
    lat: -12.0464, lng: -77.0428,
    az: 2,
    launched: 2021,
    jurisdiction: "Peru (Law 29733)",
    operatorLawReach: "Secondary — local law governs; Chinese-parent reach debated",
    note: "Andean region serving Peru."
  }
];

/* Continent → marker colour (used by app.js) */
const CONTINENT_COLORS = {
  "China":          "#e4002b", // Huawei red
  "Asia Pacific":   "#ff8c00",
  "Europe":         "#1e88e5",
  "Middle East":    "#26a69a",
  "Africa":         "#8e44ad",
  "Latin America":  "#43a047"
};

/* Operator-law-reach severity → used for the sovereignty risk colouring */
function reachSeverity(reach) {
  if (/^Primary/i.test(reach)) return "high";
  if (/^Elevated|^Contested/i.test(reach)) return "medium";
  return "low";
}

const CDN_NOTE =
  "Beyond these regions, Huawei Cloud also operates 2,800+ CDN/edge PoPs " +
  "globally. PoPs cache/route content and are NOT data-residency locations, " +
  "so they are excluded from this sovereignty view by design.";

if (typeof module !== "undefined") {
  module.exports = { HUAWEI_DCS, CONTINENT_COLORS, reachSeverity, CDN_NOTE };
}

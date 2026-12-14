// Source - https://stackoverflow.com/a/50438506
// Posted by Michael Karpinski
// Retrieved 2026-11-23, License - CC BY-SA 4.0
// AI Addition
const dateDisplay = document.getElementById("date");
const timeDisplay = document.getElementById("time");
const cityDisplay = document.getElementById("city"); // <-- ADDED: cached city element

// <-- ADDED: Keep every number character the exact same horizontal width (no horizontal shifting)
if (timeDisplay) {
  timeDisplay.style.fontVariantNumeric = "tabular-nums";
  timeDisplay.style.fontFeatureSettings = '"tnum" 1'; // Safari/iOS WebKit support
}

// <-- UPDATED: Global map of IANA time zones to [State/Province/Region, ISO 3166-1 alpha-3 Country Code]
const timeZoneRegionMap = {
  // United States (USA)
  "America/Los_Angeles": ["California", "USA"],
  "America/San_Francisco": ["California", "USA"],
  "America/New_York": ["New York", "USA"],
  "America/Chicago": ["Illinois", "USA"],
  "America/Denver": ["Colorado", "USA"],
  "America/Phoenix": ["Arizona", "USA"],
  "America/Anchorage": ["Alaska", "USA"],
  "America/Juneau": ["Alaska", "USA"],
  "America/Sitka": ["Alaska", "USA"],
  "America/Metlakatla": ["Alaska", "USA"],
  "America/Yakutat": ["Alaska", "USA"],
  "America/Nome": ["Alaska", "USA"],
  "America/Adak": ["Alaska", "USA"],
  "Pacific/Honolulu": ["Hawaii", "USA"],
  "America/Detroit": ["Michigan", "USA"],
  "America/Menominee": ["Michigan", "USA"],
  "America/Boise": ["Idaho", "USA"],
  "America/Indiana/Indianapolis": ["Indiana", "USA"],
  "America/Indiana/Vincennes": ["Indiana", "USA"],
  "America/Indiana/Winamac": ["Indiana", "USA"],
  "America/Indiana/Marengo": ["Indiana", "USA"],
  "America/Indiana/Petersburg": ["Indiana", "USA"],
  "America/Indiana/Vevay": ["Indiana", "USA"],
  "America/Indiana/Tell_City": ["Indiana", "USA"],
  "America/Indiana/Knox": ["Indiana", "USA"],
  "America/Kentucky/Louisville": ["Kentucky", "USA"],
  "America/Kentucky/Monticello": ["Kentucky", "USA"],
  "America/North_Dakota/Center": ["North Dakota", "USA"],
  "America/North_Dakota/New_Salem": ["North Dakota", "USA"],
  "America/North_Dakota/Beulah": ["North Dakota", "USA"],

  // Canada (CAN)
  "America/Toronto": ["Ontario", "CAN"],
  "America/Nipigon": ["Ontario", "CAN"],
  "America/Thunder_Bay": ["Ontario", "CAN"],
  "America/Rainy_River": ["Ontario", "CAN"],
  "America/Atikokan": ["Ontario", "CAN"],
  "America/Vancouver": ["British Columbia", "CAN"],
  "America/Dawson_Creek": ["British Columbia", "CAN"],
  "America/Fort_Nelson": ["British Columbia", "CAN"],
  "America/Creston": ["British Columbia", "CAN"],
  "America/Edmonton": ["Alberta", "CAN"],
  "America/Cambridge_Bay": ["Nunavut", "CAN"],
  "America/Iqaluit": ["Nunavut", "CAN"],
  "America/Pangnirtung": ["Nunavut", "CAN"],
  "America/Rankin_Inlet": ["Nunavut", "CAN"],
  "America/Resolute": ["Nunavut", "CAN"],
  "America/Yellowknife": ["Northwest Territories", "CAN"],
  "America/Inuvik": ["Northwest Territories", "CAN"],
  "America/Whitehorse": ["Yukon", "CAN"],
  "America/Dawson": ["Yukon", "CAN"],
  "America/Winnipeg": ["Manitoba", "CAN"],
  "America/Regina": ["Saskatchewan", "CAN"],
  "America/Swift_Current": ["Saskatchewan", "CAN"],
  "America/Montreal": ["Quebec", "CAN"],
  "America/Blanc-Sablon": ["Quebec", "CAN"],
  "America/Halifax": ["Nova Scotia", "CAN"],
  "America/Glace_Bay": ["Nova Scotia", "CAN"],
  "America/Moncton": ["New Brunswick", "CAN"],
  "America/Goose_Bay": ["Newfoundland and Labrador", "CAN"],
  "America/St_Johns": ["Newfoundland and Labrador", "CAN"],

  // Mexico (MEX)
  "America/Mexico_City": ["Mexico City", "MEX"],
  "America/Cancun": ["Quintana Roo", "MEX"],
  "America/Merida": ["Yucatán", "MEX"],
  "America/Monterrey": ["Nuevo León", "MEX"],
  "America/Matamoros": ["Tamaulipas", "MEX"],
  "America/Mazatlan": ["Sinaloa", "MEX"],
  "America/Chihuahua": ["Chihuahua", "MEX"],
  "America/Ciudad_Juarez": ["Chihuahua", "MEX"],
  "America/Ojinaga": ["Chihuahua", "MEX"],
  "America/Hermosillo": ["Sonora", "MEX"],
  "America/Tijuana": ["Baja California", "MEX"],
  "America/Bahia_Banderas": ["Nayarit", "MEX"],

  // Argentina (ARG)
  "America/Argentina/Buenos_Aires": ["Buenos Aires Province", "ARG"],
  "America/Buenos_Aires": ["Buenos Aires Province", "ARG"],
  "America/Argentina/Cordoba": ["Córdoba Province", "ARG"],
  "America/Cordoba": ["Córdoba Province", "ARG"],
  "America/Argentina/Salta": ["Salta Province", "ARG"],
  "America/Argentina/Jujuy": ["Jujuy Province", "ARG"],
  "America/Jujuy": ["Jujuy Province", "ARG"],
  "America/Argentina/Tucuman": ["Tucumán Province", "ARG"],
  "America/Argentina/Catamarca": ["Catamarca Province", "ARG"],
  "America/Catamarca": ["Catamarca Province", "ARG"],
  "America/Argentina/La_Rioja": ["La Rioja Province", "ARG"],
  "America/Argentina/San_Juan": ["San Juan Province", "ARG"],
  "America/Argentina/Mendoza": ["Mendoza Province", "ARG"],
  "America/Mendoza": ["Mendoza Province", "ARG"],
  "America/Argentina/San_Luis": ["San Luis Province", "ARG"],
  "America/Argentina/Rio_Gallegos": ["Santa Cruz Province", "ARG"],
  "America/Argentina/Ushuaia": ["Tierra del Fuego Province", "ARG"],

  // Brazil (BRA)
  "America/Sao_Paulo": ["São Paulo", "BRA"],
  "America/Rio_Branco": ["Acre", "BRA"],
  "America/Maceio": ["Alagoas", "BRA"],
  "America/Manaus": ["Amazonas", "BRA"],
  "America/Eirunepe": ["Amazonas", "BRA"],
  "America/Bahia": ["Bahia", "BRA"],
  "America/Fortaleza": ["Ceará", "BRA"],
  "America/Campo_Grande": ["Mato Grosso do Sul", "BRA"],
  "America/Cuiaba": ["Mato Grosso", "BRA"],
  "America/Belem": ["Pará", "BRA"],
  "America/Santarem": ["Pará", "BRA"],
  "America/Recife": ["Pernambuco", "BRA"],
  "America/Porto_Velho": ["Rondônia", "BRA"],
  "America/Boa_Vista": ["Roraima", "BRA"],
  "America/Araguaina": ["Tocantins", "BRA"],
  "America/Noronha": ["Pernambuco", "BRA"],

  // Chile (CHL), Colombia (COL), Peru (PER), Venezuela (VEN), Ecuador (ECU), Bolivia (BOL)
  "America/Santiago": ["Santiago Metropolitan Region", "CHL"],
  "America/Punta_Arenas": ["Magallanes Region", "CHL"],
  "Pacific/Easter": ["Valparaíso Region", "CHL"],
  "America/Bogota": ["Capital District", "COL"],
  "America/Lima": ["Lima Province", "PER"],
  "America/Caracas": ["Capital District", "VEN"],
  "America/Guayaquil": ["Guayas Province", "ECU"],
  "Pacific/Galapagos": ["Galápagos Province", "ECU"],
  "America/La_Paz": ["La Paz Department", "BOL"],

  // Australia (AUS) & New Zealand (NZL)
  "Australia/Sydney": ["New South Wales", "AUS"],
  "Australia/Broken_Hill": ["New South Wales", "AUS"],
  "Australia/Lord_Howe": ["New South Wales", "AUS"],
  "Australia/Melbourne": ["Victoria", "AUS"],
  "Australia/Brisbane": ["Queensland", "AUS"],
  "Australia/Lindeman": ["Queensland", "AUS"],
  "Australia/Perth": ["Western Australia", "AUS"],
  "Australia/Eucla": ["Western Australia", "AUS"],
  "Australia/Adelaide": ["South Australia", "AUS"],
  "Australia/Hobart": ["Tasmania", "AUS"],
  "Australia/Currie": ["Tasmania", "AUS"],
  "Australia/Darwin": ["Northern Territory", "AUS"],
  "Australia/Canberra": ["Australian Capital Territory", "AUS"],
  "Pacific/Auckland": ["Auckland Region", "NZL"],
  "Pacific/Chatham": ["Chatham Islands Territory", "NZL"],

  // Asia (CHN, HKG, MAC, TWN, IND, JPN, KOR, IDN, MYS, PHL, RUS, KAZ, UZB)
  "Asia/Shanghai": ["Shanghai Municipality", "CHN"],
  "Asia/Chongqing": ["Chongqing Municipality", "CHN"],
  "Asia/Harbin": ["Heilongjiang Province", "CHN"],
  "Asia/Urumqi": ["Xinjiang", "CHN"],
  "Asia/Kashgar": ["Xinjiang", "CHN"],
  "Asia/Hong_Kong": ["Hong Kong SAR", "HKG"],
  "Asia/Macau": ["Macau SAR", "MAC"],
  "Asia/Taipei": ["Taiwan", "TWN"],
  "Asia/Kolkata": ["West Bengal", "IND"],
  "Asia/Calcutta": ["West Bengal", "IND"],
  "Asia/Tokyo": ["Tokyo Metropolis", "JPN"],
  "Asia/Seoul": ["Seoul Special City", "KOR"],
  "Asia/Jakarta": ["Special Capital Region of Jakarta", "IDN"],
  "Asia/Pontianak": ["West Kalimantan", "IDN"],
  "Asia/Makassar": ["South Sulawesi", "IDN"],
  "Asia/Jayapura": ["Papua", "IDN"],
  "Asia/Kuala_Lumpur": ["Federal Territory of Kuala Lumpur", "MYS"],
  "Asia/Kuching": ["Sarawak", "MYS"],
  "Asia/Manila": ["Metro Manila", "PHL"],
  "Asia/Yekaterinburg": ["Sverdlovsk Oblast", "RUS"],
  "Asia/Omsk": ["Omsk Oblast", "RUS"],
  "Asia/Novosibirsk": ["Novosibirsk Oblast", "RUS"],
  "Asia/Barnaul": ["Altai Krai", "RUS"],
  "Asia/Tomsk": ["Tomsk Oblast", "RUS"],
  "Asia/Novokuznetsk": ["Kemerovo Oblast", "RUS"],
  "Asia/Krasnoyarsk": ["Krasnoyarsk Krai", "RUS"],
  "Asia/Irkutsk": ["Irkutsk Oblast", "RUS"],
  "Asia/Chita": ["Zabaykalsky Krai", "RUS"],
  "Asia/Yakutsk": ["Sakha Republic", "RUS"],
  "Asia/Khandyga": ["Sakha Republic", "RUS"],
  "Asia/Vladivostok": ["Primorsky Krai", "RUS"],
  "Asia/Ust-Nera": ["Sakha Republic", "RUS"],
  "Asia/Magadan": ["Magadan Oblast", "RUS"],
  "Asia/Sakhalin": ["Sakhalin Oblast", "RUS"],
  "Asia/Srednekolymsk": ["Sakha Republic", "RUS"],
  "Asia/Kamchatka": ["Kamchatka Krai", "RUS"],
  "Asia/Anadyr": ["Chukotka Autonomous Okrug", "RUS"],
  "Asia/Almaty": ["Almaty Region", "KAZ"],
  "Asia/Qyzylorda": ["Kyzylorda Region", "KAZ"],
  "Asia/Qostanay": ["Kostanay Region", "KAZ"],
  "Asia/Aqtobe": ["Aktobe Region", "KAZ"],
  "Asia/Aqtau": ["Mangystau Region", "KAZ"],
  "Asia/Atyrau": ["Atyrau Region", "KAZ"],
  "Asia/Oral": ["West Kazakhstan Region", "KAZ"],
  "Asia/Tashkent": ["Tashkent Region", "UZB"],
  "Asia/Samarkand": ["Samarqand Region", "UZB"],

  // Europe (GBR, DEU, ESP, ITA, FRA, CHE, UKR, RUS, PRT)
  "Europe/London": ["England", "GBR"],
  "Europe/Belfast": ["Northern Ireland", "GBR"],
  "Europe/Berlin": ["Berlin", "DEU"],
  "Europe/Busingen": ["Baden-Württemberg", "DEU"],
  "Europe/Madrid": ["Community of Madrid", "ESP"],
  "Africa/Ceuta": ["Ceuta", "ESP"],
  "Atlantic/Canary": ["Canary Islands", "ESP"],
  "Europe/Rome": ["Lazio", "ITA"],
  "Europe/Paris": ["Île-de-France", "FRA"],
  "Europe/Zurich": ["Canton of Zürich", "CHE"],
  "Europe/Kyiv": ["Kyiv", "UKR"],
  "Europe/Kiev": ["Kyiv", "UKR"],
  "Europe/Uzhgorod": ["Zakarpattia Oblast", "UKR"],
  "Europe/Zaporozhye": ["Zaporizhzhia Oblast", "UKR"],
  "Europe/Simferopol": ["Crimea", "UKR"],
  "Europe/Moscow": ["Moscow", "RUS"],
  "Europe/Kaliningrad": ["Kaliningrad Oblast", "RUS"],
  "Europe/Kirov": ["Kirov Oblast", "RUS"],
  "Europe/Volgograd": ["Volgograd Oblast", "RUS"],
  "Europe/Astrakhan": ["Astrakhan Oblast", "RUS"],
  "Europe/Saratov": ["Saratov Oblast", "RUS"],
  "Europe/Ulyanovsk": ["Ulyanovsk Oblast", "RUS"],
  "Europe/Samara": ["Samara Oblast", "RUS"],
  "Europe/Lisbon": ["Lisbon District", "PRT"],
  "Atlantic/Madeira": ["Madeira", "PRT"],
  "Atlantic/Azores": ["Azores", "PRT"],

  // Africa & Middle East (ZAF, NGA, EGY, MAR, KEN, ARE, SAU, ISR)
  "Africa/Johannesburg": ["Gauteng", "ZAF"],
  "Africa/Lagos": ["Lagos State", "NGA"],
  "Africa/Cairo": ["Cairo Governorate", "EGY"],
  "Africa/Casablanca": ["Casablanca-Settat", "MAR"],
  "Africa/Nairobi": ["Nairobi County", "KEN"],
  "Asia/Dubai": ["Emirate of Dubai", "ARE"],
  "Asia/Riyadh": ["Riyadh Province", "SAU"],
  "Asia/Jerusalem": ["Jerusalem District", "ISR"],
  "Asia/Tel_Aviv": ["Tel Aviv District", "ISR"]
};

// <-- UPDATED: Global fallback map from IANA time zones to ISO 3166-1 alpha-3 (3-letter) country codes
const timeZoneAlpha3Map = {
  "Europe/Amsterdam": "NLD", "Europe/Andorra": "AND", "Europe/Athens": "GRC",
  "Europe/Belgrade": "SRB", "Europe/Bratislava": "SVK", "Europe/Brussels": "BEL",
  "Europe/Bucharest": "ROU", "Europe/Budapest": "HUN", "Europe/Chisinau": "MDA",
  "Europe/Copenhagen": "DNK", "Europe/Dublin": "IRL", "Europe/Gibraltar": "GIB",
  "Europe/Guernsey": "GGY", "Europe/Helsinki": "FIN", "Europe/Isle_of_Man": "IMN",
  "Europe/Istanbul": "TUR", "Europe/Jersey": "JEY", "Europe/Ljubljana": "SVN",
  "Europe/Luxembourg": "LUX", "Europe/Malta": "MLT", "Europe/Mariehamn": "ALA",
  "Europe/Minsk": "BLR", "Europe/Monaco": "MCO", "Europe/Oslo": "NOR",
  "Europe/Podgorica": "MNE", "Europe/Prague": "CZE", "Europe/Riga": "LVA",
  "Europe/San_Marino": "SMR", "Europe/Sarajevo": "BIH", "Europe/Skopje": "MKD",
  "Europe/Sofia": "BGR", "Europe/Stockholm": "SWE", "Europe/Tallinn": "EST",
  "Europe/Tirane": "ALB", "Europe/Vaduz": "LIE", "Europe/Vatican": "VAT",
  "Europe/Vienna": "AUT", "Europe/Vilnius": "LTU", "Europe/Warsaw": "POL",
  "Europe/Zagreb": "HRV", "Asia/Aden": "YEM", "Asia/Amman": "JOR",
  "Asia/Ashgabat": "TKM", "Asia/Baghdad": "IRQ", "Asia/Bahrain": "BHR",
  "Asia/Baku": "AZE", "Asia/Bangkok": "THA", "Asia/Beirut": "LBN",
  "Asia/Bishkek": "KGZ", "Asia/Brunei": "BRN", "Asia/Colombo": "LKA",
  "Asia/Damascus": "SYR", "Asia/Dhaka": "BGD", "Asia/Dili": "TLS",
  "Asia/Dushanbe": "TJK", "Asia/Famagusta": "CYP", "Asia/Gaza": "PSE",
  "Asia/Hebron": "PSE", "Asia/Ho_Chi_Minh": "VNM", "Asia/Hovd": "MNG",
  "Asia/Kabul": "AFG", "Asia/Karachi": "PAK", "Asia/Kathmandu": "NPL",
  "Asia/Kuwait": "KWT", "Asia/Muscat": "OMN", "Asia/Nicosia": "CYP",
  "Asia/Phnom_Penh": "KHM", "Asia/Pyongyang": "PRK", "Asia/Qatar": "QAT",
  "Asia/Singapore": "SGP", "Asia/Tbilisi": "GEO", "Asia/Tehran": "IRN",
  "Asia/Thimphu": "BTN", "Asia/Ulaanbaatar": "MNG", "Asia/Vientiane": "LAO",
  "Asia/Yangon": "MMR", "Asia/Yerevan": "ARM", "Africa/Abidjan": "CIV",
  "Africa/Accra": "GHA", "Africa/Addis_Ababa": "ETH", "Africa/Algiers": "DZA",
  "Africa/Asmara": "ERI", "Africa/Bamako": "MLI", "Africa/Bangui": "CAF",
  "Africa/Banjul": "GMB", "Africa/Bissau": "GNB", "Africa/Blantyre": "MWI",
  "Africa/Brazzaville": "COG", "Africa/Bujumbura": "BDI", "Africa/Conakry": "GIN",
  "Africa/Dakar": "SEN", "Africa/Dar_es_Salaam": "TZA", "Africa/Djibouti": "DJI",
  "Africa/Douala": "CMR", "Africa/El_Aaiun": "ESH", "Africa/Freetown": "SLE",
  "Africa/Gaborone": "BWA", "Africa/Harare": "ZWE", "Africa/Juba": "SSD",
  "Africa/Kampala": "UGA", "Africa/Khartoum": "SDN", "Africa/Kigali": "RWA",
  "Africa/Kinshasa": "COD", "Africa/Libreville": "GAB", "Africa/Lome": "TGO",
  "Africa/Luanda": "AGO", "Africa/Lubumbashi": "COD", "Africa/Lusaka": "ZMB",
  "Africa/Malabo": "GNQ", "Africa/Maputo": "MOZ", "Africa/Maseru": "LSO",
  "Africa/Mbabane": "SWZ", "Africa/Mogadishu": "SOM", "Africa/Monrovia": "LBR",
  "Africa/Ndjamena": "TCD", "Africa/Niamey": "NER", "Africa/Nouakchott": "MRT",
  "Africa/Ouagadougou": "BFA", "Africa/Porto-Novo": "BEN", "Africa/Sao_Tome": "STP",
  "Africa/Tripoli": "LBY", "Africa/Tunis": "TUN", "Africa/Windhoek": "NAM",
  "America/Asuncion": "PRY", "America/Barbados": "BRB", "America/Belize": "BLZ",
  "America/Cayenne": "GUF", "America/Costa_Rica": "CRI", "America/Curacao": "CUW",
  "America/El_Salvador": "SLV", "America/Grand_Turk": "TCA", "America/Guatemala": "GTM",
  "America/Guyana": "GUY", "America/Havana": "CUB", "America/Jamaica": "JAM",
  "America/Managua": "NIC", "America/Martinique": "MTQ", "America/Montevideo": "URY",
  "America/Nassau": "BHS", "America/Panama": "PAN", "America/Paramaribo": "SUR",
  "America/Port-au-Prince": "HTI", "America/Port_of_Spain": "TTO",
  "America/Puerto_Rico": "PRI", "America/Santo_Domingo": "DOM",
  "America/Tegucigalpa": "HND", "Pacific/Apia": "WSM", "Pacific/Fiji": "FJI",
  "Pacific/Guam": "GUM", "Pacific/Noumea": "NCL", "Pacific/Pago_Pago": "ASM",
  "Pacific/Port_Moresby": "PNG", "Pacific/Tahiti": "PYF", "Pacific/Tongatapu": "TON"
};

// <-- UPDATED: Resolve any IANA time zone worldwide to "City, State/Province, ISO-3" (e.g., "Los Angeles, California, USA")
function formatGlobalLocation(tz) {
  const parts = tz.split('/');
  const formattedCity = parts[parts.length - 1].replace(/_/g, ' ');

  // 1. Check explicit [State/Province, 3-letter Country Code] mapping first
  if (timeZoneRegionMap[tz]) {
    const [region, alpha3] = timeZoneRegionMap[tz];
    return `${formattedCity}, ${region}, ${alpha3}`;
  }

  // 2. Fallback to 3-letter country code for single-region countries/territories (e.g., "Amsterdam, NLD")
  const alpha3 = timeZoneAlpha3Map[tz];
  if (alpha3) {
    return `${formattedCity}, ${alpha3}`;
  }

  // 3. For unmapped 3-part IANA zones (e.g., "America/Argentina/..."), include the middle segment
  if (parts.length === 3) {
    const middleRegion = parts[1].replace(/_/g, ' ');
    return `${formattedCity}, ${middleRegion}`;
  }

  // 4. Final fallback if an obscure or legacy zone is encountered
  return formattedCity;
}

// AI Code, Time Zone
// 1. Get the IANA time zone string (e.g., "America/Los_Angeles" or "America/Argentina/Buenos_Aires")
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; // <-- MOVED UP so refreshTime() can use it

if (timeZone) {
  // 2 & 3. Format as "City, State/Province, USA" worldwide and display it in the <p> tag
  cityDisplay.textContent = formatGlobalLocation(timeZone); // <-- UPDATED: global state/province + 3-letter country code
} else {
  cityDisplay.textContent = '🙃 Location unavailable'; // <-- UPDATED to use cached cityDisplay
}

// <-- ADDED: Check if macOS, iOS, or iPadOS reports Light/Dark Mode
const supportsSystemTheme =
  window.matchMedia && window.matchMedia('(prefers-color-scheme)').media !== 'not all';
const darkModeQuery = supportsSystemTheme
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

// <-- UPDATED: Apply background (#f6ede8 / #45362d) and text color (#000000 / #ffffff)
function applyThemeColors(now) {
  let isDark;

  if (darkModeQuery) {
    // Follow macOS, iOS, or iPadOS Light / Dark / Auto Mode directly
    isDark = darkModeQuery.matches;
  } else {
    // Fallback: use standard daytime (06:00–17:59) vs. nighttime (18:00–05:59) in the timeZone
    const hour = Number(
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        hourCycle: 'h23',
        ...(timeZone && { timeZone })
      }).format(now)
    );
    isDark = hour < 6 || hour >= 18;
  }

  // <-- ADDED: Set page background color
  document.body.style.backgroundColor = isDark ? "#45362d" : "#f6ede8";

  // <-- ADDED: Set #date, #time, #city text color (white #ffffff in dark mode, black #000000 in light mode)
  const textColor = isDark ? "#ffffff" : "#000000";
  [dateDisplay, timeDisplay, cityDisplay].forEach((el) => {
    if (el) el.style.color = textColor;
  });
}

function refreshTime() {
  const now = new Date();
  const timeZoneOption = timeZone ? { timeZone } : {}; // <-- ADDED: pass resolved timeZone to formatters

  // <-- ADDED: Format date as "Monday, December 14, 2026"
  const fullDateOptions = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    ...timeZoneOption
  };

  // <-- ADDED: Format time as "09:14:46 AM" / "12:14:46 PM" (2-digit hour 01–12 with AM/PM)
  const paddedTimeOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h12', // Guarantees 01–12 (never 00 at noon/midnight) with AM/PM
    ...timeZoneOption
  };

  dateDisplay.textContent = now.toLocaleDateString('en-US', fullDateOptions); // <-- UPDATED: full weekday, month, day, year format
  timeDisplay.textContent = now.toLocaleTimeString('en-US', paddedTimeOptions); // <-- UPDATED: outputs "09:14:46 AM" up to "12:59:59 PM"
  applyThemeColors(now); // <-- UPDATED: keep background & text colors synced on every tick
}

refreshTime();
setInterval(refreshTime, 1000);

// <-- ADDED: Instant switch when toggling Light/Dark Mode in Control Center or Settings
if (darkModeQuery) {
  if (darkModeQuery.addEventListener) {
    darkModeQuery.addEventListener('change', () => applyThemeColors(new Date())); // <-- UPDATED
  } else if (darkModeQuery.addListener) {
    darkModeQuery.addListener(() => applyThemeColors(new Date())); // <-- UPDATED: Older iOS Safari fallback
  }
}
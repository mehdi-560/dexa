// dexent/content/state-guides.ts
// Deep, sourced state guides (Wave 1 relaunch). One entry per state.
// RULES: every fact needs a source. No invented numbers. Experience claims come
// only from the reviewer. Set `indexable: false` to keep a page out of Google
// (noindex + removed from the sitemap) while it is still being finished.
//
// NOTE: pricing text below repeats the numbers in lib/constants.ts. If pricing
// ever changes, update both places.

import { texas } from "./state-guides-texas";

export type Fact = { text: string; source: string };
export type Block = { title: string; body: string };
export type Faq = { q: string; a: string };
export type Source = { label: string; url?: string };

export type StateGuide = {
  slug: string;
  name: string;
  editorial: "ready" | "needs-review"; // "needs-review" pages are withheld from production
  indexable: boolean; // search decision for a ready page
  title: string; // <title>, max ~60 chars
  metaDescription: string; // max ~160 chars
  h1: string;
  quickAnswer: string; // 40-60 words
  keyFacts: Fact[];
  overview: string;
  lanesIntro: string;
  lanes: Block[];
  seasonality: Block[];
  rulesNote: string;
  rules: Block[];
  equipment: Block[];
  pricing: { text: string; exampleLabel: string; example: string };
  earnings: string;
  faqs: Faq[];
  dispatcherNote: { text: string; author: string };
  reviewedBy: string;
  reviewedDate: string; // shown on the page
  reviewedDateISO: string; // used in schema and sitemap
  dispatchingSince: number;
  sources: Source[];
  related: { label: string; href: string }[];
};

export const STATE_GUIDES: Record<string, StateGuide> = {
  texas,
  california: {
    slug: "california",
    name: "California",
    editorial: "ready",
    indexable: true,
    title: "Truck Dispatch Services in California | Dexent",
    metaDescription:
      "Dispatch for California owner-operators: port freight, Central Valley produce, and more. 6–8% per load, no contracts. Call a Dexent dispatcher.",
    h1: "Truck dispatch services in California",
    quickAnswer:
      "Dexent dispatches Power Only, Dry Van, Reefer, and Flatbed owner-operators on California freight, from the Los Angeles and Long Beach ports to Central Valley produce. We find and negotiate loads and handle paperwork for 6–8% per load, with no contracts. New MC authorities pay 8% with a $100 monthly minimum (not extra) for 3 months, then 8%.",
    keyFacts: [
      {
        text: "The Port of Los Angeles handled 10.2 million container units (TEUs) in 2025. The Port of Long Beach set a record at 9.9 million TEUs.",
        source: "Port of Los Angeles; Port of Long Beach",
      },
      {
        text: "Together, the two ports handled about 31% of all US containerized international waterborne trade in 2025, according to the Port of Los Angeles.",
        source: "Port of Los Angeles",
      },
      {
        text: "The Port of Los Angeles has been the busiest container port in the Western Hemisphere for 26 straight years (2000–2025).",
        source: "Port of Los Angeles",
      },
      {
        text: "In July 2025, the Port of Los Angeles handled more than 1 million TEUs in a single month, its busiest month on record.",
        source: "Los Angeles Business Journal",
      },
      {
        text: "California grows more than 400 commodities. CDFA reports that nearly half of the country's vegetables and over three-quarters of its fruits and nuts are grown in California (2025 crop year).",
        source: "California Department of Food and Agriculture",
      },
      {
        text: "Non-gasoline heavy-duty trucks over 14,000 lbs GVWR that operate in California must follow CARB's Clean Truck Check, even if they are registered in another state.",
        source: "California Air Resources Board",
      },
    ],
    overview:
      "Two kinds of freight dominate. Import containers arrive at the San Pedro Bay ports and move inland to warehouses and distribution centers. And California's farms ship fresh produce, nuts, and dairy to the rest of the country. The US DOT's Freight Analysis Framework lists California, Oregon, Washington, Nevada, Arizona, and Texas among the states with the biggest truck tonnage in California's freight flows. Arizona DOT's 2023 data shows California as Arizona's top truck origin and top truck destination.",
    lanesIntro:
      "These five corridors are ranked by public freight-volume data, not by pay. Volume means steady loads and reloads. What a lane pays depends on the season, the equipment, and the week, so ask a dispatcher for current numbers.",
    lanes: [
      {
        title: "California ↔ Arizona (I-10)",
        body: "Arizona DOT's 2023 truck data lists California as Arizona's top truck origin and its top truck destination. In winter, reefers also load vegetables around Yuma and the Imperial Valley.",
      },
      {
        title: "California ↔ Nevada (I-15 and I-80)",
        body: "Nevada DOT freight data lists California as the top origin and top destination for Northwestern Nevada (Reno area) truck freight.",
      },
      {
        title: "California ↔ Texas (I-10 and I-40)",
        body: "FHWA's Freight Analysis Framework lists Texas among the states with the biggest truck tonnage in California's freight flows.",
      },
      {
        title: "California ↔ Oregon and Washington (I-5)",
        body: "The same FHWA data lists both states among the biggest tonnage partners.",
      },
      {
        title: "Central Valley, Salinas, and Imperial Valley produce → nationwide (reefer)",
        body: "California grows more than 400 commodities, and the loading areas shift with the season (see below).",
      },
    ],
    seasonality: [
      {
        title: "Ports",
        body: "In 2025, summer set the records. The Port of Los Angeles handled more than 1 million TEUs in July, its busiest month ever.",
      },
      {
        title: "Produce",
        body: "USDA's Economic Research Service reports that from late April through mid-November, lettuce production is in Central California (the Salinas area). From mid-November through early April, most US lettuce comes from Imperial County, California, and the Yuma area of Arizona. So reefer pickups for leafy greens move south each November and back north in spring.",
      },
    ],
    rulesNote:
      "Confirm these on CARB's site before you haul, because the rules change.",
    rules: [
      {
        title: "Clean Truck Check",
        body: "It applies to nearly all non-gasoline heavy-duty vehicles over 14,000 lbs GVWR that operate on California roads, including trucks registered outside the state. Owners report the vehicle to CARB's CTC-VIS system, pay an annual compliance fee ($32.13 for compliance deadlines on or after January 1, 2026), and submit passing emissions tests (semi-annual for most vehicles). CARB says the program remains in effect for all vehicles. A January 27, 2026 EPA action covered only how the state can credit out-of-state vehicles in its air-quality plan.",
      },
      {
        title: "Refrigeration units (reefers)",
        body: "Owners of diesel transport refrigeration units that operate in California, including out-of-state units, must report them to CARB through its ARBER system and get a CARB identification number. Since January 1, 2026, a $45 operating fee applies at registration and every 3 years. CARB also lets the public look up a unit's compliance status. CARB is developing a new TRU regulation, with workshops in July 2026.",
      },
      {
        title: "Ports and railyards",
        body: "CARB lists requirements for facilities in seaports and railyards that involve a truck's Clean Truck Check status.",
      },
    ],
    equipment: [
      {
        title: "Dry van in California",
        body: "The Los Angeles and Long Beach ports handled about 31% of all US containerized international waterborne trade in 2025, and freight that arrives there is distributed onward by truck, rail, and warehouse networks. That makes California a steady source of outbound dry van freight.",
      },
      {
        title: "Reefer in California",
        body: "California grows more than 400 commodities (CDFA), and the loading area shifts with the season: Central California from late April to mid-November, then the Imperial Valley and Yuma through early April (USDA ERS). Reefer owners must also follow CARB's rules for refrigeration units, which apply to out-of-state units too.",
      },
      {
        title: "Power only in California",
        body: "If your power-only work includes port container moves, the Port of Los Angeles says all drayage trucks entering port terminals must comply with California's drayage law for seaports and railyards and with the port's Clean Truck Program rules. Terminals also use gate-appointment systems run through PierPass, so plan your pickup times.",
      },
    ],
    pricing: {
      text: "Pricing is the same everywhere: 8% per load for 1–5 trucks, 7% for 6–10 trucks, and 6% for 10+ trucks. New MC authorities pay 8% per load with a $100 monthly minimum for the first 3 months. The $100 is not a separate fee: it is adjusted into your dispatch fee. Then just 8%. No contracts.",
      exampleLabel: "Worked example (illustrative numbers, not a market rate)",
      example:
        "A 700-mile load pays $2,100. That is $3.00 per mile gross. At 8%, the dispatch fee is $168, so you keep $1,932, or about $2.76 per loaded mile before fuel and other costs.",
    },
    earnings:
      "Pay varies with market demand, distance, fuel costs, and the season. We look for lanes with a strong rate per mile, steady freight, and reliable backhauls, not just the single highest-paying load. In summer 2026, our long runs paid $3.00 to $5.70 per mile, and short runs often paid more per mile. Over the same period, the carriers we dispatch averaged more than $8,000 a week in gross load revenue per semi truck, before fuel, insurance, and other costs. Some weeks are lower, some carriers have grossed $12,000 or more in a week, and other seasons can differ. These are gross figures, not take-home pay, and results are not guaranteed.",
    faqs: [
      {
        q: "Does Clean Truck Check apply to my out-of-state truck?",
        a: "If it is a non-gasoline heavy-duty vehicle over 14,000 lbs GVWR operating on California roads, CARB says yes. Check your vehicle's requirements on CARB's Clean Truck Check pages.",
      },
      {
        q: "Do I have to register my reefer unit with CARB?",
        a: "Owners of diesel TRUs that operate in California, including out-of-state units, must report them to CARB through ARBER. Registration carries a $45 fee every 3 years starting January 1, 2026.",
      },
      {
        q: "What does a dispatcher cost in California?",
        a: "The same as anywhere: 6–8% per load depending on fleet size, or 8% with a $100 monthly minimum (adjusted into your fee, not extra) for your first 3 months as a new MC.",
      },
      {
        q: "Can Dexent dispatch a brand-new MC authority in California?",
        a: "Yes. Our New MC Authority program is built for your first 3 months.",
      },
      {
        q: "When is the best time to haul reefer in California?",
        a: "It depends on the region. Central California (Salinas) loads from late April to mid-November, and the Imperial Valley and Yuma load from mid-November to early April, according to USDA. Rates move with the harvest, so call a Dexent dispatcher for current conditions on your lanes.",
      },
      {
        q: "What should I watch out for at California ports?",
        a: "Drayage trucks entering port terminals must follow California's drayage rules and the port's Clean Truck Program rules, and terminals use gate appointments. Confirm the current requirements with the port and terminal before your first pickup, because they change.",
      },
    ],
    dispatcherNote: {
      text: "Before your first California week, sort out three things. First, check your truck against CARB's Clean Truck Check and, if you pull a reefer, your refrigeration unit's registration, so a rule problem doesn't cost you a load. Second, know which season you're in: leafy greens load around Salinas from spring to fall and move south to the Imperial Valley and Yuma in winter. Third, never book a load on the rate alone. Verify the pickup and delivery appointments, the miles, the broker's credibility, and any special requirements before you confirm. A little checking upfront can save hours of delays, unexpected costs, and unhappy drivers.",
      author: "Daniel Omar, Dexent dispatcher",
    },
    reviewedBy: "Daniel Omar",
    reviewedDate: "December 10, 2026",
    reviewedDateISO: "2026-12-10",
    dispatchingSince: 2020,
    sources: [
      { label: "Port of Los Angeles, facts and container statistics", url: "https://www.portoflosangeles.org" },
      { label: "Port of Long Beach, 2025 results", url: "https://www.polb.com" },
      { label: "Port of Los Angeles, trucker resources (drayage rules)", url: "https://portoflosangeles.org/business/supply-chain/trucks" },
      { label: "California Department of Food and Agriculture, statistics", url: "https://www.cdfa.ca.gov/statistics/" },
      { label: "CARB, Clean Truck Check", url: "https://ww2.arb.ca.gov/our-work/programs/truckstop-web-resources/truckstop/clean-truck-check-hd-im" },
      { label: "CARB, Transport Refrigeration Unit program", url: "https://ww2.arb.ca.gov/our-work/programs/transport-refrigeration-unit" },
      { label: "CARB, ARBER equipment registration", url: "https://arber.arb.ca.gov/" },
      { label: "USDA Economic Research Service, lettuce seasons", url: "https://www.ers.usda.gov/data-products/charts-of-note/106516" },
      { label: "FHWA Freight Analysis Framework, California truck flows", url: "https://ops.fhwa.dot.gov/freight/freight_analysis/state_info/california/truckflow.htm" },
      { label: "Arizona DOT freight data (2023 truck flows)", url: "https://azdot.gov/sites/default/files/2026-09/FAC-3-PPT-508-Compliant.pdf" },
      { label: "Nevada DOT freight data", url: "https://dot.nv.gov/home/showpublisheddocument/18914/637491754659270000" },
      { label: "FreightWaves, terminal appointment systems at the LA/Long Beach ports", url: "https://www.freightwaves.com/news/los-angeles-long-beach-container-terminals-adopt-appointment-system-for-drayage-drivers" },
      { label: "Los Angeles Business Journal, record cargo months at the Port of Los Angeles" },
    ],
    related: [
      { label: "Dry van dispatch", href: "/dispatch/dry-van" },
      { label: "Reefer dispatch", href: "/dispatch/reefer" },
      { label: "Flatbed dispatch", href: "/dispatch/flatbed" },
      { label: "Power only dispatch", href: "/dispatch/power-only" },
      { label: "Dispatch pricing", href: "/pricing" },
      { label: "New MC Authority program", href: "/new-mc-program" },
      { label: "What is a good rate per mile?", href: "/resources/good-rate-per-mile" },
      { label: "How to reduce deadhead miles", href: "/resources/what-is-deadhead-reduce-empty-miles" },
      { label: "Detention pay: how to get paid for waiting", href: "/resources/detention-pay-trucking" },
      { label: "Free cost-per-mile calculator", href: "/tools/cost-per-mile" },
    ],
  },
};

export const GUIDE_SLUGS = Object.keys(STATE_GUIDES);
// Ready pages that should be in search (sitemap, links, index)
export const INDEXABLE_GUIDE_SLUGS = GUIDE_SLUGS.filter(
  (s) => STATE_GUIDES[s].editorial === "ready" && STATE_GUIDES[s].indexable,
);
// Pages built in production: ready ones only. Drafts build on localhost for review.
export const BUILD_SLUGS = GUIDE_SLUGS.filter(
  (s) => STATE_GUIDES[s].editorial === "ready" || process.env.NODE_ENV !== "production",
);

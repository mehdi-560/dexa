// dexent/content/state-guides-texas.ts
// Texas state guide. Registered in content/state-guides.ts by
// scripts/apply-state-guide-updates.mjs.
// editorial: "needs-review" keeps this page out of production. It still shows on
// your computer (npm run dev) with a DRAFT banner, so Hassan can read it. When Hassan
// approves it, change editorial to "ready" and update reviewedDate / reviewedDateISO.
// indexable is the separate search decision: true means Google should index it
// once the page is ready.

import type { StateGuide } from "./state-guides";

export const texas: StateGuide = {
  slug: "texas",
  name: "Texas",
  editorial: "needs-review",
  indexable: true,
  title: "Truck Dispatch Services in Texas | Dexent",
  metaDescription:
    "Dispatch for Texas owner-operators: Laredo border freight, Port Houston, and energy loads. 6–8% per load, no contracts. Call a Dexent dispatcher.",
  h1: "Truck dispatch services in Texas",
  quickAnswer:
    "Dexent dispatches Power Only, Dry Van, Reefer, and Flatbed owner-operators on Texas freight, from the Laredo border to the Port of Houston. We find and negotiate loads and handle paperwork for 6–8% per load, with no contracts. New MC authorities pay 8% with a $100 monthly minimum (not extra) for 3 months, then 8%.",
  keyFacts: [
    {
      text: "US–Mexico freight reached $872.8 billion in 2025, and trucks carried 73.6% of it by value.",
      source: "US Bureau of Transportation Statistics",
    },
    {
      text: "Laredo handled $296.2 billion of US–Mexico freight by truck in 2025, more than any other port, and 38.8% of all inbound trucks from Mexico.",
      source: "US Bureau of Transportation Statistics",
    },
    {
      text: "Port Houston handled a record 4.3 million container units (TEUs) and 54.5 million short tons of cargo in 2025. The Houston Ship Channel is the nation's largest port for waterborne tonnage.",
      source: "Port Houston",
    },
    {
      text: "The Permian Basin, in West Texas and southeastern New Mexico, produced 48% of all US crude oil in 2025. The Eagle Ford in South Texas added 9%.",
      source: "US Energy Information Administration",
    },
    {
      text: "Texas holds about one-third of US crude oil refining capacity.",
      source: "US Energy Information Administration",
    },
    {
      text: "About 55% of US fruit, vegetable, and nut imports from Mexico ($18.7 billion in 2022) entered through Texas land ports.",
      source: "Texas A&M Center for North American Studies",
    },
  ],
  overview:
    "Texas freight runs on four things: the Mexico border, the Gulf Coast ports, oil and gas, and its large metro areas. Interstates 35, 45, and 10 connect Dallas–Fort Worth, Houston, San Antonio, and Austin. The US DOT's Freight Analysis Framework lists Texas, California, New Mexico, Oklahoma, Arkansas, and Louisiana among the states with the biggest tonnage in Texas truck flows, and says highways connecting Oklahoma City, Memphis, Phoenix, and New Orleans to Texas cities have the largest truck volumes.",
  lanesIntro:
    "These five corridors come from public freight-volume data, not from pay. Volume means steady loads and reloads. What a lane pays depends on the season, the equipment, and the week, so ask a dispatcher for current numbers.",
  lanes: [
    {
      title: "Laredo ↔ San Antonio ↔ Dallas–Fort Worth (I-35)",
      body: "I-35 runs north from the Laredo border through San Antonio, Austin, and Dallas–Fort Worth. TxDOT's corridor study found that freight moved into, within, out of, and through the I-35 corridor by truck totals 402 million tons a year (2018 data).",
    },
    {
      title: "Houston ↔ Dallas–Fort Worth (I-45)",
      body: "TxDOT's I-45 Freight Corridor Plan calls I-45, which links Galveston, Houston, and Dallas, the most heavily traveled multimodal freight corridor in Texas.",
    },
    {
      title: "Texas ↔ Louisiana and New Orleans (I-10 east)",
      body: "FHWA's Freight Analysis Framework lists Louisiana among the states with the biggest tonnage in Texas truck flows, and says highways connecting New Orleans to Texas cities carry some of the largest truck volumes.",
    },
    {
      title: "Texas ↔ Phoenix and California (I-10 west)",
      body: "The same FHWA data lists California among the biggest tonnage partners and notes large truck volumes on highways connecting Phoenix to Texas cities.",
    },
    {
      title: "Rio Grande Valley and Laredo produce → nationwide (reefer)",
      body: "About 55% of US fruit, vegetable, and nut imports from Mexico entered through Texas land ports in 2022, according to Texas A&M. Pharr led with 197,253 truckloads, followed by Laredo with 75,409.",
    },
  ],
  seasonality: [
    {
      title: "Ports",
      body: "Port Houston set records in 2025, with 4.3 million TEUs. Through October 2026 it had handled a record 3.76 million TEUs, up 4% from the same period in 2025, and October 2026 was its busiest October on record.",
    },
    {
      title: "Produce",
      body: "USDA Market News tracks produce crossing at more than ten Texas border points, including Pharr, Laredo, and Brownsville, and publishes produce movement reports. Check them to see what is moving before you plan a reefer run.",
    },
    {
      title: "Energy",
      body: "Permian crude production grew 4% in 2025, to 6.6 million barrels a day, according to the EIA. Energy activity moves with oil prices, so ask a dispatcher what is moving now before you plan around it.",
    },
  ],
  rulesNote:
    "Confirm these on TxDMV's site before you haul, because the rules change.",
  rules: [
    {
      title: "Intrastate carriers need a TxDMV number",
      body: "If all your loads start and end inside Texas, TxDMV says you must register with it, keep proof of insurance on file, and certify that you meet federal drug-testing rules. Your USDOT registration must also be marked intrastate. TxDMV says carriers operating only in interstate or international commerce register through the Unified Carrier Registration (UCR) program instead.",
    },
    {
      title: "Oversize and overweight permits",
      body: "Loads that exceed Texas legal size or weight limits need a TxDMV oversize/overweight permit. Many permit types can be self-issued online through TxPROS, the Texas Permitting and Routing Optimization System. TxDMV also publishes Texas size and weight limits.",
    },
  ],
  equipment: [
    {
      title: "Dry van in Texas",
      body: "The top imports through Laredo in 2024 were vehicle parts, machinery, and electrical equipment, according to the Texas Comptroller. That is the kind of manufactured freight that often moves in dry vans, and it comes on top of the freight from Texas's big metro areas.",
    },
    {
      title: "Reefer in Texas",
      body: "About 55% of US fruit, vegetable, and nut imports from Mexico came through Texas land ports (Texas A&M, 2022 data). Refrigerated container traffic at Port Houston also rose 13% in 2025.",
    },
    {
      title: "Flatbed in Texas",
      body: "Port Houston describes its multipurpose terminals as the largest breakbulk, steel, and project cargo complex in North America, and steel imports through its public terminals were up 8% in the first 10 months of 2026. Energy production can add oilfield and project freight. Loads over legal size or weight need an oversize/overweight permit (see above).",
    },
    {
      title: "Power only in Texas",
      body: "Port Houston recorded a single-day high of 16,438 truck transactions at its container terminals, so container moves are heavy. If your power-only work includes port container moves, confirm the terminal's requirements before your first pickup.",
    },
  ],
  pricing: {
    text: "Pricing is the same everywhere: 8% per load for 1–5 trucks, 7% for 6–10 trucks, and 6% for 10+ trucks. New MC authorities pay 8% per load with a $100 monthly minimum for the first 3 months. The $100 is not a separate fee: it is adjusted into your dispatch fee. Then just 8%. No contracts.",
    exampleLabel: "Worked example (illustrative numbers, not a market rate)",
    example:
      "A 500-mile load pays $1,750. That is $3.50 per mile gross. At 8%, the dispatch fee is $140, so you keep $1,610, or about $3.22 per loaded mile before fuel and other costs.",
  },
  earnings:
    "Pay varies with market demand, distance, fuel costs, and the season. We look for lanes with a strong rate per mile, steady freight, and reliable backhauls, not just the single highest-paying load. In summer 2026, our long runs paid $3.00 to $5.70 per mile, and short runs often paid more per mile. Over the same period, the carriers we dispatch averaged more than $8,000 a week in gross load revenue per semi truck, before fuel, insurance, and other costs. Some weeks are lower, some carriers have grossed $12,000 or more in a week, and other seasons can differ. These are gross figures, not take-home pay, and results are not guaranteed.",
  faqs: [
    {
      q: "Do I need a TxDMV number to haul in Texas?",
      a: "Only if you run exclusively inside Texas. TxDMV requires intrastate carriers to register, keep proof of insurance on file, and certify drug-testing compliance. Carriers running only interstate or international loads register through UCR. Confirm which applies to you on TxDMV's site.",
    },
    {
      q: "Do I need a permit for an oversize or overweight load in Texas?",
      a: "Yes. Loads that exceed Texas legal size or weight limits need a TxDMV oversize/overweight permit, and many permit types can be self-issued online through TxPROS.",
    },
    {
      q: "What does a dispatcher cost in Texas?",
      a: "The same as anywhere: 6–8% per load depending on fleet size, or 8% with a $100 monthly minimum (adjusted into your fee, not extra) for your first 3 months as a new MC.",
    },
    {
      q: "Can Dexent dispatch a brand-new MC authority in Texas?",
      a: "Yes. Our New MC Authority program is built for your first 3 months.",
    },
    {
      q: "Which Texas lanes have the most freight?",
      a: "By tonnage, the big ones are I-35 from Laredo north through San Antonio and Dallas–Fort Worth, I-45 between Houston and Dallas, and I-10 east to Louisiana and west to Arizona and California. Call a dispatcher to hear what they pay right now.",
    },
    {
      q: "Where does Mexican produce cross into Texas?",
      a: "Mostly at Pharr in the Rio Grande Valley and at Laredo. About 55% of US fruit, vegetable, and nut imports from Mexico came through Texas land ports in 2022, according to Texas A&M. USDA Market News publishes produce movement reports by Texas crossing.",
    },
  ],
  dispatcherNote: {
    text: "Texas is large, so plan each load around its route. Border freight from Laredo runs north on I-35, and Houston to Dallas runs on I-45, so check where a load starts and ends before you commit. If the freight is oversize or overweight, get your TxDMV permit before you roll. If you only haul inside Texas, make sure your TxDMV registration is in place. Then read the rate confirmation closely for appointment times and detention terms, and verify the broker before you confirm the load.",
    author: "Mehdi Hassan, Dexent dispatcher",
  },
  reviewedBy: "Mehdi Hassan",
  reviewedDate: "December 12, 2026",
  reviewedDateISO: "2026-12-12",
  dispatchingSince: 2020,
  sources: [
    { label: "US Bureau of Transportation Statistics, border crossing data (2025)", url: "https://www.bts.gov/newsroom/border-crossing-data-annual-release-2025" },
    { label: "BTS Transborder Freight Data, 2025 annual report (via AJOT)", url: "https://www.ajot.com/news/transborder-freight-data-annual-report-2025" },
    { label: "Mexico Business News on BTS 2025 US–Mexico freight", url: "https://mexicobusiness.news/logistics/news/us-mexico-trade-climbs-laredo-corridor-expands-capacity" },
    { label: "Texas Comptroller, Port Laredo trade profile", url: "https://comptroller.texas.gov/economy/economic-data/ports/2024/laredo.php" },
    { label: "Port Houston, 2025 results", url: "https://porthouston.com/wp-content/uploads/2026/01/Port-Houston-Celebrates-Best-Year-Yet.pdf" },
    { label: "Port Houston, refrigerated traffic and gate transactions", url: "https://porthouston.com/wp-content/uploads/2026/02/Port-Houston-Record-January-for-Containers.pdf" },
    { label: "Port Houston monthly report, October 2026 (MarineLink)", url: "https://www.marinelink.com/news/port-houston-shares-ship-channel-monthly-544562" },
    { label: "Port Houston multipurpose terminals (Journal of Commerce, November 2026)", url: "https://magazine.joc.com/november-2-2026/0025366001792779364/p44" },
    { label: "EIA, US crude oil production in 2025", url: "https://www.eia.gov/TODAYinenergy/detail.php?id=67404" },
    { label: "EIA, US crude oil production and Permian growth (July 2026)", url: "https://www.eia.gov/Todayinenergy/detail.php?id=67844" },
    { label: "EIA, Texas state profile", url: "https://www.eia.gov/state/text/TX_overview.html" },
    { label: "Texas A&M CNAS, fresh produce imports from Mexico", url: "https://agecoext.tamu.edu/wp-content/uploads/2023/02/098.Economic-Impacts-of-U.S.-Imports-of-Fresh-Produce-from-Mexico.pdf" },
    { label: "The Packer on the Texas A&M report", url: "https://www.thepacker.com/news/industry/economic-value-fresh-produce-imports-mexico-rise" },
    { label: "USDA Market News, Texas crossing points", url: "https://www.usda.gov/node/15893" },
    { label: "FHWA Freight Analysis Framework, Texas truck flows", url: "https://ops.fhwa.dot.gov/freight/freight_analysis/state_info/texas/truckflow.htm" },
    { label: "TxDOT I-45 Freight Corridor Plan", url: "https://ftp.dot.state.tx.us/pub/txdot-info/freight/resources/i45-summary.pdf" },
    { label: "TxDOT, Economic Role of the I-35 Corridor", url: "https://ftp.txdot.gov/pub/txdot/move-texas-freight/resources/economic-role-freight/economic-role-i35-corridor.pdf" },
    { label: "TxDMV, TxDMV number requirements", url: "https://www.txdmv.gov/motor-carriers/txdmv-number" },
    { label: "TxDMV, Truck Tips guide", url: "https://www.txdmv.gov/sites/default/files/body-files/truck-tips.pdf" },
    { label: "TxDMV, Motor Carrier Handbook", url: "https://www.txdmv.gov/sites/default/files/body-files/Motor_Carrier_Handbook.pdf" },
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
};

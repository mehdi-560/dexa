import fs from "node:fs";
import path from "node:path";

const DIRS = ["app", "components", "content", "lib", "public"];
const EXT = /\.(tsx?|mdx|txt)$/;
const NOTE = "(adjusted into your dispatch fee, not an extra fee)";
const M = `8% with a $100 monthly minimum ${NOTE}`;

// A: specific rewrites (run first)
const SPECIFIC = [
  // Titles and descriptions (kept short for search results)
  ["Dispatch for New MC Authorities — $100/mo + 8% for Your First 3 Months", "New MC Dispatch: 8% With a $100 Monthly Minimum"],
  ["New to trucking? Dexent's New Authority Start program dispatches brand-new MC authorities: $100/month + 8% per load for your first 3 months, then just 8% — the monthly fee drops off. No contracts.", "Dispatch for brand-new MC authorities: 8% per load with a $100 monthly minimum (adjusted into your fee, not extra) for 3 months, then just 8%. No contracts."],
  ["Dispatch built for new owner-operators. $100/mo + 8% for 3 months, then the fee drops off.", "Dispatch built for new owner-operators. 8% with a $100 monthly minimum for 3 months (not an extra fee), then no minimum."],
  ["Dexent dispatch pricing: 8% for owner-operators (1–5 trucks), 7% for 6–10 trucks, 6% for 10+ trucks. New MC authorities pay $100/mo + 8% for 3 months. No setup fees, no contracts.", "Dexent dispatch pricing: 8% (1–5 trucks), 7% (6–10), 6% (10+). New MC: 8% with a $100 monthly minimum, not an extra fee. No setup fees, no contracts."],
  // New MC page body
  ["Start booking at $100/mo + 8%", "Start booking at 8% with a $100 minimum"],
  ["you pay a flat $100/month plus 8% per load while you find your feet", "you pay 8% per load with a $100 monthly minimum. The $100 is not a separate fee: it is adjusted into your dispatch fee, so you never pay both. That is how it works while you find your feet"],
  ['<strong className="text-ink">$100/month + 8% per load</strong> while', '<strong className="text-ink">8% per load with a $100 monthly minimum (adjusted into your fee, not extra)</strong> while'],
  ['<strong className="text-ink">$100/month + 8%</strong>', '<strong className="text-ink">8% with a $100 monthly minimum (not an extra fee)</strong>'],
  ["$100 drops off automatically", "$100 minimum drops off automatically"],
  ["the $100/month disappears", "the $100 minimum disappears"],
  ["The $100/month simply disappears", "The $100 minimum simply disappears"],
  // Constants (feeds the pricing cards and quotable headline)
  ["New MC authorities pay $100/month + 8% for their first 3 months, then just 8% (no monthly fee).", "New MC authorities pay 8% per load for their first 3 months with a $100 monthly minimum. The $100 is not a separate fee: it is adjusted into your dispatch fee. After 3 months there is no minimum."],
  ["The $100/month drops off automatically after 3 months.", "The $100 is not a separate fee: it is adjusted into your dispatch fee, and it drops off after 3 months."],
  // FAQs
  ["Why is there a $100/month fee for new authorities?", "Why is there a $100 monthly minimum for new authorities?"],
  ["The $100/month covers our setup and tooling", "The $100 minimum covers our setup and tooling"],
  [/It.s not extra margin — it.s what makes working with a brand-new authority viable for both sides\./g, "It is not a separate fee: it is adjusted into your dispatch fee, so once your 8% adds up to more than $100 in a month, you pay only the 8%."],
  ["The $100/month fee disappears automatically.", "The $100 minimum disappears automatically."],
  ["When does the $100/month new-authority fee stop?", "When does the $100 new-authority minimum stop?"],
  // California guide (keeps the quick answer under 60 words)
  ["New MC authorities pay $100 a month plus 8% for the first 3 months, then 8%.", "New MC authorities pay 8% with a $100 monthly minimum (not extra) for 3 months, then 8%."],
  ["New MC authorities pay $100 a month plus 8% for the first 3 months, then just 8%. No contracts.", "New MC authorities pay 8% per load with a $100 monthly minimum for the first 3 months. The $100 is not a separate fee: it is adjusted into your dispatch fee. Then just 8%. No contracts."],
  ["or $100 a month plus 8% for your first 3 months as a new MC.", "or 8% with a $100 monthly minimum (adjusted into your fee, not extra) for your first 3 months as a new MC."],
  // Dispatch pages built from constants
  ["New MC? ${PRICING.newMc.monthly}/mo + {PRICING.newMc.percent}% for 3 months.", "New MC? {PRICING.newMc.percent}% with a ${PRICING.newMc.monthly} monthly minimum (not an extra fee) for 3 months."],
  ["starting at ${PRICING.newMc.monthly}/mo + {PRICING.newMc.percent}% for", "starting at {PRICING.newMc.percent}% with a ${PRICING.newMc.monthly} monthly minimum (not an extra fee) for"],
  // Pricing card text
  ["/mo + {PRICING.newMc.percent}%", "per load · ${PRICING.newMc.monthly} monthly minimum"],
];

// B: general wording (run second)
const GENERIC = [
  ["$100/month + 8% per load", `8% per load with a $100 monthly minimum ${NOTE}`],
  ["$100/month plus 8% per load", `8% per load with a $100 monthly minimum ${NOTE}`],
  ["$100 per month plus 8%", M],
  ["$100 a month plus 8%", M],
  ["$100/month plus 8%", M],
  ["$100/month + 8%", M],
  ["$100/mo + 8%", M],
  ["the monthly fee drops off", "the minimum drops off"],
  ["then the fee drops off", "then the minimum drops off"],
  [/\(no monthly fee\)/g, "(no minimum)"],
  [/no monthly fee\b/g, "no minimum"],
];

const apply = (t, [from, to]) =>
  from instanceof RegExp ? t.replace(from, () => to) : t.split(from).join(to);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

const files = DIRS.flatMap((d) => walk(d));
const changed = [];
for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  let t = before;
  for (const r of SPECIFIC) t = apply(t, r);
  for (const r of GENERIC) t = apply(t, r);
  if (file.endsWith(".tsx")) {
    // pricing cards: the big number becomes the percent
    t = t.split("\n").map((l) =>
      l.trim() === "${PRICING.newMc.monthly}" ? l.replace("${PRICING.newMc.monthly}", "{PRICING.newMc.percent}%") : l
    ).join("\n");
  }
  if (t !== before) { fs.writeFileSync(file, t); changed.push(file); }
}
console.log(`Changed ${changed.length} files:`);
changed.forEach((f) => console.log("  " + f));

console.log("\nLines to review by hand:");
const skip = /referr|partner|active client|Earn|each\b|per carrier|minimum|\(\$\/mo\)|PRICING\.newMc\.(percent|monthly)/i;
for (const file of files) {
  fs.readFileSync(file, "utf8").split("\n").forEach((l, i) => {
    if (/\$100|monthly fee|\/mo\b/.test(l) && !skip.test(l)) console.log(`  ${file}:${i + 1}: ${l.trim().slice(0, 110)}`);
  });
}
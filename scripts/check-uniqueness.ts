// dexent/scripts/check-uniqueness.ts
// Run: npx tsx scripts/check-uniqueness.ts
// Compares every state guide against the others using 6-word phrases.
// Goal: at least 60% of each guide's phrases appear in no other guide.
// Pricing text is left out, because it is meant to be identical everywhere.

import { STATE_GUIDES, type StateGuide } from "../content/state-guides";

const TARGET = 0.6;
const N = 6;

function textOf(g: StateGuide): string {
  return [
    g.quickAnswer,
    g.overview,
    g.lanesIntro,
    ...g.lanes.map((l) => `${l.title} ${l.body}`),
    ...g.seasonality.map((b) => b.body),
    g.rulesNote,
    ...g.rules.map((b) => b.body),
    ...g.equipment.map((b) => b.body),
    g.earnings,
    ...g.faqs.map((f) => f.a),
    g.dispatcherNote.text,
  ].join(" ");
}

function shingles(text: string): Set<string> {
  const words = text.toLowerCase().replace(/[^a-z0-9$%\s]/g, " ").split(/\s+/).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + N <= words.length; i++) out.add(words.slice(i, i + N).join(" "));
  return out;
}

const slugs = Object.keys(STATE_GUIDES);
if (slugs.length < 2) {
  console.log("Only one guide so far, so there is nothing to compare yet.");
  console.log("Add the next state, then run this again.");
  process.exit(0);
}

const sets = Object.fromEntries(slugs.map((s) => [s, shingles(textOf(STATE_GUIDES[s]))]));
let failed = false;

for (const s of slugs) {
  const others = new Set<string>();
  for (const o of slugs) if (o !== s) sets[o].forEach((x) => others.add(x));
  let shared = 0;
  sets[s].forEach((x) => { if (others.has(x)) shared++; });
  const unique = 1 - shared / Math.max(sets[s].size, 1);
  const ok = unique >= TARGET;
  if (!ok) failed = true;
  console.log(`${ok ? "PASS" : "FAIL"}  ${s.padEnd(16)} ${(unique * 100).toFixed(0)}% unique (target ${TARGET * 100}%)`);
}
process.exit(failed ? 1 : 0);

// dexent/scripts/apply-state-guide-updates.mjs
// Run once from the project root:  node scripts/apply-state-guide-updates.mjs
// Safe to run twice. It patches existing files in place, so your edits stay.
//   1. Adds an "editorial" status (ready / needs-review), separate from "indexable".
//   2. Only "ready" pages are built in production. Drafts show only on localhost.
//   3. Registers the Texas guide.
import fs from "node:fs";

const NL = "\\r?\\n";
let done = 0, skipped = 0;

function patch(file, steps) {
  if (!fs.existsSync(file)) { console.log("MISSING     ", file); return; }
  let t = fs.readFileSync(file, "utf8");
  for (const [label, test, from, to] of steps) {
    if (test.test(t)) { skipped++; console.log("already done", `${file}: ${label}`); continue; }
    if (!from.test(t)) { console.log("NOT FOUND   ", `${file}: ${label}`); continue; }
    t = t.replace(from, to);
    done++; console.log("patched     ", `${file}: ${label}`);
  }
  fs.writeFileSync(file, t);
}

patch("content/state-guides.ts", [
  ["import Texas", /state-guides-texas/, /export type Fact/,
   'import { texas } from "./state-guides-texas";\n\nexport type Fact'],
  ["type: editorial field", /editorial: "ready" \| "needs-review"/, /(\s+)indexable: boolean;/,
   '$1editorial: "ready" | "needs-review"; // "needs-review" pages are withheld from production$1indexable: boolean; // search decision for a ready page'],
  ["California: editorial ready", /name: "California",\s*editorial: "ready"/, new RegExp(`name: "California",${NL}(\\s+)indexable: true,`),
   'name: "California",\n    editorial: "ready",\n    indexable: true,'],
  ["register Texas", /STATE_GUIDES: Record<string, StateGuide> = \{\s*texas,/, /(STATE_GUIDES: Record<string, StateGuide> = \{)/,
   "$1\n  texas,"],
  ["export slugs", /export const BUILD_SLUGS/, new RegExp(`export const INDEXABLE_GUIDE_SLUGS = GUIDE_SLUGS\\.filter\\(\\s*\\(s\\) => STATE_GUIDES\\[s\\]\\.indexable,?\\s*\\);`),
   `// Ready pages that should be in search (sitemap, links, index)
export const INDEXABLE_GUIDE_SLUGS = GUIDE_SLUGS.filter(
  (s) => STATE_GUIDES[s].editorial === "ready" && STATE_GUIDES[s].indexable,
);
// Pages built in production: ready ones only. Drafts build on localhost for review.
export const BUILD_SLUGS = GUIDE_SLUGS.filter(
  (s) => STATE_GUIDES[s].editorial === "ready" || process.env.NODE_ENV !== "production",
);`],
]);

patch("app/states/[state]/page.tsx", [
  ["import BUILD_SLUGS", /BUILD_SLUGS \} from/, /\{ STATE_GUIDES, GUIDE_SLUGS \} from "@\/content\/state-guides"/,
   '{ STATE_GUIDES, BUILD_SLUGS } from "@/content/state-guides"'],
  ["build only ready pages", /BUILD_SLUGS\.map/, /GUIDE_SLUGS\.map\(\(state\) => \(\{ state \}\)\)/,
   "BUILD_SLUGS.map((state) => ({ state }))"],
  ["robots", /g\.indexable && g\.editorial === "ready"/, /robots: \{ index: g\.indexable, follow: true \}/,
   'robots: { index: g.indexable && g.editorial === "ready", follow: true }'],
  ["draft banner", /DRAFT: needs review/, /(\s*)\{\/\* Breadcrumbs \*\/\}/,
   `$1{g.editorial !== "ready" && (
        <div className="bg-accent-50 px-5 py-2 text-center text-[13px] font-semibold text-accent-600">
          DRAFT: needs review. This page is not published.
        </div>
      )}
$1{/* Breadcrumbs */}`],
]);

console.log(`\nDone: ${done} patched, ${skipped} already done.`);
console.log("Next: run npm run dev and open /states/texas (draft) and /states/california.");

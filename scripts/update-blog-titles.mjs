import fs from "node:fs";

// [slug, new title or null to keep, new description]
const POSTS = [
  ["best-load-boards", "Best Load Boards for Owner-Operators (Free and Paid)",
   "Compare the best load boards for owner-operators: paid options like DAT and Truckstop, free options for new authorities, and how to use them well."],
  ["best-truck-dispatch-companies", "Best Truck Dispatch Companies in 2026: An Honest Comparison",
   "How to compare truck dispatch companies in 2026: pricing models, 7 questions to ask, red flags, and a fair look at O Trucking, Logity, and Dexent."],
  ["how-do-dispatchers-get-paid", null,
   "Most dispatchers charge 5–10% per load or a flat weekly fee. See a worked example, how each model pays, and which favors owner-operators."],
  ["what-is-deadhead-reduce-empty-miles", "What Is Deadhead in Trucking? Meaning and How to Cut It",
   "Deadhead is miles driven empty, with no load. Learn what deadhead mileage means, what it really costs you, and 4 ways to reduce it."],
  ["best-states-for-owner-operators", null,
   "See which states keep owner-operators loaded: ports, distribution hubs, and produce lanes in Texas, California, Georgia, Ohio, Illinois, and Florida."],
];

for (const [slug, title, desc] of POSTS) {
  const file = `content/blog/${slug}.mdx`;
  if (!fs.existsSync(file)) { console.log("MISSING  ", file); continue; }
  let t = fs.readFileSync(file, "utf8");
  const old = (t.match(/^title: "(.*)"\r?$/m) || [])[1];
  if (title) t = t.replace(/^title: ".*"(\r?)$/m, `title: "${title}"$1`);
  t = t.replace(/^description: ".*"(\r?)$/m, `description: "${desc}"$1`);
  fs.writeFileSync(file, t);
  const warn = (title && title.length > 60) || desc.length > 160 ? "  (too long!)" : "";
  console.log(`OK  ${slug}${warn}\n    was: ${old}`);
}

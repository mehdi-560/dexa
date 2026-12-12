// dexent/components/home/StateLinks.tsx
// Internal links to every published state guide. Google finds new pages through
// links, so drop this on the homepage and the /dispatch page.

import Link from "next/link";
import { STATE_GUIDES, INDEXABLE_GUIDE_SLUGS } from "@/content/state-guides";

export default function StateLinks() {
  const guides = INDEXABLE_GUIDE_SLUGS.map((s) => STATE_GUIDES[s]);
  if (guides.length === 0) return null;

  return (
    <section className="mx-auto max-w-4xl px-5 py-8">
      <h2 className="text-2xl font-semibold tracking-tight font-[family-name:var(--font-display)]">
        Truck dispatch by state
      </h2>
      <p className="mt-2 text-[14px] text-steel">
        State guides with real freight data, lanes, seasons, and rules for owner-operators.
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/states/${g.slug}`}
            className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition hover:border-brand hover:text-brand"
          >
            Truck dispatch in {g.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

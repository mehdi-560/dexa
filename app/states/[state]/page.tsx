// dexent/app/states/[state]/page.tsx
// Deep state guide. Content comes from content/state-guides.ts, one entry per
// state. Only states in that file are built (dynamicParams = false), and each
// entry's `indexable` flag controls noindex.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/home/FinalCTA";
import { faqSchema } from "@/lib/schema";
import { canonical } from "@/lib/seo";
import { SITE, CONTACT } from "@/lib/constants";
import { STATE_GUIDES, BUILD_SLUGS } from "@/content/state-guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return BUILD_SLUGS.map((state) => ({ state }));
}

type Props = { params: Promise<{ state: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const g = STATE_GUIDES[state];
  if (!g) return {};
  const url = canonical(`/states/${g.slug}`);
  return {
    title: { absolute: g.title },
    description: g.metaDescription,
    alternates: { canonical: url },
    robots: { index: g.indexable && g.editorial === "ready", follow: true },
    openGraph: { title: g.title, description: g.metaDescription, url },
  };
}

function CtaButtons({ where }: { where: string }) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      <a
        href={CONTACT.phoneHref}
        data-cta={`${where}-call`}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-600"
      >
        Call {CONTACT.phoneDisplay}
      </a>
      <a
        href={CONTACT.smsHref}
        data-cta={`${where}-text`}
        className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand"
      >
        Text a dispatcher
      </a>
    </div>
  );
}

const H2 =
  "text-2xl font-semibold tracking-tight font-[family-name:var(--font-display)]";

export default async function StateGuidePage({ params }: Props) {
  const { state } = await params;
  const g = STATE_GUIDES[state];
  if (!g) notFound();

  const url = canonical(`/states/${g.slug}`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Truck dispatch services in ${g.name}`,
          serviceType: "Truck dispatch",
          description: g.quickAnswer,
          url,
          areaServed: { "@type": "State", name: g.name },
          provider: { "@type": "Organization", name: SITE.name, url: SITE.domain },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: g.title,
          url,
          dateModified: g.reviewedDateISO,
          lastReviewed: g.reviewedDateISO,
          reviewedBy: { "@type": "Person", name: g.reviewedBy },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Dispatch", item: canonical("/dispatch") },
            { "@type": "ListItem", position: 2, name: g.name, item: url },
          ],
        }}
      />
      <JsonLd data={faqSchema(g.faqs)} />

      {g.editorial !== "ready" && (
        <div className="bg-accent-50 px-5 py-2 text-center text-[13px] font-semibold text-accent-600">
          DRAFT: needs review. This page is not published.
        </div>
      )}


      {/* Breadcrumbs */}
      <nav className="mx-auto max-w-4xl px-5 pt-8 text-[12px] text-steel" aria-label="Breadcrumb">
        <Link href="/dispatch" className="hover:text-brand">Dispatch</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{g.name}</span>
      </nav>

      {/* Hero + quick answer + top CTA */}
      <section className="mx-auto max-w-4xl px-5 pt-4 pb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl font-[family-name:var(--font-display)]">
          {g.h1}
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-steel">{g.quickAnswer}</p>
        <CtaButtons where="top" />
        <p className="mt-4 text-[12px] text-steel">
          Reviewed by {g.reviewedBy} · Dispatching since {g.dispatchingSince} · Last reviewed {g.reviewedDate}
        </p>
      </section>

      {/* Key facts */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-6">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-steel">
              Key facts about {g.name} freight
            </h2>
            <ul className="mt-4 space-y-3">
              {g.keyFacts.map((f) => (
                <li key={f.text} className="text-[14px] leading-relaxed text-ink">
                  {f.text}
                  <span className="block text-[12px] text-steel">Source: {f.source}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Overview */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>What freight moves in and out of {g.name}?</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">{g.overview}</p>
        </section>
      </Reveal>

      {/* Lanes */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>Which lanes move the most freight out of {g.name}?</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">{g.lanesIntro}</p>
          <ol className="mt-5 space-y-3">
            {g.lanes.map((l, i) => (
              <li key={l.title} className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-[15px] font-semibold text-ink">
                  {i + 1}. {l.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-steel">{l.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* Mid-page CTA */}
      <section className="mx-auto max-w-4xl px-5 py-4">
        <div className="rounded-2xl border-2 border-brand bg-brand-50 p-6 text-center">
          <p className="text-[16px] font-semibold text-ink">
            Want loads on these lanes? Call or text a dispatcher.
          </p>
          <div className="flex justify-center">
            <CtaButtons where="mid" />
          </div>
        </div>
      </section>

      {/* Seasonality */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>When is {g.name} freight busiest?</h2>
          <div className="mt-4 space-y-4">
            {g.seasonality.map((s) => (
              <p key={s.title} className="text-[15px] leading-relaxed text-steel">
                <strong className="text-ink">{s.title}.</strong> {s.body}
              </p>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Rules */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>What {g.name} rules do owner-operators need to know?</h2>
          <p className="mt-4 text-[14px] italic text-steel">{g.rulesNote}</p>
          <div className="mt-5 space-y-4">
            {g.rules.map((r) => (
              <div key={r.title} className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-[15px] font-semibold text-ink">{r.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-steel">{r.body}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Equipment */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>Which equipment moves best in {g.name}?</h2>
          <div className="mt-5 space-y-5">
            {g.equipment.map((e) => (
              <div key={e.title}>
                <h3 className="text-[16px] font-semibold text-ink">{e.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-steel">{e.body}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Earnings / lane choice */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>How do we choose lanes, and what do carriers earn?</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">{g.earnings}</p>
        </section>
      </Reveal>

      {/* Pricing */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={H2}>How does dispatch pricing work in {g.name}?</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">{g.pricing.text}</p>
          <div className="mt-4 rounded-xl border border-line bg-paper-2 p-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-steel">
              {g.pricing.exampleLabel}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink">{g.pricing.example}</p>
            <p className="mt-2 text-[13px] text-steel">
              Use our <Link href="/tools/cost-per-mile" className="font-semibold text-brand">cost-per-mile calculator</Link> with
              your own numbers, or see <Link href="/pricing" className="font-semibold text-brand">full pricing</Link>.
            </p>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h2 className={`mb-6 ${H2}`}>{g.name} dispatch questions</h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-white">
            {g.faqs.map((f) => (
              <details key={f.q} className="group px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[14px] font-medium text-ink">
                  {f.q}
                  <svg className="shrink-0 transition-transform group-open:rotate-45" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="pb-4 text-[13px] leading-relaxed text-steel">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Dispatcher's note */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <figure className="rounded-2xl border-l-4 border-accent bg-accent-50 p-6">
            <blockquote className="text-[15px] leading-relaxed text-ink">
              {g.dispatcherNote.text}
            </blockquote>
            <figcaption className="mt-3 text-[13px] font-semibold text-accent-600">
              {g.dispatcherNote.author}
            </figcaption>
          </figure>
          <CtaButtons where="bottom" />
        </section>
      </Reveal>

      {/* Related links + sources */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-8">
          <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-steel">
            Related pages
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {g.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition hover:border-brand hover:text-brand"
              >
                {r.label}
              </Link>
            ))}
          </div>

          <details className="mt-8 rounded-xl border border-line bg-white px-5 py-4">
            <summary className="cursor-pointer text-[14px] font-medium text-ink">
              Sources
            </summary>
            <ul className="mt-3 space-y-1.5 text-[13px] text-steel">
              {g.sources.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] text-steel">
              Facts last verified {g.reviewedDate}. Rules and fees change, so confirm with the source before you haul.
            </p>
          </details>
        </section>
      </Reveal>

      <FinalCTA />
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { site } from "../lib/site";
import { personRef } from "../lib/schema";

/** Noah's MLS listings. Add a home here and the average and headline stat update. */
const listings = [
  {
    street: "Catoctin Dr",
    area: "San Diego 92115, near SDSU",
    home: "3 bed, 2 bath house, 1,789 sq ft",
    listed: "2025-09-17",
    pending: "2025-09-25",
    closed: "2025-10-28",
    price: 865000,
  },
  {
    street: "Armstrong St",
    area: "San Diego 92111",
    home: "4 bed, 2 bath house, 1,296 sq ft",
    listed: "2025-09-17",
    pending: "2025-10-04",
    closed: "2025-10-24",
    price: 835000,
  },
];

/** Greater San Diego Association of REALTORS, detached homes, September 2025. */
const COUNTY_AVERAGE_DAYS = 41;

const daysToPending = (l: (typeof listings)[number]) =>
  Math.round((Date.parse(l.pending) - Date.parse(l.listed)) / 86_400_000);

const averageDays =
  Math.round((listings.reduce((sum, l) => sum + daysToPending(l), 0) / listings.length) * 10) / 10;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const title = `Case Study: Two San Diego Homes, ${averageDays} Days on Market on Average`;
const description = `Noah Windham listed two San Diego homes on the same day in September 2025. They went pending in 8 and 17 days, an average of ${averageDays} days on market.`;

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: "/results" },
  openGraph: { title, description, url: "/results", type: "article" },
  twitter: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: `${site.url}/results`,
  author: personRef,
};

const bars = [
  { label: "My listings", days: averageDays, color: "bg-gold" },
  { label: "County average", days: COUNTY_AVERAGE_DAYS, color: "bg-neutral-300" },
];

const steps = [
  {
    h: "Price it from recent sales.",
    p: "I go through what has sold nearby, what is for sale now and what sat, so the price makes sense to buyers on day one.",
  },
  {
    h: "Get it ready first.",
    p: "Prep, photos and disclosures come before the listing goes live, so buyers can move as soon as they see it.",
  },
  {
    h: "Answer buyers quickly.",
    p: "Showings, questions and offers come straight to me. You see each offer with the price, terms and timing side by side.",
  },
];

export default function ResultsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-section pt-3 md:pt-5">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="pill">Case study · San Diego</span>
            <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">
              Two Homes Listed the Same Day. Both Pending Within 17 Days.
            </h1>
            <p className="mt-4 text-neutral-600 max-w-prose">
              On September 17, 2025, I put two San Diego homes on the market. One was pending in
              8 days and the other in 17. Both sales closed before the end of October.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Get My Home&apos;s Value
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="px-5 py-3 rounded-2xl border border-neutral-300 text-neutral-800 hover:border-black transition"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="card p-7 md:p-9">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              My average time on market
            </div>
            <div className="mt-3 brand-serif text-6xl md:text-7xl">
              {averageDays} <span className="text-3xl md:text-4xl">days</span>
            </div>
            <div className="mt-7 space-y-4">
              {bars.map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between text-sm text-neutral-700">
                    <span>{b.label}</span>
                    <span>{b.days} days</span>
                  </div>
                  <div className="mt-1 h-3 rounded-full bg-neutral-100">
                    <div
                      className={`h-3 rounded-full ${b.color}`}
                      style={{ width: `${(b.days / COUNTY_AVERAGE_DAYS) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-neutral-500">
              Days from listing to pending. My figure is the average of the two listings on this
              page. The county figure is for detached homes in September 2025, the month both were
              listed.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container">
          <h2 className="brand-serif text-3xl">The Two Sales.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {listings.map((l) => (
              <div key={l.street} className="card p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="brand-serif text-2xl">{l.street}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{l.area}</p>
                    <p className="text-sm text-neutral-600">{l.home}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="brand-serif text-4xl">{daysToPending(l)}</div>
                    <div className="text-xs text-neutral-500">days to pending</div>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-y-3 text-sm">
                  <dt className="text-neutral-500">Listed</dt>
                  <dd className="text-right">{formatDate(l.listed)}</dd>
                  <dt className="text-neutral-500">Pending</dt>
                  <dd className="text-right">{formatDate(l.pending)}</dd>
                  <dt className="text-neutral-500">Closed</dt>
                  <dd className="text-right">{formatDate(l.closed)}</dd>
                  <dt className="text-neutral-500">Sold for</dt>
                  <dd className="text-right">${l.price.toLocaleString("en-US")}</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="brand-serif text-3xl">How I Approach the First Two Weeks.</h2>
            <p className="mt-3 text-neutral-600">
              A new listing gets its closest look from buyers right after it goes live. Most of
              the work that helps a home sell happens before that day.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.h} className="card p-6">
                <h3 className="brand-serif text-lg">{s.h}</h3>
                <p className="mt-2 text-sm text-neutral-600">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">How Long Would Yours Take?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              It depends on the home, the price and the time of year. Send me the address and
              I&apos;ll reply with a price range, recent sales nearby and how long those homes took
              to sell.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Get My Home&apos;s Value
              </Link>
            </div>
          </div>

          <p className="mt-6 text-xs text-neutral-500 max-w-3xl">
            {site.name} · {site.dreAgent} · {site.dreBroker}. I represented the seller in both
            sales, which were listed through R.B. Haley, Inc., my brokerage at the time. County
            figure: Greater San Diego Association of REALTORS®. Past results do not guarantee how
            quickly another home will sell.
          </p>
        </div>
      </section>
    </main>
  );
}

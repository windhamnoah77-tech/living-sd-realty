import Link from "next/link";
import type { Metadata } from "next";
import TimeOnMarketStat from "../../components/TimeOnMarketStat";
import { caseStudies, timeOnMarketNote } from "../../lib/caseStudies";
import { businessRef, personRef } from "../../lib/schema";
import { site } from "../../lib/site";

const slug = "how-fast-homes-sell-san-diego";
const study = caseStudies.find((c) => c.slug === slug)!;
const path = `/case-studies/${slug}`;

const title = "How Fast Do Homes Sell in San Diego? A Two-Home Case Study";
const description =
  "Two San Diego homes listed the same day went pending in 8 and 17 days, an average of 12.5, when the county average for houses was 41 days.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description },
};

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

const faqs = [
  {
    q: "How long does it take to sell a house in San Diego?",
    a: "In November 2026, houses in San Diego County averaged 38 days from listing to an accepted offer, and condos and townhomes averaged 51, according to the Greater San Diego Association of REALTORS®. Closing comes after that.",
  },
  {
    q: "How long did these two sales take from listing to closing?",
    a: "Both homes closed within six weeks of going on the market. They were listed on September 17, 2025, and both sales closed before the end of October.",
  },
  {
    q: "What does pending mean?",
    a: "Pending means the seller has accepted an offer and the sale is moving toward closing. Days to pending is the time a home spends on the market looking for a buyer.",
  },
  {
    q: "Will my home sell in 12.5 days?",
    a: "It might take less time or more. It depends on the home, the price, the condition and the time of year. Two sales show what happened with those homes, and they don't predict yours. I can show you how long similar homes near you have taken.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    abstract: study.excerpt,
    datePublished: study.published,
    dateModified: study.published,
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    image: `${site.url}/opengraph-image`,
    author: personRef,
    publisher: businessRef,
    inLanguage: "en-US",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Case Studies", item: `${site.url}/case-studies` },
      { "@type": "ListItem", position: 2, name: title, item: `${site.url}${path}` },
    ],
  },
];

export default function TimeOnMarketCaseStudyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-section pt-3 md:pt-5">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/case-studies" className="pill">
                Case Studies
              </Link>
              <span className="pill">{study.label}</span>
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">{study.title}</h1>
            <div className="mt-5 max-w-prose rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Short answer
              </div>
              <p className="mt-1 text-neutral-800">
                {study.excerpt} Houses across San Diego County averaged 41 days that month. Both
                sales closed before the end of October.
              </p>
            </div>
            <div className="mt-5 text-xs text-neutral-500">
              By{" "}
              <Link href="/about" rel="author" className="underline">
                {site.name}
              </Link>
              , {site.dreAgent} · {site.dreBroker} · Published {study.published}
            </div>
          </div>

          <div className="card p-7 md:p-9 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
            <TimeOnMarketStat />
            <p className="mt-7 text-xs text-neutral-400">{timeOnMarketNote}</p>
          </div>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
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

      <section className="page-section">
        <div className="container">
          <h2 className="brand-serif text-3xl">Common Questions About Time on Market.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="brand-serif text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link className="underline" href="/insights/best-time-to-sell-a-house-san-diego">
              Best Time to Sell a House in San Diego
            </Link>
            <Link className="underline" href="/insights/cost-to-sell-a-house-san-diego">
              Cost to Sell a House in San Diego
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">How Long Would Yours Take?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              Send me the address and I&apos;ll reply with a price range, recent sales nearby and
              how long those homes took to sell.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Get My Home&apos;s Value
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="px-5 py-3 rounded-2xl border border-white/40 text-white hover:border-white transition"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

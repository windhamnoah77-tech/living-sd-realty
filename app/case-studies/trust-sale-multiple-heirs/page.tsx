import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "../../lib/caseStudies";
import { businessRef, personRef } from "../../lib/schema";
import { site } from "../../lib/site";

const slug = "trust-sale-multiple-heirs";
const study = caseStudies.find((c) => c.slug === slug)!;
const path = `/case-studies/${slug}`;

const title = "Selling a Trust Home With Multiple Heirs: A Case Study";
const description =
  "How a trust sale with several heirs and deferred maintenance stayed organized from prep and pricing to closing, with San Diego agent Noah Windham.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description },
};

const story = [
  {
    h: "The Situation.",
    p: "The home was held in a trust, more than one heir had a stake in the sale, and maintenance had been put off.",
  },
  {
    h: "The Plan.",
    p: "Prep and pricing strategy came first. After that came disciplined marketing and a clean offer structure.",
  },
  {
    h: "The Goal.",
    p: "A strong price, clean terms and a file that stayed organized from start to finish. The sale closed cleanly.",
  },
];

const faqs = [
  {
    q: "Can one heir stop the sale of a home in a trust?",
    a: "The trustee usually holds the authority to sell, but a beneficiary can object or go to court. Clear communication and a well-documented price reduce that risk. Your attorney can tell you how it works for your trust.",
  },
  {
    q: "Can you sell a trust home that needs repairs?",
    a: "Yes. Many trust homes sell as-is. The right amount of prep depends on the home and the budget, and the price and disclosures should reflect its condition.",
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

export default function TrustSaleCaseStudyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-section pt-3 md:pt-5">
        <div className="container">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/case-studies" className="pill">
              Case Studies
            </Link>
            <span className="pill">{study.label}</span>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl md:text-5xl leading-tight brand-serif">
            {study.title}
          </h1>
          <div className="mt-5 max-w-prose rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Short answer
            </div>
            <p className="mt-1 text-neutral-800">{study.excerpt}</p>
          </div>
          <div className="mt-5 text-xs text-neutral-500">
            By{" "}
            <Link href="/about" rel="author" className="underline">
              {site.name}
            </Link>
            , {site.dreAgent} · {site.dreBroker} · Published {study.published}
          </div>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container grid md:grid-cols-3 gap-6">
          {story.map((s) => (
            <div key={s.h} className="card p-7">
              <h2 className="brand-serif text-2xl">{s.h}</h2>
              <p className="mt-3 text-sm text-neutral-600">{s.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="brand-serif text-3xl">Common Questions About Trust Sales.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="brand-serif text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link className="underline" href="/trust-estate">
              Trust &amp; Estate Services
            </Link>
            <Link className="underline" href="/insights/how-to-sell-a-house-in-a-trust-san-diego">
              How to Sell a House in a Trust in San Diego
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">Selling a Home Held in a Trust?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              Tell me who is involved and what shape the home is in. I&apos;ll reply with a price
              range and a plan you can share with everyone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Talk Through Your Situation
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="px-5 py-3 rounded-2xl border border-white/40 text-white hover:border-white transition"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <p className="mt-6 text-xs text-neutral-500 max-w-3xl">
            Details are kept general. I&apos;m a real estate agent, not an attorney.
            Past results do not guarantee how another sale will go.
          </p>
        </div>
      </section>
    </main>
  );
}

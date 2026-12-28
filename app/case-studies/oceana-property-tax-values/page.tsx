import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "../../lib/caseStudies";
import { businessRef, personRef } from "../../lib/schema";
import { site } from "../../lib/site";

const slug = "oceana-property-tax-values";
const study = caseStudies.find((c) => c.slug === slug)!;
const path = `/case-studies/${slug}`;

const title = "Oceana Property Tax Values: What Heirs Should Know";
const description =
  "69% of homes in Oceana, Oceanside are taxed on a value under $400,000, against 34% countywide. What can happen to that value when a home is inherited.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description },
};

/**
 * Counted December 23, 2026 from the county parcel layer with owner details
 * removed (PPM_PublicAGO): houses and condos with living area on record and an
 * assessed value under $400,000. Oceana means tracts whose recorded name starts
 * with "Oceana", leaving out Oceana Condominiums.
 */
const counts = [
  { place: "Oceana, Oceanside", under: 1343, homes: 1949 },
  { place: "San Diego County", under: 265227, homes: 770214 },
].map((c) => ({ ...c, percent: Math.round((c.under / c.homes) * 100) }));

const example = [
  { label: "Taxable value while the parent owned it", value: "$300,000", tax: "$3,000" },
  { label: "A child moves in and qualifies under Prop 19", value: "$300,000", tax: "$3,000" },
  { label: "No child moves in", value: "$550,000", tax: "$5,500" },
];

const takeaways = [
  {
    h: "The Low Value May Not Carry Over.",
    p: "California counts a death as a change in ownership, so the county can reset the taxable value to the market value on the date of death. That is true for a home in a trust too. Transfers to a surviving spouse are generally excluded.",
  },
  {
    h: "Moving In Is the Main Exception.",
    p: "Under Prop 19, a child can keep some or all of a parent's taxable value by making the home their own main residence and filing on time. A home kept as a rental doesn't qualify.",
  },
  {
    h: "Check the 55+ Rules First.",
    p: "Oceana is a 55+ community. If a child is younger than 55, ask the homeowners association whether they can live there before the family plans around keeping the home.",
  },
];

const faqs = [
  {
    q: "Do heirs have to tell the county when an owner dies?",
    a: "Yes. The San Diego County Assessor asks to be told within 150 days of the death, using the Change in Ownership Statement for the death of a real property owner (BOE-502-D). It applies when the home is in a trust as well.",
  },
  {
    q: "How does a child keep a parent's taxable value?",
    a: "The home has to be the parent's main residence and become the child's. The child files for the homeowners' exemption within one year and sends the county a parent-child exclusion claim. For transfers from February 16, 2025 through February 15, 2027, a home worth up to the parent's taxable value plus $1,044,586 can keep that taxable value in full.",
  },
  {
    q: "What if the family sells the home instead?",
    a: "The value can still reset as of the date of death, so the family may owe a higher tax bill for the months until the sale closes. The buyer then gets a new taxable value of their own.",
  },
  {
    q: "Is a low taxable value the same as a low sale price?",
    a: "No. In California, taxable value generally starts at the purchase price and rises by no more than 2% a year, so a longtime owner's can sit far below what the home would sell for today.",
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

export default function OceanaTaxValuesCaseStudyPage() {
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

          <div className="card p-7 md:p-9 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
            <h2 className="text-xs uppercase tracking-[0.2em] text-neutral-300">
              Homes taxed on less than $400,000
            </h2>
            <dl className="mt-6 space-y-6">
              {counts.map((c, i) => (
                <div key={c.place}>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm text-neutral-200">{c.place}</dt>
                    <dd className="brand-serif text-3xl">{c.percent}%</dd>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/15" aria-hidden="true">
                    <div
                      className={`h-2 rounded-full ${i === 0 ? "bg-gold" : "bg-neutral-400"}`}
                      style={{ width: `${c.percent}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-neutral-400">
                    {c.under.toLocaleString("en-US")} of {c.homes.toLocaleString("en-US")} homes
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="brand-serif text-3xl">What It Means When a Home Is Inherited.</h2>
            <p className="mt-3 text-neutral-600">
              Many Oceana families are used to a small property tax bill. That bill can change when
              the home passes to the next generation.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {takeaways.map((t) => (
              <div key={t.h} className="card p-6">
                <h3 className="brand-serif text-lg">{t.h}</h3>
                <p className="mt-2 text-sm text-neutral-600">{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="brand-serif text-3xl">An Example With Made-Up Numbers.</h2>
            <p className="mt-3 text-neutral-600">
              Say a parent&apos;s home has a taxable value of $300,000 and would sell for $550,000 on
              the date of death. This is not a real client or a real home.
            </p>
          </div>
          <div className="mt-8 card divide-y divide-neutral-200">
            {example.map((e) => (
              <div
                key={e.label}
                className="p-6 grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:gap-10 sm:items-baseline"
              >
                <div className="text-neutral-800">{e.label}</div>
                <div className="text-sm text-neutral-600">Taxed on {e.value}</div>
                <div className="brand-serif text-xl">{e.tax} a year</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-neutral-600 max-w-prose">
            This uses the 1% base rate only. Real bills add local voter-approved charges, so they run
            higher.
          </p>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container">
          <h2 className="brand-serif text-3xl">Common Questions About Inherited Oceana Homes.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="brand-serif text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link className="underline" href="/55-plus-communities/oceana-oceanside">
              Selling in Oceana
            </Link>
            <Link className="underline" href="/insights/inherited-house-san-diego-sell-vs-rent-vs-keep-tax-step-up-basis">
              Inherited House: Sell, Rent or Keep
            </Link>
            <Link className="underline" href="/checklists">
              Free Trustee Checklist
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">Inherited a Home in Oceana?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              Send me the address and I&apos;ll reply with a price range and recent Oceana sales, so
              your family can compare selling with keeping it.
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
          <div className="mt-6 text-xs text-neutral-500 max-w-3xl">
            <h2 className="font-medium">How I counted</h2>
            <p className="mt-1">
              On December 23, 2026, I counted houses and condos in San Diego County&apos;s parcel
              data, using a version with owner details removed. Oceana means homes in tracts whose
              recorded name starts with &ldquo;Oceana,&rdquo; not counting Oceana Condominiums.
              Oceana homes also tend to be smaller and less expensive than the county average, which
              explains part of the gap. These aren&apos;t homes I sold, and I&apos;m not affiliated
              with any Oceana homeowners association. I&apos;m a real estate agent, not a tax advisor
              or attorney, so confirm your situation with the county assessor and a tax
              professional.
            </p>
            <p className="mt-2">
              Rules checked with the{" "}
              <a className="underline" href="https://www.boe.ca.gov/prop19">
                California Board of Equalization
              </a>{" "}
              and the{" "}
              <a className="underline" href="https://www.sdarcc.gov/parentchildexclusion/">
                San Diego County Assessor
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "../../lib/caseStudies";
import { businessRef, personRef } from "../../lib/schema";
import { site } from "../../lib/site";

const slug = "college-area-house-two-adus";
const study = caseStudies.find((c) => c.slug === slug)!;
const path = `/case-studies/${slug}`;

const title = "Adding Two ADUs to a House Near SDSU: A Case Study";
const description =
  "How an $865,000 College Area house near SDSU gained a room and two permitted ADUs in about a year, and what to check before you buy one like it.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description },
};

const CITY_ADU_URL =
  "https://www.sandiego.gov/development-services/forms-publications/information-bulletins/400";
const SDSU_RENTS_URL =
  "https://sacd.sdsu.edu/financial-aid/financial-aid/eligibility/cost-of-attendance";
const STATE_ADU_URL =
  "https://www.hcd.ca.gov/sites/default/files/docs/policy-and-research/adu-handbook-update.pdf";

const changes = [
  {
    part: "Main house",
    before: "The original house",
    after: "The same house with one more room",
    status: "City permit closed",
  },
  {
    part: "Detached garage",
    before: "A detached garage",
    after: "A one-bedroom, one-bath ADU",
    status: "City permit closed",
  },
  {
    part: "Second ADU",
    before: "Not there",
    after: "A three-bedroom, two-bath ADU",
    status: "City permit issued, inspections still open",
  },
];

/** SDSU's published averages, from HUD 2027 Small Area Market Rents (October 2026). */
const rents = [
  { label: "One bedroom in a four-bedroom home", amount: "$1,186" },
  { label: "One bedroom in a three-bedroom home", amount: "$1,308" },
  { label: "One bedroom in a two-bedroom home", amount: "$1,479" },
  { label: "One-bedroom apartment", amount: "$2,447" },
];

const checks = [
  {
    h: "Is there a detached garage?",
    p: "A garage can be converted where it stands and keep its existing setbacks. Outside the coastal zone, the city doesn't make you replace the parking.",
  },
  {
    h: "Is there room for a second unit?",
    p: "A new ADU in San Diego can be up to 1,200 square feet. Look at how much open yard is left, where the utilities run and how close the neighbors are.",
  },
  {
    h: "Was the earlier work permitted?",
    p: "Every ADU needs a building permit. Compare the city's permit records with what is on the lot before your inspection period ends.",
  },
  {
    h: "What will it cost, all in?",
    p: "Get bids for construction, plans, utility connections and city fees. State law exempts ADUs of 750 square feet or less from impact fees, but larger ones can owe them.",
  },
];

const faqs = [
  {
    q: "Can one San Diego house have two ADUs?",
    a: "Generally, yes. City rules allow a lot with one house to have an ADU converted from existing space, such as a garage, plus a second ADU that is attached or detached. A junior ADU can be allowed too. Confirm your lot with the city before you buy.",
  },
  {
    q: "Do I have to live on the property to rent out an ADU?",
    a: "Not for a standard ADU. A junior ADU can require the owner to live on site.",
  },
  {
    q: "Can I use an ADU as a short-term rental?",
    a: "No. The City of San Diego doesn't allow an ADU to be leased for less than 31 days in a row, so plan your numbers around longer leases.",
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

export default function CollegeAreaAduCaseStudyPage() {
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
        <div className="container">
          <h2 className="brand-serif text-3xl">What My Client Did With the Property.</h2>
          <p className="mt-3 max-w-prose text-neutral-600">
            I listed this College Area house near San Diego State University, and I marketed what
            could be added to it: another room, a garage conversion and a second ADU. I also
            represented the buyer, who paid $865,000 and went to work on all three.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {changes.map((c) => (
              <div key={c.part} className="card p-7">
                <h3 className="brand-serif text-2xl">{c.part}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-neutral-500">Before</dt>
                    <dd className="mt-1 text-neutral-600">{c.before}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-neutral-500">After</dt>
                    <dd className="mt-1 font-medium text-neutral-900">{c.after}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-neutral-500">
                      Status, December 2026
                    </dt>
                    <dd className="mt-1 text-neutral-600">{c.status}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-prose text-neutral-600">
            It has taken about a year so far. Together, the two ADUs are designed to add four
            bedrooms and three bathrooms to one lot.
          </p>
        </div>
      </section>

      <section className="page-section pb-0">
        <div className="container">
          <h2 className="brand-serif text-3xl">What Rooms Rent for Near SDSU.</h2>
          <p className="mt-3 max-w-prose text-neutral-600">
            Rents near campus move around, so treat these as a starting point. They are average
            monthly rents for ZIP codes within five miles of SDSU, not what this property earns.
          </p>
          <dl className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rents.map((r) => (
              <div key={r.label} className="card p-6 flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm text-neutral-600">{r.label}</dt>
                <dd className="brand-serif text-3xl">{r.amount}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-neutral-500">
            Source:{" "}
            <a className="underline" href={SDSU_RENTS_URL}>
              San Diego State University
            </a>
            , October 2026, using federal (HUD) 2027 rent data.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="brand-serif text-3xl">What to Check Before You Buy a House Like This.</h2>
          <p className="mt-3 max-w-prose text-neutral-600">
            If you want to add units, the lot matters as much as the house. These are the questions
            to answer before you commit.
          </p>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {checks.map((c) => (
              <div key={c.h} className="card p-6">
                <h3 className="brand-serif text-lg">{c.h}</h3>
                <p className="mt-2 text-sm text-neutral-600">{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <h2 className="brand-serif text-3xl">Common Questions About Adding ADUs.</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="brand-serif text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link className="underline" href="/insights/first-rental-property-san-diego-investor-guide">
              First Rental Property Guide
            </Link>
            <Link
              className="underline"
              href="/insights/what-you-need-before-buying-multifamily-property-san-diego"
            >
              What You Need Before Buying Multifamily
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">Looking for a House You Can Add To?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              Tell me your budget and what you want to build. I&apos;ll help you look for San Diego
              homes with the lot and layout for it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Start Your Search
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
            I listed the home and represented the buyer through R.B. Haley, Inc., my brokerage at
            the time. Permit status is from City of San Diego records updated December 23, 2026.
            ADU rules checked December 2026 against the{" "}
            <a className="underline" href={CITY_ADU_URL}>
              City of San Diego&apos;s Information Bulletin 400
            </a>{" "}
            and the{" "}
            <a className="underline" href={STATE_ADU_URL}>
              California ADU Handbook
            </a>
            . Rules change and depend on the lot, so confirm yours with the city. I&apos;m a real
            estate agent, not an attorney, architect or contractor. Another property may not allow
            the same additions.
          </p>
        </div>
      </section>
    </main>
  );
}

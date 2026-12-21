import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import ChecklistOffer from "../components/ChecklistOffer";
import QuickPriceForm from "../components/QuickPriceForm";
import ProofCard from "../components/ProofCard";
import Reviews from "../components/Reviews";
import { feeDisclosure, site } from "../lib/site";
import { BUSINESS_ID, personRef } from "../lib/schema";

const path = "/probate-realtor-san-diego";
const title = "San Diego Probate Realtor | Noah Windham, Black Label Realty";
const description =
  "Probate realtor serving all of San Diego County. Noah Windham helps executors, administrators and heirs sell probate and inherited homes, with or without court confirmation. Listings from 1%.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website" },
  twitter: { title, description },
};

const areas = [
  "San Diego",
  "Chula Vista",
  "National City",
  "La Mesa",
  "El Cajon",
  "Santee",
  "Lakeside",
  "Poway",
  "Rancho Bernardo",
  "Escondido",
  "San Marcos",
  "Vista",
  "Carlsbad",
  "Oceanside",
  "Encinitas",
  "Ramona",
];

const handles = [
  {
    h: "Pricing that holds up",
    p: "A written price opinion built from comparable sales, matched against the probate referee's appraisal, so the executor and the attorney can explain the number later.",
  },
  {
    h: "Clean-out, repairs or as-is",
    p: "I line up clean-out crews, estate sale companies, contractors and locksmiths, or we sell as-is. You decide; I manage the vendors and send photos.",
  },
  {
    h: "Out-of-town executors",
    p: "Many executors live outside San Diego. I handle access, showings, utilities and inspections locally and send written updates after every step.",
  },
  {
    h: "Attorney and heir coordination",
    p: "I work alongside the estate's probate attorney on notices and paperwork and keep every heir on the same page, so the sale doesn't stall on miscommunication.",
  },
];

const steps = [
  "Free call: we review the letters, the authority the court granted and the property's condition.",
  "Written price range and a plan for clean-out, repairs or an as-is sale.",
  "Prep, photos and launch on the MLS and major portals.",
  "Offers reviewed with you and the attorney; the purchase contract follows probate requirements.",
  "Notice of Proposed Action or court confirmation, depending on your authority.",
  "Escrow, closing and a clean file for the attorney, CPA and heirs.",
];

const faqs = [
  {
    q: "What does a probate realtor do?",
    a: "A probate realtor sells a house owned by a deceased person's estate. Beyond a normal listing, that means pricing against the probate referee's appraisal, following the notice or court-confirmation rules that apply, coordinating with the estate's attorney, and often managing clean-out and repairs for an executor who lives out of the area.",
  },
  {
    q: "Do I need court approval to sell a house in probate in San Diego?",
    a: "Not always. If the court granted the personal representative full authority under California's Independent Administration of Estates Act, the house can usually be sold without a court confirmation hearing, after a Notice of Proposed Action goes to the heirs at least 15 days before the sale closes. With limited authority, or if someone objects, the sale must be confirmed by the San Diego Superior Court, where other buyers can overbid. Your probate attorney confirms which path applies.",
  },
  {
    q: "What is overbidding in a court-confirmed probate sale?",
    a: "At a confirmation hearing, the court can accept a higher bid from another buyer in the courtroom. Under California law the first overbid must be at least 10% of the first $10,000 of the accepted price plus 5% of the rest. A well-marketed listing usually attracts the best buyer before the hearing.",
  },
  {
    q: "How much does a probate realtor cost in San Diego?",
    a: `My full-service listings start at 1% of the sale price. In a court-confirmed sale the court approves the commission as part of the confirmation. ${feeDisclosure}`,
  },
  {
    q: "Can heirs sell an inherited house before probate is finished?",
    a: "Often yes. The sale of the house can happen while other probate tasks continue, once the personal representative has letters and the authority to sell. Distribution to heirs usually comes later, after debts and expenses are handled.",
  },
  {
    q: "Do you serve all of San Diego County?",
    a: "Yes. I help executors and heirs with homes across San Diego County, from Chula Vista and El Cajon to Escondido, Oceanside and Ramona, and I work with executors who live out of state.",
  },
];

const guides = [
  { href: "/insights/san-diego-probate-real-estate-timeline-2026", label: "San Diego probate real estate timeline" },
  { href: "/insights/date-of-death-appraisal-san-diego", label: "Date-of-death appraisals in San Diego" },
  { href: "/insights/occupied-inherited-property-tenants-san-diego-options", label: "Selling an inherited home with tenants or family inside" },
  { href: "/insights/inherited-house-san-diego-sell-vs-rent-vs-keep-tax-step-up-basis", label: "Inherited house: sell, rent or keep?" },
  { href: "/insights/trust-sale-checklist-trustees-executors-san-diego", label: "Checklist for trustees and executors" },
];

export default function ProbateRealtorPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Probate real estate sales in San Diego County",
      serviceType: "Probate real estate agent",
      url: `${site.url}${path}`,
      description,
      provider: { "@id": BUSINESS_ID },
      broker: { "@type": "Organization", name: "Black Label Realty" },
      areaServed: [
        { "@type": "AdministrativeArea", name: "San Diego County, California" },
        ...areas.map((name) => ({ "@type": "City", name })),
      ],
      audience: { "@type": "Audience", audienceType: "Executors, administrators and heirs" },
      author: personRef,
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
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-section">
        <div className="container grid md:grid-cols-[1fr_auto] gap-10 items-start">
          <div>
            <span className="pill">Probate · Executors · Heirs</span>
            <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">
              San Diego Probate Realtor for Executors and Heirs
            </h1>
            <div className="mt-6 max-w-prose rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">Short answer</div>
              <p className="mt-1 text-neutral-800">
                I&apos;m Noah Windham, a probate realtor with Black Label Realty serving all of San
                Diego County. I help executors, administrators and heirs sell probate and inherited
                homes, with or without court confirmation, and I handle the clean-out, repairs and
                showings for families who live out of the area. Full-service listings start at 1%.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#price-range"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Get a probate price range
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="px-5 py-3 rounded-2xl border border-neutral-300 text-neutral-800 hover:border-black transition"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-xs text-neutral-500">
              {site.name} · {site.dreAgent} · {site.dreBroker} · {site.brokerAddress}
            </p>
          </div>
          <Image
            src="/images/noah-windham-headshot.jpg"
            alt="Noah Windham, San Diego probate realtor"
            width={220}
            height={220}
            priority
            className="rounded-2xl object-cover w-40 h-40 md:w-56 md:h-56"
          />
        </div>
      </section>

      {/* QUICK PRICE RANGE + PROOF */}
      <section id="price-range" className="page-section pt-0 scroll-mt-24">
        <div className="container grid md:grid-cols-2 gap-6 items-start">
          <QuickPriceForm source="probate" />
          <ProofCard />
        </div>
      </section>

      <Reviews />

      <section className="page-section pt-0">
        <div className="container">
          <h2 className="text-2xl md:text-3xl brand-serif">What I handle in a probate sale</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {handles.map((x) => (
              <div key={x.h} className="card p-6">
                <h3 className="brand-serif text-lg">{x.h}</h3>
                <p className="mt-2 text-sm text-neutral-600">{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl brand-serif">Two ways a probate house sells in San Diego</h2>
          <div className="mt-6 grid gap-6">
            <div className="card p-6">
              <h3 className="brand-serif text-lg">Full authority: no court hearing</h3>
              <p className="mt-2 text-sm text-neutral-600">
                When the court grants full authority under the Independent Administration of Estates
                Act, the executor can accept an offer and close after sending heirs a Notice of
                Proposed Action at least 15 days ahead. It works much like a normal sale, with extra
                paperwork.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="brand-serif text-lg">Court confirmation: a hearing and overbids</h3>
              <p className="mt-2 text-sm text-neutral-600">
                With limited authority, the accepted offer goes to a confirmation hearing at the San
                Diego Superior Court. The price must generally be at least 90% of the appraised value,
                and other buyers can overbid in court. Buyers expect this, so the marketing plan and
                the contract are built around it.
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-neutral-500">
            General information, not legal advice. The estate&apos;s probate attorney confirms which
            rules apply.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl brand-serif">How it works</h2>
          <ol className="mt-6 space-y-3 list-decimal pl-5 text-neutral-700">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-6 text-neutral-600">
            Fees: full-service listings start at 1%. See the{" "}
            <Link href="/listing-fees" className="underline">listing plans</Link>. {feeDisclosure}
          </p>
        </div>
      </section>

      <section className="page-section bg-neutral-50">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl brand-serif">Probate home sales across San Diego County</h2>
          <p className="mt-3 text-neutral-600">
            I work with executors and heirs everywhere in the county, including:
          </p>
          <p className="mt-3 text-neutral-800">{areas.join(" · ")}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl brand-serif">Probate questions I hear most</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-medium">{f.q}</h3>
                <p className="mt-2 text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl brand-serif">Probate guides</h2>
          <ul className="mt-4 space-y-2">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="underline">{g.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/trust-estate" className="underline">Trust and estate sales</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container max-w-3xl">
          <ChecklistOffer defaultId="trustee" heading="Free checklist for executors and trustees" />
        </div>
      </section>
    </main>
  );
}

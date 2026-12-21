import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import QuickPriceForm from "../components/QuickPriceForm";
import ProofCard from "../components/ProofCard";
import Reviews from "../components/Reviews";
import { feeDisclosure, site } from "../lib/site";
import { BUSINESS_ID, personRef } from "../lib/schema";

const path = "/sell-my-house-san-diego";
const title = "Sell My House in San Diego | Listing Agent From 1% | Noah Windham";
const description =
  "Selling your house in San Diego? Listing agent Noah Windham prices it from real comps, preps it, markets it and manages every step to closing, anywhere in San Diego County. Full-service listings from 1%.";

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
  "La Mesa",
  "El Cajon",
  "Santee",
  "Poway",
  "Rancho Bernardo",
  "Escondido",
  "San Marcos",
  "Vista",
  "Carlsbad",
  "Oceanside",
  "Encinitas",
  "National City",
];

const steps = [
  {
    h: "1. A price you can defend",
    p: "I pull recent comparable sales for your street and neighborhood and give you a written price range with the reasoning, before you sign anything.",
  },
  {
    h: "2. A prep plan that pays for itself",
    p: "We decide together what's worth fixing, what to clean or stage, and what to leave. I line up the vendors and keep the budget in writing.",
  },
  {
    h: "3. Launch on the MLS and major portals",
    p: "Professional photos, a full MLS listing that syndicates to Zillow, Redfin, Realtor.com and Homes.com, and showings scheduled around your life.",
  },
  {
    h: "4. Offers, negotiation and escrow",
    p: "I compare every offer on net proceeds, terms and risk, negotiate repairs after inspections, and manage escrow, disclosures and deadlines to closing.",
  },
];

const specialties = [
  { href: "/probate-realtor-san-diego", label: "Probate and inherited homes" },
  { href: "/trust-estate", label: "Homes held in a living trust" },
  { href: "/55-plus-communities", label: "55+ communities and downsizing" },
  { href: "/insights/selling-a-house-during-divorce-san-diego", label: "Selling during a divorce" },
  { href: "/insights/selling-parents-home-assisted-living-memory-care-san-diego", label: "Selling a parent's home" },
];

const faqs = [
  {
    q: "How do I sell my house in San Diego?",
    a: "Start with a written price range based on recent comparable sales, then decide on prep, list the home on the MLS with professional photos, review offers on net proceeds and terms, and manage inspections, disclosures and escrow to closing. A listing agent runs each of those steps with you.",
  },
  {
    q: "How long does it take to sell a house in San Diego?",
    a: "It depends on price, condition and season. Once a home is under contract, escrow commonly takes about 30 days. Prep before listing can take anywhere from a few days to a few weeks.",
  },
  {
    q: "How much does it cost to sell a house in San Diego?",
    a: `The main costs are the listing fee, any buyer-agent compensation you agree to, escrow and title fees, transfer tax, prep and repairs. My full-service listings start at 1%. ${feeDisclosure}`,
  },
  {
    q: "What does a listing agent do?",
    a: "A listing agent prices the home, plans the prep, markets it on the MLS and portals, handles showings, negotiates offers and repairs, and manages disclosures and escrow deadlines so the sale closes on time.",
  },
  {
    q: "Do you sell homes outside the city of San Diego?",
    a: "Yes. I list homes across San Diego County, from Chula Vista and El Cajon to Escondido, Carlsbad and Oceanside.",
  },
];

const guides = [
  { href: "/insights/cost-to-sell-a-house-san-diego", label: "What it costs to sell a house in San Diego" },
  { href: "/insights/best-time-to-sell-a-house-san-diego", label: "The best time to sell a house in San Diego" },
  { href: "/insights/how-to-choose-a-realtor-san-diego", label: "How to choose a realtor in San Diego" },
  { href: "/case-studies", label: "Case studies" },
];

export default function SellMyHousePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Home selling and listing services in San Diego County",
      serviceType: "Listing agent",
      url: `${site.url}${path}`,
      description,
      provider: { "@id": BUSINESS_ID },
      broker: { "@type": "Organization", name: "Black Label Realty" },
      areaServed: [
        { "@type": "AdministrativeArea", name: "San Diego County, California" },
        ...areas.map((name) => ({ "@type": "City", name })),
      ],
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
            <span className="pill">Sellers · All of San Diego County</span>
            <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">
              Sell Your House in San Diego With a Listing Agent Who Runs Every Step
            </h1>
            <div className="mt-6 max-w-prose rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">Short answer</div>
              <p className="mt-1 text-neutral-800">
                I&apos;m Noah Windham, a San Diego realtor with Black Label Realty. I list and sell
                homes anywhere in San Diego County: I price from recent comparable sales, plan the
                prep, market the home on the MLS and major portals, and manage offers, inspections
                and escrow to closing. Full-service listings start at 1%.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#price-range"
                className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
              >
                Get my price range
              </Link>
              <Link
                href="/listing-fees"
                className="px-5 py-3 rounded-2xl border border-neutral-300 text-neutral-800 hover:border-black transition"
              >
                See listing plans
              </Link>
            </div>
            <p className="mt-5 text-xs text-neutral-500">
              {site.name} · {site.dreAgent} · {site.dreBroker} · {site.phoneDisplay}
            </p>
          </div>
          <Image
            src="/images/noah-windham-headshot.jpg"
            alt="Noah Windham, San Diego realtor and listing agent"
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
          <QuickPriceForm source="sell-my-house" />
          <ProofCard />
        </div>
      </section>

      <Reviews />

      <section className="page-section pt-0">
        <div className="container">
          <h2 className="text-2xl md:text-3xl brand-serif">How I sell your house</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {steps.map((x) => (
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
          <h2 className="text-2xl md:text-3xl brand-serif">Sales that need extra care</h2>
          <p className="mt-3 text-neutral-600">
            Most of my sellers have something more going on than a simple move. These are the sales
            I focus on:
          </p>
          <ul className="mt-4 space-y-2">
            {specialties.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="underline">{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl brand-serif">Selling a home anywhere in San Diego County</h2>
          <p className="mt-3 text-neutral-800">{areas.join(" · ")}</p>

          <h2 className="mt-12 text-2xl md:text-3xl brand-serif">Seller questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-medium">{f.q}</h3>
                <p className="mt-2 text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl brand-serif">Seller guides</h2>
          <ul className="mt-4 space-y-2">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="underline">{g.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

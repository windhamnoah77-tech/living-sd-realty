import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { site } from "../lib/site";
import { personSchema } from "../lib/schema";

const title = "About Noah Windham | San Diego Trust, Probate & 55+ Home Sales";
const description =
  "Noah Windham (CA DRE #02227646) is a real estate agent with Black Label Realty who helps trustees, executors, 55+ homeowners, divorcing couples and out-of-area families sell homes across all of San Diego County, with full-service listings from 1%.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "profile" },
  twitter: { title, description },
};

const focus = [
  {
    h: "Trust sales",
    p: "Successor trustees selling a home held in a living trust: proof of authority, beneficiary communication, date-of-death value, disclosures and a clean file for the attorney and CPA.",
    href: "/insights/how-to-sell-a-house-in-a-trust-san-diego",
    link: "How to sell a house in a trust in San Diego",
  },
  {
    h: "Probate and inherited homes",
    p: "Executors and administrators selling under court supervision or with IAEA authority, plus heirs deciding whether to sell, rent or keep an inherited home.",
    href: "/insights/san-diego-probate-real-estate-timeline-2026",
    link: "San Diego probate real estate timeline",
  },
  {
    h: "55+ communities and downsizing",
    p: "Homeowners and their families selling in age-restricted communities such as Ocean Hills Country Club and Oceana, including HOA rules, buyer qualification and managing the move.",
    href: "/55-plus-communities",
    link: "San Diego 55+ community guides",
  },
  {
    h: "Divorce sales",
    p: "Spouses selling a shared home during or after a divorce: one neutral plan, equal updates to both sides and their attorneys, and pricing backed by comparable sales.",
    href: "/insights/selling-a-house-during-divorce-san-diego",
    link: "Selling a house during a divorce in San Diego",
  },
  {
    h: "Out-of-area families",
    p: "Families who live outside San Diego and need one local person to handle the cleanout, repairs, showings and paperwork, with written updates at every step.",
    href: "/insights/selling-parents-home-assisted-living-memory-care-san-diego",
    link: "Selling a parent's home after a move to assisted living",
  },
];

export default function AboutPage() {
  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}/about`,
    name: title,
    mainEntity: personSchema,
  };

  return (
    <main>
      <section className="page-section">
        <div className="container max-w-3xl">
          <span className="pill">About</span>
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-6">
            <Image
              src="/images/noah-windham-headshot.jpg"
              alt="Noah Windham, San Diego real estate agent"
              width={160}
              height={160}
              priority
              className="rounded-2xl object-cover w-32 h-32 sm:w-40 sm:h-40"
            />
            <div>
              <h1 className="text-4xl md:text-5xl leading-tight brand-serif">Noah Windham</h1>
              <p className="mt-2 text-neutral-600">
                Real estate agent · {site.dreAgent} · {site.dreBroker}
              </p>
            </div>
          </div>

          <div className="mt-6 max-w-prose rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Short answer
            </div>
            <p className="mt-1 text-neutral-800">
              I&apos;m a licensed California real estate agent with Black Label Realty, serving all
              of San Diego County. I focus on home sales that need extra care: homes held in a
              living trust, probate and inherited homes, homes in 55+ communities, sales during a
              divorce, and homes sold by family who live out of the area. Full-service listings
              start at 1%. I run {site.brand} and write every guide on this site.
            </p>
          </div>

          <h2 className="mt-10 text-2xl brand-serif">What I work on</h2>
          <div className="mt-4 grid gap-4">
            {focus.map((f) => (
              <div key={f.h} className="rounded-xl border border-neutral-200 bg-white p-5">
                <h3 className="font-medium">{f.h}</h3>
                <p className="mt-2 text-neutral-600">{f.p}</p>
                <Link href={f.href} className="mt-2 inline-block text-sm underline">
                  {f.link}
                </Link>
              </div>
            ))}
          </div>

          <h2 className="mt-10 text-2xl brand-serif">How I work</h2>
          <p className="mt-3 text-neutral-600 max-w-prose">
            You stay the decision-maker. I coordinate with your estate attorney, CPA or
            professional fiduciary so the sale matches your authority and timeline, and I keep
            out-of-area family updated on every step. Listing plans start at 1% and are
            explained on the <Link href="/listing-fees" className="underline">listing fees</Link> page.
          </p>

          <h2 className="mt-10 text-2xl brand-serif">License and contact</h2>
          <ul className="mt-3 space-y-1 text-neutral-600">
            <li>California DRE salesperson license #02227646</li>
            <li>Brokerage: Black Label Realty, CA DRE #02254507</li>
            <li>Office: {site.brokerAddress}</li>
            <li>
              Phone: <a className="underline" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
            <li>
              Email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.profiles.map((p) => (
              <li key={p.url}>
                {p.label}:{" "}
                <a className="underline" href={p.url} rel="me noopener" target="_blank">
                  {p.url.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-neutral-500">
            You can verify my license on the California DRE public license lookup.
          </p>

          <div className="mt-10">
            <Link href="/contact" className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition">
              Talk with Noah
            </Link>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }}
        />
      </section>
    </main>
  );
}

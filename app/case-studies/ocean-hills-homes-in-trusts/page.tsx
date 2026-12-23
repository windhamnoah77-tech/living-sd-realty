import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "../../lib/caseStudies";
import { businessRef, personRef } from "../../lib/schema";
import { site } from "../../lib/site";

const slug = "ocean-hills-homes-in-trusts";
const study = caseStudies.find((c) => c.slug === slug)!;
const path = `/case-studies/${slug}`;

const title = "How Many Ocean Hills Homes Are Held in a Trust?";
const description =
  "County records name a trust on 81% of homes in Ocean Hills Country Club, Oceanside, against 47% countywide. What that means when it's time to sell.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description },
};

/**
 * Counted December 23, 2026 from San Diego County's public parcel layer:
 * houses and condos with living area on record, where any owner name contains
 * the word "TRUST". Ocean Hills is recorded as "Leisure Village Oceanside".
 */
const counts = [
  { place: "Ocean Hills Country Club", inTrust: 1324, homes: 1631 },
  { place: "San Diego County", inTrust: 273217, homes: 583814 },
  { place: "City of Oceanside", inTrust: 17960, homes: 40405 },
].map((c) => ({ ...c, percent: Math.round((c.inTrust / c.homes) * 100) }));

const takeaways = [
  {
    h: "The Seller Is Often a Trustee.",
    p: "While the owners are living, they are usually their own trustees and sign for the sale themselves. After a death or a loss of capacity, the successor trustee named in the trust takes over.",
  },
  {
    h: "Paperwork Comes Before the Sign.",
    p: "Title and escrow will ask for proof that the trustee can sell, usually a certification of trust. Having it ready before the home is listed keeps it from holding up a sale later.",
  },
  {
    h: "Family May Be Far Away.",
    p: "For 150 of the 1,324 trust-held homes, the owner's mailing address is outside the Ocean Hills ZIP code. Someone local has to handle access, clean-out and repairs.",
  },
];

const faqs = [
  {
    q: "Does a home in a trust have to go through probate to be sold?",
    a: "Usually not. If the home was properly placed in a living trust, the trustee can typically sell it without probate court. An estate attorney can confirm that the trust and the deed match.",
  },
  {
    q: "Who signs when a trust sells a home in Ocean Hills?",
    a: "The trustee signs. If the original owners have died or can no longer act, that is the successor trustee named in the trust. When there is more than one trustee, all of them usually have to sign unless the trust says otherwise.",
  },
  {
    q: "Do the heirs have to be told before the sale?",
    a: "After the person who made the trust dies, California generally requires the trustee to send a written notice to the beneficiaries and heirs within 60 days (Probate Code 16061.7). Ask your attorney how that notice should fit with your sale date.",
  },
  {
    q: "How can I tell if a parent's home is in a trust?",
    a: "Look at the owner's name on the most recent recorded deed or the property tax bill. If the home is in a trust, the trust or the trustee is usually named there. A title company can also look it up.",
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

export default function OceanHillsTrustsCaseStudyPage() {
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
              Homes held in a trust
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
                    {c.inTrust.toLocaleString("en-US")} of {c.homes.toLocaleString("en-US")} homes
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
            <h2 className="brand-serif text-3xl">What It Means When You Sell.</h2>
            <p className="mt-3 text-neutral-600">
              In a community where four out of five homes are in a trust, a trust sale is the
              normal kind of sale. It mostly changes who signs and what has to be ready first.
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
          <h2 className="brand-serif text-3xl">Common Questions About Ocean Hills Trust Sales.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="brand-serif text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link className="underline" href="/55-plus-communities/ocean-hills-country-club-oceanside">
              Selling in Ocean Hills Country Club
            </Link>
            <Link className="underline" href="/insights/how-to-sell-a-house-in-a-trust-san-diego">
              How to Sell a House in a Trust in San Diego
            </Link>
            <Link className="underline" href="/checklists">
              Free Trustee Checklist
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container">
          <div className="card p-8 md:p-10 bg-neutral-900 text-white">
            <h2 className="brand-serif text-3xl">Is Your Ocean Hills Home in a Trust?</h2>
            <p className="mt-3 text-neutral-200 max-w-prose">
              Send me the address and who is handling the sale. I&apos;ll reply with a price range,
              recent Ocean Hills sales and a list of what to have ready.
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
              I used San Diego County&apos;s public parcel records on December 23, 2026, and
              counted houses and condos where an owner name includes the word &ldquo;trust.&rdquo;
              Some trusts are recorded under the trustee&apos;s name only, so the true share may be
              a little higher. County records list Ocean Hills under the tract name Leisure
              Village Oceanside. These are ownership records, not homes I sold, and I&apos;m not
              affiliated with the Ocean Hills homeowners association. I&apos;m a real estate agent,
              not an attorney.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

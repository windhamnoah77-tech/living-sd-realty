import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "../lib/caseStudies";
import { site } from "../lib/site";

const title = "San Diego Home Sale Case Studies";
const description =
  "Case studies from home sales handled by San Diego agent Noah Windham, including a College Area house with two permitted ADUs, time on market and a trust sale.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: { title, description, url: "/case-studies", type: "website" },
  twitter: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: `${site.url}/case-studies`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: caseStudies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${site.url}/case-studies/${c.slug}`,
    })),
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-section pt-3 md:pt-5">
        <div className="container">
          <span className="pill">Case studies · San Diego County</span>
          <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">
            San Diego Home Sale Case Studies.
          </h1>
          <p className="mt-4 text-neutral-600">
            How past sales came together, and what buyers and sellers can take from them.
          </p>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container grid md:grid-cols-2 gap-6">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="card p-7 hover:border-black transition"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{c.label}</div>
              <h2 className="mt-3 brand-serif text-2xl">{c.title}</h2>
              <p className="mt-3 text-sm text-neutral-600">{c.excerpt}</p>
              <span className="mt-5 inline-block text-sm underline">Read the Case Study</span>
            </Link>
          ))}

          <div className="card p-7 bg-neutral-900 text-white md:col-span-2">
            <h2 className="brand-serif text-2xl">What Would Your Home Sell For?</h2>
            <p className="mt-3 text-sm text-neutral-200">
              Send the address and I&apos;ll reply with a price range, recent sales nearby and how
              long those homes took to sell.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex px-5 py-3 rounded-2xl border border-gold bg-gold text-sm text-black hover:bg-gold-dark hover:border-gold-dark transition"
            >
              Get My Home&apos;s Value
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import ChecklistOffer from "../components/ChecklistOffer";
import { checklists } from "../lib/checklists";

const title = "Free Home Sale Checklists for Trustees, 55+ Sellers, Families and Divorcing Owners";
const description =
  "Free printable checklists for San Diego sellers: trust and probate sales, 55+ communities, a parent's home and divorce sales. Steps in order, with sources.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Living San Diego Realty` },
  description,
  alternates: { canonical: "/checklists" },
  openGraph: { title, description, url: "/checklists", type: "website" },
  twitter: { title, description },
};

export default function ChecklistsPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container">
          <span className="pill">Free checklists · San Diego County</span>
          <h1 className="mt-6 brand-serif text-4xl md:text-5xl max-w-3xl">
            The steps in order, in a checklist you can print.
          </h1>
          <p className="mt-4 text-neutral-600 max-w-prose">
            Selling a home for a trust, in a 55+ community, for a parent or during a divorce comes with steps most
            people have never done before. Each checklist walks through them in order and lists
            the sources behind the legal and tax points, so you can check them with your attorney
            and CPA.
          </p>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {checklists.map((c) => (
              <div key={c.id} className="card p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{c.short}</div>
                <div className="mt-2 brand-serif text-lg">{c.title}</div>
                <p className="mt-2 text-sm text-neutral-600">{c.blurb}</p>
              </div>
            ))}
          </div>

          <ChecklistOffer className="mt-10" heading="Choose your checklist" />

          <p className="mt-8 text-sm text-neutral-600">
            Want someone to handle the list for you? See{" "}
            <Link className="underline" href="/listing-fees">listing plans starting at 1%</Link> or{" "}
            <Link className="underline" href="/contact">talk through your situation</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}

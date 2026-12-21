import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "San Diego County Realtor | Sell a Home Anywhere in the County | Noah Windham",
  description:
    "San Diego County realtor Noah Windham lists and sells homes from Chula Vista to Oceanside and El Cajon to Carlsbad, with a focus on trust, probate, 55+ and divorce sales. Listings from 1%.",
  alternates: { canonical: "/service-areas/san-diego" },
};

const regions = [
  { name: "Central San Diego", places: ["North Park", "Mission Hills", "Point Loma", "Clairemont", "University City", "Pacific Beach", "La Jolla", "Mission Valley"] },
  { name: "South Bay", places: ["Chula Vista", "National City", "Bonita", "Imperial Beach"] },
  { name: "East County", places: ["La Mesa", "El Cajon", "Santee", "Lakeside", "Spring Valley", "Ramona"] },
  { name: "North County Inland", places: ["Escondido", "San Marcos", "Vista", "Poway", "Rancho Bernardo", "Valley Center"] },
  { name: "North County Coastal", places: ["Oceanside", "Carlsbad", "Encinitas", "Solana Beach", "Del Mar"] },
];

export default function SanDiegoAreas() {
  return (
    <main>
      <section className="page-section">
        <div className="container">
          <span className="pill">San Diego County · Sellers · Trust, Probate & 55+</span>

          <h1 className="mt-5 text-4xl md:text-5xl leading-tight brand-serif">
            San Diego County Realtor: Selling Homes From Chula Vista to Oceanside
          </h1>

          <p className="mt-4 text-neutral-600 max-w-prose">
            I list and sell homes in every part of San Diego County, from the city&apos;s
            neighborhoods to the South Bay, East County and North County. My focus is the sales
            that need extra care: homes held in a trust, probate and inherited homes, 55+
            communities and divorce sales. Every seller gets a written price range from recent
            comparable sales, one clear plan, and full-service listings from 1%.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition" href="/contact">
              Get my price range
            </Link>
            <Link className="px-5 py-3 rounded-2xl border border-neutral-300 text-neutral-800 hover:border-black transition" href="/sell-my-house-san-diego">
              How I sell your house
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="container grid md:grid-cols-2 gap-6">
          <div className="card p-7">
            <h2 className="brand-serif text-2xl">Where I sell homes</h2>
            <p className="mt-3 text-sm text-neutral-600">
              All of San Diego County. These are the areas sellers most often call about.
            </p>
            <div className="mt-5 space-y-4 text-sm text-neutral-700">
              {regions.map((r) => (
                <div key={r.name}>
                  <h3 className="font-medium text-neutral-900">{r.name}</h3>
                  <p className="mt-1">{r.places.join(" · ")}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link className="underline" href="/probate-realtor-san-diego">Probate sales</Link>
              <Link className="underline" href="/trust-estate">Trust sales</Link>
              <Link className="underline" href="/55-plus-communities">55+ communities</Link>
              <Link className="underline" href="/insights/selling-a-house-during-divorce-san-diego">Divorce sales</Link>
            </div>
          </div>

          <div className="card p-7 bg-neutral-50">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              What to send first
            </div>
            <h2 className="mt-3 brand-serif text-2xl">Facts Over Stories.</h2>
            <ul className="mt-5 space-y-2 text-sm text-neutral-700">
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-neutral-900 shrink-0" />
                <span>Address (or neighborhood if early stage)</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-neutral-900 shrink-0" />
                <span>Occupancy: vacant / tenant / family</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-neutral-900 shrink-0" />
                <span>Timeline + any known issues (repairs, access, title, hoarding)</span>
              </li>
            </ul>

            <div className="mt-6">
              <Link className="underline text-sm" href="/contact">
                Contact Me →
              </Link>
            </div>
          </div>
        </div>

        <div className="container mt-6">
          <Link className="underline text-sm" href="/service-areas">
            ← Back to Service Areas
          </Link>
        </div>
      </section>
    </main>
  );
}

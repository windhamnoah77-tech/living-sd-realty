import Link from "next/link";

/**
 * Case study: Noah's two MLS listings, both listed September 17, 2025.
 * Days run from listing to pending. If a listing is added, update the
 * numbers and every sentence below that describes them.
 */
const daysToPending = [8, 17];
const averageDays = daysToPending.reduce((sum, d) => sum + d, 0) / daysToPending.length;

/** Greater San Diego Association of REALTORS, detached homes, September 2025. */
const COUNTY_AVERAGE_DAYS = 41;

const bars = [
  { label: "My listings", days: averageDays, color: "bg-gold" },
  { label: "County average", days: COUNTY_AVERAGE_DAYS, color: "bg-neutral-400" },
];

export default function DaysOnMarketCaseStudy() {
  return (
    <div
      id="case-study"
      className="card scroll-mt-28 p-7 md:p-9 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white"
    >
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-300">
            Case study · Time on market
          </div>
          <h3 className="mt-3 brand-serif text-2xl md:text-3xl leading-tight">
            Two Homes Listed the Same Day. Both Pending Within 17 Days.
          </h3>
          <p className="mt-3 text-sm text-neutral-200">
            On September 17, 2025, I put two San Diego homes on the market. One was pending in
            8 days and the other in 17. Both sales closed before the end of October.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex px-5 py-3 rounded-2xl border border-gold bg-gold text-sm text-black hover:bg-gold-dark hover:border-gold-dark transition"
          >
            Get My Home&apos;s Value
          </Link>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-300">
            My average time on market
          </div>
          <div className="mt-2 brand-serif text-6xl">
            {averageDays} <span className="text-3xl">days</span>
          </div>
          <div className="mt-6 space-y-4">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-sm text-neutral-200">
                  <span>{b.label}</span>
                  <span>{b.days} days</span>
                </div>
                <div className="mt-1 h-3 rounded-full bg-white/10">
                  <div
                    className={`h-3 rounded-full ${b.color}`}
                    style={{ width: `${(b.days / COUNTY_AVERAGE_DAYS) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-7 text-xs text-neutral-400">
        Days from listing to pending. My figure is the average of these two listings, made through
        R.B. Haley, Inc., my brokerage at the time. County figure: detached homes, September 2025,
        Greater San Diego Association of REALTORS®. Past results do not guarantee how quickly
        another home will sell.
      </p>
    </div>
  );
}

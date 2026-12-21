import { averageDaysToPending, COUNTY_AVERAGE_DAYS } from "../lib/caseStudies";

const bars = [
  { label: "My listings", days: averageDaysToPending, color: "bg-gold" },
  { label: "County average", days: COUNTY_AVERAGE_DAYS, color: "bg-neutral-400" },
];

/** Average days to pending next to the county average. Sits on a dark card. */
export default function TimeOnMarketStat() {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-neutral-300">
        My average time on market
      </div>
      <div className="mt-2 brand-serif text-6xl">
        {averageDaysToPending} <span className="text-3xl">days</span>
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
  );
}

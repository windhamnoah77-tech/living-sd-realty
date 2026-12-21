/**
 * Case studies listed on /case-studies, each with its own page folder. The
 * homepage teaser shows the first one next to the time-on-market numbers.
 */
export const caseStudies = [
  {
    slug: "how-fast-homes-sell-san-diego",
    label: "Time on market",
    title: "Two Homes Listed the Same Day. Both Pending Within 17 Days.",
    excerpt:
      "Two San Diego homes went on the market on September 17, 2025. One was pending in 8 days and the other in 17, an average of 12.5 days.",
    published: "2026-12-21",
  },
  {
    slug: "trust-sale-multiple-heirs",
    label: "Trust sale",
    title: "Multiple Heirs, Deferred Maintenance, Clean Close.",
    excerpt:
      "A home held in a trust, several heirs and a list of overdue repairs. We settled the prep and pricing first, then kept the marketing and offers organized through closing.",
    published: "2026-12-21",
  },
];

/**
 * Noah's two MLS listings, both listed September 17, 2025. Days run from
 * listing to pending. If a listing is added, update these numbers and the
 * copy that describes them.
 */
const daysToPending = [8, 17];
export const averageDaysToPending =
  daysToPending.reduce((sum, d) => sum + d, 0) / daysToPending.length;

/** Greater San Diego Association of REALTORS, detached homes, September 2025. */
export const COUNTY_AVERAGE_DAYS = 41;

export const timeOnMarketNote =
  "Days from listing to pending. My figure is the average of these two listings, made through R.B. Haley, Inc., my brokerage at the time. County figure: detached homes, September 2025, Greater San Diego Association of REALTORS®. Past results do not guarantee how quickly another home will sell.";

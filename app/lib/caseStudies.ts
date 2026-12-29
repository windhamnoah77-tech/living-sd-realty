/**
 * Case studies listed on /case-studies, each with its own page folder.
 */
export const caseStudies = [
  {
    slug: "college-area-house-two-adus",
    label: "College Area (SDSU)",
    title: "One $865,000 College Area House. Room for Two ADUs.",
    excerpt:
      "I sold this house near SDSU on what could be added to it. In about a year, the buyer added a room, turned the detached garage into a one-bedroom ADU and got a second, three-bedroom ADU permitted and into inspections.",
    published: "2027-01-04",
  },
  {
    slug: "how-fast-homes-sell-san-diego",
    label: "Time on market",
    title: "My Listings Averaged 12.5 Days on Market. The County Averaged 41.",
    excerpt:
      "The San Diego homes I listed in September 2025 went pending in an average of 12.5 days. Houses across San Diego County averaged 41 days that month.",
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
  "Days from listing to pending. My figure is the average for the homes I listed in September 2025 through R.B. Haley, Inc., my brokerage at the time. County figure: detached homes, September 2025, Greater San Diego Association of REALTORS®. Past results do not guarantee how quickly another home will sell.";

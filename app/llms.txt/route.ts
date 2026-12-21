import { posts } from "../insights/_posts";
import { caseStudies } from "../lib/caseStudies";
import { communityPages } from "../lib/communities";
import { site } from "../lib/site";

// llms.txt: a plain-text map of the site for AI assistants (https://llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const guide = (p: (typeof posts)[number]) =>
    `- [${p.shortTitle || p.title}](${u}/insights/${p.slug}): ${p.excerpt}`;
  const byCat = (c: string) => posts.filter((p) => p.category === c).map(guide);

  const lines = [
    `# ${site.brand}`,
    "",
    `> ${site.brand} is the real estate practice of ${site.name} (${site.dreAgent}), with ${site.dreBroker}. Noah helps trustees, executors, heirs, 55+ homeowners, divorcing couples and out-of-area families sell homes across all of San Diego County, with full-service listings starting at 1%.`,
    "",
    `Contact: ${site.phoneDisplay} · ${site.email} · ${site.brokerAddress}`,
    "",
    "## Core pages",
    `- [About Noah Windham](${u}/about): Who Noah is, license numbers, and what he focuses on.`,
    `- [Sell my house in San Diego](${u}/sell-my-house-san-diego): How Noah lists and sells homes anywhere in San Diego County, steps, costs and FAQs.`,
    `- [San Diego probate realtor](${u}/probate-realtor-san-diego): How Noah sells probate and inherited homes across San Diego County, with or without court confirmation.`,
    `- [Trust and estate sales](${u}/trust-estate): How Noah handles trust, probate and estate home sales for trustees and executors.`,
    `- [55+ communities](${u}/55-plus-communities): Guides to San Diego County 55+ communities and selling a home in one.`,
    `- [Listing fees](${u}/listing-fees): Listing plans from 1% to 3% and what each includes.`,
    `- [Free checklists](${u}/checklists): Printable checklists for trustees, executors, 55+ sellers and divorce sales.`,
    `- [Process](${u}/process): Step-by-step process from first call to closing.`,
    `- [Contact](${u}/contact): Request a price range or a call.`,
    "",
    "## Case studies",
    ...caseStudies.map((c) => `- [${c.title}](${u}/case-studies/${c.slug}): ${c.excerpt}`),
    "",
    "## 55+ community guides",
    ...communityPages.map((c) => `- [${c.name}](${u}/55-plus-communities/${c.slug})`),
    "",
    "## Trust, probate and estate guides",
    ...byCat("Trust & Estate"),
    "",
    "## Buyer, investor and market guides",
    ...posts.filter((p) => p.category !== "Trust & Estate").map(guide),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

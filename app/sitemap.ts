import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { caseStudies } from "./lib/caseStudies";
import { communityPages } from "./lib/communities";

// No trailing slash
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://livingsandiegorealty.com";

const POSTS_DIR = path.join(process.cwd(), "content/insights");

type PostFrontmatter = {
  slug?: string;
  date?: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD
};

function getInsightRoutes(): MetadataRoute.Sitemap {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  return files.map((file) => {
    const slugFromFile = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data } = matter(raw);
    const fm = data as PostFrontmatter;

    const slug = fm.slug ?? slugFromFile;

    // Use updated > date > today
    const last =
      fm.updated ?? fm.date ?? new Date().toISOString().slice(0, 10);

    return {
      url: `${SITE_URL}/insights/${slug}`,
      lastModified: new Date(last),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Put ALL of your important app routes here
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },

    { url: `${SITE_URL}/sell-my-house-san-diego`, lastModified: new Date("2026-12-21"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/probate-realtor-san-diego`, lastModified: new Date("2026-12-21"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/trust-estate`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/listing-fees`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/55-plus-communities`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...communityPages.map((c) => ({
      url: `${SITE_URL}/55-plus-communities/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/investors`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },

    { url: `${SITE_URL}/process`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/service-areas`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/service-areas/san-diego`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },

    { url: `${SITE_URL}/case-studies`, lastModified: new Date(caseStudies[0].published), changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/case-studies/${c.slug}`,
      lastModified: new Date(c.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/insights`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/checklists`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },

    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];

  const insightRoutes = getInsightRoutes();

  // Optional: de-dupe just in case
  const seen = new Set<string>();
  const combined = [...staticRoutes, ...insightRoutes].filter((r) => {
    if (seen.has(r.url)) return false;
    seen.add(r.url);
    return true;
  });

  return combined;
}

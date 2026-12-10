import type { MetadataRoute } from "next";

// AI answer engines and the search indexes behind them. Named explicitly so
// it is clear they are welcome to read and cite the site.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: aiCrawlers, allow: "/", disallow: "/api/" },
    ],
    sitemap: "https://livingsandiegorealty.com/sitemap.xml",
    host: "https://livingsandiegorealty.com",
  };
}

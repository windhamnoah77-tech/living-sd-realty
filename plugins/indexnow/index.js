/* eslint-disable @typescript-eslint/no-require-imports -- Netlify build plugins load as CommonJS */
// Pings IndexNow (Bing, Yandex, Seznam, Naver and others) after a production
// deploy is live, so new and updated guides get crawled within hours instead
// of waiting for the next sitemap read. Google does not use IndexNow.
//
// It never fails the build: every error is logged and swallowed.
const fs = require("fs");
const path = require("path");

const SITE_URL = "https://livingsandiegorealty.com";
const KEY = "0f130e323e357632440e158052a97d59"; // must match public/0f130e323e357632440e158052a97d59.txt
const RECENT_DAYS = 14;
const CORE_PATHS = [
  "/",
  "/insights",
  "/about",
  "/case-studies",
  "/case-studies/ocean-hills-homes-in-trusts",
  "/case-studies/how-fast-homes-sell-san-diego",
  "/case-studies/trust-sale-multiple-heirs",
];

function recentInsightUrls(postsDir) {
  if (!fs.existsSync(postsDir)) return [];
  const cutoff = Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000;
  const urls = [];
  for (const file of fs.readdirSync(postsDir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
    const pick = (field) => {
      const m = raw.match(new RegExp("^" + field + ':\\s*"?(\\d{4}-\\d{2}-\\d{2})', "m"));
      return m ? Date.parse(m[1]) : NaN;
    };
    const last = Math.max(pick("updated") || 0, pick("date") || 0);
    if (!last || last < cutoff) continue;
    const slugMatch = raw.match(/^slug:\s*"?([^"\n]+)"?/m);
    const slug = slugMatch ? slugMatch[1].trim() : file.replace(/\.mdx?$/, "");
    urls.push(SITE_URL + "/insights/" + slug);
  }
  return urls;
}

module.exports = {
  async onSuccess() {
    if (process.env.CONTEXT !== "production") {
      console.log("[indexnow] Skipped: not a production deploy.");
      return;
    }
    try {
      const postsDir = path.join(process.cwd(), "content/insights");
      const urlList = [
        ...CORE_PATHS.map((p) => SITE_URL + (p === "/" ? "/" : p)),
        ...recentInsightUrls(postsDir),
      ];
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: new URL(SITE_URL).host,
          key: KEY,
          keyLocation: SITE_URL + "/" + KEY + ".txt",
          urlList,
        }),
        signal: AbortSignal.timeout(15000),
      });
      console.log("[indexnow] HTTP " + res.status + " for " + urlList.length + " URLs:\n" + urlList.join("\n"));
    } catch (err) {
      console.log("[indexnow] Ping failed (deploy is unaffected): " + (err && err.message));
    }
  },
};

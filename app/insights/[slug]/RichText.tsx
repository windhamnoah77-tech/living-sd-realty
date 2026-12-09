import Link from "next/link";
import type { ReactNode } from "react";
import { posts } from "../_posts";
import { communityPages } from "../../lib/communities";

/**
 * Turns site paths written in post text into clickable links.
 *
 * Posts are plain-text frontmatter, so internal links are written as paths
 * ("See /insights/<slug>", "send a message at /contact") or, in some older
 * posts, as markdown links ("[Title](/insights/<slug>)"). This renders both
 * as links, plus the phone number as a tap-to-call link.
 *
 * Only paths that exist on the site become links; anything else stays as
 * plain text so readers never land on a 404.
 */

const STATIC_ROUTES = [
  "/insights",
  "/contact",
  "/listing-fees",
  "/checklists",
  "/55-plus-communities",
  "/trust-estate",
  "/investors",
  "/process",
  "/service-areas",
  "/service-areas/san-diego",
  "/service-areas/los-angeles",
  "/service-areas/bay-area",
];

const SITE_ROUTES = new Set<string>([
  ...STATIC_ROUTES,
  ...posts.map((p) => `/insights/${p.slug}`),
  ...communityPages.map((c) => `/55-plus-communities/${c.slug}`),
]);

export function isSiteRoute(path: string) {
  return SITE_ROUTES.has(path.replace(/\/+$/, ""));
}

const PHONE_TEXT = "(707) 305-6499";
const PHONE_HREF = "tel:+17073056499";

// 1: markdown link text, 2: markdown link path,
// 3: character before a bare path (start, space or "("), 4: bare path,
// 5: phone number
const TOKEN =
  /\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)|(^|[\s(])(\/[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*)|(\(707\) 305-6499)/g;

const linkClass =
  "underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 text-neutral-900";

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const m of text.matchAll(new RegExp(TOKEN))) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));

    const [whole, mdText, mdPath, before, barePath, phone] = m;

    if (mdText !== undefined && mdPath !== undefined) {
      out.push(
        isSiteRoute(mdPath) ? (
          <Link key={key++} href={mdPath} className={linkClass}>
            {mdText}
          </Link>
        ) : (
          mdText
        )
      );
    } else if (barePath !== undefined) {
      if (before) out.push(before);
      out.push(
        isSiteRoute(barePath) ? (
          <Link key={key++} href={barePath} className={linkClass}>
            {barePath}
          </Link>
        ) : (
          barePath
        )
      );
    } else if (phone !== undefined) {
      out.push(
        <a key={key++} href={PHONE_HREF} className={linkClass}>
          {PHONE_TEXT}
        </a>
      );
    } else {
      out.push(whole);
    }

    last = start + whole.length;
  }

  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Reference lists (Sources) stay as plain text. */
export function isReferenceSection(heading: string) {
  return /^(sources|references)$/i.test(heading.trim());
}

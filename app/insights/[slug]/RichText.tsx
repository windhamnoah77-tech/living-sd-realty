import Link from "next/link";
import type { ReactNode } from "react";
import { posts } from "../_posts";
import { communityPages } from "../../lib/communities";

/**
 * Turns site paths written in post text into clickable links with readable
 * link text.
 *
 * Posts are plain-text frontmatter, so internal links are written as paths
 * ("See /insights/<slug>", "send a message through /contact") or, in some
 * older posts, as markdown links ("[Title](/insights/<slug>)"). This renders
 * them as links:
 * - /insights/<slug> shows the post's short title (shortTitle in the post's
 *   frontmatter, or the title up to its first ":" or "?").
 * - Other site pages show a readable name ("my contact page", etc.).
 * - A bullet that is just "Label: /path" links the label itself.
 * - Markdown links keep their own text.
 * The phone number becomes a tap-to-call link.
 *
 * Only paths that exist on the site become links; anything else stays as
 * plain text so readers never land on a 404.
 */

const PAGE_LABELS: Record<string, string> = {
  "/insights": "all guides",
  "/contact": "my contact page",
  "/listing-fees": "my listing fees page",
  "/checklists": "my checklists page",
  "/55-plus-communities": "San Diego 55+ communities",
  "/trust-estate": "trust and estate sales",
  "/probate-realtor-san-diego": "how I handle probate sales",
  "/sell-my-house-san-diego": "how I sell homes in San Diego",
  "/about": "about Noah",
  "/investors": "investor services",
  "/process": "my process",
  "/service-areas": "service areas",
  "/service-areas/san-diego": "San Diego service area",
  "/service-areas/los-angeles": "Los Angeles service area",
  "/service-areas/bay-area": "Bay Area service area",
};

export function shortTitle(title: string) {
  const m = title.match(/^(.+?)(: |\? )/);
  if (!m) return title;
  return m[2] === "? " ? `${m[1]}?` : m[1];
}

const ROUTE_LABELS = new Map<string, string>([
  ...Object.entries(PAGE_LABELS),
  ...posts.map((p): [string, string] => [
    `/insights/${p.slug}`,
    p.shortTitle || shortTitle(p.title),
  ]),
  ...communityPages.map((c): [string, string] => [
    `/55-plus-communities/${c.slug}`,
    `the ${c.name} page`,
  ]),
]);

function normalize(path: string) {
  return path.replace(/\/+$/, "");
}

export function isSiteRoute(path: string) {
  return ROUTE_LABELS.has(normalize(path));
}

function labelFor(path: string) {
  return ROUTE_LABELS.get(normalize(path)) ?? path;
}

const PHONE_TEXT = "(707) 305-6499";
const PHONE_HREF = "tel:+17073056499";

// 1: markdown link text, 2: markdown link path,
// 3: character before a bare path (start, space or "("), 4: bare path,
// 5: phone number
const TOKEN =
  /\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)|(^|[\s(])(\/[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*)|(\(707\) 305-6499)/g;

// A whole bullet like "Request a probate sale plan: /contact"
const LABEL_THEN_PATH = /^([^:.]{3,80}):\s*(\/[a-z0-9][a-z0-9\-/]*)\.?$/;

const linkClass =
  "underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 text-neutral-900";

export function RichText({ text }: { text: string }) {
  const labelled = text.match(LABEL_THEN_PATH);
  if (labelled && isSiteRoute(labelled[2])) {
    return (
      <Link href={labelled[2]} className={linkClass}>
        {labelled[1]}
      </Link>
    );
  }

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
            {labelFor(barePath)}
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

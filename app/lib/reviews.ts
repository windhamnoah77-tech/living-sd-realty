/**
 * Real client reviews shown on the site. Add only reviews a client actually
 * wrote (Google, Zillow, Homes.com or a signed testimonial) and keep the
 * wording exactly as written. The Reviews section stays hidden while this
 * list is empty.
 */
export type Review = {
  quote: string;
  name: string; // as the client agreed to be named, e.g. "Maria G., trustee"
  context?: string; // e.g. "Trust sale, Escondido"
  source: string; // e.g. "Google review"
  url?: string; // link to the review if public
};

export const reviews: Review[] = [];

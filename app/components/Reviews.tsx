import { reviews } from "../lib/reviews";

/** Client reviews. Renders nothing until app/lib/reviews.ts has entries. */
export default function Reviews({ heading = "What clients say" }: { heading?: string }) {
  if (!reviews.length) return null;
  return (
    <section className="page-section">
      <div className="container">
        <h2 className="text-2xl md:text-3xl brand-serif">{heading}</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((r) => (
            <figure key={r.quote} className="card p-6">
              <blockquote className="text-neutral-800">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm text-neutral-600">
                {r.name}
                {r.context ? ` · ${r.context}` : ""}
                {" · "}
                {r.url ? (
                  <a className="underline" href={r.url} target="_blank" rel="noopener">
                    {r.source}
                  </a>
                ) : (
                  r.source
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

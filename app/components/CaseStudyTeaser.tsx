import Link from "next/link";
import { caseStudies, timeOnMarketNote } from "../lib/caseStudies";
import TimeOnMarketStat from "./TimeOnMarketStat";

const study = caseStudies[0];

export default function CaseStudyTeaser() {
  return (
    <div
      id="case-study"
      className="card scroll-mt-28 p-7 md:p-9 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white"
    >
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-300">
            Case study · {study.label}
          </div>
          <h3 className="mt-3 brand-serif text-2xl md:text-3xl leading-tight">{study.title}</h3>
          <p className="mt-3 text-sm text-neutral-200">{study.excerpt}</p>
          <Link
            href={`/case-studies/${study.slug}`}
            className="mt-6 inline-flex px-5 py-3 rounded-2xl border border-gold bg-gold text-sm text-black hover:bg-gold-dark hover:border-gold-dark transition"
          >
            Read the Case Study
          </Link>
        </div>
        <TimeOnMarketStat />
      </div>
      <p className="mt-7 text-xs text-neutral-400">{timeOnMarketNote}</p>
    </div>
  );
}

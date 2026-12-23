import Link from "next/link";
import TimeOnMarketStat from "./TimeOnMarketStat";
import { timeOnMarketNote } from "../lib/caseStudies";
import { site } from "../lib/site";

const DRE_LOOKUP = "https://www2.dre.ca.gov/PublicASP/pplinfo.asp?License_id=02227646";

/** Dark proof card: time on market vs county, license check, case studies. */
export default function ProofCard() {
  return (
    <div className="card p-6 md:p-8 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
      <TimeOnMarketStat />
      <ul className="mt-6 space-y-2 text-sm text-neutral-200">
        <li>
          Licensed: {site.dreAgent} ·{" "}
          <a className="underline" href={DRE_LOOKUP} target="_blank" rel="noopener">
            verify on the CA DRE site
          </a>
        </li>
        <li>Brokered by {site.dreBroker}</li>
        <li>
          <Link className="underline" href="/case-studies/how-fast-homes-sell-san-diego">
            Read the case study
          </Link>{" "}
          ·{" "}
          <Link className="underline" href="/case-studies">
            see all case studies
          </Link>
        </li>
      </ul>
      <p className="mt-6 text-xs text-neutral-400">{timeOnMarketNote}</p>
    </div>
  );
}

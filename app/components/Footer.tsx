import Link from "next/link";
import { site } from "../lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/listing-fees", label: "1% Listing" },
  { href: "/55-plus-communities", label: "55+ Communities" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
  { href: "/checklists", label: "Free Checklists" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About Noah" },
  { href: "/contact", label: "Contact" },
  { href: "/trust-estate", label: "Trust & Estate" },
  { href: "/sell-my-house-san-diego", label: "Sell My House" },
  { href: "/probate-realtor-san-diego", label: "Probate Realtor" },
  { href: "/investors", label: "Investors" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/60 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-serif text-lg">Living San Diego Realty</div>
          <div className="text-neutral-600 mt-2">
            Noah Windham · CA DRE #02227646
            <div>Black Label Realty · CA DRE #02254507</div>
            <div>2535 Camino del Rio S #325, San Diego, CA 92108</div>
          </div>
          <div className="text-neutral-600 mt-2">
            Serving all of San Diego County
          </div>
        </div>

        <div>
          <div className="font-medium">Site</div>
          <ul className="mt-2 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link className="hover:underline" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-medium">Legal</div>
          <ul className="mt-2 space-y-1 text-neutral-600">
            <li>Equal Housing Opportunity.</li>
            <li>Information deemed reliable but not guaranteed.</li>
            <li>Listing fees are negotiable and not set by law.</li>
            <li>© {new Date().getFullYear()} Noah Windham. All rights reserved.</li>
          </ul>
        </div>

        <div>
          <div className="font-medium">Contact</div>
          <div className="mt-2 space-y-1 text-neutral-600">
            <div>
              <a className="underline" href="mailto:noah@blacklabelrealty.com">
                noah@blacklabelrealty.com
              </a>
            </div>
            <div>
              <a className="underline" href="tel:+17073056499">
                (707) 305-6499
              </a>
            </div>
            <div>Based in San Diego County.</div>
            {site.profiles.map((p) => (
              <div key={p.url}>
                <a className="underline" href={p.url} rel="me noopener" target="_blank">
                  {p.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

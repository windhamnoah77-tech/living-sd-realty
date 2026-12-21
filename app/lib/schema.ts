import { site } from "./site";

/** Stable ids so every page's structured data points at the same entities. */
export const PERSON_ID = `${site.url}/about#noah-windham`;
export const BUSINESS_ID = `${site.url}/#business`;

const sameAs = site.profiles.map((p) => p.url);

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  jobTitle: "Real Estate Agent",
  description:
    "San Diego County real estate agent with Black Label Realty for home sales that need extra care: trust, probate and inherited homes, 55+ communities, divorce sales and out-of-area families. Full-service listings from 1%.",
  url: `${site.url}/about`,
  image: `${site.url}/images/noah-windham-headshot.jpg`,
  telephone: site.phoneTel,
  email: site.email,
  ...(sameAs.length ? { sameAs } : {}),
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: "California Real Estate Salesperson License",
    identifier: "02227646",
    recognizedBy: {
      "@type": "GovernmentOrganization",
      name: "California Department of Real Estate",
    },
  },
  worksFor: {
    "@type": "RealEstateAgent",
    "@id": BUSINESS_ID,
    name: site.brand,
  },
  memberOf: {
    "@type": "Organization",
    name: "Black Label Realty",
  },
  knowsAbout: [
    "Selling a house in a living trust",
    "California probate real estate sales",
    "55+ community home sales",
    "Downsizing and senior moves",
    "Inherited property",
    "Selling a house during a divorce",
    "Selling a home for out-of-area family",
  ],
  areaServed: "San Diego County, California",
};

/** Short reference used inside other schemas (BlogPosting author, etc.). */
export const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  url: `${site.url}/about`,
  image: `${site.url}/images/noah-windham-headshot.jpg`,
};

export const businessRef = {
  "@type": "RealEstateAgent",
  "@id": BUSINESS_ID,
  name: site.brand,
  url: site.url,
};

export { sameAs };

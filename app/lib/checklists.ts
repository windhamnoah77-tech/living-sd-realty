export const checklists = [
  {
    id: "trustee",
    title: "The Trustee & Executor Home Sale Checklist",
    short: "Trustees & Executors",
    blurb: "Authority, notices, date-of-death value, prep, disclosures and closing for trust and probate sales.",
    file: "/checklists/trustee-executor-home-sale-checklist.pdf",
  },
  {
    id: "55plus",
    title: "The 55+ Community Home Seller Checklist",
    short: "55+ Community Sellers",
    blurb: "Prop 19, HOA resale documents, pricing by floor plan, gated showings and the move.",
    file: "/checklists/55-plus-community-home-seller-checklist.pdf",
  },
  {
    id: "parent",
    title: "Selling a Parent's Home: The Family Checklist",
    short: "Families Selling a Parent's Home",
    blurb: "Who can sign, paying for care, taxes, the clean-out and selling from out of the area.",
    file: "/checklists/selling-a-parents-home-checklist.pdf",
  },
  {
    id: "divorce",
    title: "Selling a House During a Divorce: The Checklist",
    short: "Divorcing Owners",
    blurb: "Consent and court orders, one neutral value, buyout vs sale, written ground rules and splitting proceeds.",
    file: "/checklists/selling-a-house-during-divorce-checklist.pdf",
  },
] as const;

export type ChecklistId = (typeof checklists)[number]["id"];

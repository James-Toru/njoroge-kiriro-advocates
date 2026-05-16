export type PracticeArea = {
  number: string;
  title: string;
  tagline: string;
  bullets: string[];
};

export const practiceAreas: PracticeArea[] = [
  {
    number: "01",
    title: "Trademarks",
    tagline:
      "Build a brand the world recognises — and the registry protects.",
    bullets: [
      "KIPI applications, renewals & restorations",
      "Madrid Protocol designations",
      "Opposition, rectification & cancellation",
      "Watch services & portfolio audits",
    ],
  },
  {
    number: "02",
    title: "Patents & Utility Models",
    tagline: "Move ideas from invention to enforceable right.",
    bullets: [
      "Patent drafting & prosecution",
      "KIPI & ARIPO filings",
      "Freedom-to-operate opinions",
      "Utility model registration",
    ],
  },
  {
    number: "03",
    title: "Copyright & Creative Industries",
    tagline:
      "For artists, publishers, and platforms — clarity over their work.",
    bullets: [
      "KECOBO registration",
      "Music, film & publishing agreements",
      "Licensing & content syndication",
      "Author & catalogue management",
    ],
  },
  {
    number: "04",
    title: "IP Litigation & Anti-Counterfeiting",
    tagline: "When rights are tested, we move.",
    bullets: [
      "Civil enforcement & injunctions",
      "Anti-Counterfeit Agency (ACA) raids",
      "Customs recordals & border measures",
      "IP Tribunal & appellate matters",
    ],
  },
];

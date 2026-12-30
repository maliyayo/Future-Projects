export const site = {
  name: "Infinity Athletic Group",
  short: "IAG",
  url: "https://www.iathleticg.com",
  email: "shaheed@iathleticg.com",
  founder: "Shaheed Samuel",
  address: { city: "Miami", region: "FL", country: "US" },
  tagline: "On the field. Off the field. And beyond.",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };

export const nav: NavItem[] = [
  {
    label: "Four Pillars",
    href: "/#what-we-do",
    children: [
      { label: "Representation & Contracts", href: "/pillars/representation" },
      { label: "Brand & Content", href: "/pillars/brand" },
      { label: "Community & Legacy", href: "/pillars/community" },
      { label: "Concierge & Wealth", href: "/pillars/concierge" },
    ],
  },
  {
    label: "Our Approach",
    href: "/approach",
    children: [
      { label: "Mission", href: "/approach#mission" },
      { label: "Vision", href: "/approach#vision" },
      { label: "Philosophy", href: "/approach#philosophy" },
      { label: "Career Management", href: "/approach#career-management" },
      { label: "Post-Career Planning", href: "/approach#post-career-planning" },
    ],
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    children: [
      { label: "Brands & Sponsors", href: "/partnerships#brands" },
      { label: "Advisors & Professionals", href: "/partnerships#advisors" },
      { label: "Families & Prospects", href: "/partnerships#families" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Founder Story", href: "/about/founder" },
      { label: "Meet the Team", href: "/team" },
      { label: "The Roster", href: "/athletes" },
      { label: "About IAG", href: "/about" },
    ],
  },
];

export const inquiryTypes = [
  "Representation",
  "Endorsement / Sponsorship",
  "Appearance / Speaking",
  "Media / Interview",
  "Camp / Community Event",
  "Other",
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

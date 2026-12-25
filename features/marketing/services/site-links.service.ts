export const SITE_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
];

export const HELP_LINKS = [
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy notice" },
];

export const PUBLIC_PATHS = [
  "/",
  ...[...SITE_LINKS, ...HELP_LINKS].map(({ href }) => href),
];

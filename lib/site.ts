function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Provided by Vercel on every deployment.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Resonance",
  description:
    "Resonance Aura Pro II — studio-grade wireless headphones that dissolve distractions and awaken clarity.",
  url: resolveSiteUrl(),
  nav: [
    { label: "Home", href: "/" },
    { label: "Tech Specs", href: "/tech-specs" },
  ],
  cta: { label: "Compare", href: "/compare" },
  socials: [
    { label: "Discord", href: "https://discord.com" },
    { label: "X", href: "https://x.com" },
    { label: "Meta", href: "https://www.meta.com" },
  ],
} as const;

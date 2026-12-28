import type { SocialIconName } from "@/components/social-icons";

const author = {
  name: "Your Name",
  email: "you@example.com",
};

type FooterLink = { label: string; href: string; icon: SocialIconName };

// Everything site-wide is derived from this object: page titles, Open Graph tags,
// the RSS feed, sitemap, robots.txt, header, footer and the home page greeting.
export const site = {
  name: "My Blog",
  url: "https://example.com",
  title: "My Blog",
  description:
    "Essays, notes and half-formed thoughts on software and whatever else is on my mind.",
  author,
  locale: "en",
  nav: [
    { href: "/blog", label: "Blog" },
    { href: "/notes", label: "Notes" },
    { href: "/about", label: "About" },
  ],
  footer: {
    // Small text links above the icons.
    nav: [{ href: "/glossary", label: "Glossary" }],
    // Icon links, in this order. Icons are keyed in src/components/social-icons.tsx.
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle", icon: "linkedin" },
      { label: "X", href: "https://x.com/your-handle", icon: "x" },
      { label: "YouTube", href: "https://www.youtube.com/@your-channel", icon: "youtube" },
      { label: "GitHub", href: "https://github.com/your-handle", icon: "github" },
      { label: "Email", href: `mailto:${author.email}`, icon: "email" },
      { label: "RSS feed", href: "/feed.xml", icon: "rss" },
    ] satisfies readonly FooterLink[],
    // Shown after the copyright line; set to "" to drop it.
    tagline: "Crafted with care.",
  },
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

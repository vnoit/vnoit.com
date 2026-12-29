import type { SocialIconName } from "@/components/social-icons";

const author = {
  name: "Vinoth (Vnoit)",
  email: "vnoitkumar@gmail.com",
};

type FooterLink = { label: string; href: string; icon: SocialIconName };

// Everything site-wide is derived from this object: page titles, Open Graph tags,
// the RSS feed, sitemap, robots.txt, header, footer and the home page greeting.
export const site = {
  name: "Vnoit",
  url: "https://vnoit.com",
  title: "Vinoth (Vnoit)",
  description:
    "I’m a builder. AI agents write the code; I design the architecture, steer the models, and ship fast without compromising on quality, performance or security.",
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
      { label: "LinkedIn", href: "https://www.linkedin.com/in/vnoit", icon: "linkedin" },
      { label: "X", href: "https://x.com/vnoitkumar", icon: "x" },
      { label: "YouTube", href: "https://www.youtube.com/@Vnoit", icon: "youtube" },
      { label: "GitHub", href: "https://github.com/vnoit", icon: "github" },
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

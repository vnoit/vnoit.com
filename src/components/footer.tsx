import Link from "next/link";
import { SocialIcon } from "@/components/social-icons";
import { site } from "@/lib/site";

export function Footer() {
  const { nav, links } = site.footer;

  return (
    <footer className="mx-auto w-full max-w-2xl px-5 pb-10 pt-24 text-sm text-muted sm:pt-32">
      <div className="flex flex-col items-center gap-4">
        {nav.length > 0 ? (
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="underline decoration-muted decoration-dotted decoration-1 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
              >
                {label}
              </Link>
            ))}
          </nav>
        ) : null}
        {links.length > 0 ? (
          <ul className="flex flex-wrap justify-center gap-1" aria-label="Elsewhere">
            {links.map(({ label, href, icon }) => {
              const external = /^https?:\/\//.test(href);
              return (
                <li key={href}>
                  {/* Plain anchors: a <Link> would try to prefetch /feed.xml as a page. */}
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="block rounded-md p-2 transition-colors hover:text-fg focus-visible:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
                  >
                    <SocialIcon name={icon} className="h-5 w-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </footer>
  );
}

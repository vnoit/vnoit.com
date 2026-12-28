"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {site.nav.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`transition-colors hover:text-fg ${active ? "text-fg" : "text-muted"}`}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}

/** Same markup without the active state; used while the pathname is still unknown. */
export function NavLinksFallback() {
  return (
    <>
      {site.nav.map(({ href, label }) => (
        <Link key={href} href={href} className="text-muted transition-colors hover:text-fg">
          {label}
        </Link>
      ))}
    </>
  );
}

import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavLinksFallback } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="mx-auto w-full max-w-2xl px-5 pt-8 sm:pt-12">
      <nav className="flex items-center justify-between" aria-label="Main">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-tight transition-colors hover:text-muted"
        >
          {site.name}
        </Link>
        <div className="flex items-center gap-4 text-sm sm:gap-6">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

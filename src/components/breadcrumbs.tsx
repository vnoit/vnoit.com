import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/site";

export interface Crumb {
  /** Plain-text name; used for structured data and, unless `label` is given, as the visible text. */
  name: string;
  /** Omit on the last crumb, which stands for the current page. */
  href?: string;
  /** Richer visible rendering (e.g. a `<time>`); should read the same as `name`. */
  label?: ReactNode;
}

/**
 * Small trail above an article title (`Blog / Hello, world`). Renders a landmark
 * breadcrumb list and the matching `BreadcrumbList` structured data from the same items.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <nav aria-label="Breadcrumb" className="mb-2 text-sm text-muted">
        {/* Inline (not flex) so a long final crumb wraps like running text. */}
        <ol>
          {items.map((item, index) => {
            const current = index === items.length - 1 ? ("page" as const) : undefined;
            const label = item.label ?? item.name;
            return (
              <li key={index} className="inline">
                {index > 0 ? <span aria-hidden="true">{" / "}</span> : null}
                {item.href ? (
                  <Link href={item.href} aria-current={current} className="transition-colors hover:text-fg">
                    {label}
                  </Link>
                ) : (
                  <span aria-current={current}>{label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

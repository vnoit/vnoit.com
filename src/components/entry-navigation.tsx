import Link from "next/link";
import type { Entry } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function EntryNavigation({
  entries,
  current,
  indexPath,
  indexLabel,
}: {
  entries: Entry[];
  current: Entry;
  indexPath: string;
  indexLabel: string;
}) {
  const index = entries.findIndex((entry) => entry.url === current.url);
  const newer = index > 0 ? entries[index - 1] : undefined;
  const older = index >= 0 ? entries[index + 1] : undefined;

  return (
    <nav aria-label="Entry navigation" className="mt-14 border-t border-border pt-6">
      <div className="grid grid-cols-2 gap-6 text-sm">
        <div>
          {older ? (
            <Link href={older.url} rel="prev" className="text-muted transition-colors hover:text-fg">
              <span className="mb-1 block">← Previous</span>
              <span className="font-medium text-fg">{older.title}</span>
              <time dateTime={older.date} className="mt-1 block text-xs">
                {formatDate(older.date)}
              </time>
            </Link>
          ) : null}
        </div>
        <div className="text-right">
          {newer ? (
            <Link href={newer.url} rel="next" className="text-muted transition-colors hover:text-fg">
              <span className="mb-1 block">Next →</span>
              <span className="font-medium text-fg">{newer.title}</span>
              <time dateTime={newer.date} className="mt-1 block text-xs">
                {formatDate(newer.date)}
              </time>
            </Link>
          ) : null}
        </div>
      </div>
      <Link href={indexPath} className="mt-6 inline-block text-sm text-muted transition-colors hover:text-fg">
        ← All {indexLabel}
      </Link>
    </nav>
  );
}

import Link from "next/link";
import type { Entry } from "@/lib/content";
import { formatDate, formatDateShort } from "@/lib/format";

/**
 * A compact list of entries: date on the left, title (and optional description) on the right.
 */
export function EntryList({
  entries,
  showDescription = true,
  showYear = true,
}: {
  entries: Entry[];
  showDescription?: boolean;
  showYear?: boolean;
}) {
  if (entries.length === 0) {
    return <p className="text-sm text-muted">Nothing here yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-5">
      {entries.map((entry) => (
        <li key={entry.url} className="group flex flex-col gap-1 sm:flex-row sm:gap-6">
          <time
            dateTime={entry.date}
            className="shrink-0 pt-px text-sm tabular-nums text-muted sm:w-32"
          >
            {showYear ? formatDate(entry.date) : formatDateShort(entry.date)}
          </time>
          <div className="min-w-0">
            <Link
              href={entry.url}
              className="font-medium leading-snug underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-muted/60"
            >
              {entry.title}
            </Link>
            {showDescription && entry.description ? (
              <p className="mt-1 text-sm leading-relaxed text-muted">{entry.description}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

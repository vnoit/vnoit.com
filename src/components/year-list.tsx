import { EntryList } from "@/components/entry-list";
import type { Entry } from "@/lib/content";
import { yearOf } from "@/lib/format";

function groupByYear(entries: Entry[]): [string, Entry[]][] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const year = yearOf(entry.date);
    groups.set(year, [...(groups.get(year) ?? []), entry]);
  }
  return [...groups];
}

/** Entries (already sorted newest first) listed under a heading per year. */
export function YearList({
  entries,
  emptyMessage = "Nothing here yet.",
  showDescription = true,
}: {
  entries: Entry[];
  emptyMessage?: string;
  showDescription?: boolean;
}) {
  const years = groupByYear(entries);

  if (years.length === 0) {
    return <p className="text-sm text-muted">{emptyMessage}</p>;
  }

  return (
    <div className="flex flex-col gap-12">
      {years.map(([year, group]) => (
        <section key={year}>
          <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-muted">{year}</h2>
          <EntryList entries={group} showYear={false} showDescription={showDescription} />
        </section>
      ))}
    </div>
  );
}

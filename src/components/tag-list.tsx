import Link from "next/link";

export type TagItem = string | { tag: string; count?: number };

/**
 * Tag pills. Takes plain slugs (post and note headers) or `{ tag, count }` objects (home
 * page, tag pages); `current` marks the tag whose page is open.
 */
export function TagList({
  tags,
  current,
  className = "",
}: {
  tags: TagItem[];
  current?: string;
  className?: string;
}) {
  const items = tags.map((item) => (typeof item === "string" ? { tag: item } : item));
  if (items.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Tags">
      {items.map(({ tag, count }) => {
        const active = tag === current;
        return (
          <li key={tag}>
            <Link
              href={`/tags/${tag}`}
              aria-current={active ? "page" : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none transition-colors ${
                active ? "bg-fg text-bg" : "bg-faint text-muted hover:bg-border hover:text-fg"
              }`}
            >
              {tag}
              {count !== undefined ? (
                <span className={`tabular-nums ${active ? "text-bg/70" : "text-muted/70"}`}>{count}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { getGlossaryEntry } from "@/lib/content";

/**
 * Links a word in a post to its glossary entry, with the short definition as a tooltip.
 * Usage in MDX: `<Term id="static-shell">static shell</Term>` (children default to the term).
 */
export async function Term({ id, children }: { id: string; children?: ReactNode }) {
  const entry = await getGlossaryEntry(id);
  if (!entry) {
    throw new Error(`<Term id="${id}"> has no matching file content/glossary/${id}.mdx`);
  }

  return (
    <Link href={entry.url} className="term" title={entry.summary}>
      {children ?? entry.term}
    </Link>
  );
}

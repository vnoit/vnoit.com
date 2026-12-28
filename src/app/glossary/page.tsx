import type { Metadata } from "next";
import Link from "next/link";
import { HashHighlight } from "@/components/hash-highlight";
import { PageHeader } from "@/components/page-header";
import { Prose } from "@/components/prose";
import { getGlossary, type GlossaryEntry } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Plain-English definitions of technical terms that come up in posts and notes.",
  alternates: { canonical: "/glossary" },
};

const ALPHABET = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

function letterOf(entry: GlossaryEntry): string {
  const first = entry.term[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(first) ? first : "#";
}

function groupByLetter(entries: GlossaryEntry[]): Map<string, GlossaryEntry[]> {
  const groups = new Map<string, GlossaryEntry[]>();
  for (const entry of entries) {
    const letter = letterOf(entry);
    groups.set(letter, [...(groups.get(letter) ?? []), entry]);
  }
  return groups;
}

export default async function GlossaryPage() {
  const entries = await getGlossary();
  const groups = groupByLetter(entries);
  const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
  const definitions = await Promise.all(entries.map((entry) => renderMDX(entry.body)));
  const rendered = new Map(entries.map((entry, i) => [entry.slug, definitions[i]]));
  const letters = [...ALPHABET, ...(groups.has("#") ? ["#"] : [])];

  return (
    <div>
      <HashHighlight selector=".glossary-term" />
      <PageHeader title="Glossary" description={metadata.description}>
        {entries.length > 0 ? (
          <nav
            aria-label="Jump to a letter"
            className="mt-8 flex flex-wrap gap-x-3 gap-y-2 border-b border-border pb-8 text-sm font-semibold tracking-wide"
          >
            {letters.map((letter) =>
              groups.has(letter) ? (
                <a
                  key={letter}
                  href={`#letter-${letter.toLowerCase()}`}
                  className="underline-offset-4 transition-colors hover:underline"
                >
                  {letter}
                </a>
              ) : (
                <span key={letter} aria-hidden="true" className="text-muted/40">
                  {letter}
                </span>
              ),
            )}
          </nav>
        ) : null}
      </PageHeader>

      {entries.length === 0 ? (
        <p className="text-sm text-muted">No terms yet.</p>
      ) : (
        <div className="flex flex-col gap-16">
          {letters
            .filter((letter) => groups.has(letter))
            .map((letter) => (
              <section key={letter} id={`letter-${letter.toLowerCase()}`} className="scroll-mt-24">
                <h2 className="border-b border-border pb-3 font-serif text-3xl font-medium tracking-tight">{letter}</h2>
                <dl className="mt-8 flex flex-col gap-10">
                  {groups.get(letter)!.map((entry) => {
                    const related = entry.related
                      .map((slug) => bySlug.get(slug))
                      .filter((e): e is GlossaryEntry => e !== undefined);
                    return (
                      <div key={entry.slug} id={entry.slug} className="glossary-term scroll-mt-24">
                        <dt className="font-serif text-xl font-medium tracking-tight">
                          <Link
                            href={entry.url}
                            className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-muted/60"
                          >
                            {entry.term}
                          </Link>
                          {entry.aliases.length > 0 ? (
                            <span className="ml-2 text-base font-normal text-muted">
                              ({entry.aliases.join(", ")})
                            </span>
                          ) : null}
                        </dt>
                        <dd className="mt-3">
                          <Prose>{rendered.get(entry.slug)}</Prose>
                          {related.length > 0 ? (
                            <p className="mt-3 text-sm text-muted">
                              See also:{" "}
                              {related.map((r, i) => (
                                <span key={r.slug}>
                                  {i > 0 ? ", " : null}
                                  <a
                                    href={`#${r.slug}`}
                                    className="underline decoration-muted/50 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
                                  >
                                    {r.term}
                                  </a>
                                </span>
                              ))}
                            </p>
                          ) : null}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </section>
            ))}
        </div>
      )}
    </div>
  );
}

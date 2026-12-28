import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntryList } from "@/components/entry-list";
import { Prose } from "@/components/prose";
import { ArticleSkeleton } from "@/components/skeletons";
import { getEntriesMentioning, getGlossary, getGlossaryEntry } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const entries = await getGlossary();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getGlossaryEntry(slug);
  if (!entry) return {};

  return {
    title: `${entry.term} — Glossary`,
    description: entry.summary,
    alternates: { canonical: entry.url },
  };
}

export default function GlossaryTermPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <GlossaryTerm params={params} />
    </Suspense>
  );
}

async function GlossaryTerm({ params }: Props) {
  const { slug } = await params;
  const entry = await getGlossaryEntry(slug);
  if (!entry) notFound();

  const [content, all, mentions] = await Promise.all([
    renderMDX(entry.body),
    getGlossary(),
    getEntriesMentioning(slug),
  ]);
  const related = entry.related
    .map((s) => all.find((e) => e.slug === s))
    .filter((e): e is NonNullable<typeof e> => e !== undefined);

  return (
    <article>
      <header className="mb-8">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          {entry.term}
          {entry.aliases.length > 0 ? (
            <span className="ml-3 text-xl font-normal text-muted sm:text-2xl">({entry.aliases.join(", ")})</span>
          ) : null}
        </h1>
      </header>

      <Prose>{content}</Prose>

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted">See also</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={r.url}
                  className="inline-block rounded-md border border-border px-3 py-1.5 text-sm transition-colors hover:border-muted hover:bg-faint"
                >
                  {r.term}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {mentions.length > 0 ? (
        <section className="mt-10">
          <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-muted">Mentioned in</h2>
          <EntryList entries={mentions} showDescription={false} />
        </section>
      ) : null}

      <footer className="mt-14 border-t border-border pt-6 text-sm">
        <Link href="/glossary" className="text-muted transition-colors hover:text-fg">
          ← All terms
        </Link>
      </footer>
    </article>
  );
}

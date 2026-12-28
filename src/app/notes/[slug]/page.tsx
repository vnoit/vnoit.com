import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntryNavigation } from "@/components/entry-navigation";
import { JsonLd } from "@/components/json-ld";
import { Prose } from "@/components/prose";
import { ArticleSkeleton } from "@/components/skeletons";
import { TagList } from "@/components/tag-list";
import { getEntries, getEntry } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { renderMDX } from "@/lib/mdx";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const notes = await getEntries("notes");
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = await getEntry("notes", slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.description,
    alternates: { canonical: note.url },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.description,
      url: absoluteUrl(note.url),
      images: [{ url: absoluteUrl(`${note.url}/opengraph-image/${note.slug}`), alt: note.title }],
      publishedTime: note.date,
      authors: [site.author.name],
      tags: note.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.description,
      images: [absoluteUrl(`${note.url}/opengraph-image/${note.slug}`)],
    },
  };
}

export default function NotePage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <Note params={params} />
    </Suspense>
  );
}

async function Note({ params }: Props) {
  const { slug } = await params;
  const [note, notes] = await Promise.all([getEntry("notes", slug), getEntries("notes")]);
  if (!note) notFound();

  const content = await renderMDX(note.body);
  const date = formatDate(note.date);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.description,
    datePublished: note.date,
    dateModified: note.updated ?? note.date,
    author: { "@id": absoluteUrl("/#person") },
    publisher: { "@id": absoluteUrl("/#person") },
    mainEntityOfPage: absoluteUrl(note.url),
    image: absoluteUrl(`${note.url}/opengraph-image/${note.slug}`),
    keywords: note.tags,
  };

  return (
    <article>
      <JsonLd data={structuredData} />
      <header className="mb-8">
        <p className="mb-2 text-sm text-muted">
          <time dateTime={note.date}>{date}</time>
        </p>
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{note.title}</h1>
        <TagList tags={note.tags} className="mt-4" />
      </header>

      <Prose>{content}</Prose>

      <EntryNavigation entries={notes} current={note} indexPath="/notes" indexLabel="notes" />
    </article>
  );
}

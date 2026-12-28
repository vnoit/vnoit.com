import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { YearList } from "@/components/year-list";
import { getEntries } from "@/lib/content";
import { getPageCount, getPageEntries } from "@/lib/pagination";

type Props = { params: Promise<{ page: string }> };

export async function generateStaticParams() {
  const totalPages = getPageCount(await getEntries("notes"));
  return Array.from({ length: Math.max(totalPages - 1, 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Notes — page ${page}`,
    alternates: { canonical: `/notes/pages/${page}` },
  };
}

export default async function NotesPage({ params }: Props) {
  const page = Number((await params).page);
  const notes = await getEntries("notes");
  const totalPages = getPageCount(notes);
  if (!Number.isInteger(page) || page < 2 || page > totalPages) notFound();

  return (
    <div>
      <PageHeader title={`Notes — page ${page}`} description="Short, informal thoughts. Less polished than posts, more polished than a tweet." />
      <YearList entries={getPageEntries(notes, page)} emptyMessage="No notes yet." />
      <Pagination basePath="/notes" page={page} totalPages={totalPages} />
    </div>
  );
}

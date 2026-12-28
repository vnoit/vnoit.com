import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { YearList } from "@/components/year-list";
import { getEntries } from "@/lib/content";
import { getPageCount, getPageEntries } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short, informal thoughts. Less polished than posts, more polished than a tweet.",
};

export default async function NotesPage() {
  const notes = await getEntries("notes");
  const totalPages = getPageCount(notes);

  return (
    <div>
      <PageHeader title="Notes" description={metadata.description} />
      <YearList entries={getPageEntries(notes, 1)} emptyMessage="No notes yet." />
      <Pagination basePath="/notes" page={1} totalPages={totalPages} />
    </div>
  );
}

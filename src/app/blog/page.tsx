import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { YearList } from "@/components/year-list";
import { getEntries } from "@/lib/content";
import { getPageCount, getPageEntries } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Blog",
  description: "Long-form posts, in reverse chronological order.",
};

export default async function BlogPage() {
  const posts = await getEntries("posts");
  const totalPages = getPageCount(posts);

  return (
    <div>
      <PageHeader title="Blog" description={metadata.description} />
      <YearList entries={getPageEntries(posts, 1)} emptyMessage="No posts yet." />
      <Pagination basePath="/blog" page={1} totalPages={totalPages} />
    </div>
  );
}

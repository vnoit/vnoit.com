import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { YearList } from "@/components/year-list";
import { getEntries } from "@/lib/content";
import { getPageCount, getPageEntries } from "@/lib/pagination";

type Props = { params: Promise<{ page: string }> };

export async function generateStaticParams() {
  const totalPages = getPageCount(await getEntries("posts"));
  return Array.from({ length: Math.max(totalPages - 1, 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog — page ${page}`,
    alternates: { canonical: `/blog/pages/${page}` },
  };
}

export default async function BlogPage({ params }: Props) {
  const page = Number((await params).page);
  const posts = await getEntries("posts");
  const totalPages = getPageCount(posts);
  if (!Number.isInteger(page) || page < 2 || page > totalPages) notFound();

  return (
    <div>
      <PageHeader title={`Blog — page ${page}`} description="Long-form posts, in reverse chronological order." />
      <YearList entries={getPageEntries(posts, page)} emptyMessage="No posts yet." />
      <Pagination basePath="/blog" page={page} totalPages={totalPages} />
    </div>
  );
}

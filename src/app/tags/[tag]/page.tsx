import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntryList } from "@/components/entry-list";
import { PageHeader } from "@/components/page-header";
import { ListSkeleton } from "@/components/skeletons";
import { TagList } from "@/components/tag-list";
import { getEntriesByTag, getTags } from "@/lib/content";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Tagged “${tag}”`,
    description: `Posts and notes tagged “${tag}”.`,
    alternates: { canonical: `/tags/${tag}` },
  };
}

export default function TagPage({ params }: Props) {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <TaggedEntries params={params} />
    </Suspense>
  );
}

async function TaggedEntries({ params }: Props) {
  const { tag } = await params;
  const [entries, tags] = await Promise.all([getEntriesByTag(tag), getTags()]);
  if (entries.length === 0) notFound();

  const posts = entries.filter((entry) => entry.kind === "posts");
  const notes = entries.filter((entry) => entry.kind === "notes");

  return (
    <div>
      <PageHeader
        title={tag}
        description={`${entries.length} ${entries.length === 1 ? "entry" : "entries"} tagged “${tag}”.`}
      >
        {/* Every tag, with this one highlighted, so readers can hop between topics without an index page. */}
        <TagList tags={tags} current={tag} className="mt-5" />
      </PageHeader>

      <div className="flex flex-col gap-12">
        {posts.length > 0 ? (
          <section>
            <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-muted">Posts</h2>
            <EntryList entries={posts} />
          </section>
        ) : null}
        {notes.length > 0 ? (
          <section>
            <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-muted">Notes</h2>
            <EntryList entries={notes} showDescription={false} />
          </section>
        ) : null}
      </div>
    </div>
  );
}

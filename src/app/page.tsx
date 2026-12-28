import Link from "next/link";
import { EntryList } from "@/components/entry-list";
import { TagList } from "@/components/tag-list";
import { getEntries, getTags } from "@/lib/content";
import { site } from "@/lib/site";

function SectionHeading({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between">
      <h2 className="font-serif text-2xl font-medium tracking-tight">{title}</h2>
      {href && linkLabel ? (
        <Link href={href} className="text-sm text-muted transition-colors hover:text-fg">
          {linkLabel} →
        </Link>
      ) : null}
    </div>
  );
}

export default async function HomePage() {
  const [posts, notes, tags] = await Promise.all([getEntries("posts"), getEntries("notes"), getTags()]);

  return (
    <div className="flex flex-col gap-16">
      <section>
        <h1 className="font-serif text-4xl font-medium tracking-tight">Hi, I&rsquo;m {site.author.name}.</h1>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{site.description}</p>
      </section>

      <section>
        <SectionHeading title="Recent posts" href="/blog" linkLabel="All posts" />
        <EntryList entries={posts.slice(0, 5)} />
      </section>

      <section>
        <SectionHeading title="Recent notes" href="/notes" linkLabel="All notes" />
        <EntryList entries={notes.slice(0, 5)} showDescription={false} />
      </section>

      {tags.length > 0 ? (
        <section>
          <SectionHeading title="Tags" />
          <TagList tags={tags} />
        </section>
      ) : null}
    </div>
  );
}

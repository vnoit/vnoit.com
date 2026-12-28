import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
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
  const posts = await getEntries("posts");
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getEntry("posts", slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: absoluteUrl(post.url),
      images: [{ url: absoluteUrl(`${post.url}/opengraph-image/${post.slug}`), alt: post.title }],
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [site.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [absoluteUrl(`${post.url}/opengraph-image/${post.slug}`)],
    },
  };
}

// `params` is awaited inside a Suspense boundary (not at the top of the page) so the
// layout can be prefetched once as a shared shell and reused for every post link.
export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: Props) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getEntry("posts", slug), getEntries("posts")]);
  if (!post) notFound();

  const content = await renderMDX(post.body);
  const image = absoluteUrl(`${post.url}/opengraph-image/${post.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@id": absoluteUrl("/#person") },
    publisher: { "@id": absoluteUrl("/#person") },
    mainEntityOfPage: absoluteUrl(post.url),
    image,
    keywords: post.tags,
  };

  return (
    <article>
      <JsonLd data={structuredData} />
      <header className="mb-10">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: post.title }]} />
        <h1 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight sm:text-[2.75rem]">{post.title}</h1>
        {post.description ? (
          <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>
            <span aria-hidden="true" className="mr-3">
              ·
            </span>
            {post.readingMinutes} min read
          </span>
          {post.updated ? (
            <span>
              <span aria-hidden="true" className="mr-3">
                ·
              </span>
              Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </span>
          ) : null}
        </div>
        <TagList tags={post.tags} className="mt-4" />
      </header>

      <Prose>{content}</Prose>

      <EntryNavigation entries={posts} current={post} indexPath="/blog" indexLabel="posts" />
    </article>
  );
}

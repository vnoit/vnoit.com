import type { MetadataRoute } from "next";
import { getAllEntries, getGlossary, getTags } from "@/lib/content";
import { getPageCount } from "@/lib/pagination";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [entries, tags, glossary] = await Promise.all([getAllEntries(), getTags(), getGlossary()]);
  const latest = entries[0]?.date;

  const staticRoutes: MetadataRoute.Sitemap = ["/", "/blog", "/notes", "/glossary", "/about"].map(
    (path) => ({
      url: absoluteUrl(path),
      lastModified: latest,
      changeFrequency: "weekly",
      priority: path === "/" ? 1 : 0.7,
    }),
  );

  const entryRoutes: MetadataRoute.Sitemap = entries.map((entry) => ({
    url: absoluteUrl(entry.url),
    lastModified: entry.updated ?? entry.date,
    changeFrequency: "monthly",
    priority: entry.kind === "posts" ? 0.8 : 0.5,
  }));

  const tagRoutes: MetadataRoute.Sitemap = tags.map(({ tag }) => ({
    url: absoluteUrl(`/tags/${tag}`),
    lastModified: latest,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  const glossaryRoutes: MetadataRoute.Sitemap = glossary.map((term) => ({
    url: absoluteUrl(term.url),
    lastModified: latest,
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  const archiveRoutes: MetadataRoute.Sitemap = ["posts", "notes"].flatMap((kind) => {
    const archiveEntries = entries.filter((entry) => entry.kind === kind);
    const totalPages = getPageCount(archiveEntries);
    return Array.from({ length: totalPages - 1 }, (_, index) => ({
      url: absoluteUrl(`/${kind === "posts" ? "blog" : "notes"}/pages/${index + 2}`),
      lastModified: latest,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }));
  });

  return [...staticRoutes, ...entryRoutes, ...tagRoutes, ...glossaryRoutes, ...archiveRoutes];
}

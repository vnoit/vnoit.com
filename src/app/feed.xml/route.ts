import { getAllEntries } from "@/lib/content";
import { buildRssFeed } from "@/lib/rss";
import { renderRssContent } from "@/lib/rss-content";

export async function GET() {
  const entries = await getAllEntries();
  const contents = await Promise.all(
    entries.map(async (entry) => {
      return [entry.url, await renderRssContent(entry.body)] as const;
    }),
  );
  const xml = buildRssFeed(entries, new Map(contents));

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

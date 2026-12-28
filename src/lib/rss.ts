import type { Entry } from "@/lib/content";
import { toRfc822 } from "@/lib/format";
import { absoluteUrl, site } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildRssFeed(entries: Entry[], contentByUrl: Map<string, string>): string {
  const feedUrl = absoluteUrl("/feed.xml");
  // Entries are sorted newest first; avoid `new Date()` so the feed can be prerendered.
  const lastBuildDate = entries[0] ? toRfc822(entries[0].date) : undefined;

  const items = entries
    .map((entry) => {
      const url = absoluteUrl(entry.url);
      const content = contentByUrl.get(entry.url);
      if (content === undefined) {
        throw new Error(`Missing rendered RSS content for ${entry.url}`);
      }
      const encodedContent = content.replaceAll("]]>", "]]]]><![CDATA[>");
      const categories = entry.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");
      return [
        "    <item>",
        `      <title>${escapeXml(entry.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${toRfc822(entry.date)}</pubDate>`,
        entry.description ? `      <description>${escapeXml(entry.description)}</description>` : null,
        `      <content:encoded><![CDATA[${encodedContent}]]></content:encoded>`,
        categories || null,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    "  <channel>",
    `    <title>${escapeXml(site.title)}</title>`,
    `    <link>${site.url}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    `    <language>${site.locale}</language>`,
    lastBuildDate ? `    <lastBuildDate>${lastBuildDate}</lastBuildDate>` : null,
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
  ]
    .filter(Boolean)
    .join("\n");
}

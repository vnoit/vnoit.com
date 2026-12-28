import matter from "gray-matter";

export type Kind = "posts" | "notes";

export interface Entry {
  kind: Kind;
  slug: string;
  /** URL path, e.g. `/blog/hello-world` or `/notes/first-note`. */
  url: string;
  title: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  updated?: string;
  description?: string;
  tags: string[];
  draft: boolean;
  /** Raw MDX body without frontmatter. */
  body: string;
  readingMinutes: number;
}

export interface Page {
  title: string;
  description?: string;
  body: string;
}

export interface TagSummary {
  tag: string;
  count: number;
}

export interface GlossaryEntry {
  slug: string;
  /** The term's own page, e.g. `/glossary/static-shell`. */
  url: string;
  term: string;
  aliases: string[];
  /** Slugs of related entries. */
  related: string[];
  /** Raw MDX definition. */
  body: string;
  /** First paragraph as plain text, for tooltips and previews. */
  summary: string;
}

/**
 * Every file under `content/` as a raw string, bundled by Turbopack (see the `?raw` rule in
 * next.config.ts). Because the files are part of the module graph, saving one hot-reloads
 * the dev server and invalidates cached renders — no filesystem access at runtime.
 */
const files = import.meta.glob("/content/**/*.{md,mdx}", {
  eager: true,
  import: "default",
  query: "?raw",
}) as Record<string, string>;

const URL_PREFIX: Record<Kind, string> = {
  posts: "/blog",
  notes: "/notes",
};

const FILE_PATTERN = /^\/content\/(posts|notes)\/([^/]+)\.mdx?$/;
const GLOSSARY_PATTERN = /^\/content\/glossary\/([^/]+)\.mdx?$/;

let cache: Entry[] | undefined;
let glossaryCache: GlossaryEntry[] | undefined;

export async function getAllEntries(): Promise<Entry[]> {
  cache ??= Object.entries(files)
    .flatMap(([file, raw]) => {
      const match = file.match(FILE_PATTERN);
      return match ? [parseEntry(match[1] as Kind, match[2], raw, file)] : [];
    })
    .filter((entry) => !(entry.draft && process.env.NODE_ENV === "production"))
    .sort(byDateDesc);
  return cache;
}

export async function getEntries(kind: Kind): Promise<Entry[]> {
  const all = await getAllEntries();
  return all.filter((entry) => entry.kind === kind);
}

export async function getEntry(kind: Kind, slug: string): Promise<Entry | null> {
  const all = await getAllEntries();
  return all.find((entry) => entry.kind === kind && entry.slug === slug) ?? null;
}

export async function getTags(): Promise<TagSummary[]> {
  const all = await getAllEntries();
  const counts = new Map<string, number>();
  for (const entry of all) {
    for (const tag of entry.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getEntriesByTag(tag: string): Promise<Entry[]> {
  const all = await getAllEntries();
  return all.filter((entry) => entry.tags.includes(tag));
}

/** A standalone page such as `content/about.mdx`. */
export async function getPage(name: string): Promise<Page | null> {
  const file = `/content/${name}.mdx`;
  const raw = files[file] ?? files[`/content/${name}.md`];
  if (raw === undefined) return null;

  const { data, content } = matter(raw);
  return {
    title: requireString(data.title, "title", file),
    description: optionalString(data.description),
    body: content,
  };
}

export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Glossary terms from `content/glossary/*.mdx`, sorted alphabetically. */
export async function getGlossary(): Promise<GlossaryEntry[]> {
  glossaryCache ??= Object.entries(files)
    .flatMap(([file, raw]) => {
      const match = file.match(GLOSSARY_PATTERN);
      return match ? [parseGlossaryEntry(match[1], raw, file)] : [];
    })
    .sort((a, b) => a.term.localeCompare(b.term, undefined, { sensitivity: "base" }));
  return glossaryCache;
}

export async function getGlossaryEntry(slug: string): Promise<GlossaryEntry | null> {
  const all = await getGlossary();
  return all.find((entry) => entry.slug === slug) ?? null;
}

/** Posts and notes that reference a term with `<Term id="…">`. */
export async function getEntriesMentioning(slug: string): Promise<Entry[]> {
  const all = await getAllEntries();
  const pattern = new RegExp(`<Term\\s+id=["']${slug}["']`);
  return all.filter((entry) => pattern.test(entry.body));
}

function parseGlossaryEntry(slug: string, raw: string, file: string): GlossaryEntry {
  const { data, content } = matter(raw);
  return {
    slug,
    url: `/glossary/${slug}`,
    term: requireString(data.term, "term", file),
    aliases: stringList(data.aliases),
    related: stringList(data.related),
    body: content,
    summary: plainSummary(content),
  };
}

/** First paragraph of a Markdown body, with inline formatting stripped. */
function plainSummary(markdown: string): string {
  const paragraph = markdown.trim().split(/\n\s*\n/)[0] ?? "";
  return paragraph
    .replace(/\s+/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [text](url) → text
    .replace(/<[^>]+>/g, "") // JSX tags
    .replace(/[`*_~]/g, "")
    .trim();
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String).map((s) => s.trim()).filter(Boolean) : [];
}

function parseEntry(kind: Kind, slug: string, raw: string, file: string): Entry {
  const { data, content } = matter(raw);
  const tags = Array.isArray(data.tags)
    ? [...new Set(data.tags.map((tag: unknown) => slugifyTag(String(tag))))].filter(Boolean)
    : [];

  return {
    kind,
    slug,
    url: `${URL_PREFIX[kind]}/${slug}`,
    title: requireString(data.title, "title", file),
    date: requireDate(data.date, "date", file),
    updated: data.updated === undefined ? undefined : requireDate(data.updated, "updated", file),
    description: optionalString(data.description),
    tags,
    draft: data.draft === true,
    body: content,
    readingMinutes: readingMinutes(content),
  };
}

function byDateDesc(a: Entry, b: Entry): number {
  return b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
}

function readingMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

function requireString(value: unknown, field: string, file: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing or invalid "${field}" in frontmatter of ${file}`);
  }
  return value.trim();
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

// YAML turns unquoted dates into Date objects; quoted ones stay strings.
function requireDate(value: unknown, field: string, file: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  throw new Error(`"${field}" in ${file} must be a date like 2026-01-31`);
}

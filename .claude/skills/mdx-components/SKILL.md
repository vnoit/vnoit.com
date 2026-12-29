---
name: mdx-components
description: Reference for everything a vnoit.com post, note or glossary entry can use. Use when asked what components or Markdown features exist, how to add a callout (note, tip, warning), embed an X post or tweet, a YouTube video, an image, a self-hosted video or an iframe, link a glossary term, or where posts, notes and glossary files live and which existing posts to read as live examples. Covers each component's props, the code block annotations, footnotes and tables, and what each component becomes in the RSS feed.
---

# What a post or note can use

Content on vnoit.com is MDX: ordinary Markdown that can drop in a React component when prose
isn't enough. The components a file can use by name are registered in one place,
`src/components/mdx-components.tsx`. That file is the source of truth; this skill is the map of
what's in it, what each piece does and where to see it working. Writing a note is the
`write-note` skill, how the words sound is the `writing-voice` skill and drawing a diagram is the
`note-diagram` skill.

## Where content lives

| Folder | Page | What it is |
|---|---|---|
| `content/posts/*.mdx` | `/blog/<slug>` | Longer pieces, edited and thought through. Listed 10 per page, with `/blog/pages/2` and so on. |
| `content/notes/*.mdx` | `/notes/<slug>` | Short reads that explain one idea. Same list and paging as posts. |
| `content/glossary/*.mdx` | `/glossary/<slug>` | One term per file, a paragraph or two, linked from posts and notes with `<Term>`. |

The slug is the file name. Posts and notes share one frontmatter shape:

```yaml
---
title: "Embedding images, videos and posts"
date: 2026-12-28
description: "Shown under the title in lists and used as the meta description."
tags: [meta, writing]
updated: 2026-12-29   # optional
draft: true           # optional; hidden in production, visible in dev
---
```

`title` and `date` are required; the build fails without them. Tags are lowercase and become
pages at `/tags/<tag>`; there is no separate tag list to maintain, and choosing them is the
`tags` skill. Everything sorts by date, newest first, then by title. Reading time is worked out
from the word count. Each post and note gets a generated Open Graph image, and all of them go into
`/feed.xml`. Writing the `title` and `description` so they work in a search result, on the
shared-link card and in an AI answer is the `title-and-description` skill.

Glossary files have their own frontmatter: `term` (required), `aliases` (shown in brackets after
the term) and `related` (slugs listed under "See also"). The body is the definition; its first
paragraph is the tooltip when a post links the term. Terms at the time of writing:
`cache-components`, `frontmatter`, `mdx`, `oembed`, `partial-prerendering`,
`react-server-components`, `static-shell`, `turbopack`. List the folder for the current set.

## Posts to read as examples

Three of the posts double as live examples. Open the page and the file side by side before using
a feature for the first time, and copy its form.

- **`hello-world.mdx`** (`/blog/hello-world`): every code block annotation (title, highlighted
  lines, line numbers, highlighted words, diff colours, captions, a plain fence), inline code
  highlighting, a GFM table, footnotes, a blockquote and a callout with a custom title.
- **`how-this-site-is-built.mdx`** (`/blog/how-this-site-is-built`): `<Term>` links, a default
  callout, a numbered list, footnotes that link out, `showLineNumbers` and the `updated` field.
- **`embedding-media.mdx`** (`/blog/embedding-media`): a Markdown image with a caption, `<Image>`,
  `<YouTube>`, `<XPost>`, `<Video>`, `<Embed>` and a tip callout. It calls itself a living
  reference, so when a media component changes, update this post too.

The notes in `content/notes/` show the diagrams and the note-style callouts.

## Components

Write a component on its own line with a blank line before and after, unless it is inline like
`<Term>`. Props that take a number or a boolean use braces: `start={5}`, `height={400}`; a
boolean that is simply on is written bare: `interactive`, `priority`.

### Callout

```mdx
<Callout type="warning" title="Before you upgrade">

Back up `content/` first. The migration rewrites every file.

</Callout>
```

- `type`: `note` (default, grey, info icon), `tip` (green, bulb) or `warning` (amber, triangle).
- `title`: replaces the label, which is otherwise "Note", "Tip" or "Warning".
- The blank lines inside the tags are the safe form and what the notes use. A single paragraph
  also works indented without them, as the posts do. Inline Markdown renders either way.
- Use it for a takeaway at the end of an example or a caveat at the end of a section. Not for
  headings, code blocks or anything long.

### XPost, also available as Tweet

```mdx
<XPost url="https://x.com/vercel/status/1628832338187636740" caption="Vercel on the launch" />
```

- `url`: an `x.com` or `twitter.com` status URL. `id` takes the bare numeric status id instead,
  but prefer `url` so the feed can link to the post.
- `caption`: shown under the card and used as the link text in the feed. Without it the feed
  link just says "XPost", so give one.
- `interactive`: use X's official widget instead of the static card. Needed only when the post's
  attached images or video matter; it loads X's script on that page.
- The default card is fetched once at build time through X's public oEmbed endpoint: author,
  handle, text and date, no scripts, no trackers. If X can't be reached the card becomes a
  "View it on X" link. `Tweet` is the same component under its old name.

### YouTube

```mdx
<YouTube url="https://www.youtube.com/watch?v=jNQXAC9IVRw" title="Me at the zoo" start={5} />
```

- `url` or `id`: any watch, shorts, live, embed or `youtu.be` link, or the 11-character id.
- `title`: the video's real title. It labels the player for screen readers and is the link text
  in the feed; the default is "YouTube video".
- `start`: seconds to skip to. `caption`: text under the player.
- Only the thumbnail loads until someone presses play; then the `youtube-nocookie.com` player
  takes over.

### Video

```mdx
<Video src="/videos/demo.mp4" poster="/images/demo-poster.jpg" caption="Short demo" />
<Video src="/videos/cursor.webm" autoPlay />
```

- Files go in `public/videos/`, posters in `public/images/`.
- `autoPlay` makes it behave like a GIF: muted, looping, no controls. Without it the visitor gets
  normal controls. Any other `<video>` attribute passes through.

### Embed

```mdx
<Embed src="https://player.vimeo.com/video/76979871" title="Vimeo: The New Vimeo Player" />
<Embed src="https://codepen.io/team/codepen/embed/PNaGbb" title="CodePen demo" height={400} />
```

- A generic iframe for anything with an embed URL: Vimeo, CodePen, CodeSandbox, Google Maps,
  Spotify. `title` is required and names the frame.
- `aspect` is a CSS ratio, `"16 / 9"` by default. `height` in pixels replaces it for embeds that
  aren't ratio-based. `allow` sets the permissions policy, such as `"autoplay; fullscreen"`.

### Images

```md
![Alt text for screen readers](/images/content-pipeline.png "Optional caption")
```

```mdx
<Image src="/images/content-pipeline.png" alt="Pipeline" caption="Caption" priority />
```

- Files go in `public/images/`. Local images are measured at build time and rendered through
  `next/image`: resized, served as AVIF or WebP, blur placeholder, no layout shift. The first
  image in a file is preloaded.
- In Markdown, the quoted title becomes the caption, and an image alone on its own line becomes a
  figure. `<Image>` takes the same `src` and `alt` plus `caption` and `priority`.
- Remote `https://` images work but render as a plain lazy `<img>`.

### Term

```mdx
Each file starts with a little YAML <Term id="frontmatter">frontmatter</Term>.
```

- Inline. `id` is a file name in `content/glossary/`; the build fails if it doesn't exist.
- The text between the tags is what the reader sees. Leave it out to show the term as written in
  the glossary file.
- Renders as a link to the glossary page with the definition's first paragraph as a tooltip. The
  glossary page lists every post and note that uses the term under "Mentioned in". The posts link
  a term once, where it first appears; notes do the same for a word that has no plain substitute,
  which the `writing-voice` skill covers.

### Diagrams

`ArrayTypesDiagram`, `DedupeDiagram`, `DeleteDiagram`, `IdempotentDiagram` and
`SmokeAlarmDiagram` live in `src/components/diagrams/`. Each was drawn for one note, uses that
note's numbers and belongs to it; a new note gets a new diagram through the `note-diagram` skill.
They go on their own line: `<SmokeAlarmDiagram />`.

## Markdown that works

**Code blocks.** Shiki highlights about 200 languages with a light and a dark theme. Everything
else is an annotation on the opening fence; `hello-world.mdx` shows every one of them.

| Annotation | Effect |
|---|---|
| ` ```ts title="src/lib/format.ts" ` | Title bar with a language icon and a copy button. Without a title the copy button floats over the code. |
| `{3}`, `{3-5}`, `{1,4-6}` | Highlight those lines |
| `showLineNumbers`, `showLineNumbers{40}` | Line numbers, optionally starting at 40 |
| `/sieve/`, `/limit/1-2` | Highlight every occurrence of a word, or only the first and second |
| `{4}#remove {5}#add` | Colour highlighted lines red and green like a diff, keeping the syntax colours |
| ` ```diff ` | A real diff, with `-` and `+` lines |
| `caption="Only title and date are required."` | A line under the block |
| no language | Plain text; long lines scroll sideways instead of wrapping |

Inline code is plain by default; a trailing `{:ts}` or `{:css}` inside the backticks highlights
it: `` `await getEntries("posts"){:ts}` ``.

**GitHub-flavoured Markdown.** Tables (they scroll sideways on phones), task lists,
strikethrough and footnotes. A footnote is `[^1]` in the text and `[^1]: The note.` at the end of
the file; they render as small `[1]` markers with the notes under a rule at the bottom.

**Headings** get an id and a `#` anchor that appears on hover, so `[the section](#rendering)`
works. Use `##` and `###`.

**Links.** `/blog/...` and other site pages navigate client-side; `/feed.xml` and other files are
plain anchors; `https://` links open in a new tab.

**Blockquotes** render in muted text without italics, as in the Dijkstra quote in
`hello-world.mdx`.

**JavaScript expressions** such as `{1 + 1}` are allowed because content is written locally, but
nothing uses them. Prefer plain text; the feed drops them, except a quoted string like
`{"{:ts}"}`, which keeps its text.

## What the feed shows instead

`/feed.xml` is built by `src/lib/rss-content.ts`, which strips every component and keeps a
fallback. The text around a component must still make sense on its own.

| On the page | In the feed |
|---|---|
| `Callout` | The text inside, without the label or the colour |
| `Term` | The linked words, as plain text |
| Markdown image, `Image` | A plain image with the alt text and caption |
| `YouTube` | A link to the video, labelled with `title`, then `caption` |
| `XPost`, `Tweet` | A link to the post, labelled with `title`, then `caption`, else "XPost". With `id` instead of `url` there is no link, only the id as text |
| `Video`, `Embed` | A link to `src`, labelled with `title`, then `caption`, else the component name |
| Diagrams | Nothing at all |

So give every embed a `title` or a `caption`, use `url` rather than `id` for an X post, and make
sure a callout reads as a plain paragraph.

## Adding a component

1. Put it under `src/components/`, media in `src/components/embeds/`. A server component unless
   it needs state; wrap media in `MediaFigure` from `@/components/embeds/media-figure`, which adds
   the spacing and the optional `caption`.
2. Import it in `src/components/mdx-components.tsx` and add the name to `mdxComponents` under
   "Components available in MDX by name", in alphabetical order.
3. Name the props so the feed fallback finds them: `url`, `src` or `href` for the link, `title` or
   `caption` for the label.
4. Show it in `content/posts/embedding-media.mdx` if it embeds media, and add it to the tables in
   this skill.
5. Run `npx tsc --noEmit` and `npm run lint`, and check the page in the dev server
   (`npm run dev`, usually <http://localhost:3000>, or 3001 when 3000 is taken). Don't commit
   unless asked.

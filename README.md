# nextjs-mdx-blog

A minimal, fully static blog template: Next.js (App Router, Cache Components), MDX files
on disk, Tailwind CSS v4 and `next-themes`. You get long-form posts, short notes, tags, a
glossary with hover definitions, an RSS feed, a sitemap, dark mode, Shiki code blocks and
privacy-friendly embeds, paginated archives, full-content RSS, generated share images and
structured metadata — with no database, no CMS and no analytics. Deploys to Vercel (or
anywhere that serves a Next.js build) as prerendered HTML.

Click **Use this template** on GitHub (or clone the repo), run `npm install`, then work
through [Make it yours](#make-it-yours).

## Commands

```bash
npm run dev     # start the dev server at http://localhost:3000
npm run build   # production build (also type-checks and validates static rendering)
npm start       # serve the production build
npm run lint    # eslint
```

> Content hot-reloads: save a `.mdx` file (or drop an image into `public/images/`) and open
> pages update, just like a code change.

## Make it yours

1. **Site settings** — edit [`src/lib/site.ts`](./src/lib/site.ts): site name, URL,
   description, your name and email, the header navigation, and the `footer` block (text
   links, icon links and tagline). Page titles, Open Graph tags, the RSS feed, sitemap,
   `robots.txt`, header, footer and the home page greeting are all derived from it, so this
   is the only place your name and address live in the code. Footer icons are keyed in
   [`src/components/social-icons.tsx`](./src/components/social-icons.tsx); add a network by
   pasting the `d` of any 24×24 SVG path there. Edit [`src/components/social-image.tsx`](./src/components/social-image.tsx)
   and [`src/app/icon.tsx`](./src/app/icon.tsx) to customize generated share and app icons.
2. **About page** — rewrite [`content/about.mdx`](./content/about.mdx).
3. **Content** — the posts, notes and glossary entries in [`content/`](./content) are
   samples that double as a feature tour (code blocks, embeds, footnotes, glossary terms).
   Delete them or replace them with your own; `content/posts/embedding-media.mdx` is worth
   keeping open as a reference while you write.
4. **Images** — replace `public/images/content-pipeline.png` (used by the sample posts).
   Generated app icons and the Apple touch icon use the first letter of your site name.
5. **Look and feel** — colors and fonts are CSS variables at the top of
   [`src/app/globals.css`](./src/app/globals.css); the font files are loaded in
   [`src/app/layout.tsx`](./src/app/layout.tsx). Headings use a serif (Newsreader) and
   everything else a sans (Geist). The generated share image and icons fetch the same two
   fonts from Google Fonts at build time ([`src/lib/image-fonts.ts`](./src/lib/image-fonts.ts));
   if that fails they fall back to the built-in font rather than failing the build.
6. **Package name** — optional: change `name` in `package.json`.

Run `npm run build` when you're done: it fails loudly if a `<Term>` id is unknown or a page
would need request-time rendering.

## Writing

All content lives in [`content/`](./content):

```
content/
├── about.mdx            # the /about page
├── posts/<slug>.mdx     # long-form posts → /blog/<slug>
├── notes/<slug>.mdx     # short notes      → /notes/<slug>
└── glossary/<slug>.mdx  # definitions      → /glossary/<slug>
```

The filename is the URL slug. Every post and note starts with YAML frontmatter:

```yaml
---
title: "How this site is built"      # required
date: 2026-12-27                     # required, YYYY-MM-DD
description: "One-line summary."     # optional; shown in lists, RSS and <meta>
tags: [nextjs, meta]                 # optional; lowercased and slugified
updated: 2026-12-28                  # optional
draft: true                          # optional; hidden in production builds
---
```

Tags need no setup: every tag used in frontmatter gets a page at `/tags/<tag>`, the full
list (with counts) sits at the bottom of the home page, and the tag pages link to each
other.

The blog and notes archives paginate after 10 entries per page. Older pages are available
at `/blog/pages/2` and `/notes/pages/2`. Every post and note gets previous/next links, a
page-specific Open Graph image, and `BlogPosting` structured data. Blog posts also get a
breadcrumb trail and `BreadcrumbList` structured data. The site has a
generated share image, app icons, Apple touch icon and web manifest. The RSS feed includes
full rendered post and note content.

The body is MDX, so GitHub-flavoured Markdown works (tables, task lists, footnotes), and
you can use components:

````mdx
<Callout type="tip" title="Optional title">
  Types: `note` (default), `tip`, `warning`.
</Callout>

```ts title="file.ts" {2} showLineNumbers
const a = 1;
const b = 2; // highlighted line
```
````

Add more MDX components in [`src/components/mdx-components.tsx`](./src/components/mdx-components.tsx).

### Images and embeds

Put images in `public/images/` (and videos in `public/videos/`). Local images are measured
at build time and rendered with `next/image`; a Markdown title becomes the caption.

````mdx
![Alt text](/images/photo.jpg "Optional caption")
<Image src="/images/photo.jpg" alt="Alt text" caption="Caption" priority />

<YouTube url="https://www.youtube.com/watch?v=VIDEO_ID" title="Video title" start={30} />

<XPost url="https://x.com/user/status/123" />              {/* static card, no X scripts */}
<XPost url="https://x.com/user/status/123" interactive />  {/* X's official widget */}

<LinkedInPost url="https://www.linkedin.com/posts/user_slug-activity-123-abc" height={620} />
<LinkedInPost url='<iframe src="…/embed/feed/update/urn:li:share:123" height="594" …></iframe>' />
<LinkedInPost url="…" compact height={420} />              {/* LinkedIn's "less text" variant */}

<Video src="/videos/demo.mp4" poster="/images/demo.jpg" caption="Demo" />
<Video src="/videos/clip.webm" autoPlay />                 {/* GIF-style: muted + loop */}

<Embed src="https://player.vimeo.com/video/123" title="Vimeo video" />
<Embed src="https://codepen.io/.../embed/abc" title="CodePen" height={400} />
````

`<YouTube>` only loads the player after a click; `<XPost>` fetches the post once at build
time through X's public oEmbed endpoint (if that fails, it renders a link to the post);
`<LinkedInPost>` uses LinkedIn's embed frame because LinkedIn has no post API (public
posts only). LinkedIn never reports a post's height, so the frame's is fixed: pass
`height`, or paste the whole snippet from LinkedIn's *Embed this post* dialog as `url` and
its height is used. Round up — spare height is invisible, a short frame gets a scrollbar.

### Glossary

Definitions live in `content/glossary/<slug>.mdx`. Each term gets its own page at
`/glossary/<slug>` (with "See also" and the posts that mention it), and all of them are
listed A–Z at `/glossary`:

```yaml
---
term: "Partial Prerendering"   # required
aliases: [PPR]                 # optional
related: [static-shell]        # optional; slugs of other entries ("See also")
---
Definition body in MDX…
```

Link a word in a post to its entry with `<Term id="static-shell">static shell</Term>`:
it gets a dotted underline, the first paragraph of the definition as a tooltip, and a link
to the term's page. An unknown `id` fails the build.
See `/blog/embedding-media` for a rendered reference; the components live in
[`src/components/embeds/`](./src/components/embeds).

## How it works

| Piece | Where |
| --- | --- |
| Content loading + frontmatter validation | `src/lib/content.ts` |
| Image lookup for `next/image` | `src/lib/images.ts`, `src/lib/rehype-images.ts` |
| MDX compilation (remark-gfm, heading anchors, Shiki highlighting) | `src/lib/mdx.tsx` |
| Embeds (`<Image>`, `<YouTube>`, `<XPost>`, `<LinkedInPost>`, `<Video>`, `<Embed>`) | `src/components/embeds/` |
| Pages | `src/app/**` |
| RSS feed | `src/app/feed.xml/route.ts` → `/feed.xml` |
| Sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Theme selection | `next-themes`, class-based; follows the system by default, then toggles Light/Dark |

Content is bundled, not read from disk: `src/lib/content.ts` loads `content/**` as strings
with Turbopack's `import.meta.glob` (the `?raw` rule in `next.config.ts`), and
`src/lib/images.ts` does the same for `public/images/**` as static image imports (which is
where `next/image` gets dimensions and blur placeholders). MDX compilation — the only
expensive, async step — runs inside a `"use cache"` function with `cacheLife("max")`, and
the root layout sets `ensureStatic = "navigation"`. Together this means every page, the
feed and the sitemap are prerendered at build time, and the build fails if something would
force request-time rendering.

Dynamic pages (`/blog/[slug]`, `/notes/[slug]`, `/tags/[tag]`) await `params` inside a
`<Suspense>` child rather than at the top of the page. This lets Next.js prefetch one
shared shell for all links to that route (the "Instant Navigation" insight in the dev
overlay flags the alternative). Prerendered HTML is still complete; the skeleton fallback
only shows during client-side navigation.

## Deploying to Vercel

1. Push this folder to a Git repository.
2. In Vercel, **Add New → Project**, import the repo. Next.js is detected automatically;
   no settings are needed.
3. Add your domain under **Settings → Domains**, point DNS at Vercel, and set `url` in
   [`src/lib/site.ts`](./src/lib/site.ts) to match — canonical links, Open Graph URLs, the
   RSS feed and the sitemap are all built from it.

Every push to the production branch redeploys the site.

## License

[MIT](./LICENSE). Use it for anything; attribution is appreciated but not required beyond
keeping the license notice.

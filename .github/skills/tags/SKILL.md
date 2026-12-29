---
name: tags
description: Choose or check the tags of a vnoit.com post or note, the frontmatter list that files it under a topic page at /tags/<tag>. Use when adding an entry, when a draft has no tags or a tag that doesn't fit, when a subject might need a new tag and when renaming or merging tags. Covers what a tag is for, where tags show up, the tags in use and what each one files, how to pick from them, when a new tag is justified, how many one entry gets and in what order, how to spell one, the words that are never tags, a worked example and how to check the result in the dev server. The title and description are the title-and-description skill.
---

# Tags

A tag files a post or note under a subject, so a reader who finished one piece can find the
others on it. Each tag is a page at `/tags/<tag>` listing every post and note that carries it,
and the home page lists every tag with a count. Nothing else on the site groups entries by
subject, so the tags are the site's map of what it is about. Choosing them for an entry is
choosing which of those pages it belongs on.

This skill covers the `tags` field. The two lines next to it are the `title-and-description`
skill, the rest of the frontmatter and the body are the `write-note` skill and `mdx-components`
shows where the field is wired up.

## How a tag works

- `tags` is a list in the frontmatter: `tags: [english, programming]`. It is optional. An entry
  without it builds, but shows no pills, sits on no tag page and has no `<category>` in the feed.
- Every value goes through `slugifyTag` in `src/lib/content.ts`: trimmed, lowercased, each run of
  anything other than `a-z` and `0-9` turned into a hyphen, hyphens at the ends dropped and
  duplicates removed. `Next.js` becomes `next-js`, `React Server Components` becomes
  `react-server-components`, `C#` becomes `c`. The slug is all the reader ever sees: the pill,
  the heading of the tag page, its URL and its tab title. There is no display name. So write the
  slug in the file, and the file says what the site shows.
- A tag page exists for every tag with at least one entry and for nothing else.
  `generateStaticParams` in `src/app/tags/[tag]/page.tsx` builds the pages from `getTags()`,
  which counts tags across all entries, and a tag with no entries is a 404. There is no tag list
  to maintain and no `/tags` index page: the home page section and the row of pills on each tag
  page are the index.
- Drafts are dropped in production, so a tag only a draft carries isn't on the live site until
  the draft is published. In the dev server it is, and the home page counts include it.
- Renaming a tag means editing every file that carries it. The old page disappears and nothing
  redirects to the new one.

## Where they show up

| Place | What |
|---|---|
| The entry page | Pills under the title (on a post, under the date line), in the order written in the frontmatter, each linking to `/tags/<tag>` |
| `/tags/<tag>` | The tag as the `h1`, "3 entries tagged ...", every tag with this one highlighted, then the posts with their descriptions and the notes as titles. The tab and the search result read `Tagged "english" · Vnoit` |
| Home page | The "Tags" section: every tag with its count, most used first, then alphabetical |
| Lists | Nowhere. `/blog`, `/notes`, the home page lists and the tag page itself show title, date and description only |
| `/feed.xml` | One `<category>` per tag on each item, which feed readers use to filter and file |
| `<head>` | One `<meta property="article:tag">` per tag and `keywords` in the `BlogPosting` JSON-LD, so crawlers read the tag words as the subjects of the page |
| `/sitemap.xml` | Every tag page, so every tag is a URL that search engines crawl and judge on its own |

## What a tag is for

- **A tag is a subject the site comes back to,** not a description of one piece. Two questions
  settle it: would a reader who finished this piece want a page of everything else on the
  subject, and would this piece look at home on that page? `/tags/testing` passes both.
  `/tags/idempotent` is the note again with a longer URL.
- **The title names the piece; the tag names the shelf.** The idempotent note is tagged `english`
  and `programming`, not `idempotent` or `retries`. Anyone searching the word finds the note by
  its title.
- **Tag the subject, not the sample.** The dedupe note's example is a JavaScript `Set` and its
  tags are `english` and `programming`, because the note is about the word. A note whose code
  happens to be TypeScript isn't about TypeScript. A post about setting up Next.js is.
- **A page with one entry is a dead end.** For the reader, the pill leads to a page whose only
  link is the piece they just read. For search, it is a thin page in the sitemap with a title and
  one link. It is worth it for a subject more pieces are coming to (`testing`, `react` and
  `nextjs` each have one entry today) and not for a tag made to fit one piece.
- **Few tags with full pages beat many with one.** The home page shows all of them with counts,
  and a long tail of ones is noise there and in the row of pills on every tag page.

## The tags in use

The command is the truth; this table says what each tag is for, so two tags never grow for one
subject. When you add a tag, add a row.

```sh
grep -h -m1 "^tags:" content/posts/*.mdx content/notes/*.mdx | tr -d '[]' | cut -d: -f2 | tr ',' '\n' | sed 's/^ *//' | sort | uniq -c | sort -rn
```

| Tag | What it files | For example |
|---|---|---|
| `english` | A note that explains an English word or phrase as programmers use it: what it means, how to read it, where it comes from | Dedupe, Idempotent |
| `programming` | Paired with `english` on every word note, because the word is explained for the code it turns up in. A note with a subject of its own takes that subject's tag instead, so `programming` isn't on every note | the same notes |
| `testing` | Tests and what they tell you | False positive vs false negative |
| `meta` | A post about this site: why it exists, how it's built, how to write for it | all three posts |
| `writing` | A post about writing on the site: what goes in a post and how | Hello, world; Embedding images, videos and posts |
| `nextjs` | Next.js, the framework the site runs on. Spelt `nextjs`: `next.js` would become `next-js`, a second tag for the same thing | How this site is built |
| `react` | React itself: components, rendering, server components | How this site is built |

A note about an English word used in code gets `[english, programming]`, as the `write-note`
skill says. A post about the site gets `meta`, plus `writing` when it is about what to write and
how, or the tool's tag when it is about a tool.

## Choosing

- **One to three.** One for a piece with one subject (`[testing]`). Two when it sits on two
  shelves (an English word, in programming). Three when it really is about three things, as the
  stack post is about Next.js, React and the site. A fourth is nearly always wrong: on its page
  the piece would surprise the reader.
- **Main subject first.** The pills show in the order written, so the first tag is the one you
  would use to say what the piece is about. `[nextjs, meta, react]` says the post is about
  Next.js first.
- **Reuse before you invent.** Run the command, or open the home page. If a tag in use covers the
  subject, even broadly, use it. Then check nothing you are about to add is a second spelling of
  one that exists: `js` and `javascript`, `test` and `testing`, `next` and `nextjs`. The
  slugifier dedupes identical values only, so a second spelling is a second page.
- **A new tag needs a second piece in sight.** Invent one only when the subject has no tag and
  you can name the next entry that will carry it, or two existing entries should be filed
  together and you add it to both. If you can't, use the nearest tag in use and come back when
  the second piece lands.
- **Pick the level a reader would look on.** `testing`, not `unit-testing` and `false-positives`.
  `nextjs`, not `next-16`: versions date, and the page would need renaming at every release. Two
  tags at the same level are fine on one piece when a reader of either page wants it, as `react`
  and `nextjs` are on the stack post.

## Spelling a tag

- **Write the slug.** Lowercase letters and digits, a hyphen between the words of a two-word
  name: `server-components`. What's in the file is what the pill, the heading, the URL, the feed
  and the tab show, and a value the slugifier has to change is one you can't grep for.
- **Product names lose their punctuation and run together:** `nextjs`. The slugifier would make
  `Next.js` into `next-js` and `C#` into `c`, so a C# tag would be `csharp`. Write the name the
  way people type it into a search box.
- **One word when there is one.** The subject as you'd finish "a note about": testing, React,
  Next.js, writing. No plural for the sake of it: `testing`, not `tests`.
- **Flow form, unquoted,** as every entry does: `tags: [english, programming]`. Quotes are only
  needed for a value with a colon or a hash in it, which a tag never has.
- **It reads as a word on its own.** The tab says `Tagged "csharp" · Vnoit`, a feed reader shows
  it in a category column and a crawler reads it from `article:tag`. If it only makes sense
  inside the repo, it's wrong.

## Never a tag

- **The kind:** `note`, `post`, `blog`, `article`. Notes and posts are already separate and the
  tag page already splits them.
- **The shape or the format:** `tutorial`, `guide`, `howto`, `tips`, `explainer`, `deep-dive`,
  `series`, `part-1`. A tag says what a piece is about, not what sort of piece it is.
- **The audience or the level:** `beginner`, `advanced`, `basics`, `fundamentals`.
- **Buckets:** `misc`, `general`, `other`, `random`, `tech`, `software`, `dev`. A tag that could
  go on everything files nothing.
- **The date or the year.** Every entry has a date.
- **The author or the site:** `vnoit`, `vinoth`, `personal`, `opinion`.
- **The title's own words or the term the piece defines:** `idempotent` on the idempotent note. A
  glossary term isn't a tag either: a `<Term>` link marks a word the piece uses, and the glossary
  page already lists every entry that uses it under "Mentioned in". A tag is a subject the piece
  is about.
- **Things used in passing:** the language of the code sample, the editor, the operating system,
  the test runner.
- **Mood or praise:** `rant`, `quick`, `awesome`, `thoughts`.

## Renaming or merging

A rename is a find and replace across the content, and the old page goes to a 404 with nothing
redirecting, so do it early, while the tag has an entry or two and its page hasn't been shared,
or not at all.

1. Find the files: `grep -l "^tags:.*\bold\b" content/posts/*.mdx content/notes/*.mdx`.
2. Change the value in each, keeping the order of the other tags.
3. When two tags turn out to be one subject, keep the plainer name, or the one with more entries,
   and move the other's entries onto it.
4. Run the command under "The tags in use" and check the old tag is gone, then update the table
   in this skill.
5. In the dev server, open `/tags/<new>` and check the count, then `/tags/<old>` and check it is
   a 404.

## A worked example

Draft frontmatter for a note titled "Mutable vs immutable", whose example freezes an object in
JavaScript:

```yaml
tags: [Mutable, Immutable, JavaScript, Programming, english-words, note, beginner]
```

Fixed:

```yaml
tags: [english, programming]
```

What changed: `Mutable` and `Immutable` are the title, and each would have made a page with this
note and nothing else on it. `JavaScript` is the language of the example, not what the note is
about. `Programming` would have come out as `programming` anyway, but the file should say what
the site shows. `english-words` is a second spelling of `english`, which exists, and would have
split the word notes across two pages. `note` is the kind and `beginner` the audience. What's
left is the pair every word note carries, `english` first because the note is about the words
before it is about the code.

## Workflow

1. Read the finished body and say in a few words what it is about: "an English word used in
   programming", "how this site is built". That phrase names the shelves.
2. Run the command under "The tags in use", or open the home page, and read the table.
3. Pick the tags in use whose pages the piece belongs on. Main subject first. Stop at three.
4. If the subject has no tag, name the next piece that will carry the new one. If you can, add
   it, spelt as a slug and checked against the spellings in use, and add its row to the table in
   this skill, in both copies (`.github/skills` and `.claude/skills`). If you can't, use the
   nearest tag in use.
5. Put them in the frontmatter: `tags: [english, programming]`.
6. In the dev server (`npm run dev`, usually <http://localhost:3000>, or 3001 when 3000 is taken),
   open the entry and click each pill. Each tag page should be one the piece belongs on, with the
   count up by one. Check the home page Tags section for a tag you didn't mean to add or a near
   twin of one in use (`next-js` next to `nextjs` is a typo). View the page source for
   `article:tag` and open `/feed.xml` for the `<category>` lines.
7. Don't commit unless asked. In your reply, give the tags with the reasons and name any tag you
   considered and dropped. If you added a new one, say why the site will come back to it.

## Before you finish

- Is every tag a subject the site comes back to, with the piece at home on its page?
- One to three, main subject first?
- Each one in use already, or new with a second piece in sight and a row in the table?
- Written as the slug: lowercase, no dots, spaces or capitals, and not a second spelling of a tag
  in use?
- Nothing from the never list: no kind, format, audience, bucket, date, title word or sample
  language?
- Checked on the entry page, the tag page and the home page.

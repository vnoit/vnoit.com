---
name: title-and-description
description: Write or check the title and description of a vnoit.com post or note, the two frontmatter fields that travel with a shared link. Use when adding or renaming an entry, filling in a missing description, or when asked for a catchy title, a headline, a hook, clickbait or title options. Always offers three to five title and description pairs, from the plain one to the strongest hook, and waits for the user to pick. Covers where each field shows up, the length limits set by the social card and search results, what search engines and AI agents need, the hooks that earn a click and the clickbait that gets refused, the words to avoid, a worked example and how to check the result in the dev server. How the words sound is the writing-voice skill.
---

# Title and description

The `title` and `description` in a post's or note's frontmatter are the whole piece for anyone who
hasn't opened it. They are what a search result shows, what the card shows when the link is pasted
into X, LinkedIn, Slack or WhatsApp, what a feed reader lists and what an AI agent reads before it
decides whether to open the page or quote it. The body can be a thousand words; most people only
ever see these two lines.

The two lines have two jobs: make a stranger want to open the page, and make what they find
match. So you write them after the body, from what the body says, and you never settle on one
pair yourself. You offer three to five, from the plain one to the one with the strongest hook,
and the user picks.

This skill covers the two fields. How the words sound is the `writing-voice` skill. The rest of
the frontmatter and the body are the `write-note` skill, and `mdx-components` shows where the
fields are wired up.

## Where they show up

Everything below is generated from the two fields; nothing is maintained by hand.

| Place | Title | Description |
|---|---|---|
| Browser tab and search result | `<title>`, as "Title · Vnoit" (the template in `src/app/layout.tsx`) | `<meta name="description">`, the snippet under the link |
| Shared-link card | `og:title` and the card image, where it is drawn at 72px | `og:description` and the card image, where it is drawn at 30px under the title |
| The page | The `h1` and the last breadcrumb | A post shows it under the `h1` as a standfirst; a note doesn't show it on the page |
| Lists | Every list | Under the title on `/blog`, `/notes`, their paged archives and the posts on a tag page. Not for notes on the home page or a tag page, and not in a glossary's "Mentioned in" |
| `/feed.xml` | `<title>` | `<description>`, the summary a feed reader shows |
| Structured data | `headline` in the `BlogPosting` JSON-LD | `description` in the same block |

The card is `src/components/social-image.tsx`: 1200 by 630, dark, the site name top left, the
title and description in the middle and the domain at the bottom. Its URL is the `og:image` in the
page's `<head>`. Some apps, X among them, show the image with little or no text beside it, so what
is drawn on the card is often all a reader gets.

## Two readers

A machine and a person read these lines, and they want different things.

**The machine** is a search engine or an AI agent (ChatGPT search, Perplexity, Google's AI
answers, Copilot). It fetches the page, reads the `<title>`, the meta description, the JSON-LD and
the first paragraph, then decides whether the page answers a question. It wants the term, spelt
the way people type it, and a fact it can quote. "Idempotent means doing something once or many
times leaves the same result" can be quoted as an answer; "a deep dive into idempotency" can't. It
also wants the two fields to agree with the body: a page that promises something it doesn't
deliver gets dropped by the agent that opened it, and search engines rewrite a title they don't
trust.

**The person** is scrolling X, LinkedIn or Slack on a phone. The card gets about a second between
two others. "Idempotent" is accurate, and nobody stops for it. The person wants a reason to open
it now: something at stake, a number, a question they have asked themselves, a picture they can
see.

A good pair serves both. Between the title and the description there is always the term and the
quotable fact for the machine, and there is always a hook for the person. The machine's rules:

- **The term in the first words** of the title or, when the title is the hook, of the description.
- **Say the thing, don't point at it.** A description that teaches something gets quoted; one
  that promises to teach gets skipped.
- **Stand alone.** No "this post", "below", "here", "as I wrote last week", "the new version".
  The card is read with no page around it and no date on it.
- **Be checkable.** "A SQL update run five times" says more than "real-world examples".
- **One page per idea.** Two entries with the same title compete in search and leave an agent
  guessing which to cite. List the existing titles first:
  `grep -h -m1 "^title:" content/posts/*.mdx content/notes/*.mdx`.

## Hooks that earn the click

The honest kind of clickbait is a fact from the body that the reader wants resolved. Six kinds,
each with examples drawn from the notes:

- **The stake.** What goes wrong. "Idempotent: why it's safe to retry a DELETE but not a POST."
  "Dedupe: why your API gets 5 calls when 3 would do."
- **The surprise.** Something true that sounds wrong. "Positive isn't good news: false positive
  vs false negative." "DELETE is idempotent even when the second call returns 404."
- **The number.** The figures from the example. "Ten presses, one lift: what idempotent means."
  "Five orders, three users, three API calls: that's dedupe."
- **The question.** One the reader has typed into a search box, which the description then
  answers. "Is DELETE idempotent if the second call returns 404?" "Which is worse, a false
  positive or a false negative?"
- **The picture.** The everyday scene the note is built on. "Your smoke alarm is a unit test."
  "The test that passes until 1 January 2027."
- **The first person,** in a post only. "The smallest stack I could live with."

What holds for every hook:

- **The hook is a fact, not an adjective.** The pull comes from the stake, the number or the
  question. Never from powerful, essential, game-changing, must-know or any other praise word.
  Sentence case, no exclamation marks and no dashes, as the `writing-voice` skill says.
- **The body pays it off in the first screen.** If the reader can't find the lift, the 404 or the
  stock figure before the first scroll, either the title changes or the body does.
- **Lead with the half the reader can't guess.** "Idempotent: why it's safe to retry a DELETE but
  not a POST" works because the second half is the thing they want to know. The colon is the
  payoff, the way the voice skill uses it in prose.
- **A question is answered by the description.** The reader can get the answer from the card
  alone. That's what makes it honest, and what makes it quotable.

## Clickbait that gets refused

Don't offer these, even as the bold option. A reader who feels tricked doesn't come back. An
agent that opened the page drops it, and a search engine rewrites a title that misrepresents the
page.

- **Withholding.** "You won't believe", "this one trick", "the reason will surprise you", "here's
  why" without the why. Say the why.
- **Overclaiming.** "Everything you need to know", "the ultimate guide", "the only X you'll ever
  need", "master X in 5 minutes", "will change how you code".
- **Manufactured drama.** "Stop doing this", "X is dead", "developers hate this", "the harsh
  truth about".
- **A list that isn't there.** "7 things" when the note has two examples.
- **A promise the body doesn't keep.** The commonest one and the one that does the damage.

## The title

- **Two shapes.** Plain: the term or what the piece tells ("Idempotent", "How this site is
  built"). Hooked: the term, a colon and the payoff ("Idempotent: why it's safe to retry a DELETE
  but not a POST"), or the hook alone with the term left to the description ("Ten presses, one
  lift: what idempotent means", "Your smoke alarm is a unit test").
- **Sentence case:** only the first word, proper nouns and acronyms capitalised. Code names keep
  their own letters: "Next.js", "MDX", "DELETE". A pair uses "vs" with no full stop.
- **Under about 60 characters.** The tab and the search result add " · Vnoit"; search cuts at
  around 60; the card draws the title at 72px, about 30 characters a line, so 60 is two lines
  with room for the description under it. The plain option is usually under 40.
- **A hook, not a pun.** The hook is a fact the reader wants resolved; a pun is a joke that needs
  the body to land. No puns, no in-jokes, no "Part 2".
- **Nothing that is added for you:** not the site name, not "by Vinoth", not the date, not a tag.
- **No full stop at the end and no dash.** A colon only when what follows is the payoff, not a
  subtitle: "Idempotent: why it's safe to retry a DELETE but not a POST", never "Idempotent: what
  it means and why it matters".
- **The slug is the plain form, whatever title is picked.** `content/notes/idempotent.mdx` is
  `/notes/idempotent` even when the title is a hook, because the URL is where the term lives and a
  short URL shares better. And never rename a file to match a new title: links to the old URL are
  already out there.

## The description

- **One or two sentences, 70 to 160 characters.** Search cuts at about 160 on a desktop and 120
  on a phone; the card draws it at 30px, about 70 characters a line. Count it:
  `printf '%s' "the description" | wc -m`.
- **It does whichever job the title didn't.** Under a hook title it carries the term and the
  definition in its first sentence, in the body's own words: "Idempotent means doing something
  once or many times leaves the same result." Under a plain title it carries the hook in its
  second sentence: "Ten presses, one lift. Run the wrong UPDATE five times and 10 in stock
  becomes 5."
- **Under a question, it answers first.** "Yes, by the state on the server: after one call or
  five, user 5 is gone." Then the definition.
- **It names the concrete things:** the lift, the 404, the hardcoded year. Not "with examples".
- **Don't repeat the title.** The two are shown together everywhere. For a note titled
  "Idempotent" the description still starts "Idempotent means", because the sentence needs the
  word; it doesn't start "A note about idempotent".
- **Plain text only.** It goes into a `<meta>` tag, the feed, the JSON-LD and the card as raw
  text: no Markdown, no backticks, no `<Term>`, no links. Write Set, not `` `Set` ``. Straight
  quotes, with no double quotes inside it because the field is itself in double quotes.
- **Same voice as the body.** A note's description says "you" or nothing; a post's can say "I".
  Present tense. Nothing from the refused list above or the `writing-voice` list of tells.
- **Ends with a full stop.**
- **For a post, the body's first paragraph must not repeat it,** because the description is
  printed right above it as the standfirst. A note doesn't show it on the page, so it can share
  the body's first sentence.

Every post and note gets one. Without it the search result shows whatever the engine picks, the
card is a title on a dark background, the feed item has no summary and the JSON-LD has no
description.

## Offer options, then wait

- **Three to five pairs.** Each is a title with the description that goes with it, because the
  description changes with the title.
- **Option 1 is always the plain one:** the term, or what the piece tells. It reads best in the
  notes list and is the one to fall back on.
- **Every other option uses a different hook** from the list above, so the user chooses between
  kinds, not between three wordings of the same idea. Not two questions, not two stakes.
- **Show the counts** in brackets after each title and description.
- **Say which you'd pick and why, in one line.** Then stop. Use a pick-one prompt if your tools
  have one; otherwise number the options in the reply and wait. Nothing goes into the frontmatter
  until the user picks, unless they've said to pick for them, in which case take your own
  recommendation.
- **Take a mix or an edit as a pick.** The user may want the title from 2 with the description
  from 4, or a reworded line. Re-count and carry on.
- **When checking an existing pair,** say in one line what's wrong with it, then offer options the
  same way, with the current pair as option 1 if it passes.

## A worked example

The idempotent note, offered:

```text
1. Idempotent (10)
   Idempotent means doing something once or many times leaves the same result. Ten presses,
   one lift. Run the wrong UPDATE five times and 10 in stock becomes 5. (157)
   Plain title, hook in the description.

2. Idempotent: why it's safe to retry a DELETE but not a POST (58)
   Idempotent means doing something once or many times leaves the same result. When a
   request times out and you retry, either nothing changes or stock drops twice. (160)
   The stake.

3. Is DELETE idempotent if the second call returns 404? (52)
   Yes, by the state on the server: after one call or five, user 5 is gone. Idempotent
   means doing something once or many times leaves the same result. (148)
   The question, answered on the card.

4. Ten presses, one lift: what idempotent means (44)
   Idempotent means doing something once or many times leaves the same result. It's why a
   DELETE is safe to retry and an UPDATE that takes 1 from stock is not. (156)
   The number and the picture.

I'd take 2: the term is first for search, the retry is where most people meet the word,
and the note answers it in the DELETE section and the stock example.
```

Not offered for the same note: "Understanding Idempotency: A Deep Dive for Developers" (title
case, a subtitle and no fact), "The one HTTP method you're retrying wrong" (withholding, and not
what the note is about) and "Idempotency will change how you write APIs" (overclaiming).

The same shapes for the other kinds of entry:

- **A pair note.** "Positive isn't good news: false positive vs false negative" (58) with "A
  false positive is an alarm when nothing is wrong. A false negative is silence when something
  is. One wastes your time, the other ships the bug." (145). Or the question: "Which is worse, a
  false positive or a false negative?" (53) with "The false negative, because it ships the bug. A
  false positive is an alarm when nothing is wrong and a false negative is silence when something
  is." (147).
- **A word note.** "Dedupe: why your API gets 5 calls when 3 would do" (49) with "Dedupe, short
  for deduplicate, means removing repeated copies so only one of each remains. An array, a Set in
  JavaScript and a list of ids before an API call." (158).
- **A post.** "The smallest stack I could live with" (36) with "How this site is built: Next.js,
  MDX files on disk and Tailwind, and why there's nothing else." (94). The body's first line pays
  it off: "I wanted the smallest stack that still felt pleasant to write in and maintain."

## Workflow

1. Write or read the body first. Everything in the two fields comes from what's there.
2. Pull out the raw material: the one-sentence definition or point, and every fact that could
   hook: the stake, the numbers, the question the piece answers, the everyday picture.
3. Write option 1, the plain pair. Then two to four hooked pairs, each a different kind. Check no
   title is already in use.
4. Count every title and description. Read each pair as one block, the way the list and the card
   show them; if a description repeats its title, cut the repeat.
5. Offer the options with your pick, and stop.
6. When the user picks, put the pair in the frontmatter in double quotes: `title: "..."` and
   `description: "..."`.
7. In the dev server (`npm run dev`, usually <http://localhost:3000>, or 3001 when 3000 is taken),
   open `/blog` or `/notes` to see them together in the list, then the entry page. View the page
   source for `<title>`, `<meta name="description">` and the `og:image` URL, then open that URL
   to see the card.
8. Don't commit unless asked. In your reply, show the pair that went in and keep the others
   listed, so the user can swap later.

## Before you finish

- Three to five pairs offered, option 1 plain, the rest each a different hook, counts shown, one
  recommended and nothing written until the user picked?
- Does every hook come from the body and get paid off in the first screen? Nothing from the
  refused list?
- Between the title and the description, is the term in the first words of one and a quotable
  fact in the other?
- Title under about 60 characters, sentence case, unique on the site, no pun, no subtitle, no
  dash, no full stop?
- Description 70 to 160 characters of plain text ending in a full stop? Under a question title,
  does it answer first?
- Does a post's first paragraph avoid repeating the description?
- Anything from the `writing-voice` tells? Any praise word, exclamation mark, dash, curly quote or
  Oxford comma?
- Checked in the list, on the page and on the card.

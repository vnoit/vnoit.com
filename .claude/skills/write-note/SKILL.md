---
name: write-note
description: Write or edit a note in content/notes for vnoit.com. Use when adding a note, turning pasted chat content into a note, restructuring one, or rewording a line. Covers the note shape, length, headings, code blocks, callouts, tags and the plain-text fallback for RSS. How the words sound is the writing-voice skill and diagrams are the note-diagram skill.
---

# Writing a note

A note on vnoit.com explains one idea at a time. It can be about anything: a word, a concept, a
pattern, a tool, a habit. The first notes happen to be English words used in programming (*dedupe*,
*idempotent*, *homogeneous vs heterogeneous*, *false positive vs false negative*), but that is a
starting point, not a rule. A note is a quick read: what the idea means and one or two examples. It
stands alone and doesn't assume the reader has seen any other note.

Read the existing notes in `content/notes/` before writing. They are the reference for shape and
tone. This skill covers the parts of a note and their order; the `writing-voice` skill covers how
the words sound, the `note-diagram` skill covers the pictures, and the `mdx-components` skill lists
every component and Markdown feature a note can use. The two frontmatter lines a reader sees before
opening the note are the `title-and-description` skill, and which tags it gets is the `tags` skill.

## Workflow

1. Read one or two existing notes in `content/notes/` to match their shape.
2. Create `content/notes/<slug>.mdx`, where the slug is the plain title (the term) in kebab-case,
   whatever title the user picks later. The page is `/notes/<slug>`.
3. Write the frontmatter, then the body in the order under "Shape". Then come back for the
   `title` and `description`: offer the options from the `title-and-description` skill and let
   the user pick before you fill them in.
4. Open the page in the running dev server (`npm run dev`, usually <http://localhost:3000>, or 3001
   when 3000 is taken) and read it once as a reader would.
5. Run `npx tsc --noEmit` and `npm run lint`.
6. Don't commit unless asked. In your reply, say what you changed from the draft and what you left
   out, so the user can pull anything back.

## Frontmatter

```yaml
---
title: "Homogeneous vs heterogeneous"
date: 2026-12-29
description: "Homogeneous means every part is the same kind, heterogeneous means the parts differ. An array of numbers against one mixing a number, a string and a boolean."
tags: [english, programming]
---
```

- `title` is quoted and in sentence case. Only the first word, proper nouns and acronyms are
  capitalised: "Dedupe", "False positive vs false negative". Pairs use "vs" with no full stop. It
  can be the plain term or a hooked form with a colon ("Idempotent: why it's safe to retry a
  DELETE but not a POST"); the user picks from the options the `title-and-description` skill
  offers.
- `date` is today, unquoted, as `YYYY-MM-DD`. Notes sort by date, then by title.
- `description` is one or two plain-text sentences, 70 to 160 characters, that say what the note
  says: the definition and the hook, whichever the title didn't carry. It is the search snippet,
  the text on the shared-link card and the feed summary, so every note gets one. It is picked
  with the title, from the same options.
- `tags` are lowercase single words that name the subject. Reuse existing tags before inventing
  one: `english`, `programming`, `testing`. A note about an English word used in code gets
  `[english, programming]`; a note about something else gets tags for that subject. Choosing
  them, and when a new one is justified, is the `tags` skill.
- `updated` and `draft: true` exist but are rarely needed.

## Shape

The order is fixed. Not every note has every part, but what it has comes in this order.

1. **Definition.** One or two sentences, no heading, the idea in bold: "**Idempotent** means that
   doing something once or doing it many times leaves the same result." A pair gets one short
   paragraph per term. If the note is about a word and its roots help, one line here: "Both words
   come from Greek: *homo* = same, *hetero* = different, *genos* = kind."
2. **A tiny illustration**, if it fits in a line or two. A text diagram in a `text` code block
   (`[3, 1, 3, 2, 1]  →  dedupe  →  [3, 1, 2]`), or two everyday contrasts as bullets (a lift call
   button is idempotent, a TV power button is not).
3. **How to read the name**, only when the name itself trips people up. "Reading the two words" in
   the false positive note explains that *positive* is what the test said and *false* is whether it
   was right. It sits here, not at the end, because the reader needs it before the examples.
4. **Examples.** Headed `## Example: an array` for one, `## Example 1: a smoke alarm` and
   `## Example 2: a unit test` for two. Each example is a sentence or two to set the scene, then the
   code or diagram, then a line that says what happened, then an optional one-line takeaway in a
   callout.
5. **Why it matters**, or a question the reader will have, such as `## Is DELETE idempotent?`. Give
   both views as bullets, then say which one wins and why.
6. **The word itself**, last, and only when the note is about a word: `## The "de-" prefix`,
   `## Where the word comes from`. Origin, pronunciation, related words. This is the first part to
   trim if the note runs long, and a note about a concept or a tool skips it.

A note has one or two examples. If a second example says the same thing as the first, drop it.
Examples don't have to be code: the smoke alarm and the lift button were not.
When an example is code, use JavaScript, TypeScript or SQL, which is what the other notes use. A
note about one language can use that language.

## Length

Short beats complete. When the user pastes a chat, don't carry the whole thing over. Keep:

- the definitions, in the user's words where they are right;
- one or two examples;
- a word list of about five items, not fifteen;
- one caveat at most, in a callout.

Drop comparisons that restate the definition, long lists, exceptions to the exceptions,
explanations of tools, and anything that needs its own note. If a limit is worth knowing but would
make the note longer (a `Set` doesn't dedupe objects that merely look the same), leave it out and
mention it in your reply instead.

## English

How the words sound is the `writing-voice` skill: plain words a colleague would say, short
sentences in the second person, the point before the example, a verdict rather than a balanced
ending, British spelling, no dashes and no Oxford comma. Read it before writing, and run the draft
past its list of tells before you finish. The reader is a working programmer who may be meeting the
idea for the first time, often on a phone, and whose first language may not be English: explain
the English, not the programming.

## Formatting

- Headings are `##` only, sentence case and short: a noun phrase ("Other HTTP methods"), an example
  label ("Example: a database update") or a question ("Is DELETE idempotent?"). A heading needs at
  least a sentence of its own under it; never put one over a lone callout or diagram.
- Bullets lead with bold and a colon, or a bold full sentence, and the items in one list share the
  same shape:

  ```md
  - **By the response: no.** You sent the same request twice and got two different answers.
  - **By the state on the server: yes.** After one call or five, user 5 is gone.
  ```

- Inline code for identifiers, methods, values and status codes: `DELETE /users/5`, `'active'`,
  `Set`, 404.
- Code blocks always name a language: `ts`, `js`, `sql`, or `text` for arrow diagrams. When the
  code is a file, name it: ` ```ts title="apply-discount.ts" `. Put a function and its test in
  separate blocks, as separate files, with a real `export` and `import`. Test files end in
  `.test.ts`.
- Keep code lines under about 90 characters so the block doesn't scroll sideways. Label lines with
  a trailing comment where it helps: `-- idempotent`, `-- not`, `// [3, 1, 2]`,
  `// should be price - (price * percent) / 100`.
- Keep code minimal: one function, one test, `test` and `expect` only, no framework setup.
- Links are rare. Link to a primary source (the HTTP spec) with descriptive text ("Its spec").
  Never `[1]`, `[2]` reference lists, and not vendor blogs or MDN.
- A word that has no plain substitute stays, and its first use gets a `<Term>` link to the
  glossary; add the entry in `content/glossary/` if it's missing. The `writing-voice` skill says
  when a word qualifies and how the entry reads.
- Wrap prose at about 100 characters, as the existing files do.

## Callouts

```mdx
<Callout type="note">

The false positive is annoying. The false negative is dangerous.

</Callout>
```

Keep the blank lines inside the tags, or the markdown won't render. Use a callout for the
takeaway that closes an example, or for a caveat at the end of a section (the "de-" words that
aren't an undo). One per example at most, and it closes the section it belongs to rather than
getting a heading of its own. If the bullets above already make the point, don't add one. The
label is "Note"; `type="tip"` and `type="warning"` exist but no note has needed them.

## Examples and numbers

- Use code people actually write, not toy code: `UPDATE products SET stock = stock - 1`, a
  hardcoded copyright year, a discount that happens to work for a price of 100.
- Pick numbers so the reader can see where every result comes from: stock of 10 run five times is
  5; five orders from three users is 3 calls, not 5. State the starting value before the end value.
- Use the same numbers, names and values in the text, the code and the diagram. If one changes,
  change all three.
- Choose inputs that make the wrong case visibly wrong: a price of 200 shows the discount bug that
  a price of 100 hides.
- Check the example holds from every angle. Burnt toast was dropped as the false positive because
  the alarm really did smell smoke; shower steam has no smoke and no fire, so it works. A bank
  balance became shop stock because real payment systems don't update a bare balance.

## Diagrams and the RSS fallback

A diagram helps when there are several combinations, steps or states to hold in your head: four
outcomes of an alarm, three steps from table to API, five runs side by side. It doesn't help when
one line of text already shows the idea, like the dedupe arrow line. When in doubt, offer one in
your reply rather than adding it.

Place it as `<DedupeDiagram />` on its own line, with blank lines around it, right after the
sentences it illustrates. The RSS feed strips components, so the sentences before and after must
carry the example on their own: a feed reader should not notice anything missing. Building the
component is the `note-diagram` skill.

## Turning a pasted chat into a note

The user often pastes a conversation: a definition, follow-up questions, answers. To make it a note:

1. Keep the definitions, mostly word for word. Fix factual slips and say so in your reply
   (attach/detach isn't "de-" added to "attach", so it doesn't belong in that list).
2. Drop the questions. A long note can turn one into a heading ("Does debug mean finding bugs or
   removing them?"), but a short note has no headings between the definition and the example.
3. Cut to the length above.
4. Match the site's languages: `True` becomes `true`, "integers" becomes "numbers".
5. Replace tutor endings with an answer, or with a both-views section.
6. In your reply, list what you changed and what you left out.

## Before you finish

- Definition first, with the idea in bold; anything about the word itself last.
- A `title` and `description` the user picked from the `title-and-description` options, with the
  description 70 to 160 characters.
- One or two examples, each ending in a result line or a callout.
- British spelling, no dashes, no Oxford comma, sentence-case headings and nothing from the
  `writing-voice` list of tells.
- Every code block has a language, and a `title` if it stands for a file.
- Numbers match across text, code and diagram.
- The text still reads fine with the diagram removed.
- Page checked in the browser; `npx tsc --noEmit` and `npm run lint` pass; nothing committed.

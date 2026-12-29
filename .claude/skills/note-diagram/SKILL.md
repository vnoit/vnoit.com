---
name: note-diagram
description: Build, change or remove a diagram for a vnoit.com note or post. Use when a note needs a picture of outcomes, steps, state over time or two views of the same data, or to decide whether it needs one at all. Covers the four diagram patterns, the card and colour style, light and dark themes, phone widths, where the file goes and how to register it for MDX.
---

# Diagrams for notes

A diagram on vnoit.com is a small React component in `src/components/diagrams/`, built from
Tailwind cards, real text and the occasional inline SVG. It is not an image, a screenshot, a Mermaid
chart or a charting library. Because it is code, it uses the site's theme tokens, works in light and
dark mode, reflows at phone width, and can compute its values from the same data the note talks
about.

Read the existing diagrams before drawing a new one. They are the reference for style, and most new
diagrams are one of the patterns below with different data. The words around the diagram are the
`write-note` skill.

## Does the note need one?

Add a diagram when the reader has to hold several things in their head at once:

- combinations, like the four outcomes of a smoke alarm (fire or no fire, rings or silent);
- steps, like ids going from a table through dedupe to an API;
- state over time, like a value after each of five runs;
- the same thing seen two ways, like a response and the server's state.

Don't add one when a line of text already shows it. `[3, 1, 3, 2, 1]  →  dedupe  →  [3, 1, 2]`
in a `text` code block is the diagram; a drawn version would say the same thing and take more
space. When a note has no diagram and could use one, offer it in your reply rather than adding it
unasked.

## The four patterns

**Outcome grid** (`smoke-alarm-diagram.tsx`). A `grid-cols-2` of cards, one per combination. Each
card has a small SVG scene, a verdict line with a tick or cross icon, a one-line description in
muted text and, on the wrong outcomes only, a pill saying how bad it is ("Annoying", "Dangerous").
Correct cards stay neutral so the mistakes stand out.

**Pipeline** (`dedupe-diagram.tsx`). Step cards separated by labelled arrows ("dedupe", "fetch").
Each step has a title, a list of items and a result line ("5 rows", "3 ids", "3 calls, not 5"). On
phones the steps stack and the arrows point down; from `sm:` they sit in a row and the arrows
rotate to point right. A short list inside a step can run horizontally on phones to save height.

**Side by side** (`array-types-diagram.tsx`). Two cards of the same shape, the simple, same or
correct case on the left. Each card has a title, its items and a summary line that says what to
notice ("Every item is the same type").

**State over time** (`idempotent-diagram.tsx`). Two side-by-side cards whose rows are "Start" and
then "Run 1" to "Run 5" or "Call 1" to "Call 3", each value in a mono chip coloured by outcome. The
rows stay level across the two cards with `row-span-3 grid grid-rows-subgrid`, even when a title
wraps.

Reuse these before inventing a new one. Two diagrams for the same note share one file and its
helpers, as `IdempotentDiagram` and `DeleteDiagram` do.

## Style

Wrap the whole diagram in `MediaFigure` from `@/components/embeds/media-figure`. It adds
`not-prose` and the vertical spacing, and takes an optional `caption`.

**Cards**

```tsx
<div className="rounded-lg border border-border bg-faint p-3 sm:p-4">
```

**Text.** Titles are `text-sm font-semibold`; descriptions, results and summaries are
`text-sm text-muted`; small labels are `text-xs text-muted`. Values are `font-mono`, usually in a
chip: `rounded-md border` plus a colour, with a fixed width when chips line up in a column
(`w-20 sm:w-28`) or `size-7` for a single id.

**Theme tokens only:** `bg-faint`, `border-border`, `text-muted`, `text-fg`. Never a raw grey or a
hex value, so both themes work without extra classes.

**Colours mean something,** and the same thing in every diagram:

| Colour | Means | Chip classes |
|---|---|---|
| emerald | correct, same, idempotent, the good case | `border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400` |
| amber | annoying, changing, the "not" case | `border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400` |
| red | dangerous; the worst case only | `border-red-500/50 bg-red-500/15 text-red-700 dark:text-red-400` |
| sky | a neutral highlight, a type, a third category | `border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-400` |
| neutral | the starting state, before anything happens | `border-border text-muted` |

Tints are light: `/15` backgrounds, `/50` borders, text in the `700` shade with a `dark:` `400`
variant. Plain coloured text without a chip uses the `600` shade: `text-amber-600
dark:text-amber-400`. When the note says one mistake is worse than the other, tint the whole card
and add a pill: mild for the annoying one (`border-amber-500/40 bg-amber-500/5`), stronger for the
dangerous one (`border-red-500/50 bg-red-500/10`).

**Icons and scenes** are inline SVG in the Lucide line style:

```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
```

Scenes (a flame, a shower, a plant, a dead battery) are drawn in a `160 × 100` viewBox with the
same stroke settings, kept to a few paths, and coloured with classes like `text-orange-500` or
`text-sky-500`. Draw the least that is still recognisable.

**Layout.** `grid gap-3 sm:gap-4`. Design for a 375px-wide phone first. Stack with
`sm:grid-cols-2` unless each card is narrow enough to sit two across on a phone, as the outcome
grid and the state cards do. Nothing may overflow sideways. When cards sit side by side, their rows
line up.

**Markup.** `ul`, `ol` and `li` for lists of items. Text is real text, not text inside SVG, so it is
selectable and takes the theme. Arrows and drawings get `aria-hidden="true"`.

## Content

- Use the same numbers, names and values as the note's text and code. The dedupe diagram uses
  3, 1, 3, 2, 1 because the `Set` example above it does; the stock diagram counts 10 down to 5
  because the text says five runs.
- Compute values instead of typing them: `[...new Set(orders.map((order) => order.userId))]`,
  `String(10 - run)`. Then they can't drift from the text.
- Every card ends with a summary line that says what to notice: "Same result after every run",
  "3 calls, not 5".
- Labels are short, in sentence case, without full stops, and reuse the words from the text: "Set
  status to active", "Take 1 from stock".
- Show one more step than the text if it makes the pattern obvious. The text describes two
  `DELETE` calls; the diagram shows three so the 404 clearly settles.
- Names of people are short and realistic (Asha, Ravi, Meera).

## Code

- File: `src/components/diagrams/<topic>-diagram.tsx`, kebab-case, one file per note. Rename the
  file if the only export left no longer matches its name.
- A named export in PascalCase ending in `Diagram`, with a one-line JSDoc comment saying what it
  shows.
- A server component: no `"use client"`, no state, no props. Data lives in constants at the top of
  the file, typed with a small interface (`Row`, `Item`).
- Small helpers (`Card`, `Step`, `Arrow`, `Group`) live in the same file, not in a shared module.
- Register it in `src/components/mdx-components.tsx`: add the import next to the other diagram
  imports, and the name to `mdxComponents` under "Components available in MDX by name", in
  alphabetical order.
- Use it in MDX as `<IdempotentDiagram />` on its own line, with a blank line before and after.
- When a diagram leaves a note, delete the component, its import and its registration too.

## The RSS fallback

The feed strips every component and has no fallback for diagrams. The sentences around the diagram
must carry the example on their own; a feed reader should not notice anything missing. If the
diagram says something the text doesn't ("the false positive is the annoying one"), say it in the
text as well.

## Verify

1. `npx tsc --noEmit` and `npm run lint`.
2. Open the note in the dev server (`npm run dev`, usually <http://localhost:3000>, or 3001 when
   3000 is taken). Check the diagram in light and dark mode and at phone width, with a screenshot
   at about 375px wide. Nothing overflows and the rows line up.
3. Don't commit unless asked. In your reply, say which pattern you used, what the colours mean and
   what you checked.

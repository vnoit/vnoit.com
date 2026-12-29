---
name: writing-voice
description: How writing on vnoit.com sounds, so every note, post, glossary entry and label reads like the same person and not like generated text. Use when writing or editing any prose on the site, rewording a sentence, turning a draft that sounds like AI into plain English or checking spelling, punctuation and emphasis. Covers the reader, word choice (plain over formal, with a glossary link when no plain word exists), sentence shape, how to be direct, the tells of machine-written text, British spelling and the rules on dashes, commas, quotes, numbers, bold and italics. The parts of a note and their order are the write-note skill.
---

# How vnoit.com sounds

Everything on the site reads like one person explaining something to a colleague at the next desk.
Plain words, short sentences and one real example with numbers you can check, then a straight
answer at the end. The notes in `content/notes/` are the reference: read one before you write
anything, and read your draft against it after.

This skill is about how the words sound. The parts of a note and their order are the `write-note`
skill, the components are `mdx-components`, the pictures are `note-diagram`, the title and
description are `title-and-description` and the tags are `tags`.

## The reader

A working programmer, often on a phone, who may be meeting the idea for the first time. English
may not be their first language. So explain the English, not the programming:

- **Technical words are fine.** The reader knows what a `Set`, a status code, a retry and a unit
  test are. Don't explain those, and don't apologise for skipping them.
- **Every other word is one you would say out loud.** The only words a reader should ever need
  to look up are the term the piece is about, which the piece explains, and a word linked to the
  glossary, which explains itself in a tooltip. If any other word would send them to a
  dictionary, swap it.
- **Explain the parts of a name that trip people up.** The false positive note spends a section on
  what *positive* and *false* each mean, because the words mislead. The idempotent note says how
  the word is pronounced, and explains what "power" means in maths before it builds on "same
  power".

## Words

Use the word you would say. The notes say *run*, not *execute*; *call*, not *invoke*; *send*,
not *transmit*; *fetch*, not *retrieve*; *remove*, not *eliminate*; *the same*, not *identical*;
*takes away 1*, not *decrements*; *check*, not *validate*; you *meet* an idea, you don't
*encounter* it. The same swap applies across the board:

| Say | Not |
|---|---|
| use | utilise, leverage |
| help | assist, facilitate |
| need | require |
| start, stop | initiate, commence, terminate |
| show | demonstrate, illustrate |
| change | modify, alter |
| happen | occur |
| has, is made of | possesses, comprises |
| enough | sufficient |
| about | approximately, regarding |
| before, after | prior to, following |
| to | in order to |
| because | due to the fact that |
| so | therefore, thus, hence, as a result |
| then | subsequently |
| but, though | however, when it starts a sentence |
| also, too | additionally, furthermore, moreover |
| many, a lot of | numerous, a plethora of, a myriad of |
| make sure | ensure |

- **A plain word is not a weak word.** It's a word the reader doesn't have to translate. A
  technical term earns its place by saying something a plain word can't; the test is precision,
  not how clever it sounds.
- **Explain a term before you lean on it.** A word that is the subject gets its plain meaning in
  the first sentence: "**Dedupe** is short for *deduplicate*: removing repeated copies so only one
  of each remains." Say it once, plainly, then use the term freely and don't explain it again.
- **When there is no plain word, use the right one and link it.** Some words have no everyday
  substitute: *idempotent* in a note about retries, *frontmatter* in a post about the site. Don't
  write around them. Use the word, and wrap its first use in the piece in
  `<Term id="idempotent">idempotent</Term>`, so the meaning is one tap away in a tooltip and the
  reader never leaves the page. If `content/glossary/` has no file for it, add one: a `term` in
  the frontmatter and a definition in this voice, one paragraph that stands alone, because that
  paragraph is the tooltip. When a note already explains the word at length, keep the entry to
  that paragraph and link to the note from it. The build fails on an id with no file, and the
  feed shows the linked words as plain text, so the sentence must still read without the link.
  The `mdx-components` skill has the frontmatter fields.
- **Name the context instead of generalising.** "In JavaScript, a `Set` does this for you", not
  "most languages have a way to do this". A claim about one place you can stand behind beats a
  claim about everywhere.
- **Phrasal verbs are fine, idioms are not.** "Sets it off", "takes away", "fill in" and "ships
  the bug" are everyday English. "Low-hanging fruit", "silver bullet", "under the hood" and "boils
  down to" need cultural knowledge, so say the plain thing instead.
- **British words as well as British spelling:** lift, shop, maths, full stop. Code keeps its own
  spelling and its own words: `color`, `serialize`.
- **No praise words.** Nothing is powerful, elegant, robust, seamless, crucial, essential, key or
  a game-changer. If something matters, say what goes wrong without it: "This matters because it
  makes retries safe. If a request times out, you don't know whether it reached the server."
- **No filler adverbs:** simply, easily, basically, essentially, effectively, truly, really.
  "Just" and "actually" stay only when they do a job: "the 'de' is just part of the word", "there
  was actually no bug there".
- **Contractions:** it's, doesn't, isn't, that's, you'll. Writing them out sounds stiff.

## Sentences

- **Say the sentence before you write it.** In your head, lips moving, as if to the colleague.
  Then read the whole draft back the same way. Flab shows up in the mouth before it shows on the
  page, whether it's the kind that sounds like a company announcement or the kind that sounds like
  a paper.
- **One idea a sentence, and not every sentence the same length.** A short sentence after a longer
  one lands the point: "Press it once or ten times, the lift comes once." "Each press flips the
  state."
- **Say who does what.** "You run the query", not "the query is run". Build the sentence on what a
  thing does, not on what it is. A passive is fine when the doer doesn't matter: "each user is
  fetched only once".
- **Present tense, second person.** "You run each query five times." "You have to check what each
  item is first." No "we", no "one", no "the developer". A note never says "I".
- **Set a scene with "Say" or "Take".** "Say a shop has 10 of a product in stock." "Take a smoke
  alarm." Not "Consider the following scenario" or "Imagine that".
- **A colon delivers the payoff.** "It's a test for one thing: is there a fire?" "They don't mean
  good and bad here: a positive result is usually bad news, because it means a bug." A full stop is
  a stop. A colon says something is coming. The colon does the work a dash does in other people's
  writing.
- **Join with the small words:** so, then, but, because, though. "So `DELETE` is idempotent, and
  it's safe to retry." "Not every 'de-' word is an undo, though." A sentence can start with "So"
  or "But".
- **Don't repeat a connector** in two sentences in a row ("though ... though", "so ... so").
- **A question is answered in the next sentence.** "Is that idempotent? There are two ways to
  look at it:" Never a question left hanging, and never two in a row.
- **No exclamation marks and no emoji.** The notes have none.

## Paragraphs and flow

- **Start with the thing.** The first sentence of a piece is the definition or the point, never a
  run-up. Not "In software engineering, idempotency is a fundamental concept", not "Have you ever
  wondered". The first sentence should be able to stand as the whole piece. The rest is
  explanation, not proof: it shows the idea working, it doesn't build a case for it. If you can't
  write that first sentence, you don't understand the idea well enough yet to write the piece.
- **Make the point, then show it.** The rule comes first and the example right after. Not the
  example first, and not a paragraph of background between the rule and the example.
- **One to four sentences a paragraph.** A one-sentence paragraph is fine: "Then use those names
  to fill in every row."
- **Bullets are for parallel items, a paragraph is for an argument.** The "de-" words, the two
  views on `DELETE` and the HTTP methods are bullets because every item has the same shape. Two
  sentences that reason from one to the next are a paragraph, however tidy the bullets would look.
- **Open a section on the scene, close it on the result.** "Say you call `DELETE /users/5` twice"
  opens a section; "After one call or five, user 5 is gone" closes one. "Try a price of 200 and you
  get 190 instead of 180" closes another. Never close on a summary of what was just said.
- **An aside goes in a callout or gets cut.** If a thought would derail the paragraph, put it in a
  callout at the end of the section, the way the dedupe note handles the "de-" words that aren't
  an undo. If it doesn't earn a callout, cut it. Don't stack brackets inside a sentence.
- **Don't write about the writing.** No "In this note", "as we saw above", "let's dive in", "now
  that we understand", "moving on", "in the next section". The reader is reading it; they know.
- **No wrap-up and no sign-off.** No "In conclusion", "To sum up", "Overall", "I hope this helps",
  "Happy coding". A piece ends on the line the reader will repeat to someone else: a result, a
  verdict or a takeaway, never a summary. When an example needs a takeaway, it is two short
  parallel sentences in a callout: "The false positive is annoying. The false negative is
  dangerous." "The false positive wastes your time. The false negative ships the bug."
- **A list ends with its last item,** not with "etc." or "and so on": "`GET`, `HEAD`, `PUT`,
  `DELETE`, `OPTIONS` and `TRACE`". If a list would run long, keep the five items that matter and
  stop.

## Being direct

- **Give a verdict when there is one.** When there are two views, give both as bullets, then say
  which wins and why: "HTTP takes the second view." When the honest answer is "it depends", say
  what it depends on in one line and stop: "`PATCH` depends on the change: 'set the status to
  active' is idempotent, but 'take 1 from the stock' is not." Don't fake a verdict and don't fake
  a balance. "Both approaches have their merits" is the fake balance.
- **Facts flat, judgments owned.** Something the reader can check is stated as fact: "The first
  call returns 200 and the second returns 404." Something that is a judgment says so and gives its
  reason in the same breath. In a note the reason stands in for the "I": the second view wins
  because the spec defines it that way. In a post it's "I'd do this, because".
- **Hedge only when the hedge is true, and then make it exact.** "Usually not: `POST` and `PATCH`"
  is a real hedge, and the exception is explained in the next paragraph. "May potentially",
  "generally speaking" and "in most cases" with no case named are not.
- **Say the confusing bit out loud.** When a name misleads, say so: "They don't mean good and bad
  here." When a rule has a hole, name it in one line and move on: "So *debug* literally means
  'remove bugs', though in practice it covers finding them too." Don't pretend the idea is cleaner
  than it is, and don't spend a paragraph on the hole either.
- **Say where the picture stops working.** An everyday picture (a lift button, a smoke alarm, a
  prefix that means "undo") carries the idea most of the way, and the reader will carry it further
  than it goes. Name the edge in one line: the dedupe note gives the "de-" rule, then the callout
  says "Not every 'de-' word is an undo, though." One line, then move on.
- **Blame the right thing.** "Nothing is broken except the test, which hardcoded the year." Name
  what went wrong, not "issues may arise".
- **Credit people.** If someone coined the term, handed you the example or corrected you, say who,
  in a line. A word's roots are the same courtesy to the language: "Latin *idem* (same) +
  *potent* (power)".
- **Humour is dry, rare and in passing.** One aside at most: "*deploy* doesn't mean 'undo a
  ploy'." No "fun fact", no joke that needs a set-up.
- **Don't talk like a tutor.** No "Check yourself", no exercises, no "your answer leads into the
  next step", no "you should now be able to", no pointing at notes that don't exist yet.

## What gives a machine away

Read the draft once looking only for these. Each one is a rewrite, not a deletion.

- **A run-up before the point:** "In today's world", "When it comes to", "In the realm of", "X is
  a fundamental concept that".
- **Announcing instead of doing:** "Let's explore", "dive in", "delve", "unpack", "In this note
  we'll".
- **Praise and weight words:** crucial, essential, key, vital, powerful, robust, seamless, elegant,
  comprehensive, game-changer, best practice.
- **Words nobody says at a desk:** tapestry, landscape, journey, testament to, underscores,
  pivotal, multifaceted, nuanced, at its core, in essence.
- **Formal verbs:** utilise, leverage, facilitate, ensure, enhance, streamline, empower.
- **"It's not X, it's Y"** and "This isn't about X. It's about Y." The contrast is usually
  invented so the second half can sound deep. Say what it is.
- **Transitions as scaffolding:** a paragraph that starts with Furthermore, Additionally,
  Moreover, However, Ultimately or Overall.
- **Hedging everything:** may, might, can potentially, generally, typically, it's worth noting,
  it's important to note, keep in mind, remember that.
- **Groups of three for rhythm:** "fast, reliable and scalable". Say the one or two that are true.
- **"Not only X but also Y"**, "Think of it as", "Enter X", "This is where X comes in", "X shines
  when".
- **Explaining what the reader knows:** what a unit test is, what an array is, what a database
  does. A programmer stops reading at the second one.
- **Praising the reader:** "great question", "you're right to wonder", "as you may already know".
- **Flab of either kind:** the company kind ("we're excited to", "best-in-class", "stakeholders",
  "going forward") and the paper kind ("it has been shown that", "the literature suggests", three
  caveats before the point).
- **A balanced ending with no winner:** "both have trade-offs", "it depends", "choose what works
  for you".
- **A summary paragraph** that repeats the piece and a sign-off after it.
- **Every sentence the same length** and every paragraph the same size.
- **Dashes,** especially em dashes in pairs.
- **Rhetorical questions,** in a row or unanswered.
- **Abstract examples:** "a user", "some data", "a function". The notes have a shop with 10 in
  stock, steam from a hot shower, a dead battery and a hardcoded copyright year.

## Spelling and punctuation

- **British spelling:** colour, behaviour, organise, capitalise, maths. Code keeps its own:
  `color`, `serialize`.
- **No dashes of any kind,** not em, not en, not a hyphen standing in for one. Use a colon, a
  comma, brackets or a new sentence. A hyphen that joins a word is not a dash: the "de-" prefix,
  kebab-case.
- **No Oxford comma:** "a number, a string and a boolean".
- **Straight quotes, never curly.** Double quotes mark what something "says" or what a word means:
  the prefix means "undo" or "remove". Single quotes only inside code: `'active'`.
- **Numbers:** digits for values and data (10, 5, 200, 10%, 404), words for small counts in prose
  ("five times", "ten times", "two ways"). Dates read "1 January 2027".
- **Bold** marks a term at the point where it is explained, which is usually but not always its
  first appearance, so a reader who forgets it can glance back and find it. It also marks the
  lead-in of a bullet. That's all. Never a whole sentence in running text and never for volume:
  the more bold on a page, the less any of it means. If a sentence needs to stand out, make it a
  callout, which can be worded for itself.
- **Italics** mark a word as a word (*idem*, *deploy*) and stress only where your voice would
  lean on the word if you said the sentence aloud.
- **Headings and titles are sentence case:** "Other HTTP methods", "Is DELETE idempotent?", "False
  positive vs false negative". Only the first word, proper nouns and acronyms are capitalised.

## Where it applies

Everywhere a reader sees words: notes, posts, glossary entries, the about page, captions, alt text,
diagram labels, button labels and error pages. The notes are the reference because they are the
most worked on.

A post is the author's own account of something they did, so a post can say "I" where a note says
"you", and an opinion in a post says it is one and gives its reason in the same sentence. What
went wrong and what you'd do differently is worth more to the reader than what went right.
Everything else is the same. A glossary entry is a definition, so it is in the third person and
says neither "I" nor "you". Its first paragraph is the tooltip readers see when they hover a
linked word, so it stands alone: one or two plain sentences that say what the thing is, in this
voice.

Apply this to what you write and what you edit. Don't go back through old content to make it match
unless asked.

## A worked example

A draft that sounds generated:

> Idempotency is a fundamental concept in software engineering that every developer should
> understand. Essentially, an operation is considered idempotent if performing it multiple times
> yields the same result as performing it once. This property is particularly crucial in
> distributed systems, where network failures can lead to retries. In this note, we'll explore
> what idempotency means and why it matters.

The same opening in the idempotent note:

> **Idempotent** means that doing something once or doing it many times leaves the same result.
>
> - **A lift call button is idempotent.** Press it once or ten times, the lift comes once.
> - **A TV power button is not.** Each press flips the state.

What changed: the point comes first, in one sentence, with the term in bold. "Performing" became
"doing" and "yields" became "leaves". The praise ("fundamental", "crucial", "every developer should
understand") and the announcement ("In this note, we'll explore") are gone. Two things from
everyday life show the idea before any code does. The retries point is still in the note, but it
comes after the example, once the reader has something to hang it on: "This matters because it
makes retries safe."

## Before you finish

Say the draft back to yourself, lips moving, as if to the colleague. Then check:

- Would you say every sentence to a colleague at the next desk? If not, rewrite it.
- Was any sentence hard to write plainly? Then the idea behind it isn't clear yet. Fix the idea,
  then the words.
- Could a programmer whose first language isn't English read it without a dictionary, apart from
  the term being explained? Does every word that had to stay have a `<Term>` link on its first
  use and a file in `content/glossary/`?
- Does the first sentence make the point? Is the last line one the reader would repeat, not a
  summary?
- Anything from the tells list? Any dash, Oxford comma, curly quote, exclamation mark or emoji?
- Any question without an answer in the next sentence? Any "it depends" without what it depends
  on?
- Is there one real example with numbers the reader can check? If it leans on an everyday
  picture, is there a line saying where the picture stops?
- British spelling in prose, original spelling in code.

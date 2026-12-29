---
name: commit-message
description: Write or check the commit message for a change to vnoit.com, in the Conventional Commits format. Use when asked to commit, to write or review a commit message, to split staged work into commits or to pick the type or scope for a change. Covers the types and what each means on a content site, the scopes, the subject line, when a body is needed and what goes in it, breaking changes, the footers including the Co-authored-by trailer on agent-made commits, what to run before committing and worked examples. How the words sound is the writing-voice skill.
---

# Writing a commit message

A commit on vnoit.com follows Conventional Commits: `type(scope): subject`, a body when the
subject can't say why, footers last. The log is read in `git log --oneline`, in GitHub's history
view and by whoever is working out, months later, why a note says what it says. Write for that
reader. The diff shows what changed; the message says what kind of change it is and, when it isn't
obvious, why.

Don't commit unless the user asks. When they do, write the message from the staged diff, not from
memory of the conversation.

## Workflow

1. Run `git --no-pager status --short` and `git --no-pager diff --staged` (or `git --no-pager diff`
   if nothing is staged yet). Read what is there, not what you think you did.
2. If the diff holds more than one change, split it (see "One change per commit") and come back
   for each.
3. Run `npx tsc --noEmit` and `npm run lint` when `src/` or `content/` changed. For a content
   change, open the page in the dev server and read it once.
4. Pick the type by what happened and the scope by where.
5. Write the subject. Read it as "If applied, this commit will <subject>". Keep the whole line
   under 72 characters.
6. Add a body only if the subject can't carry the why. Add footers last.
7. Commit, then read it back with `git --no-pager log -1 --stat`.

## Shape

```text
type(scope): subject

Body, when needed: the why, wrapped at 72 characters.

BREAKING CHANGE: what stops working, when something does.
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

A blank line separates the subject from the body and the body from the footers. Subject only is
the usual case.

## Type

Pick by what happened, not by which folder changed.

| Type | What happened | Example |
|---|---|---|
| `feat` | The reader gets something new: a note, a post, a glossary entry, a diagram, a section, a page, a component | `feat(notes): add idempotent` |
| `fix` | Something wrong is now right: a wrong fact or number, a typo, a broken link, a layout bug, a build error | `fix(notes): correct the status codes in idempotent` |
| `refactor` | Code moved or tidied with nothing changing for the reader; for prose, a reword or a trim that keeps the meaning | `refactor(pagination): share one helper between blog and notes` |
| `docs` | README, AGENTS.md, the skills in `.github/skills` and `.claude/skills` | `docs(skills): add a skill for commit messages` |
| `style` | Formatting with no change in meaning: whitespace, quotes, import order. Not CSS | `style: run prettier on src/lib` |
| `perf` | The same result, faster or smaller | `perf(images): resize post images at build time` |
| `test` | Tests only | `test(content): check that notes sort by date then title` |
| `build` | Dependencies, `next.config.ts`, `tsconfig.json`, the scripts in `package.json` | `build(deps): bump next to 16.5.3` |
| `ci` | GitHub Actions and other automation | `ci: build on every pull request` |
| `chore` | None of the above: `.gitignore`, generated files, a rename with no edit | `chore: add .editorconfig` |
| `revert` | Undoing a commit: the subject is the old subject, the body names the hash | `revert: feat(notes): add idempotent` |

- **Content is `feat` and `fix` too.** A new note is a feature of the site. A wrong number in an
  example is a bug. Don't reach for `docs` or `chore` because the file ends in `.mdx`.
- **`style` is not CSS.** Changing colours, spacing or layout changes what the reader sees, so
  it's `feat` or `fix`.
- **One type a commit.** If you can't pick one, the commit holds two changes. Split it.

## Scope

The scope says where. It's one lowercase word, in brackets, straight after the type:

- the folder under `content/`: `notes`, `posts`, `glossary`;
- the route under `src/app/`: `about`, `blog`, `tags`, `feed`, `sitemap`;
- the component, lib file or folder under `src/`, without the extension: `footer`, `pagination`,
  `embeds`, `diagrams`, `rss`, `site`;
- `skills` for `.github/skills` and `.claude/skills`, `deps` for dependencies.

Leave it out when the change spans several places (`docs: list the skills in the README`), and
don't invent one to fill the brackets. The scope carries the noun, so the subject doesn't repeat
it: `feat(notes): add idempotent`, not `feat(notes): add the idempotent note`.

## Subject

- **Imperative, present tense:** add, fix, remove, move, rename, drop, trim, reword, correct,
  stop. Not "added", "adds" or "adding". The test is "If applied, this commit will add
  idempotent".
- **Lowercase after the colon,** except for code and proper nouns: `fix(notes): correct the DELETE
  status codes in idempotent`, `feat(embeds): add a LinkedIn post embed`.
- **No full stop at the end,** and nothing else on that line.
- **Under 72 characters for the whole line,** prefix included. Shorter is better. If it won't fit,
  the commit does too much or the subject is describing the diff line by line.
- **Name the thing.** The slug of the note, the component, the page: `fix(notes): use 200 as the
  price in the discount example`, not `fix(notes): fix example`.
- **Say the change, not the activity.** Not "update", "improve", "tweak", "various", "misc",
  "changes" or "WIP". "Update" says nothing: what changed?
- **Don't repeat the type.** Not `fix(notes): fix a typo` but `fix(notes): correct "recieve" in
  dedupe`.
- **Plain words,** as in the `writing-voice` skill: add not implement, remove not eliminate, use
  not utilise, start not initiate. British spelling: colour, capitalise. Code keeps its own.
- **No dashes, no emoji, no exclamation marks,** apart from the `!` that marks a breaking change.

## Body

Most commits don't need one. Adding a note, fixing a typo, bumping a dependency: the subject and
the diff say it all. Write a body when:

- the subject can't say why and the why isn't in the diff: a number chosen for a reason, a source
  checked, an alternative tried and dropped;
- something was left out or put off on purpose, so the next person doesn't think it was missed;
- the change is a breaking one (below);
- a reader of the log would be surprised: a note deleted, a component removed, a URL changed.

Write it as prose or as `-` bullets, in the same voice as the site, wrapped at 72 characters. Say
why, not what: the diff already shows what. No "This commit", and don't restate the subject.

```text
fix(notes): use 200 as the price in the discount example

A price of 100 hides the bug: 10% of 100 is 10, so the wrong formula
gives the right answer. With 200 the wrong formula gives 190 and the
right one 180, so the test fails for the right reason.
```

## Footers

Footers go last, after a blank line, one a line, as `Token: value`.

- **`BREAKING CHANGE: ...`** when something that worked stops: a note's slug changes, a page goes,
  the feed URL moves. Mark the type with `!` as well (`feat(notes)!: rename ...`) so it shows in
  `--oneline`. On a site, a shared link that now 404s is the break, so the footer names the old
  URL.
- **`Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`** on every commit an
  agent makes, unless the user says to leave it off. It's the last line.
- **`Closes #12`** when the commit closes a GitHub issue.

```text
feat(notes)!: rename useful-git-aliases to git-aliases

BREAKING CHANGE: /notes/useful-git-aliases no longer exists; the note is
at /notes/git-aliases.
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

## One change per commit

A commit is one change that stands on its own: the build passes before it and after it, and the
subject describes all of it. What goes together:

- a note and the glossary entry it links to (the build fails on a `<Term>` with no file);
- a note and the diagram it places, with the diagram's registration in `mdx-components.tsx`;
- a skill and its mirror, because `.github/skills` and `.claude/skills` must stay identical;
- a component and the content that starts using it.

What doesn't:

- a new note and a typo fix in another note;
- a rename and a rewrite of the same file, because git then can't see the rename: rename, commit,
  then edit;
- the Next.js blocks that `next dev` rewrites in `AGENTS.md`, which get their own `chore` commit;
- anything you're not sure belongs. When in doubt, it's a second commit.

Split with `git add -p`, or stage by path:
`git add content/notes/idempotent.mdx content/glossary/idempotent.mdx`.

## Making the commit

For a subject only:

```bash
git commit -m "feat(notes): add idempotent"
```

With a body or footers, use a heredoc so the blank lines survive:

```bash
git commit -F - <<'EOF'
fix(notes): use 200 as the price in the discount example

A price of 100 hides the bug: 10% of 100 is 10, so the wrong formula
gives the right answer. With 200 the wrong formula gives 190 and the
right one 180, so the test fails for the right reason.

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
EOF
```

Then `git --no-pager log -1 --stat` and read it back. Don't amend or rewrite a commit that's
already pushed.

## Examples

Subjects for the kind of change this repo gets:

```text
feat(notes): add false-positive-vs-false-negative
feat(notes): add a diagram to false-positive-vs-false-negative
feat(glossary): add idempotent
fix(notes): use 200 as the price in the discount example
fix(footer): stop hardcoding the copyright year
refactor(embeds): remove the unused LinkedIn embed
refactor(pagination): share one helper between blog and notes
docs(skills): add a skill for commit messages
docs: list the skills in the README
build(deps): bump next to 16.5.3
chore: add .editorconfig
```

| Not this | This | Why |
|---|---|---|
| `Added new note` | `feat(notes): add dedupe` | Past tense, no type, doesn't name the note |
| `fix: fix typo` | `fix(notes): correct "recieve" in dedupe` | Repeats the type, doesn't say where |
| `feat(notes): update idempotent` | `feat(notes): add a section on PATCH to idempotent` | "Update" doesn't say what changed |
| `chore: add idempotent note` | `feat(notes): add idempotent` | A note is a feature of the site, not a chore |
| `style(footer): make the footer grey` | `fix(footer): use the muted colour for the copyright line` | `style` is formatting, not CSS |
| `feat(notes): Add Idempotent.` | `feat(notes): add idempotent` | Capital after the colon, full stop at the end |
| `docs: various improvements to skills and readme` | `docs(skills): ...` and `docs: ...`, two commits | Two changes, and "various" names neither |

## Before you finish

- One change and one type, with a subject that covers all of it.
- "If applied, this commit will <subject>" reads as a sentence.
- Whole first line under 72 characters, lowercase after the colon, no full stop.
- A body only where the subject can't carry the why, and it says why, not what.
- `!` on the type and a `BREAKING CHANGE:` footer if a URL stops working.
- `Co-authored-by` trailer last, on an agent-made commit.
- `npx tsc --noEmit` and `npm run lint` pass on what's staged.
- The same file in `.github/skills` and `.claude/skills` if a skill changed.

# .claude/CLAUDE.md — site-code rules

This file is for agent behavior rules in the Next.js portion of the repo (`app/`, `components/`, `lib/`, `content/`, `public/`). Repo-level orientation lives in [../CLAUDE.md](../CLAUDE.md).

## Server vs client components

Server Components by default. `"use client"` ONLY when the component uses browser APIs, hooks, or event handlers. Server today: `app/page.tsx`, `app/layout.tsx`, `app/blog/[slug]/page.tsx`, `app/blog/page.tsx`. Client today: `components/blog/ComputeIndexTracker.tsx` (SWR). Don't add new client components casually — check whether the work can be done on the server first.

## Blog component lifecycle

A `components/blog/Foo.tsx` is alive only if at least one `content/blog/*.mdx` references `<Foo />`. When deleting a blog component, also remove its import + entry from the `mdxComponents` map in `app/blog/[slug]/page.tsx`. Don't keep components "for future use" — that's how this repo accumulated dead code that had to be cleaned up.

One exception (Jake, 2026-12-30): posts with `draft: true` are hidden (`lib/blog.ts`), and they keep their components.

## Citing sources

Blog posts cite primary sources via `<SourceNote tier="...">`. Tiers: `primary` (peer-reviewed paper, official doc), `analyst` (research firm note), `speaker` (named individual on record), `derived` (community post / forum / forecast). Working pattern: `content/blog/compute-trades.mdx`.

## Fonts

Geist only (`geist/font/sans` + `geist/font/mono`). The user's network has TLS proxy issues with Google Fonts and Substack, so `next/font/google` is unreliable. If a non-Geist font is genuinely required, use `next/font/local`.

## External-data components must degrade gracefully

Pattern at `components/blog/ComputeIndexTracker.tsx:131-151` — if `FINNHUB_API_KEY` is unset, render an "add API key" card, not an error. A blog post must remain readable when an env var is missing.

## React anti-patterns to avoid

Narrowed from the Vercel react-best-practices skill to what has actually bitten this repo:
- **`rerender-use-ref-transient-values`** — values that update every frame (RAF callbacks, animation tickers) belong in refs, not state. Update DOM imperatively.
- **`rerender-derived-state-no-effect`** — derive state during render, not in `useEffect`.
- **`rerender-no-inline-components`** — don't define components inside other components.
- **`bundle-analyzable-paths`** — keep imports statically analyzable. Don't dynamically construct module paths.

## Interactive figures in blog posts

Working examples in `components/blog/search/`; shared controls in `components/blog/fig/`.

- **The reader causes the motion.** Nothing moves until they press or drag. Stage controls: `fig/Steps.tsx`, below the picture.
- **Nothing runs off screen or at rest.** An animation loop stops when it reaches its target and is gated on `useVisible` (`fig/use.ts`).
- **Animate `transform` and `opacity`**, not `left`/`width`/`top`. Canvas is for thousands of elements; it needs a backing store twice its CSS width and a redraw if it is ever resized.
- **Never trap scrolling.** `touch-none` goes on a small drag handle, never a full-width surface. Capture the pointer on drag.
- **Nothing shifts** when a control is used: fixed or reserved heights.
- **Readable without good eyes or a mouse:** small text `gray-600` or darker, no SVG text under 11px at 390px wide, keyboard control for drags, a text equivalent for any picture that carries a result, `motion-reduce` honored.
- **Touch targets** are 44px tall with `touch-manipulation`. Images load lazily.
- **Check in a browser** at 390px and 1280px before calling it done: swipe across each figure, and confirm the page is idle before the first interaction.

## No speculative docs

Don't write `HANDOFF_NOTES.md`-style scratch markdown at root or anywhere else. If a workspace genuinely needs orientation, add it to that workspace's leaf README. The root `CLAUDE.md` is the one place for cross-workspace orientation.

## Cite file:line when you reference behavior

Verifiability over trust. "The tracker degrades to an empty-state card" is weaker than "see ComputeIndexTracker.tsx:131-151."

## Commands

- `npm run dev` — Turbopack dev server on :3000
- `npm run build` — production build (must pass before merging)
- `npx tsc --noEmit` — typecheck (also runs via PostToolUse hook on every Write/Edit)
- `npm run lint` — eslint via next lint

## Voice (draft, 2026-12-30, until Jake marks it up)

Jake figuring something out and showing a friend. When Jake rewrites a line, his version wins and becomes a rule here.

- **One post, one idea, in one line.** Write that line first.
- **I / you / we.** "I" for what I did, think and own. "You" for the reader's situation. "Let's" when we build something together.
- **Open on a specific thing**, then the question it raises. No preamble.
- **Example before the name.** Show it happening, then say what it's called. Define a term where it first appears, or cut it.
- **Say it the way you'd say it out loud.** Contractions. Short sentences, then a longer one. Read it aloud.
- **One number at a time,** with what it means. Source it with `<SourceNote>`.
- **Have a view.** "My bet is", and what would change it. Hedge to show how sure you are, not to stay safe.
- **A section starts on the question the last one left** and stops when the point is made. No summary line.
- **Cut:** throat clearing, em dashes used as glue, "it's not X, it's Y" flips, bold inside sentences, stacked jargon, "load-bearing", "this is where", "quietly".
- **Titles** state the idea or the question in words you'd say. Never the name of the field.
- **Letters** (trade posts, after Nick Sleep's Nomad letters): what I said, what happened, what I got wrong, what changed, what I'm watching.

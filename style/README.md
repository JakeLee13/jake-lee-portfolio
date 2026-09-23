# Style — Jake Lee Design System

> **⚠️ Superseded, 2026-09-22 — read this before implementing anything below.**
>
> The *calm-technical editorial* direction specified in `principles.md` and `tokens.md` — terracotta accent, Inter Variable, Source Serif italic, warm print register — **was never implemented and has been superseded.** The site now targets a **product-minimal** register (Lightfield, Supermemory, Vercel Geist, shadcn): off-white ground with white surfaces, a single cool-neutral ramp, near-black semibold headings, hairline borders, mono eyebrow labels, near-zero shadows, and **declared light-only** (no dark mode).
>
> **Where the live system lives:** the implemented tokens are in `app/globals.css` (`@layer base`) and `tailwind.config.ts`. The portable version is the `product-minimal-ui` skill in `~/.claude/skills/`.
>
> **What in here is still valid:**
> - `research/` — primary-source field notes on Shu Ding, Dan Hollick, monospace fonts, and the lineage. Still good reference; the observations outlive the token choices made from them.
> - `diagrams.md` — the blog-figure visual language. Still governs `components/blog/*`.
>
> **What is historical only:**
> - `principles.md` — kept for the reasoning, not the conclusions. Principles 2 (hairlines not cards), 3 (one ramp + one accent), 8 (density without crowding) and 10 (light by default) carried over to the new system; the rest did not.
> - `tokens.md` — every value here is dead. Do not implement it.
>
> Everything below this block predates the pivot.

---

A custom calm-technical design system, distilled from the work of [Shu Ding](https://shud.in) and [Dan Hollick](https://alcohollick.com), situated in the broader lineage of Bartosz Ciechanowski, Rauno Freiberg, Linear, Vercel/Geist, Robin Sloan, and Tufte.

Built to flex across **portfolio site**, **blog post diagrams**, **work-app UI** (Domo), and **personal materials**.

---

## The four documents

| File | What it is | Read when |
|---|---|---|
| [principles.md](principles.md) | The *why* — ten principles that govern every decision | Before designing anything new; when arguing about a tradeoff |
| [tokens.md](tokens.md) | Concrete color, type, spacing, motion values + Tailwind 4 implementation | When implementing: pick a value, copy it, use it |
| [diagrams.md](diagrams.md) | The visual language for blog figures and explainers | Before drawing a figure for a blog post |
| [research/](research/) | Primary-source field notes on each designer + the lineage | When you want to verify a claim or read deeper |

If you're skimming, read `principles.md`. If you're building, jump to `tokens.md`. If you're drawing, open `diagrams.md`.

---

## The thesis (one paragraph)

A page is a **printed page that can think**. Editorial typography sets the rhythm; the diagrams carry argument; motion exists to clarify, not decorate; color and shadow are spent like money — only when they buy comprehension. Three faces (Inter Variable, Geist Mono, Source Serif italic), one tinted-gray ramp (`ink-50` through `ink-950`), one accent (terracotta by default), hairline borders, dotted focus rings, and a small inventory of motion tokens. Light mode by default — declared explicitly. Polish is invisible: the reader feels the work without seeing it.

---

## Application surfaces

The same vocabulary, four registers:

### Portfolio site (`app/`, `components/`, `content/`)

The editorial register. The home page and individual blog posts use:
- `--surface` (`#FCFCFC`) background, never pure white
- 672px prose column (`max-w-2xl`), generous page padding
- Sidenotes float into the right margin at ≥1220px
- View-transition crossfade between routes (400ms blur-out / 600ms blur-in)
- Inter Variable for body, Geist Mono for code/labels, Source Serif Italic for emphasis
- One accent (terracotta) on active states; never on links

### Blog post diagrams (`components/blog/*`, MDX figures)

The pedagogical register. See [diagrams.md](diagrams.md) for full vocabulary:
- Hand-placed SVG, never charting libraries
- Two colors + one accent (line, paper, accent)
- Mono labels (~11px), upright, never italic
- 1.25–1.5px strokes, round caps, sharp container corners
- Vertical-scroll modular composition; one concept per figure
- `<Figure n={1} caption="..." tier="primary">` wraps every figure with a `FIG_NNN` mono caption

### Work-app UI (Domo, internal tools)

The operational register. Same vocabulary, denser execution:
- Tighter vertical rhythm (`--rhythm` halved to `0.875rem` for dense lists)
- Mono used heavily for quantities, IDs, timestamps
- Status colors join the accent slot (success/warn/error are accent variants, not new colors)
- Hairline borders survive over data tables and dashboards
- Focus rings stay dotted

The system explicitly **does not** become more decorative when it goes operational. If a status badge is needed, it's a 1px-bordered chip with mono text, not a filled pill.

### Personal materials (resume, slides, notes)

The print register:
- Larger type, more whitespace, no chrome at all
- Italic serif comes forward as a deliberate emphasis tool
- Black ink (`--ink-700`) on cream paper (`--surface-paper`) for slides
- Rules and dividers are 96px hairlines centered with massive vertical air

---

## What this system rejects

Explicitly, in case it isn't obvious:

- Mood-board pastel palettes (the 2014 flat-design idiom)
- Friendly-tech mascot illustration (Dropbox/Slack-era)
- Marketing-deck gradient maximalism (gradients, glassmorphism, neon)
- Material Design dogma (elevation, ripple, FABs)
- Default Tailwind patterns (`bg-white shadow-md rounded-xl` cards, pill buttons, blue focus rings)
- Synthesized italics and bolds (must be real cuts)
- `filter: invert()` dark mode
- Stock icons as decoration

If you find yourself reaching for one of these, stop and re-read [principles.md](principles.md).

---

## How to use this when building

A short checklist for each new component or page:

1. **Read the relevant principle.** If you're building a card, principle 2 (hairlines, not cards). If you're picking a color, principle 3 (one ramp + one accent). If you're animating, principle 5 (motion explains transitions, not interactions).
2. **Pick from existing tokens.** Don't invent a new color or weight. If the existing tokens don't fit, the principles probably don't fit either — re-examine the brief.
3. **Subtract before adding.** Most things in this lineage win by removing a border, a shadow, a fill, a gradient. When in doubt, remove.
4. **Tune by eye.** Once on the page, look at it. If `--ink-500` body looks wrong, try `--ink-600`. If `--weight-normal` (440) looks anemic against your screen, bump to 460. The tokens are starting points.
5. **Cite in code.** When a value comes from Shu's site or Hollick's work, leave a `// [shu]` or `// [dan]` comment. Provenance is part of the system.

---

## What's *not* in this system (yet)

Things that need to be built, not just specified:

- **`<Figure>` MDX component** with `FIG_NNN` numbering, tier provenance, and `--surface-paper` background
- **Diagram primitives** (`Stroke`, `Label`, `Callout`, `Leader`, `Bracket`, `AxisGrid`) — see `diagrams.md` § 6
- **`useRotatingPair` hook** for interactive figures with synchronized timer
- **Font files** in `app/fonts/` — Inter Variable, Geist Mono, Departure Mono, Source Serif 4 Italic (download from each project's GitHub release)
- **Theme tokens migrated to `globals.css`** under `@theme {}` — current `tailwind.config.ts` is minimal; the spec in `tokens.md` § 7 is the target
- **Color-scheme declaration** in the root layout — `<meta name="color-scheme" content="only light">` is missing from `app/layout.tsx`
- **A homepage redesign** that uses the new vocabulary — open question whether to keep the existing GraphBlob or rebuild around the 2×2 vector-search teaching idea (see `HANDOFF_NOTES.md` for context)

These are the next session's work. The style guide is the *spec*; the implementation is downstream.

---

## A note on the lineage

This system is **not original**. It's an opinionated remix of work done by people more talented than the user, with their fingerprints made visible (by design). Every token, every principle, every diagram rule has a citation. That's the point — calm-technical editorial design is a *tradition*, not a brand. To work in this lineage you stand on the shoulders of:

- **Edward Tufte** — data-ink, small multiples, marginal notes
- **Bret Victor** — explorable explanations, "make it interactive when it explains"
- **Bartosz Ciechanowski** — the modern bar for technical web explainers
- **Shu Ding** — the typographic bar; rurikon palette; print typesetting on the web
- **Dan Hollick** — the diagrammatic bar; hand-placed Figma; mono-labeled mechanism explainers
- **Rauno Freiberg** — micro-interaction craft; CSS-mask grid lines; cursor as affordance
- **Vercel/Geist team** — the OKLCH ramp pattern; `next/font/local`
- **Linear** — the variable-axis weight ladder (510/590/680); the easing-token library
- **Robin Sloan** — `--cosmic-latte`; the warm-internet voice
- **Andy Matuschak / Maggie Appleton** — note-taking and digital-garden warmth

When this system gets stuck, open one of their sites and look. The answer is usually there.

---

## Quick links

- [principles.md](principles.md) — start here
- [tokens.md](tokens.md) — values
- [diagrams.md](diagrams.md) — the figure language
- [research/01-shu-ding.md](research/01-shu-ding.md)
- [research/02-dan-hollick.md](research/02-dan-hollick.md)
- [research/03-monospace-fonts.md](research/03-monospace-fonts.md)
- [research/04-lineage.md](research/04-lineage.md)

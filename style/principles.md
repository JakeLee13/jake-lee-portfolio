# Principles — Calm-Technical Editorial

This is the *why* layer. Tokens and components in [tokens.md](tokens.md) and [diagrams.md](diagrams.md) implement these principles; if a token ever conflicts with a principle, the principle wins.

The system is synthesized from two designers — **Shu Ding** ([shud.in](https://shud.in), Vercel/Nextra) and **Dan Hollick** ([alcohollick.com](https://alcohollick.com), Tailwind, *Making Software*) — situated in the broader **calm-technical editorial** lineage (Bartosz Ciechanowski, Rauno Freiberg, Linear, Vercel/Geist, Robin Sloan, Tufte). See [research/](research/) for the primary-source notes underneath every claim.

---

## The thesis

A page is a **printed page that can think**. Editorial typography sets the rhythm; the diagrams carry argument; motion exists to clarify, not decorate; color and shadow are spent like money — only when they buy comprehension. Polish is invisible: the reader should feel the work, not see it.

The system flexes across three surfaces — portfolio site, blog post diagrams, and work-app UI — without changing identity. What changes is *register*, not vocabulary.

---

## The ten principles

### 1. Print first. Screen second. Webapp last.

The page should look right printed. That means narrow columns (60–72 characters), real typesetting (`hanging-punctuation`, `hyphens: auto`, `text-spacing-trim`, `text-decoration-skip-ink`), and no surface chrome that wouldn't survive ink-on-paper.

> *Shu Ding sets `hanging-punctuation: first allow-end last; hyphens: auto; text-spacing-trim: space-first` on `<main>`. Bartosz uses a fixed `max-width: 44rem` column with `<sup>` footnotes at `0.6em; top: -0.5em` — print citations rendered in CSS.*

**Implication.** Reach for typesetting controls before component primitives. A well-set paragraph beats a card.

---

### 2. Hairlines, not cards.

Boundaries exist by being **one pixel different**, not by floating on shadow elevations. Borders are 1px; alphas around 70% so they composite over any backdrop; `mix-blend-multiply` when you want them to darken without staining.

> *Shu's vertical separator is `<div class="absolute w-full h-px bg-rurikon-border mix-blend-multiply" />` and the `--color-rurikon-border` is `#d8dbdfb3` — `rurikon-100` at 70% alpha. Linear ships a `--border-hairline: 1px` token. Geist uses `--ds-gray-alpha-400` so borders sit on tinted surfaces correctly.*

**Implication.** No `box-shadow` on UI surfaces. No `bg-white rounded-xl shadow-md` cards. If two regions need to be distinct, give them a hairline and the right amount of whitespace.

---

### 3. Color is a single hue ramp + one accent.

The whole page lives in **nine grays of one tinted hue** — Shu calls his rurikon (lapis-lazuli blue), Bartosz's leans warm-neutral, Robin Sloan's is cosmic-latte cream. Then *one* saturated accent appears, and only when it earns its keep.

When the subject *is* color (a chart of color spaces, a palette explainer), the rule loosens — but only then.

> *Rurikon: 11 stops from `#ebedef` to `#07080a`, used for body, headings, muted text, links, markers, borders. Hollick's diagrams: warm dark line (~`#1F1B17`) on warm cream paper (~`#F4ECDD`) with one muted accent (terracotta or dusty teal).*

**Implication.** Define one tinted-gray ramp. Define one accent. Every surface decision picks from those two ladders. If you find yourself reaching for a fourth color, the design is breaking down — go back and remove instead.

---

### 4. Three faces. Three roles. Never blur them.

- **Sans** carries the body.
- **Mono** carries labels, quantities, code-like values, diagram annotations — anywhere the page wants to feel measured and engineered.
- **Italic** lives in a **different family** (a serif, almost always) — emphasis is a typeface change, not a slant.

> *Shu uses InterVariable for body, IosevkaFixedCurly for code, and `LoraItalicVariable` (only the italic cut, no roman Lora) for emphasis. Rauno falls italics through to Georgia. Robin Sloan uses Filosofia for italic against Trade Gothic for roman. Hollick uses Departure Mono for titles, a serif for body, mono for inline labels.*

**Implication.** Build the stack with at least three local faces, including a serif loaded *only for italic*. Don't `font-style: italic` an Inter-class sans — it synthesizes. Set `font-synthesis: none` globally.

---

### 5. Motion explains transitions. Not interactions.

Animation belongs at the **scene level** — between routes, between states of an explainer, between figures in a sequence. Hover states change *one variable* (decoration color, text color), not many. Buttons don't bounce. Cards don't lift.

> *The only motion on shud.in is a 0.4s blur-out / 0.6s blur-in View Transitions crossfade between routes. Hover on a link only shifts `decoration-color` from `rurikon-300` to `rurikon-600`. Linear ships a 12-curve easing token library, but they're applied to layout transitions and explainer animations, not button states.*

**Implication.** Define one or two easing curves and durations as tokens. Use them for route transitions and figure step-throughs. Resist any micro-interaction that doesn't carry information.

---

### 6. Affordances live in focus, not in visuals.

Every interactive element gets a **dotted outline** on `:focus-visible` — a deliberate, slightly-archaic signal that says "I am keyboard-reachable" without painting a blue glow over the design.

> *`focus-visible:outline-dotted outline-rurikon-400 outline-offset-1 rounded-xs` is Shu's universal pattern. The visual layer stays calm; the affordance layer is precise.*

**Implication.** Don't show "you can click me" with a hover background or a scale. Trust the reader to recognize a link or a button. Reserve visual change for keyboard focus, where it actually matters.

---

### 7. The diagram is the argument.

In this lineage, a diagram is not a hero image, an icon, or a decoration. It carries a *step* of the argument. If you can delete the diagram and the prose still makes the same claim, the diagram is wrong.

> *Hollick: hand-placed Figma vectors, ~1.25–1.5px strokes, two-color + one accent, mono labels butted directly against the part. "How do you make the illustrations? By hand, in Figma. There's no secret — it's as complicated as it looks." Bartosz: per-article hand-coded canvas/WebGL modules, never a shared library.*

**Implication.** Diagrams are first-class authored artifacts. Build a small set of repeatable visual primitives (stroke weight, label style, callout shape, accent color), then place them by hand per figure. Don't reach for a charting library when an SVG with five paths will do.

---

### 8. Density without crowding.

Tufte's data-ink ratio applies. Every pixel earns its place — but white space is *also* ink. The page should feel **dense with meaning, generous with air**.

Concretely: tight type tracking, balanced headings (`text-wrap: balance`), generous vertical rhythm (`mt-7` paragraph spacing on shud.in is `1.75rem`), narrow columns. Information is layered (sidenotes in margins, footnotes at small `<sup>` size, parenthetical mono asides) instead of stacked.

> *Tufte's small-multiples principle, applied: Rauno's `gridLine` mask draws the same faint dotted axis under every diagram on the site, so every chart shares a visual grammar. Shu floats sidenotes into the right margin at the `text:` 1220px breakpoint via `text:float-right text:w-[50%] text:-mr-[50%]`.*

**Implication.** When in doubt, **layer don't stack**. Marginalia is a tool; pull quotes and asides should drift sideways into white space, not push the body downward.

---

### 9. Off-white, off-black, off-grid.

Pure `#fff` and pure `#000` read as "design unfinished" in this lineage. The background is `#fcfcfc` or `#F8F8F8` or a warm `#F4ECDD`; the text is a tinted dark gray, never `#000`. And the sizes don't snap to the modular scale either — body text might be `15px` between Tailwind's `text-sm` and `text-base`, with `letter-spacing: 0.0085em` and `word-spacing: -0.04em`. The tuning is hand-done.

> *Shu's body color is `--color-rurikon-500: #4a515b` on a `#fcfcfc` background. Body size jumps `14 → 15 → 16` at breakpoints. Linear's font weights are `510 / 590 / 680` — variable-axis half-weights, not `500 / 600 / 700`.*

**Implication.** Don't accept Tailwind defaults wholesale. Override `font-normal` to the weight that actually looks right. Pick body sizes off the grid if the grid sizes are wrong. Tune.

---

### 10. The system is light by default. Only declare what you'll defend.

Light mode is the design's true form. Dark mode, if shipped, is a separate mode with separate token values — not a `filter: invert()` shortcut. Many sites in this lineage **don't ship dark mode at all**, and they say so: `<meta name="color-scheme" content="only light">`. Owning the constraint is part of the craft.

> *Shu declares `color-scheme: only light` at the meta level. Bartosz is light-only. Hollick's Making Software is light. Linear and Vercel ship both, but they author both — every dark token is a deliberate value, not a derived one.*

**Implication.** Decide explicitly. If the portfolio is light-only, declare it. If dark mode ships, every dark token is a separate decision — write them by hand, don't algorithm them.

---

## How the principles flex across surfaces

| Surface | Register | What changes | What stays |
|---|---|---|---|
| **Portfolio site** | Editorial | Wider type scale, generous margins, sidenotes in the right rail, view-transition route crossfades | Type stack, color ramp, hairlines, focus rings |
| **Blog post diagrams** | Pedagogical | Hollick mode — hand-placed SVG, mono labels, one-accent-per-figure, vertical-scroll figure stacks | Same color ramp (subject-when-color exception), same mono, same focus rings on interactives |
| **Work-app UI (Domo)** | Operational | Denser type, more compact rhythm, status colors join the accent slot, more interactive states | Hairline borders, mono for quantities, focus rings, off-white surfaces over pure white |
| **Personal materials (resume/slides)** | Print | Larger type, the serif italic comes forward, more generous whitespace | Type stack, color ramp, no shadow, no rounded buttons |

The same vocabulary, four registers. If a slide deck and a feature card don't *look identical*, they should at least look like they were made by the same hand.

---

## What this system rejects

Explicitly:

- **Mood-board pastel palettes.** The 2014 flat-design idiom is over.
- **Friendly-tech mascot illustration.** Dropbox/Slack-era illustration is wrong genre.
- **Marketing-deck gradient maximalism.** Background gradients, glassmorphism, neon.
- **Material Design dogma.** Elevation, ripple, FABs.
- **Default Tailwind patterns.** `bg-white shadow-md rounded-xl` cards. Pill buttons. Default focus rings. Cookie-cutter "modern SaaS" looks.
- **Fonts synthesized at runtime.** Italic must be a real italic; bold must be a real bold.
- **Dark mode as a `filter: invert()`.** If we ship it, we author it.
- **Stock icons as decoration.** An icon should label or warn; if it's neither, delete it.

---

## What this system requires

A short demand on whoever builds with it:

- **Look at the work first.** Before building a component, open shud.in, alcohollick.com, ciechanow.ski, rauno.me. Look at how the masters do the thing you're about to build.
- **Tune by eye.** Check headings at body size next to the body text. If it's wrong, override the weight. If `font-normal` looks anemic, set `'wght' 440` and move on.
- **Cite as you write.** Diagrams cite their data; pull quotes cite their source; the tokens file cites which designer's work each value comes from. Provenance is part of the aesthetic.
- **Subtract.** When in doubt, remove a color, remove a border, remove a shadow, remove a comment. The principle below all the principles is: *do less, more carefully*.

---

## Sources

The principles are distilled from:
- [research/01-shu-ding.md](research/01-shu-ding.md) — code-level field notes on shud.in
- [research/02-dan-hollick.md](research/02-dan-hollick.md) — diagram aesthetic + Basis Mono analysis
- [research/03-monospace-fonts.md](research/03-monospace-fonts.md) — free font ranking
- [research/04-lineage.md](research/04-lineage.md) — Bartosz, Rauno, Linear, Vercel, Tufte cross-cutting patterns

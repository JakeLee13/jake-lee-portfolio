# Shu Ding — Design System Field Notes

A reverse-engineered profile drawn from his personal site source (`shuding/shud.in`), the `liquid-glass` repo, and the Nextra docs theme. Every value below is quoted from his actual code; nothing is paraphrased to a generic.

---

## 1. Design principles (the recurring rules)

**1. The page is a printed page, not a webapp.** He sets `hanging-punctuation: first allow-end last`, `hyphens: auto`, `text-spacing-trim: space-first`, `text-autospace: normal`, and `text-decoration-skip-ink: auto` on `main`. These are typesetter concerns, not product-designer concerns. He also ships `react-wrap-balancer` and helped push `text-wrap: balance` into the standard. *Source: `app/globals.css` lines 131–135, 82–84.*

**2. Italic = serif, body = sans, code = mono — and they're three different downloaded fonts.** Rather than italicizing the sans face, italicized text is rendered in a separate Lora variable face. Selectors: `i, em, blockquote, nav, .sidenote { font-family: var(--serif), Baskerville, Georgia, ... }` with `font-style: initial` to suppress the synthesized slant. *Source: `globals.css` 98–111.*

**3. Variable fonts are tuned with non-default weights.** Tailwind's `font-normal` is overridden to `'wght' 440` (not 400); `font-bold` is `640`; italic body is `'wght' 480`. He's deliberately landing between the canonical weights to fix optical balance against Inter's rendering. *Source: `globals.css` 6–32, 107.*

**4. One column, no chrome, hairlines instead of cards.** Max width `max-w-2xl` on `<main>`, no card surfaces, no shadow elevations. Sections separate via `1px solid var(--color-rurikon-border)` (`#d8dbdfb3` — note the `b3` alpha for ~70%). The sidebar is a single 1px line: `<div class="absolute w-full h-px ... bg-rurikon-border ... mix-blend-multiply" />`. *Source: `app/layout.tsx` 71–72.*

**5. Light mode only — and he declares it.** `<meta name="color-scheme" content="only light">` plus `themeColor: '#fcfcfc'`. He doesn't try to do dark mode on the personal site. (Nextra ships dark mode but the personal aesthetic is strictly light.) *Source: `layout.tsx` 39–43.*

**6. Animate transitions, not interactions.** The only motion on shud.in is a View Transitions crossfade between routes: a 0.4s blur-out (`cubic-bezier(0.6, 0, 0.8, 1)`) and a 0.6s blur-in (`ease`, 0.2s delay). Hover states change *color only*. *Source: `globals.css` 275–308.*

**7. Lowercase nav, right-aligned, 64px column.** The nav is its own narrow rail (`mobile:w-16`), right-aligned, lowercase: `<ul class='lowercase text-right ...'>`. Active link is `text-rurikon-800`, idle is `text-rurikon-300`, hover lifts to `text-rurikon-600`. No underline, no pill, just a color step. *Source: `components/navbar.tsx` 19–48.*

**8. Affordances live in focus states, not visuals.** Links have no hover background, no scale, no underline thickness change — but `focus-visible:` paints an `outline-dotted outline-rurikon-400 outline-offset-1 rounded-xs`. Keyboard users get a deliberate dotted outline; mouse users get only a decoration-color shift. *Source: `mdx-components.tsx` 82.*

---

## 2. Typography

**Faces (all self-hosted via `next/font/local`):**
- Sans: `InterVariable.woff2` → `--sans`
- Serif (italic only): `LoraItalicVariable.woff2` → `--serif`
- Mono: `IosevkaFixedCurly-ExtendedMedium.woff2` → `--mono`
- A `--zh` slot for Chinese is reserved with `'PingFang SC', 'Hiragino Sans GB', 'Source Han Sans CN'`.

*Source: `app/layout.tsx` 14–30, `globals.css` 50–58.*

**Type scale (driven by viewport, not a modular scale):**
- Body: `text-sm leading-6` → `sm:text-[15px] sm:leading-7` → `md:text-base md:leading-7`
- The mid-breakpoint uses `15px` — between Tailwind's `text-sm` (14) and `text-base` (16). This is a deliberate, hand-picked size.
- Inline code: `text-[0.805rem] sm:text-[13.8px] md:text-[0.92rem]` — also off-the-grid odd values to optically match body.
- Sidenote/figure caption: `text-xs sm:text-sm leading-5 sm:leading-6 text-rurikon-400`.

*Source: `app/layout.tsx` 63, `mdx-components.tsx` 166, `components/block-sidetitle.tsx` 17.*

**Tracking & word-spacing:**
- Body: `letter-spacing: 0.0085em; word-spacing: -0.04em` — slightly looser letters, slightly tighter words. Trick borrowed from print typesetting.
- Italic body: `letter-spacing: -0.006em` (negative — Lora is wide; he tightens it).
- Code: `word-spacing: -0.15em` (much tighter, since spaces in code are decorative).

*Source: `globals.css` 85–86, 110, 161.*

**OpenType features (turned on globally):**
`'cpsp' 1, 'cv01', 'cv03', 'cv04', 'calt', 'ss03', 'liga', 'ordn'` — that's case-aware spacing, three Inter character variants, contextual alternates, stylistic set 03, ligatures, and ordinals. He's using Inter's tabular figure/curly-quote variants. *Source: `globals.css` 70–72.*

**Other typesetting touches:**
- `font-synthesis: none` (never synthesize bold/italic).
- `font-optical-sizing: auto` and `--sans-variation: 'opsz' 32` (locks optical size to 32, then overrides per-weight).
- `text-rendering: geometricPrecision`.
- `text-balance` on every heading via `text-balance` Tailwind class.

---

## 3. Color — the "rurikon" palette

The whole site lives in one color family. **Rurikon (瑠璃紺)** is a traditional Japanese deep-blue lacquer color — he names his scale after it.

```css
--color-rurikon-50:  #ebedef
--color-rurikon-100: #d8dbdf
--color-rurikon-200: #b3b9c1
--color-rurikon-300: #8c95a1
--color-rurikon-400: #697381
--color-rurikon-500: #4a515b   /* body text */
--color-rurikon-600: #3b4149   /* headings, hover */
--color-rurikon-700: #2b3035
--color-rurikon-800: #1e2125   /* active nav */
--color-rurikon-900: #0e0f11
--color-rurikon-950: #07080a
--color-rurikon-border: #d8dbdfb3   /* rurikon-100 @ ~70% alpha */
```
*Source: `globals.css` 36–48.*

**Background:** `--background: #fcfcfc` (off-white, never pure `#fff`).
**Body text:** `text-rurikon-500` (`#4a515b`) — never pure black.
**Headings:** `text-rurikon-600` (`#3b4149`).
**Underline color:** `decoration-rurikon-300` (`#8c95a1`), shifting to `decoration-rurikon-600` on hover. Underlines stay 1px; only the *color* moves on hover.
**Markers (lists):** `marker:text-rurikon-200`.
**Selection:** `*::selection { background: #95a5ac40; color: #485a74 }` — a custom blue-gray with 25% alpha, replacing the OS default.

The core trick: nine grays of one hue. Every UI tone is a step on the same blue-leaning ramp, so the page looks tinted without ever looking blue.

**Syntax (Shiki) palette** uses oklch and lab — modern color spaces:
- `--shiki-foreground: lab(21 17.74 -56.63)` (warm-ish charcoal)
- `--shiki-token-keyword: oklch(0.25 0.09 256.57 / 0.65)`
- `--shiki-token-function: oklch(0.46 0.22 259.43)`
- `--shiki-token-string: oklch(0.46 0.19 147.42)` (green)
- `--shiki-token-parameter: #ff9800`

*Source: `globals.css` 170–181.*

---

## 4. Spacing & layout

- **Page padding:** `p-6 sm:p-10 md:p-14` (24 → 40 → 56 px). Generous, identical on all four sides.
- **Main column:** `max-w-2xl` (672px) plus `[contain:inline-size]` to scope queries.
- **Vertical rhythm:** `mt-7` on `<p>`, `<ul>`, `<ol>`, `mb-7` after `<h1>`, `mt-14 mb-7` around `<h2>`/`<h3>`. Always `7` and `14` — that's `1.75rem` and `3.5rem`. He even left a debug grid commented in: `background-size: 100% 1.75rem`.
- **Horizontal rule:** `<hr className='my-14 w-24 border-rurikon-border' />` — a 96px hairline centered with massive vertical space, never a full-width divider.
- **List indent:** `pl-5` on the list, `pl-1.5` on `<li>` (a tiny extra notch so the marker doesn't crash the type).
- **Two-column structure:** flex column on mobile, flex row at the custom `mobile:` breakpoint (`420px`). Nav rail is fixed at `w-16` on desktop.

*Sources: `mdx-components.tsx` 67–79, 210; `layout.tsx` 62–74.*

---

## 5. Borders, shadows, hairlines

This is one of the strongest signatures.

- **No box-shadow on UI surfaces.** Anywhere. The Card component (`tweet-card.tsx`) is just `rounded-lg overflow-clip border border-rurikon-border`. No shadow.
- **Blockquote** uses an *inset* box-shadow as a hairline rule: `box-shadow: 1px 0 0 var(--color-rurikon-500) inset`. On mobile it widens to `2px` and lightens to `rurikon-300`.
- **Framed images** get a 14px white inset and a single 1px hairline: `padding: 0.875rem; background: #fff; border: 1px solid var(--color-rurikon-border)`.
- **`<details>`** uses two horizontal hairlines (top + bottom only): `border-top: 1px solid var(--color-rurikon-border); border-bottom: 1px solid var(--color-rurikon-border)`.
- **Border-radius vocabulary is small.** `rounded-xs` for focus outlines, `rounded-lg` for cards, otherwise none. He never uses pill buttons on the personal site.
- **`mix-blend-multiply`** on the column divider so it darkens against any tint without picking up alpha.

*Sources: `globals.css` 117–124, 226–251; `components/tweet-card.tsx`.*

---

## 6. Motion

**Page transitions:**
```css
::view-transition-old(crossfade) { animation: hide 0.4s cubic-bezier(0.6, 0, 0.8, 1) forwards; }
::view-transition-new(crossfade) { opacity: 0; animation: appear .6s ease 0.2s forwards; }
```
The `hide` keyframe blurs from `0` → `4px` while fading; `appear` does the reverse. Old leaves before new enters (200ms gap). Wrapped in `@media not (prefers-reduced-motion: reduce)`. *Source: `globals.css` 275–308.*

**Anchor-link hash markers** (h2 hover-reveal): `transition-all delay-0 duration-500 group-hover:delay-300`. The `#` symbol fades in via opacity *and* `blur-xs → blur-none` together. Five hundred ms with a 300ms entrance delay — slow on purpose. *Source: `mdx-components.tsx` 52.*

**Code-token color transitions:** `code span { transition: color 0.2s; }`. Even the syntax highlighter color-shifts smoothly when the theme variables change.

**Liquid-glass motion (separate repo):** uses `backdrop-filter: url(#filter) blur(0.25px) contrast(1.2) brightness(1.05) saturate(1.1)`, a procedurally generated SVG `feDisplacementMap`, drag interactions with `cursor: grab/grabbing`, and `box-shadow: 0 4px 8px rgba(0,0,0,0.25), 0 -10px 25px inset rgba(0,0,0,0.15)`. Border-radius is `150px` (so a 300×200 pill is fully rounded). *Source: `liquid-glass.js` 56–73.*

**Things that do not animate:** hover states on text links (just decoration color), nav (just text color), buttons (there are no buttons).

---

## 7. Component patterns

**Links** (the most-copied class string in this codebase):
```
break-words decoration-from-font underline underline-offset-2
decoration-rurikon-300 hover:decoration-rurikon-600
focus-visible:outline focus-visible:outline-rurikon-400
focus-visible:rounded-xs focus-visible:outline-offset-1
focus-visible:outline-dotted
```
`decoration-from-font` is critical — it asks Inter to provide its own underline metric instead of CSS picking one. `draggable={false}` is set on every link in the codebase.

**Lists:** `mt-7 list-disc list-outside marker:text-rurikon-200 pl-5` with `<li className='pl-1.5'>`. He pushes the marker outside and dims it to `rurikon-200`.

**Code blocks:** `pre { background-color: #f7f7f7; padding: 0.875rem 1.25rem; -webkit-font-smoothing: auto }`. Note `-webkit-font-smoothing: auto` *only* on `<pre>` — sub-pixel rendering for code, antialiased for body. Border-radius is *commented out*: he tried it and removed it.

**Inline code:** `padding: 0.15em 0.2em; word-spacing: -0.15em`. No background, no border, no radius. The visual marker is purely the monospace face.

**Cards:** `border border-rurikon-border rounded-lg overflow-clip` with `transition-colors hover:bg-white`. Image gets its own bottom hairline. Text uses three opacity tiers: title `font-semibold` (full opacity), description `opacity-80 text-sm`, link `text-rurikon-200 group-hover:text-rurikon-300`.

**Sidenotes:** at desktop widths they float right via `text:float-right text:clear-right text:w-[50%] text:-mr-[50%]` — using a custom `text:` breakpoint at 1220px that pulls the note into the right margin Tufte-style. *Source: `block-sidetitle.tsx` 17.*

**Headings:** font-weight 600, color `rurikon-600`, `text-balance`, `mt-14 mb-7`. H2 includes a hover-revealed `#` anchor link.

**Mask-image fade at the top of mobile** (so content doesn't crash into the URL bar) is hand-crafted with 8 stops:
```
linear-gradient(180deg, hsla(0,0%,100%,1) 0%, hsla(0,0%,100%,0.63) 14%,
  hsla(0,0%,100%,0.36) 29%, hsla(0,0%,100%,0.19) 43%, hsla(0,0%,100%,0.08) 57%,
  hsla(0,0%,100%,0.02) 71%, hsla(0,0%,100%,0) 86%, hsla(0,0%,100%,0) 100%)
```
He's using a custom non-linear easing rather than CSS's default linear gradient. *Source: `globals.css` 254–256.*

**Dot leaders** for tables-of-contents, rendered with `letter-spacing: 6px` and a `::after` of `······`. *Source: `globals.css` 263–273.*

---

## 8. Stack notes (worth borrowing)

- Next.js App Router on canary, **React experimental** for native View Transitions support (`import { ViewTransition } from 'react'`).
- Tailwind 4 (beta), no config file — theme tokens defined in `@theme {}` directly in CSS.
- Shiki with a CSS-variables theme (no JSON theme — colors come from the same tokens as the rest of the site).
- `@vercel/analytics` only.

---

## Sources

- `https://shud.in/` — confirmed rendered HTML matches source; theme-color `#fcfcfc`, color-scheme `only light`.
- `https://shud.in/projects` — project list with optically-adjusted SVG logos (he comments "All the logo sizes are optically adjusted to look similar in size :)" in `app/projects/page.mdx`).
- `https://github.com/shuding/shud.in/blob/main/app/globals.css` — primary source: rurikon palette, font-variation weight overrides, view-transition keyframes, hanging punctuation, sidenote selectors. (Most-cited file.)
- `https://github.com/shuding/shud.in/blob/main/app/layout.tsx` — `next/font/local` for InterVariable + LoraItalicVariable + IosevkaFixedCurly-ExtendedMedium; padding scale; ViewTransition wrapper.
- `https://github.com/shuding/shud.in/blob/main/mdx-components.tsx` — every component class string for h1/h2/h3/ul/ol/li/a/blockquote/pre/code/img/hr; the Shiki transformer pipeline.
- `https://github.com/shuding/shud.in/blob/main/components/navbar.tsx` — lowercase right-aligned nav, `rurikon-800/300/600` color states.
- `https://github.com/shuding/shud.in/blob/main/components/block-sidetitle.tsx` — Tufte-style right-margin sidenote at the `text:` 1220px breakpoint.
- `https://github.com/shuding/shud.in/blob/main/components/tweet-card.tsx` — card pattern: hairline border + no shadow + opacity-tiered text.
- `https://github.com/shuding/shud.in/blob/main/package.json` — confirms Tailwind 4 beta, Next 16 canary, React experimental, Shiki + twoslash.
- `https://github.com/shuding/liquid-glass/blob/main/liquid-glass.js` — backdrop-filter + SVG `feDisplacementMap` approach; the box-shadow recipe `0 4px 8px rgba(0,0,0,0.25), 0 -10px 25px inset rgba(0,0,0,0.15)`.
- `https://github.com/shuding/nextra/blob/main/packages/nextra/styles/code-block.css` — Nextra inline-code spec: `border-black/[0.04] bg-black/[0.03] rounded-[.375em] p-[.12em_.25em]`.
- `https://github.com/shuding/nextra/blob/main/packages/nextra/styles/default.css` — generative HSL primary palette: `--nextra-primary-hue/saturation/lightness` triple expanded into a 9-step scale via `calc()`.
- `https://github.com/shuding/nextra/blob/main/packages/nextra-theme-docs/css/typesetting-article.css` — confirms heuristics in the docs theme: `font-feature-settings: 'rlig' 1, 'calt' 1`, `letter-spacing: -0.03em` on h1, `leading-8` on body.

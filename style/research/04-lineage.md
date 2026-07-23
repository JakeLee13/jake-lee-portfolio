# Design Lineage: Shu Ding, Dan Hollick, and the Calm-Technical Aesthetic

## 1. The lineage

Shu Ding and Dan Hollick sit inside what I'll call the **"calm-technical editorial"** lineage — a 2018-onward synthesis of Edward Tufte's information-density principles, Bret Victor's explorable-explanation tradition, and the mid-2010s Medium/Stripe editorial revival. The values are: **clarity over decoration**, **density without crowding**, **systems thinking expressed at the typographic level** (every space, weight, and color comes from a token), and **a quiet hand** — virtuoso craft delivered without flourish. It rejects four things explicitly: (a) the 2014-era "flat design" mood-board pastel palette; (b) rounded "friendly tech" mascot illustration (the Dropbox/Slack idiom); (c) marketing-deck gradient maximalism; and (d) the Material Design dogma of elevation and ripple. What remains is hairline borders, restrained chromatic accents, monospace as texture, OKLCH-tuned grays, and diagrams that look hand-drafted even when programmatically generated.

## 2. Per-designer profiles

### Shu Ding — shud.in
**Type:** Three custom-named families served from local woff2 — a sans (`InterVariable-s.p.b9dc6a4a.woff2`, i.e. subset Inter Variable), a serif (`LoraItalicVariable`, used italic-only as accent), and `IosevkaFixedCurly_ExtendedMedium` for mono. Body sizes: `text-sm leading-6 sm:text-[15px] sm:leading-7 md:text-base md:leading-7` (so 14/24, 15/28, 16/28).
**Color:** A single custom palette he calls **rurikon** (Japanese 瑠璃紺, lapis-lazuli) — `text-rurikon-500` for body, `rurikon-600` for headings, `rurikon-300` for muted, and a hairline `--color-rurikon-border:#d8dbdfb3`. `theme-color:#fcfcfc`, declared `color-scheme:only light`. There is no dark mode.
**Layout:** `max-w-2xl` (672px) main column with a 64px sticky-right "About / Thoughts / Projects" rail. Page padding scales `p-6 sm:p-10 md:p-14`. The vertical separator between nav and content is a **1px line at `opacity-50` with `mix-blend-multiply`** — pure Tufte "data-ink" minimum.
**Signature moves:** dotted-outline focus rings (`focus-visible:outline-dotted`), underlines via `decoration-from-font` with the underline color set to `rurikon-300` (one tone lower than the link), draggable=false on every link, view-transition crossfade between routes.
**Borrow:** the rurikon hairline `#d8dbdfb3`, the `mix-blend-multiply` separator, the `decoration-from-font` underline-one-shade-down trick, and the dotted focus outline.

### Dan Hollick — likely the Linear marketing era + his independent diagrams
Dan is documented at Linear (he writes the @DanHollick analog-explainer threads). Linear's marketing CSS confirms what he helped shape:
**Type:** `Inter Variable` sans + `Berkeley Mono` (the load-bearing texture font in the lineage right now) + `Tiempos Headline` for editorial display. Weight ladder is unusual — `--font-weight-medium:510; --font-weight-semibold:590; --font-weight-bold:680` (variable-axis half-weights, not the standard 500/600/700).
**Color/system:** Tokens: `--prose-max-width:624px`, `--page-max-width:1024px`, `--border-hairline:1px`, scrollbar at `rgba(255,255,255,0.1)` (fully neutral). Dark-by-default (`data-theme="dark"`).
**Layout:** 12-column grid (`--grid-columns:12`), 32px `--page-inset`, 72px sticky header with 20px backdrop-blur.
**Signature moves:** giant easing library exposed as tokens (`--ease-out-expo`, `--ease-in-out-circ` etc. — twelve curves), `clamp(1px, 0.0625em, 3px)` underline-thickness, `clamp(2px, 0.225em, 6px)` underline-offset (so underlines scale with font size).
**Borrow:** the variable-weight ladder (510/590/680 instead of 500/600/700), the clamp-based underline thickness and offset, Berkeley Mono as a textural device, the `--border-hairline` token.

### Bartosz Ciechanowski — ciechanow.ski
**Type:** `IBM Plex Sans` for body (declared with `!important`) at the system default size, with `Inter` (variable, opsz 14–32) for the banner title and all headings. Both variables are italic-friendly.
**Color:** Body bg `#F8F8F8`, text `#444`, headings `#535353`, link `#0181eb`, visited `#356082`, hover `#2794ee`, special CTA `#CA9839` (gold). Banner is the signature deep blue `#2052BB`. Inline code chips `background:#eaeaea; color:#555; border-radius:0.4em` in `Menlo, Monaco, "Andale Mono"`.
**Layout:** Single fixed column at `max-width:44rem` (704px), `padding-left:3rem; padding-right:3rem`. Article `<sup>` footnotes are the Tuftean detail: `font-size:0.6em; vertical-align:top; top:-0.5em`. Images sit in `.img_border` containers with `border:#fff 15px solid; box-shadow:#eaeaea 0 0 0 3px; border-radius:10px` — a **deliberate matted-print frame**.
**Diagrams:** all hand-coded WebGL/Canvas (his `moon.js`/`base.js` pattern), not SVG and not a library — every article ships its own per-piece JS module. He keeps the same UI chrome (sliders, play buttons) across pieces but redraws the scene from scratch per article.
**Borrow:** the `#F8F8F8` warm-white, the matted-print image frame, the IBM Plex + Inter pairing, the per-article JS module pattern (vs. shared component library).

### Rauno Freiberg — rauno.me
**Type:** A single self-hosted variable face shipped as `/dd.woff2` aliased internally as `font-family:X` (literally a one-letter name) at weights 400 and 500. `JetBrains Mono` for code. Italics fall through to `Georgia, serif` — a deliberate "borrow the system serif for emphasis" move.
**Color:** Two side-by-side gray scales for light and dark, each twelve stops: `--colors-gray1:hsl(0 0% 99.0%)` through `--colors-gray12:hsl(0 0% 9.0%)` (light) mirrored by 8.5% → 93.0% (dark). Plus highly saturated P3 accents declared as `color(display-p3 …)` with sRGB fallback — `--red:rgb(244,40,0)`, `--blue:rgb(5,111,247)`, `--neon1: color(display-p3 0.856 1 0.205)`. `--colors-grid:var(--colors-gray8)` for diagram lines.
**Motion:** Custom cursor states (`cursor-resizing-ew`, `cursor-grabbing`, `cursor-none`, `pan-camera`), `--transition-duration` fed into every component, an `orbitExample` that uses `offset-path:path("M 100 0 A 100 100 0 1 1 100 200 …")` for actual SVG-path-following animation.
**Borrow:** the 12-stop HSL gray ladder (the same shape Radix uses), `cursor-grabbing` global states for explanatory drag affordances, P3-with-sRGB-fallback color declarations, the dotted-line `gridLine` made entirely from a `linear-gradient` mask (no SVG, no image).

### Vercel / Geist — vercel.com/font, vercel.com/geist
**Type:** GeistSans + GeistMono, both variable, declared as `--font` and exposed throughout.
**Color:** The big one — Geist's **OKLCH gray and accent ladders**, ten stops each. From the live homepage CSS:
- Light blues run `--ds-blue-100:oklch(97.32% .0141 251.56)` → `--ds-blue-1000:oklch(26.67% .1099 254.34)`.
- Dark blues invert: `--ds-blue-100:oklch(22.17% .069 259.89)` → `--ds-blue-1000:oklch(96.75% .0179 242.423)`.
- Legacy `--accents-1:#fafafa` through `--accents-8:#111` (light) and `--accents-1:#111` through `--accents-8:#fafafa` (dark) still ship as fallbacks aliased to the OKLCH scale.
- `--geist-foreground:#000 / --geist-background:#fff` is the binary root.
**Layout:** Geist exposes spacing tokens, but the homepage commits to `--ds-gray-alpha-400` (alpha grays, not solid) for sub-pixel borders.
**Borrow:** the OKLCH 100-1000 ladder pattern, alpha-channel grays for borders so they composite cleanly over any backdrop, the `--ds-gray-1000` aliasing convention.

## 3. Patterns that recur across the lineage

1. **Warm off-white backgrounds, never pure white.** Bartosz `#F8F8F8`, Robin Sloan `--cosmic-latte: hsl(42, 100%, 96%)`, Vercel `#fafafa` light. Pure `#fff` reads as "blank canvas, design unfinished" in this lineage.
2. **Hairline borders at sub-1.0 alpha or low contrast.** Shu's `#d8dbdfb3` (70% alpha), Linear's `--border-hairline:1px`, Geist's `--ds-gray-alpha-400`. The border exists but doesn't compete.
3. **Narrow prose columns 600-700px.** Bartosz 44rem (704px), Shu `max-w-2xl` (672px), Linear `--prose-max-width:624px`, Robin Sloan `--text-block-width: 48rem`. All within Tufte's recommended 60-72ch.
4. **Monospace as textural device, not just for code.** Linear, Rauno, and Robin Sloan all load `Berkeley Mono` or `JetBrains Mono` and use it for captions, metadata, and small labels — not just `<code>`.
5. **Twelve-stop OR ten-stop gray scales.** Geist (1000), Rauno (gray1–gray12), Linear (Inter Variable + token system). Two-color systems (just black/white) have vanished.
6. **OKLCH or P3 color, sRGB fallback.** Geist's full ladder is OKLCH; Rauno declares `@supports(color:color(display-p3 1 1 1))` blocks; Maggie Appleton uses LCH via `lab()` (`--color-blue-600:lab(44% …)`).
7. **Italic served by a different family than roman.** Shu uses Lora *Italic Variable* exclusively (no roman Lora), Rauno falls italics through to Georgia, Robin Sloan uses Filosofia for italic against Trade Gothic for sans. The italic is literally a different typeface — a Renaissance practice revived.
8. **Underlines decoupled from text color.** Shu `decoration-rurikon-300` against `text-rurikon-500` body. Bartosz `text-decoration-thickness: 0.06em; text-underline-offset: 0.1em`. Linear clamps both. The underline is its own design layer.
9. **Dotted focus outlines, not blue glow.** Shu `focus-visible:outline-dotted`. Replaces the iOS-era blue ring.
10. **`mix-blend-multiply` and `mask-image` for separators and grid lines.** Shu's vertical rule, Rauno's `gridLine` (a `linear-gradient` masked by another `linear-gradient`). Diagram chrome built without SVG.

## 4. The Tufte connection

Tufte's principles — **maximize data-ink ratio, eliminate chartjunk, use small multiples, integrate label and graphic, prefer the layered and the small** — are present in every site above, but the lineage has translated them into web-native form. Tuftean moves I can name specifically:

- **Bartosz's `<sup>` footnotes at 0.6em with manual `top:-0.5em`** are a literal implementation of Tufte's marginal note — the citation never breaks the reading rhythm.
- **Shu's `mix-blend-multiply` 1px separator** is the data-ink minimum for "two regions exist": one pixel, no shadow, no gradient, composited so it darkens both backdrops equally.
- **Rauno's `gridLine` made from a CSS mask** is small-multiple infrastructure: a single class draws a faint dotted axis, repeated under every diagram, so every chart on the site shares the same visual grammar.
- **Geist's OKLCH ladder** is Tuftean in spirit: perceptually uniform steps, so the *information* of "this is one shade darker" is accurate at every level, not approximated.
- **The genre's rejection of icons and illustrations as decoration.** Tufte's "above all else, show the data" — these sites use diagrams to *carry argument*, not to break up text. Linear's feature illustrations are diagrams with prose; they aren't hero images.

What's *not* Tuftean but *is* in the lineage: micro-interaction and motion. Tufte is silent on time. Rauno, Linear, and Vercel have all extended the static information-design tradition into a temporal one — easing curves treated as design tokens, motion serving the same explanatory function as a small multiple does on paper.

## 5. Sources cited

- `https://shud.in/` — Shu Ding's homepage; HTML uses `text-rurikon-500`, `max-w-2xl`, `mix-blend-multiply` separator, `focus-visible:outline-dotted`.
- `https://shud.in/_next/static/chunks/bf5af79c44c8e587.css` — Shu's compiled CSS; rurikon palette tokens, sans/serif/mono font families, `--color-rurikon-border:#d8dbdfb3`.
- `https://ciechanow.ski/` — Bartosz homepage; loads IBM Plex Sans + Inter from Google Fonts.
- `https://ciechanow.ski/css/base.css` — full base styles; `#F8F8F8` body, `#2052BB` banner, `#0181eb` link, `.img_border` matted frame, `.article sup` footnote treatment, `44rem` column.
- `https://ciechanow.ski/moon/` — confirms per-article JS pattern (`/js/moon.js`, `/css/moon.css`).
- `https://rauno.me/` — Rauno's homepage; declares `font-family:X` from `/dd.woff2`, JetBrains Mono.
- `https://rauno.me/_next/static/css/bb5a757b166fa808.css` — Rauno's CSS; 12-stop HSL gray ladders for light/dark, P3 accent declarations, gridLine mask, cursor-state system.
- `https://linear.app/` — Linear marketing; dark-by-default.
- `https://static.linear.app/web/_next/static/css/a9e8b9235f6c62ba.css` — Linear's CSS reset and tokens; Inter Variable + Berkeley Mono, `--prose-max-width:624px`, `--page-max-width:1024px`, `--font-weight-medium:510`, full easing library.
- `https://vercel.com/` — homepage; loads `geist_mono_98cac566` and `geist_1620151b` font CSS modules.
- `https://vercel.com/vc-ap-b3331f/_next/static/chunks/1_boi9ifee7iu.css` — Vercel/Geist runtime CSS; `--accents-1` through `--accents-8`, full OKLCH `--ds-blue-100` through `--ds-blue-1000` ladder for light and dark, `--ds-gray-alpha-400` border tokens.
- `https://maggieappleton.com/` — Maggie's homepage; Astro view-transitions, custom hover-link clip-path animation.
- `https://maggieappleton.com/_astro/_slug_.dtyuNBvn.css` — uses `--color-cream`, `--color-tinted-cream`, `--color-crimson`, `--color-sea-blue`, `--color-gray-100`–`--color-gray-800`, `--font-body`, `--font-sans`, custom `--space-3xs` to `--space-2xl` rhythm, lab() colors via `@supports`.
- `https://andymatuschak.org/` — homepage; uses jsx-styled `background-image` tile system per project.
- `https://andymatuschak.org/_next/static/css/commons.1fe6674f.chunk.css` — type stack `Alegreya Sans` body, `Spartan MB` headings, `#fff3f1` peach background, 22px / 32px line-height base.
- `https://robinsloan.com/` — full inline stylesheet; `--cosmic-latte: hsl(42, 100%, 96%)`, `--hot-red: oklch(70% 0.195 37)`, Kyrios + Filosofia + Trade Gothic Next + Job Clarendon stack, `--text-block-width: 48rem`, `text-align: justify` with `hyphens: manual`.
- `https://stripe.com/` — homepage; preloads `Sohne.cb178166.woff2` and `SourceCodePro-Medium.f5ba3e6a.woff2` from `b.stripecdn.com`. (Sohne by Klim is the load-bearing identity choice.)

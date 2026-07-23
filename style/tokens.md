# Tokens — Color, Type, Spacing, Motion

Concrete values. Every token cites its provenance back to a designer in [research/](research/) so we can argue about it later. Notation: `[shu]`, `[dan]`, `[bart]`, `[rauno]`, `[geist]` for inspirational source.

---

## 1. Type stack

### Faces (all self-hosted via `next/font/local`)

| Role | Free face | Variable axis | Replaces (paid) | License | KB (woff2 reg) |
|---|---|---|---|---|---|
| Sans (body) | **Inter Variable** | wght, opsz | — | OFL | ~120 (var) |
| Mono (workhorse) | **Geist Mono** | wght | Basis Grotesque Mono Pro | OFL | ~51 / 72 var |
| Mono (display/accent) | **Departure Mono** | — | (used by Dan himself) | OFL | 22 |
| Italic-only serif | **Source Serif 4 Italic** | wght | Lora Italic / NY Italic | OFL | ~80 |

Why this combination:
- **Inter Variable** is the load-bearing sans across this whole lineage (Shu, Linear, Geist all use it). Free, OFL, optical-sizing axis, the most reliable choice for body text.
- **Geist Mono** is the closest free analog to Basis Grotesque Mono Pro for *body and code* use [dan]. Neutral, geometric, slashed zero, pairs with anything.
- **Departure Mono** is what Dan Hollick actually uses on Making Software, and it nails the "lo-fi technical" register for diagram titles and section markers.
- **Source Serif 4 Italic** is loaded *italic-only* — emphasis is a typeface change, not a slant [shu]. (If you'd rather have variety, `Lora Italic Variable` works too and is lighter.)

Set globally:

```css
font-synthesis: none;          /* never synthesize bold/italic [shu] */
font-optical-sizing: auto;
text-rendering: geometricPrecision;
font-feature-settings: 'cpsp' 1, 'calt' 1, 'liga' 1, 'ordn' 1;
```

For Inter specifically, also turn on `'cv01', 'cv03', 'cv04', 'ss03'` — Shu's exact OpenType cocktail [shu].

### Weight ladder (override Tailwind defaults)

| Token | Value | Note |
|---|---|---|
| `--weight-normal` | `440` | Tuned for Inter; not the default 400 [shu] |
| `--weight-italic` | `480` | Italic body needs slightly more weight [shu] |
| `--weight-medium` | `510` | Variable-axis half-weight [linear] |
| `--weight-semibold` | `590` | [linear] |
| `--weight-bold` | `640` | Tuned, not default 700 [shu] |

The point of off-default weights: tune by eye, accept that you don't know the right number until you see it on the page. These are starting values.

### Type scale

Hand-picked, not modular.

| Role | Mobile | sm (≥640) | md (≥768) | Notes |
|---|---|---|---|---|
| Body | `14 / 24` | `15 / 28` | `16 / 28` | Mid-step `15` is between `text-sm` and `text-base` [shu] |
| Inline code | `0.805rem` | `13.8px` | `0.92rem` | Off-grid to optically match body [shu] |
| Sidenote / caption | `12 / 20` | `14 / 24` | — | `text-rurikon-400`-equivalent muted color |
| H1 | — | `28-32` | `36-40` | `text-balance` [shu] |
| H2 | — | `22-24` | `26-28` | |
| H3 | — | `18` | `20` | |
| Diagram label (mono) | `10-11` | `11-12` | `12` | Always mono; never italic |
| Section marker (display mono) | — | `12-14` | `14-16` | Departure Mono, all-caps tracked |

### Tracking & word-spacing

```css
/* Body */
letter-spacing: 0.0085em;
word-spacing: -0.04em;          /* Print-typesetting trick: looser letters, tighter words [shu] */

/* Italic body */
letter-spacing: -0.006em;       /* Negative — Lora/Source Serif italic is wide [shu] */

/* Code */
word-spacing: -0.15em;          /* Spaces in code are decorative [shu] */

/* Headings */
letter-spacing: -0.02em;        /* Slight tightening, scales with size */
text-wrap: balance;             /* [shu, react-wrap-balancer] */
```

### Underline treatment

Underlines are their own design layer — color and offset decoupled from text.

```css
a {
  text-decoration-line: underline;
  text-decoration-color: var(--color-9);          /* one shade lower than text [shu] */
  text-decoration-thickness: clamp(1px, 0.0625em, 3px);  /* [linear] */
  text-underline-offset: clamp(2px, 0.225em, 6px);       /* [linear] */
  text-decoration-skip-ink: auto;
}
a:hover {
  text-decoration-color: var(--color-12);          /* color shift only — never thickness */
}
```

`text-decoration-line` uses Inter's own underline metric via `text-decoration-thickness: from-font` if available; the `clamp` is the explicit override.

---

## 2. Color — the "ink" ramp

### Primary tinted-gray ramp

Calling this scale **`ink`** instead of `gray`. It's tinted blue-warm — slightly cooler than Bartosz's `#444` but warmer than Shu's rurikon. One ramp, eleven stops.

> Provenance: this is rurikon-leaning [shu], shifted ~2° warmer. Adjust the hue to taste — see "Personalizing the hue" below.

```css
--ink-50:  #ECEDEF;   /* near-white surface tint */
--ink-100: #D8DBDF;   /* hairline borders */
--ink-200: #B3B9C1;   /* list markers, decorative */
--ink-300: #8C95A1;   /* muted text, idle nav, underlines */
--ink-400: #697381;   /* sidenote text */
--ink-500: #4A515B;   /* BODY TEXT */
--ink-600: #3B4149;   /* HEADINGS, link hover */
--ink-700: #2B3035;   /* active nav */
--ink-800: #1E2125;   /* high-contrast accent */
--ink-900: #0E0F11;
--ink-950: #07080A;

--ink-border: rgb(216 219 223 / 0.7);   /* ink-100 @ 70% alpha [shu] */
--ink-border-strong: rgb(140 149 161 / 0.4);  /* ink-300 @ 40% — for diagram strokes */
```

### Surface

```css
--surface:        #FCFCFC;   /* page background — never #fff [shu] */
--surface-tint:   #F7F8F9;   /* inline code, subtle inset blocks */
--surface-paper:  #F5EFE6;   /* alternate "Hollick paper" surface for diagram contexts [dan, est.] */
```

The portfolio uses `--surface` (`#FCFCFC`). Diagrams that want the warm-paper feel use `--surface-paper` as their figure background.

### Accent — one slot

```css
--accent:        #B5562B;    /* terracotta, muted [dan, est.] */
--accent-tint:   #F4DBC9;    /* accent at ~20% — for fills */
--accent-on-ink: #D17452;    /* accent shifted brighter for use on dark surfaces */
```

This is the single saturated color allowed on the page outside diagrams. It appears on:
- Active nav indicator (a 1px underline, not a pill)
- Pull-quote rule
- Selected/active state in lists
- The "current" item in any ordered explainer

It does *not* appear on links (links are underlined `--ink-300`), buttons (there are no decorative buttons), or section dividers.

**Alternative accents** (pick one and commit):
- Dusty teal: `#3D6A7A` [dan]
- Mid-blue: `#3D6A8A` [dan, lapa.ninja]
- Rurikon blue: `#4A515B` (just a slightly more saturated version of body text) [shu]
- Cobalt: `#1342FF` (the Iteration-1 cobalt — too saturated for this register, but available)

### Selection

```css
*::selection {
  background: rgb(149 165 172 / 0.25);   /* tinted, not OS-default [shu] */
  color: var(--ink-700);
}
```

### Syntax (Shiki, lab/oklch — let your CSS variables drive it)

```css
--shiki-foreground:        lab(21 17.74 -56.63);         /* warm charcoal [shu] */
--shiki-token-keyword:     oklch(0.25 0.09 256.57 / 0.65);
--shiki-token-function:    oklch(0.46 0.22 259.43);
--shiki-token-string:      oklch(0.46 0.19 147.42);     /* green */
--shiki-token-comment:     var(--ink-300);
--shiki-token-parameter:   #FF9800;                      /* warm amber accent [shu] */
```

Code blocks use `--surface-tint` background, no border-radius, `padding: 0.875rem 1.25rem`, and `-webkit-font-smoothing: auto` (sub-pixel rendering for code — *only* on `<pre>`) [shu].

### Personalizing the hue

The ink ramp is generated from one HSL triple. Shift it to taste:

| Variant | H° | S% | Feel |
|---|---|---|---|
| Default (rurikon-warm) | 218 | 8% | Cool-warm balanced |
| Ciechanow (warm-neutral) | 30 | 3% | Bartosz's warm gray |
| Rauno (pure neutral) | 0 | 0% | Truly neutral, bluish under sRGB |
| Cosmic-latte (warm cream) | 42 | 30% | Robin Sloan's warmth |

Use the Nextra trick [shu]: declare three CSS vars `--ink-h, --ink-s, --ink-l` and define every step as `hsl(var(--ink-h) var(--ink-s) calc(var(--ink-l) + N%))`. Theme by changing three numbers.

---

## 3. Spacing & layout

### Vertical rhythm

```css
--rhythm:        1.75rem;   /* 28px — paragraph-spacing unit [shu] */
--rhythm-2x:     3.5rem;    /* 56px — heading-spacing unit [shu] */
```

Apply:
- `<p>`, `<ul>`, `<ol>`: `margin-top: var(--rhythm)`
- `<h2>`, `<h3>`: `margin-top: var(--rhythm-2x); margin-bottom: var(--rhythm)`
- `<hr>`: `my-14 w-24 border-ink-border` — a 96px hairline centered with massive vertical air [shu]

### Page

```css
--page-pad:        1.5rem;    /* 24 mobile [shu] */
--page-pad-md:     2.5rem;    /* 40 tablet */
--page-pad-lg:     3.5rem;    /* 56 desktop */

--prose-width:     42rem;     /* 672px main column [shu max-w-2xl] */
--page-width:      64rem;     /* 1024px outer envelope [linear] */
--sidenote-bp:     1220px;    /* margin-note breakpoint [shu] */
--sidenote-width:  50%;       /* sidenote floats into right margin */
```

### Rules

- One column. Sidenotes float into the right margin at `≥1220px` via `text:float-right text:clear-right text:w-[50%] text:-mr-[50%]`.
- Generous left/right padding identical at every breakpoint. No asymmetric padding.
- `[contain: inline-size]` on the main content scope to enable container queries cleanly.

---

## 4. Borders, radii, surfaces

### Borders

```css
--border-hairline:  1px solid var(--ink-border);
--border-strong:    1px solid var(--ink-300);
--border-inset:     inset 1px 0 0 var(--ink-500);   /* blockquote rule [shu] */
```

### Radii

Vocabulary kept tiny on purpose.

```css
--radius-xs: 2px;          /* focus outlines */
--radius-sm: 4px;          /* small chips, code inline (rare) */
--radius-md: 8px;          /* cards (only use when needed) */
--radius-lg: 12px;         /* card images, framed photos */
```

No pill buttons. No `rounded-full` except on actual avatar imagery.

### Surfaces (the tiny inventory)

| Surface | Style |
|---|---|
| Page | `background: var(--surface)` |
| Card | `border: var(--border-hairline); border-radius: var(--radius-md); overflow: clip` — no shadow [shu] |
| Code block | `background: var(--surface-tint); padding: 0.875rem 1.25rem` — no radius [shu] |
| Inline code | `padding: 0.15em 0.2em; word-spacing: -0.15em` — no border, no bg, no radius [shu] |
| Framed image | `padding: 0.875rem; background: #fff; border: var(--border-hairline)` [shu] |
| Bartosz mat (alternative) | `padding: 15px; background: #fff; box-shadow: 0 0 0 3px #eaeaea; border-radius: 10px` [bart] |

---

## 5. Motion

### Easing curves (as tokens)

```css
--ease-blur-out:    cubic-bezier(0.6, 0, 0.8, 1);    /* page-transition exit [shu] */
--ease-default:     ease;                             /* the simple thing [shu] */
--ease-out-expo:    cubic-bezier(0.16, 1, 0.3, 1);   /* layout reveals [linear] */
--ease-in-out-circ: cubic-bezier(0.85, 0, 0.15, 1);  /* state changes [linear] */
```

Don't ship more than four. If a curve isn't shared by ≥2 components, it isn't a token.

### Durations

```css
--dur-instant:  120ms;    /* hover decoration changes */
--dur-quick:    240ms;    /* code-token color, subtle UI */
--dur-medium:   400ms;    /* route-transition exit */
--dur-slow:     600ms;    /* route-transition entry, deliberate reveal */
--dur-slower:   800ms;    /* explainer-figure step transitions */
```

### Page transitions (Shu's recipe)

```css
@media not (prefers-reduced-motion: reduce) {
  ::view-transition-old(crossfade) {
    animation: hide var(--dur-medium) var(--ease-blur-out) forwards;
  }
  ::view-transition-new(crossfade) {
    opacity: 0;
    animation: appear var(--dur-slow) var(--ease-default) 200ms forwards;
  }
  @keyframes hide   { to { filter: blur(4px); opacity: 0 } }
  @keyframes appear { to { filter: blur(0);   opacity: 1 } }
}
```

A 200ms gap between exit and entry. The blur is the subtle animator — most people won't consciously see it, they'll just feel that the page handed off cleanly.

### What does *not* animate

- Link hover (just decoration color)
- Nav (just text color)
- Cards (no lift, no glow)
- Buttons (don't make decorative buttons)
- Layout shifts inside a page

### What *does* animate

- Route transitions (always — this is the signature)
- Diagram state-change between figure steps (`useRotatingPair` style)
- Anchor-link `#` reveal on heading hover (`opacity` + `blur-xs → blur-none` over 500ms with 300ms entrance delay [shu])
- Figure-internal step transitions in explainers (the diagram morphs over `--dur-slow`)

---

## 6. Focus rings

```css
:focus-visible {
  outline: 1px dotted var(--ink-400);
  outline-offset: 1px;
  border-radius: var(--radius-xs);
}
```

Dotted, never solid. Never blue glow. Never a `box-shadow` ring [shu].

---

## 7. Tailwind 4 implementation sketch

Tailwind 4 lets you declare tokens directly in CSS via `@theme`. The cleanest setup:

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  /* fonts */
  --font-sans:     "Inter Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono:     "Geist Mono", ui-monospace, "SF Mono", monospace;
  --font-display:  "Departure Mono", "Geist Mono", monospace;
  --font-italic:   "Source Serif 4 Italic", "Iowan Old Style", Georgia, serif;

  /* ink ramp — change these three to retheme */
  --ink-h: 218; --ink-s: 8%;
  --color-ink-50:  hsl(var(--ink-h) var(--ink-s) 92.5%);
  --color-ink-100: hsl(var(--ink-h) var(--ink-s) 86.0%);
  --color-ink-200: hsl(var(--ink-h) var(--ink-s) 73.0%);
  --color-ink-300: hsl(var(--ink-h) var(--ink-s) 59.0%);
  --color-ink-400: hsl(var(--ink-h) var(--ink-s) 45.0%);
  --color-ink-500: hsl(var(--ink-h) var(--ink-s) 32.5%);
  --color-ink-600: hsl(var(--ink-h) var(--ink-s) 25.5%);
  --color-ink-700: hsl(var(--ink-h) var(--ink-s) 18.5%);
  --color-ink-800: hsl(var(--ink-h) var(--ink-s) 12.5%);
  --color-ink-900: hsl(var(--ink-h) var(--ink-s)  6.0%);
  --color-ink-950: hsl(var(--ink-h) var(--ink-s)  3.0%);

  /* accent — single slot */
  --color-accent:      oklch(58% 0.12 40);
  --color-accent-tint: oklch(88% 0.06 40);

  /* surfaces */
  --color-surface:       #FCFCFC;
  --color-surface-tint:  #F7F8F9;
  --color-surface-paper: #F5EFE6;

  /* rhythm */
  --spacing-rhythm:    1.75rem;
  --spacing-rhythm-2x: 3.5rem;

  /* easings */
  --ease-blur-out:    cubic-bezier(0.6, 0, 0.8, 1);
  --ease-out-expo:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-circ: cubic-bezier(0.85, 0, 0.15, 1);
}

@layer base {
  html { color-scheme: only light; }
  body {
    background: var(--color-surface);
    color: var(--color-ink-500);
    font-family: var(--font-sans);
    font-feature-settings: 'cpsp' 1, 'calt' 1, 'liga' 1, 'cv01', 'cv03', 'cv04', 'ss03';
    font-synthesis: none;
    font-optical-sizing: auto;
    text-rendering: geometricPrecision;
    hanging-punctuation: first allow-end last;
    text-spacing-trim: space-first;
  }

  i, em, blockquote {
    font-family: var(--font-italic);
    font-style: initial;        /* suppress synthesized slant — italic IS the family */
  }

  *::selection {
    background: rgb(149 165 172 / 0.25);
    color: var(--color-ink-700);
  }

  :focus-visible {
    outline: 1px dotted var(--color-ink-400);
    outline-offset: 1px;
    border-radius: 2px;
  }
}
```

Pair with `next/font/local` declarations in `app/fonts.ts` and assign each to the corresponding CSS variable.

---

## 8. What to NOT define

A few things that look like tokens but should stay ad-hoc:

- **Per-component shadows.** The system has zero box-shadows on UI surfaces. If a single card needs one, it's a one-off — put it inline.
- **Z-index scale.** Most of the system is one-layer. When stacking is needed, use `z-10`, `z-20`, `z-30` inline. A scale token will get abused.
- **Iconography color.** Icons use `currentColor`. Don't define `--icon-color`.
- **Width tokens for cards.** Cards live inside the prose column or a grid; let layout decide.

---

## Sources

- [research/01-shu-ding.md](research/01-shu-ding.md) — every value tagged [shu]
- [research/02-dan-hollick.md](research/02-dan-hollick.md) — every value tagged [dan]
- [research/03-monospace-fonts.md](research/03-monospace-fonts.md) — font selection
- [research/04-lineage.md](research/04-lineage.md) — values tagged [linear], [bart], [rauno], [geist]

# Diagrams — The Visual Language

This is the Hollick layer. Diagrams are the load-bearing surface for everything technical the blog publishes. They're not illustrations or hero images — they *carry argument*.

The principle is: **hand-placed vectors, two colors plus one accent, mono labels, vertical-scroll modular composition**. Every diagram should look like it was made in Figma at 4am with one good idea and one cup of coffee.

---

## 1. The non-negotiables

These are stated as rules because they're load-bearing. Break them deliberately, never accidentally.

1. **Hand-placed.** Every diagram is a hand-authored SVG (or `<canvas>` for things that need it). No charting libraries (Recharts, Visx, D3 chart helpers). The data behind a chart can come from a hook; the *visual* is hand-built.
2. **Two colors plus one accent.** Line + paper + accent. Three. That's the budget. (Exception: when the subject *is* color — palette explainers, color-space diagrams. Then color is data.)
3. **Mono labels, never italic.** Diagram type is monospace, small (10–13px), upright. Italics live in body prose.
4. **Strokes 1.25–1.5px. Round caps, sharp corners on containers.** This is the analog tell.
5. **No drop shadows. No gradients. No glow.** Depth comes from layering flat fills and from positioning. If a shadow is genuinely needed, stack umbra + penumbra (per Hollick's own thread on the physics).
6. **Slight imperfection.** Don't snap everything to a 4px grid. A 1–2px nudge off-axis, a 1° rotation on a callout, an asymmetric corner radius — these read as "made by a person."
7. **One concept per figure.** When a diagram needs more than one explanation, split it into a sequence of figures stacked vertically with prose in between.

---

## 2. Color budget

```css
--diagram-paper:        var(--surface-paper);     /* #F5EFE6 — warm cream */
--diagram-paper-alt:    var(--surface);           /* #FCFCFC — neutral, when warm reads wrong */
--diagram-line:         #1F1B17;                  /* warm dark — never #000 */
--diagram-line-muted:   var(--ink-300);           /* secondary lines, axis ticks */
--diagram-line-dashed:  rgb(31 27 23 / 0.4);      /* dashed strokes for "field" or "hidden" */
--diagram-fill-soft:    var(--ink-50);            /* paper-adjacent fill */
--diagram-accent:       var(--accent);            /* single accent, e.g. terracotta */
--diagram-accent-tint:  var(--accent-tint);       /* accent ~20% — for active fills */
```

**The rule of three regions.**
- The page background (one color).
- The diagram paper (one color, slightly different).
- The line (one color, dark, warm-not-black).

Then one accent that may appear once or twice per diagram. Then occasionally a muted secondary tint of the accent for a fill region. That's it.

**When the diagram needs more colors** (e.g. an OKLab gamut explainer, a four-state finite automaton):
- Use the **ink ramp** (`--ink-200` through `--ink-700`) for "categories that are not the subject."
- Reserve saturated color for the *subject of the explanation*.
- Cap the saturated palette at four colors. If you need more, you're explaining the wrong thing or making the wrong diagram.

---

## 3. Stroke vocabulary

```css
--stroke-default:    1.25px;
--stroke-emphasized: 1.75px;     /* the active path, the answer */
--stroke-light:      1px;        /* axis ticks, structural minor lines */
--stroke-dashed:     1.25px;     /* with stroke-dasharray: 4 3 */
```

**SVG defaults that should be set on every figure root:**

```svg
<svg
  stroke="var(--diagram-line)"
  stroke-width="1.25"
  stroke-linecap="round"
  stroke-linejoin="round"
  fill="none"
  font-family="var(--font-mono)"
  font-size="11"
>
```

Round line-caps + round joins on free-form strokes. **But not on rectangles, callout boxes, or container shapes** — those want sharp corners (or `rx="2"` at most). The mix of rounded caps + sharp container corners is the analog tell.

**Dashed strokes.** Reserved for "field," "wireless signal," "hidden geometry," or "future state." Never for "this is a divider." Default dash array: `4 3`.

**Arrowheads.**
- For *flow* (data moves, signal propagates, time advances): use a small filled triangle, ~6×4px, at the line terminal.
- For *labels* ("this is the X"): no arrowhead. Use a 1.5px terminal dot at the part being labeled and a thin line back to the label.

---

## 4. Annotation system

The label, not the line, carries the explanation. Get this right and the diagrams become legible.

### Inline mono labels

The default label is a mono string set directly next to the part it labels. Not in a pill. Not in a callout. Just text.

```svg
<text x="120" y="48" font-size="11">cosine similarity</text>
```

If a label needs to disambiguate from the diagram (e.g. it's overlapping a shape), give it a *tinted-paper* background rect at the label's color, ~60% opaque, no border, no rounded corners.

### Numbered callouts

For sequential explainers ("step 1 → step 2 → step 3"):

```svg
<g class="callout">
  <circle cx="80" cy="64" r="10" fill="none" stroke-width="1.25" />
  <text x="80" y="68" text-anchor="middle" font-size="11">1</text>
</g>
```

- Marker is a thin-stroked **circle** or **square**. Never filled. Never colored. Same stroke as the rest.
- Number inside is mono. Same color as line. Same size as labels.
- Numbers count from `1`, never `0`.

### Leader lines

When the part labeled isn't right next to its label:

- 1px line from label edge to part.
- 1.5–2px terminal dot at the part end (no arrowhead).
- The leader line goes through `--diagram-line-muted`, not full line color, so it fades into infrastructure rather than competing.

```svg
<line x1="160" y1="40" x2="200" y2="80"
      stroke="var(--diagram-line-muted)" stroke-width="1" />
<circle cx="200" cy="80" r="2" fill="var(--diagram-line)" stroke="none" />
```

### Bracketed range markers

For "this region of the diagram is the X" callouts, the bracket — `├──┤` — is more precise than a label arrow.

Build it as three lines:
- Top tick: vertical 4px
- Bottom tick: vertical 4px
- Spanning line: horizontal between

Then label *outside* the bracket, mono.

### What never happens

- Speech bubbles
- Comic-style callouts
- Filled badge labels (the "step 1" badge in a circle of color)
- Italic anything inside the diagram
- Mixed font weights in labels — labels are one weight (`--weight-normal`), period

---

## 5. Composition

### Vertical scroll, modular blocks

Each conceptual step gets one figure followed by 1–3 sentences of caption. Don't pile multiple concepts on one canvas. Stage them.

The blog's MDX already supports this via the existing `<SourceNote>` and similar components. Add a `<Figure>` primitive (planned, see [README.md](README.md)) that wraps:

```jsx
<Figure n={1} caption="The 8-dim embedding for ‘bottleneck’" tier="primary">
  <svg viewBox="0 0 400 240" ...>{/* hand-placed paths */}</svg>
</Figure>
```

`n` is the figure number; `caption` is the prose caption; `tier` matches the existing source-note tier system (Primary, Analyst, Speaker, Derived).

### Sequence diagrams (the 4-step explainer)

For multi-step pipelines (RAG retrieval, vector search, training-loop), the established lineage pattern is:

1. **Hook frame** — what's the problem in one drawing
2. **Mechanism frames** — N steps walking through the pipeline
3. **Punchline frame** — the "neat detail" that makes it click

Each frame is one figure. They share visual primitives (same stroke weight, same accent, same label style) so the eye groups them as a sequence.

### Figure-internal step transitions

For interactive figures (e.g. the embedding explainer that rotates between two highlighted vectors every 4s):

- One easing curve: `var(--ease-in-out-circ)`.
- One duration: `var(--dur-slower)` (800ms).
- Crossfade the parts that change; hold the parts that stay constant. Don't morph everything every step.

A single shared hook (`useRotatingPair` or similar) drives a deterministic timer (`Math.floor(Date.now() / 4000)`), so multiple figures on the same page stay in sync.

### Aspect ratios

| Use case | Aspect | Examples |
|---|---|---|
| Mechanism frame | 16:10 to 16:9 | Pipeline diagrams, sequence figures |
| Isolated object | Square (1:1) | A single token, a single chart |
| Wide spread | 5:2 to 3:1 | Cross-section views, full-pipeline overview |
| Tall column | 2:3 to 3:4 | Vertical sequence (rare) |

Default to wider-than-tall. Square only when the subject is genuinely centered (one object).

---

## 6. SVG construction patterns

### A diagram component skeleton

```tsx
// components/blog/Figure.tsx
import { ReactNode } from 'react'

export function Figure({ n, caption, tier, children }: {
  n: number
  caption: string
  tier?: 'primary' | 'analyst' | 'speaker' | 'derived'
  children: ReactNode
}) {
  return (
    <figure className="my-14">
      <div className="bg-[--color-surface-paper] border border-[--color-ink-border] p-6">
        {children}
      </div>
      <figcaption className="mt-3 font-mono text-xs text-[--color-ink-400] flex gap-3">
        <span className="tabular-nums">FIG_{String(n).padStart(3, '0')}</span>
        <span className="flex-1">{caption}</span>
        {tier && <span className="uppercase tracking-wider">{tier}</span>}
      </figcaption>
    </figure>
  )
}
```

The figcaption is mono, small (`text-xs`), and uses `FIG_NNN` prefix in tabular numerals. Tier appears at the right, uppercase, tracked-out.

(Note: per the handoff notes, an earlier iteration used `FIG_NNN [ caption ] © year` formatted in a way that read costume-y. This is the same prefix simplified — `FIG_NNN` then comma-prose, no `©`, no brackets.)

### Reusable primitives

Build these as React components and import them per-diagram:

```tsx
// components/blog/diagram/Stroke.tsx — wraps an SVG <g> with default stroke props
// components/blog/diagram/Label.tsx — positions a mono <text> with optional bg rect
// components/blog/diagram/Callout.tsx — renders a numbered marker
// components/blog/diagram/Leader.tsx — line + terminal dot
// components/blog/diagram/Bracket.tsx — bracketed range marker
// components/blog/diagram/AxisGrid.tsx — faint dotted axis (Rauno's gridLine pattern, CSS mask)
```

These are **primitives**, not chart components. They don't know what a "data series" is. They're typography and geometry tools. The diagram author composes them per figure.

### Hand-coded canvas for live diagrams

For figures that need actual computation (the existing `GraphBlob` Three.js scene, or a future "watch a gradient descent" visualization), follow Bartosz's pattern: **one self-contained module per article**, not a shared library. Same UI chrome (sliders, play buttons) but the scene draws itself per piece.

The shared chrome is what the design system provides:
- A play/pause button (just an inline SVG, mono label)
- A scrubber (1px track, 8px thumb, `--accent` fill on the active range)
- A reset link (mono, underlined `--ink-300`)

---

## 7. The "small multiples" pattern

When the same chart appears repeatedly (e.g. one per branch in `knowledge/`, or one per timestep), follow Tufte's small-multiples rule:

- **Same axis range, same chart type, same color, same scale.** Only the data changes.
- **Lay them out in a grid.** 2×2 or 3×3 typically.
- **Label each subplot once**, in the same position, mono.
- **The grid lines (`AxisGrid` primitive) repeat under every subplot** so they share visual grammar.

This is one of the strongest pedagogical patterns the lineage offers. If a blog post includes "the same chart 6 times with different data," small multiples is the right move — not a faceted Plotly grid, not a tab switcher.

---

## 8. The hand-drawn tell — without going analog

The handoff notes warn off the Iteration-1 "paper grain + hand-drawn line wobble" mistake. The fix isn't no-imperfection; it's *tasteful* imperfection.

Concretely, what to **add**:
- 1° rotation on a callout marker (transform: `rotate(-1deg)`).
- 1–2px nudge off-axis on a label that's "supposed" to be at x=80 — set it at x=78.
- Asymmetric whitespace (more space on the right than the left).
- Two-pixel offset on a numbered callout circle's center from the part it points at.

What to **avoid**:
- SVG noise filters / paper-grain overlays.
- `feDisplacementMap` to wobble straight lines into pencil strokes.
- Jitter applied programmatically to every vertex.
- "Sketchy" libraries (rough.js, etc.) — they're costume.

The difference: the first list is *tasteful asymmetry*. The second list is *theme park*.

---

## 9. Diagram review checklist

Before shipping a figure, walk it once:

- [ ] Two colors + one accent? (Or "subject is color" exception declared?)
- [ ] All labels mono, upright, ~11px?
- [ ] Strokes 1.25–1.5px, round caps, sharp container corners?
- [ ] No drop shadows, gradients, or glow?
- [ ] One concept? (If two, split.)
- [ ] Caption < 30 words and earns its presence?
- [ ] If interactive, has the figure been tested with `prefers-reduced-motion: reduce`?
- [ ] Does it cite its source via `tier`?
- [ ] If it's part of a sequence, does it share visual primitives with siblings?
- [ ] Could a reader following the prose alone reproduce the diagram's claim?

If "no" to that last one, the diagram is doing the work — keep it. If "yes," it's decoration — delete it.

---

## 10. Examples to study (in order)

1. **Bartosz Ciechanowski's "Earth" or "Moon"** [ciechanow.ski](https://ciechanow.ski/) — for how chrome (sliders, play buttons) integrates with the diagram body.
2. **Hollick's shadow-physics thread** [figmalion #127](https://figmalion.com/topics/dan-hollick) — for the umbra/penumbra explainer composition.
3. **Hollick's color-space chapter on Making Software** — for breaking the "two-color rule" tastefully when color is the subject.
4. **Rauno Freiberg's `orbitExample`** [rauno.me](https://rauno.me) — for SVG-path-following animation done with `offset-path`.
5. **Linear's marketing illustrations** [linear.app](https://linear.app) — for diagrammatic feature illustration that's still an explainer.
6. **Tufte's "small multiples" plates** in *Envisioning Information* — the canonical reference for grid-of-charts layout.

When in doubt, open one of these and look for ten minutes before drawing.

---

## Sources

- [research/02-dan-hollick.md](research/02-dan-hollick.md) — every Hollick claim
- [research/04-lineage.md](research/04-lineage.md) — Bartosz, Rauno, Tufte connections
- [research/01-shu-ding.md](research/01-shu-ding.md) — figure caption / sidenote patterns

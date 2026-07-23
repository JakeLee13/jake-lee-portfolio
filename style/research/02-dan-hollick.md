# Dan Hollick — Diagram Language & Free-Font Substitutes

**Note on access.** Twitter/X is gated to logged-out fetchers and `makingsoftware.com` sits behind a Vercel security checkpoint. This was assembled from his portfolio (alcohollick.com), his Typefully archive, the Figmalion newsletter archive (which catalogs his threads with screenshots and quotes), the HN discussion of Making Software, the Lapa Ninja and The Colophon site teardowns, MyFonts spec for Basis Grotesque Mono, Typewolf's similar-fonts page, and the Departure / Commit / Server / Geist / IBM Plex Mono primary sources. Where exact values aren't measurable, they're labeled as estimates.

## 1. Who he is, and why it matters for the system

Daniel "Dan" Hollick is a South Africa-born, London-based product/design engineer. Current job: **design engineer at Tailwind CSS**. Previously: design lead at **Raycast**; before that **TIDAL** and **Barclays**; he runs a small studio called **Rectangle Labs** ([alcohollick.com](https://alcohollick.com/)). He is **not** a Linear alum — easy to confuse because his style and Linear's overlap, but the verified employer chain is Raycast → Tailwind. He's currently writing **Making Software** at [makingsoftware.com](https://www.makingsoftware.com/), the long-form home for the kind of explainers he became known for on Twitter. The book's stated description: a reference manual that "explains how the things you use everyday actually work." On the FAQ he confirms: **"How do you make the illustrations? By hand, in Figma. There's no secret — it's as complicated as it looks"** ([HN thread](https://news.ycombinator.com/item?id=43678144)).

This single quote is the most important constraint to copy: there's no plugin, no template, no shader. Every diagram is hand-placed vectors in Figma. That's why a custom system needs to be hand-buildable, not generative.

## 2. The diagram aesthetic, in concrete terms

Live HEX values aren't pullable from his Figma files, but the consistent reads across captured images and reviewer descriptions give a tight envelope:

- **Strokes.** Almost everything is line work, not fill work. Stroke weight reads as **~1.25–1.5px at the rendered size**, with rare emphatic strokes around 2px for an active path. Caps are **rounded** (most evidence) but corners on his geometric shapes (rectangles, callout boxes) are **sharp or only very lightly rounded** — i.e., he mixes rounded *line caps* with hard-cornered *containers*. Lines are typically solid; dashed strokes appear sparingly to denote "field," "wireless signal," or "hidden geometry" (as on the shadow-umbra/penumbra thread).
- **Fills.** Fills are used sparsely and almost always in **off-white / cream against a slightly darker cream background** — i.e., the fill color and the canvas color are close, separated by 5–8% luminance. Saturated fills appear only as accents on one or two elements per diagram (a token, an active state, a button being pressed).
- **Background.** The dominant ground in his Twitter explainers and Making Software is a **warm off-white** (estimate **~#F5EFE6 / #F3EBDD**, paper-like). Some recent threads (color spaces, Tailwind palette talk) sit on **near-white** instead. The Colophon site catalog tags Making Software as **"Light, Animated, Retro and Vintage"** ([thecolophon.com](https://thecolophon.com/websites/making-software/)).
- **Foreground line color.** Not pure black. A **warm dark brown / near-black**, estimate **~#1B1714 to #2A2520**. The site is described as "blue" by Lapa Ninja's tagger ([lapa.ninja](https://www.lapa.ninja/post/makingsoftware/)) — confirming a single saturated accent (a dusty mid-blue, ballpark **#3D6A8A** range) appears on Making Software's landing page. On older threads the accent is more often a **muted terracotta / burnt-orange** (estimate **~#C95E3D / #D97A4C**) or **dusty teal**. The rule is: one accent per diagram, sometimes a second supporting tint.
- **Color count.** **Two-color most of the time** (line + paper) **with a single accent**; occasionally three (line, paper, accent, accent-tint). He breaks the rule only when the subject *is* color (color spaces, blending modes, Tailwind palette talk), where the diagram becomes legitimately polychrome.
- **Texture / "analog" feel.** Three things give the digital-but-not-quite quality:
  1. **Slight warmth in every neutral** — nothing is pure white or pure black.
  2. **Ever-so-slightly imperfect alignment.** Reviewers on HN and elsewhere keep using the word "hand-drawn"; the Making Software FAQ confirms it's literally hand-placed in Figma. Lines are not perfectly ortho — small intentional 1–2° tilts, and elements break the grid by a few pixels.
  3. **No drop shadows, no gradients, no glow.** Depth (when needed) comes from a flat-color fill behind the line. He has, however, written a thread on shadow physics — the takeaway is that *when* he uses a shadow he stacks two (umbra + penumbra) rather than one default Figma shadow ([Figmalion #127](https://figmalion.com/topics/dan-hollick)).

## 3. Annotation patterns

This is where his system is most distinctive and most copyable:

- **Inline mono labels, set in the diagram coordinate plane.** Labels sit *next to* the thing they label, in monospace at small size (~10–12px). They are not floating in white pill-shaped containers; they butt up against the part directly.
- **Numbered callouts (circled or boxed digits)** for sequential steps: "1, 2, 3" inside small geometric markers. Numbers are mono. The marker is a thin-stroked circle or square, not a filled badge.
- **Leader lines** are short, thin, often with a **1–2px terminal dot** at the part being labeled rather than an arrowhead. Arrows do appear, but only for *flow* (data moving, signal traveling), not for "this is the X" labels.
- **Speech-bubble asides** are rare. He prefers a **bracketed range marker** (`├──┤`) or a thin dashed line linking a label to a region.
- **Body copy is sans-serif**, set in conversational sentence case; **quantities, code-like values, key terms, and labels are in mono**. The mono inside diagrams is the *same* mono as the body's mono accents — they're the same type, used in two registers.

## 4. Composition

- **Vertical scroll, modular blocks.** Each conceptual step is one self-contained diagram followed by 1–3 sentences of caption. He never tries to cram an entire system onto one canvas; he stages it.
- **Twitter explainers** were N-step threads (typically 6–15 tweets). Each tweet = one diagram + one short paragraph. The thread structure is **hook → frame the question → walk through mechanism → punchline / "neat detail" coda**.
- **Making Software extends this to web.** HN reviewers describe a **two-column justified layout, multiple animations playing simultaneously**, almost a print-magazine reading flow. This is unusual and somewhat polarizing (HN comment thread is split on usability). The grid is fixed-width, with diagrams allowed to break out of the column for full-width spreads.
- **Aspect.** Diagrams are usually wider than tall (16:9 to 16:10 ish). Square diagrams are reserved for "isolated object" callouts (a single chip, a single pixel grid).

## 5. Subject matter and pedagogy

His confirmed explainers (verified via Figmalion, Typefully, and the Making Software TOC):

- How shadows work (umbra + penumbra) — Aug 2023
- Font x-height & legibility — Mar 2023
- Color spaces / perceptually uniform color (OKLab) — multiple threads
- Blending modes — multi-part thread, one of his most-cited
- QR codes — Typefully archived
- How a screen works — Making Software ch. 1 (live)
- Shaders — Making Software (live)
- Color (chapter) — Making Software (Aug 2025)
- Realistic shadows in Figma plugin form — referenced in Figmalion #127
- How AI / ML works (in TOC)
- Fonts and Vectors (in TOC)
- Tailwind color palette modernization — Config London 2025 talk

**Pedagogical pattern.** He chooses **a familiar object that nobody actually understands** (shadow, screen, QR code, color) and proves there's hidden depth in 30 seconds, then resolves it. There is almost always a "you've used this every day for 20 years and didn't know it" framing. He doesn't do roundup posts, listicles, or opinion pieces in this format — only mechanism explainers.

## 6. Typography in diagrams

What he uses (verified): **Departure Mono** for titles/UI on Making Software ([Lapa Ninja](https://www.lapa.ninja/post/makingsoftware/), [The Colophon](https://thecolophon.com/websites/making-software/)). **Apple's New York** as the serif body face on Making Software (per The Colophon's stack disclosure). **Basis Grotesque / Basis Grotesque Mono** appears across his older work and the Rayon designs he tweeted about, and is the de facto vibe target.

Two-register typography rule:
- **Mono** for labels, callouts, numbers, "code-like" values, headings on inline diagrams.
- **Sans (and on Making Software, a serif)** for explanatory body prose.
- Diagram labels are *small* (10–12px equivalent) and **never set in italic**. Italics live in body prose only.

## 7. Basis Grotesque Mono Pro — what to actually emulate

Confirmed specs from MyFonts ([myfonts.com/basis-grotesque-mono](https://www.myfonts.com/collections/basis-grotesque-mono-font-colophon-foundry/)):
- **Designers:** Anthony Sheret + Edd Harrington / The Entente, Colophon Foundry, London.
- **Weights:** Light, Regular, Medium, Bold + matching italics (8 styles). Variable also exists.
- **Origin:** drawn for the redesign of *HOTSHOE* photography magazine. Inspired by Akzidenz and early Monotype Grotesques but "slightly more behaved and shapely."
- **Pricing:** **$60 USD per single style**, ~$240 for a small family license; full library only via Monotype Fonts subscription as of 25 March 2025.
- **OpenType:** small caps, alternates, ligatures, Cyrillic + Greek (Pro).

**Visual fingerprint** (verified against Fonts In Use specimens, MyFonts glyph sheet):
- **Two-storey 'a'** in the regular cut. (A single-storey alternate exists as an OpenType stylistic alternate. So not single-storey by default.)
- **Two-storey 'g'** with a closed lower loop.
- Mostly humanist proportions with grotesque skeleton — slightly warmer than Helvetica, slightly less geometric than Akzidenz, slightly less mechanical than IBM Plex.
- **Italics are true italics**, not slanted romans — terminals shift, 'a' and 'e' redraw.
- Generous x-height; short ascenders/descenders. Terminals are **flat-cut and horizontal** on round glyphs (c, e, s) — gives the "warm-but-engineered" feel.
- Dot above i/j is **square**, not round. This is one of the strongest visual tells.

## 8. Free monospace alternatives (Hollick-flavored ranking)

| Rank | Font | Foundry / designer | License | Closeness to Basis Mono |
|------|------|-----|-----|-----|
| **1** | **Geist Mono** | Vercel × basement.studio | **SIL OFL (free)** | Closest overall feel for *body & UI* mono. High x-height, short descenders, angular terminals on specific elbows. Geometric Swiss skeleton — very close to Basis Mono's "behaved grotesque" register. Single-storey 'a'. Square i-dots. **Pick this for primary mono.** |
| **2** | **Commit Mono** | Eigil Nikolajsen | **SIL OFL** | Extremely neutral, multiple weights + italics, customizable download (you can pick alternates and bake them in). "Smart kerning" gives it slightly humanist proportions like Basis. Excellent fallback if Geist Mono feels too "Vercel-coded." |
| **3** | **IBM Plex Mono** | Mike Abbink / IBM | **SIL OFL** | More italic personality (Selectric-inspired), slab-leaning terminals. Reads more "engineered/IBM" and less "warm-grotesque" than Basis. Use for *labels in diagrams* where you want a touch more character. |
| **4** | **JetBrains Mono** | JetBrains | **SIL OFL** | Ligatures + character-variant alternates (cv01-99). Default 'a' is double-storey. Wider, more "code editor" feel. Workable but more utilitarian than Basis. |
| **5** | **Departure Mono** | Helena Zhang | **SIL OFL** | Pixel/bitmap, lo-fi sci-fi vibe — **not** a Basis substitute, but it's what **Hollick himself** uses for titles on Making Software. Use this exactly the way he does: **headings, captions, vintage-terminal labels** — paired with one of the smoother monos above for body. |
| **bonus** | **Server Mono** | Internet Development Studio Co. | **SIL OFL** | Single-weight (regular + oblique only), inspired by Apple SF Mono and typewriters. Warmer terminals than Geist Mono, closer to typewriter than grotesque. Nice secondary mono for analog warmth. |

**Suggested stack.** **Geist Mono** as primary mono (replaces Basis Grotesque Mono for body, labels, callouts) + **Departure Mono** for titles/section markers (matches how Hollick himself splits the type registers on Making Software).

## 9. Practical rules

1. **Hand-drawn-in-Figma rule.** No icon libraries, no plugin-generated diagrams. Vectors get placed by hand, with intentional 1–2px asymmetries.
2. **Two-color rule + one accent.** Warm dark line (~#1F1B17), warm cream paper (~#F4ECDD), one muted accent (terracotta, dusty teal, or a single mid-blue). Saturated accents only when the subject is color itself.
3. **1.25–1.5px stroke as default.** Round caps, sharp corners on containers.
4. **Mono for labels and quantities, sans/serif for prose.** Never the other way.
5. **Numbered callouts inside thin-stroke geometric markers.** Mono numerals.
6. **Vertical-scroll modular composition.** One concept per block, each ~one diagram + one paragraph.
7. **Hook-then-mechanism-then-punchline pedagogy.** Every explainer earns its conclusion with a "neat detail" payoff.
8. **No gradients, no drop shadows by default.** When shadow is needed, stack two (umbra + penumbra) per his own thread.

---

## Sources

- [alcohollick.com](https://alcohollick.com/) — Hollick's portfolio. Confirms current/past affiliations: Rectangle Labs, TIDAL, Barclays.
- [typefully.com/DanHollick](https://typefully.com/DanHollick) — Typefully profile. Bio: "design engineer @tailwindcss, writing a book about software at makingsoftware.com, prev: @raycastapp."
- [typefully.com/DanHollick/perceptually-uniform-colour-spaces-8skf1Uj3QXiK](https://typefully.com/DanHollick/perceptually-uniform-colour-spaces-8skf1Uj3QXiK) — example archived thread on OKLab.
- [figmalion.com/topics/dan-hollick](https://figmalion.com/topics/dan-hollick) — newsletter archive cataloging his color-space chapter (Aug 2025), Claude Code + Figma MCP demo (Jul 2025), Creator Micro setup (Jun 2024), realistic shadows / umbra-penumbra (Aug 2023), and x-height / legibility (Mar 2023) threads.
- [news.ycombinator.com/item?id=43678144](https://news.ycombinator.com/item?id=43678144) — 750-point HN discussion of Making Software. Confirms FAQ quote about hand-drawn-in-Figma.
- [thecolophon.com/websites/making-software](https://thecolophon.com/websites/making-software/) — site teardown listing fonts (New York, Departure Mono), tech (Next.js + Tailwind), styles (Light, Animated, Retro, Vintage).
- [lapa.ninja/post/makingsoftware](https://www.lapa.ninja/post/makingsoftware/) — second teardown; tags Departure Mono, "blue" color, mono + serif pairing.
- [myfonts.com/collections/basis-grotesque-mono-font-colophon-foundry](https://www.myfonts.com/collections/basis-grotesque-mono-font-colophon-foundry/) — Basis Mono primary spec.
- [typewolf.com/basis-grotesque-mono](https://www.typewolf.com/basis-grotesque-mono) — alternatives.
- [fontsinuse.com/typefaces/40455/basis-grotesque-mono](https://fontsinuse.com/typefaces/40455/basis-grotesque-mono) — production specimens.
- [vercel.com/font](https://vercel.com/font) + [fonts.google.com/specimen/Geist+Mono](https://fonts.google.com/specimen/Geist+Mono) — Geist Mono primary source; SIL OFL.
- [commitmono.com](https://commitmono.com/) — Commit Mono primary source; smart kerning explanation; SIL OFL.
- [departuremono.com](https://www.departuremono.com/) — Departure Mono; pixel font; SIL OFL.
- [servermono.com](https://servermono.com/) — Server Mono primary; single weight + oblique; SIL OFL.
- [config.figma.com/london/session/e7401b19-15a0-4de0-b457-57701d24e1bd](https://config.figma.com/london/session/e7401b19-15a0-4de0-b457-57701d24e1bd/) — Hollick's Config London 2025 color-palettes talk.

**What I could not access:** raw X/Twitter threads (HTTP gates), live makingsoftware.com (Vercel security checkpoint), the original Colophon Foundry typeface info pages (404'd post-Monotype migration). Where exact HEX values would have come from those sources, the values are estimated and labeled as such.

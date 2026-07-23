# Free Monospace Fonts vs. Basis Grotesque Mono Pro

A serious evaluation for a portfolio + technical blog with hand-drawn-feeling diagrams, ranked by closeness to Basis Grotesque Mono Pro (Colophon Foundry, 2014, paid).

> **Note on Basis Grotesque Mono Pro**: Colophon Foundry shut down its direct storefront on 25 March 2025; the library is now sold via MyFonts and Monotype Fonts subscription.

## Reference points (paid — not for production use)

| Font | Foundry | Why it's a reference |
|---|---|---|
| **Basis Grotesque Mono Pro** | Colophon, 2014 | The target. Geometric grotesque skeleton, slightly warm terminals, generous x-height, designed as the mono companion to Basis Grotesque sans. |
| **Cartograph CF** | Connary Fagen | Slab-flavored humanist mono. Warmer than Basis but rounder than what we want. |
| **Berkeley Mono** | Berkeley Graphics | Tighter, more "terminal" — colder than Basis. |
| **MonoLisa** | FaceType | Code-first, semi-condensed. Not in Basis territory. |

---

## The 1-10 closeness ranking (free fonts only)

### 1. Space Mono — 9/10 closeness
- **Designer / year / license**: Colophon Foundry for Google Design, 2016, **SIL OFL 1.1**.
- **Download**: github.com/googlefonts/spacemono (woff2 in `fonts/webfonts/`, ~35 KB regular).
- **Visual character**: Geometric slab core with "over-rationalized" terminals (per Colophon's own description). Quirkier than Basis — the lowercase `g` is a double-storey loop with a distinctive curl, the `&` and `@` are display-y, and the italics have real swing.
- **Distinguishing features**: Double-storey `a`, double-storey `g`, slashed zero (in regular), hooked terminals on `t`, `j`. Only 4 styles (Regular/Italic/Bold/BoldItalic).
- **Best use**: Display, labels, short editorial blocks. Colophon explicitly designed it for *headline and display* — long body reading at 16px is fatiguing.
- **Honest take**: This is the closest free analog by genealogy and form — same foundry, same era, same DNA. But Space Mono is louder and more decorative than Basis Mono Pro, which is more neutral and reading-friendly. It's a stylistic cousin, not a twin. **Use it for labels and pull quotes; do not use it as code-block or long-form body font.**

### 2. Geist Mono — 7.5/10 closeness
- **Designer / year / license**: Vercel + Basement Studio, 2023, **SIL OFL 1.1**.
- **Download**: github.com/vercel/geist-font (`fonts/GeistMono/webfonts/*.woff2`, ~51 KB regular). Variable axis available.
- **Visual character**: Geometric, minimal, neutral. Influenced by SF Mono, ABC Diatype Mono, and Suisse International (per the repo README) — overlapping aesthetic neighborhood with Basis.
- **Distinguishing features**: Double-storey `a`, single-storey `g` (more austere than Basis), slashed zero, neutral terminals. 9 weights + italics.
- **Best use**: Code blocks, UI labels, balanced editorial mono. Designed explicitly as "the perfect partner to Geist Sans" for code, diagrams, terminals.
- **Honest take**: The most *neutral* free option that still has warmth. Cleaner and colder than Basis but works for everything. Pairs naturally with Geist Sans or Inter.

### 3. Commit Mono — 7/10 closeness
- **Designer / year / license**: Eigil Nikolajsen, 2023, **SIL OFL 1.1** (font) / MIT (site).
- **Download**: commitmono.com (custom-build downloader). Variable woff2 ~87 KB.
- **Visual character**: Self-described as *"anonymous and neutral"*, with Jasper Morrison's Super Normal manifesto quoted on the homepage. That's the closest written brief to Basis Mono Pro's design intent that exists in the free world.
- **Distinguishing features**: Double-storey `a`, double-storey `g`, slashed zero, "smart kerning" optical adjustment, configurable alternates (toggle `i`/`l`/`0`/`g`).
- **Best use**: Editorial body, code, labels. Genuinely good at all three — built to read better than typical code fonts.
- **Honest take**: Philosophically the closest match (neutrality as virtue), but visually slightly tighter and more "designed for reading" than Basis. The customization workflow is a chore for a Next.js setup.

### 4. IBM Plex Mono — 6/10 closeness
- **Designer / year / license**: Mike Abbink + Bold Monday, 2017, **SIL OFL 1.1**.
- **Download**: github.com/IBM/plex (`packages/plex-mono/fonts/complete/woff2/*.woff2`, ~46 KB regular). Or `npm i @ibm/plex-mono`.
- **Visual character**: Humanist with grotesque undertones. Warmer than Geist Mono. Italics have real calligraphic motion.
- **Distinguishing features**: Double-storey `a`, double-storey `g`, dotted zero (not slashed by default), distinctive curved `l` and slab-ish terminals on `i`/`j`/`l`.
- **Best use**: Editorial body, code, annotations. Genuinely designed to read at body size.
- **Honest take**: Different aesthetic than Basis — Plex is humanist-warm, Basis is geometric-warm. But the *only* free mono that reads as well as Basis at 16px for paragraph-length text. If we want warmth, this is it.

### 5. JetBrains Mono — 5/10 closeness
- **Designer / year / license**: Philipp Nurullin + Konstantin Bulenkov, 2020, **SIL OFL 1.1**.
- **Download**: github.com/JetBrains/JetBrainsMono v2.304 (~92 KB regular woff2). Variable axis available.
- **Visual character**: Code-first. Tall x-height (explicit design goal), increased character distinctiveness, programming ligatures.
- **Distinguishing features**: Double-storey `a`, single-storey `g`, slashed zero, ligatures for `->`, `<=`, `:=`.
- **Best use**: Code blocks, period.
- **Honest take**: **Wrong tool for editorial.** The increased x-height and code ligatures shout "IDE" at body sizes; doesn't whisper like Basis.

### 6. Fira Code / Fira Mono — 5/10 closeness
- **Designer / year / license**: Carrois Type Design (Erik Spiekermann), 2014; ligatures by Nikita Prokopov 2015. **SIL OFL 1.1**.
- **Visual character**: Humanist, slightly Frutiger-esque. Warmer than JetBrains, less neutral than Geist.
- **Best use**: Code (Code), some editorial use (Mono).
- **Honest take**: Solid code font. Not a Basis substitute — too humanist.

### 7. Inconsolata — 4/10 closeness
- **Designer / year / license**: Raph Levien, 2006, **SIL OFL 1.1**.
- **Visual character**: Humanist mono inspired by Consolas. Warm.
- **Honest take**: Showing its age. Proportions dated, not in Basis's geometric family.

### 8. Cousine — 3/10 closeness
- **Designer / year / license**: Steve Matteson, **Apache 2.0**.
- **Visual character**: Metrically compatible with Courier New. Generic system-grade mono.
- **Honest take**: Functional, characterless. Don't.

### 9. Departure Mono — 3/10 closeness (different territory, but worth knowing)
- **Designer / year / license**: Helena Zhang, 2024, **SIL OFL 1.1**.
- **Download**: departuremono.com / github.com/rektdeckard/departure-mono (`public/assets/DepartureMono-Regular.woff2`, **22 KB** — the lightest in this list).
- **Visual character**: Lo-fi pixel font. 1990s/early-2000s computer interfaces, sci-fi telemetry.
- **Best use**: Diagram annotations *if* the diagrams have a hand-drawn / lo-fi vibe. Status indicators, captions in technical illustrations. **This is the font Dan Hollick himself uses for titles on Making Software.**
- **Honest take**: Not a Basis analog — different universe — but **a brilliant accent face for diagram captions** given the hand-drawn-feeling chart aesthetic. Pixel-perfect at 11px increments.

### 10. Major Mono Display — 2/10 closeness
- **Designer / year / license**: Emil Karl Bertell, **SIL OFL 1.1**, on Google Fonts.
- **Visual character**: All-caps geometric display mono with constructivist quirks.
- **Honest take**: Not a body or code font. Skip for this brief.

### "Server Mono" — exists, single-weight only
[servermono.com](https://servermono.com/) — Internet Development Studio Co., SIL OFL. Regular + oblique only, inspired by Apple SF Mono and typewriters. Warmer terminals than Geist Mono. Nice secondary mono if you want analog warmth, but limited weight range hurts it for production.

---

## File sizes (regular weight, woff2)

| Font | KB |
|---|---|
| Departure Mono | 22 |
| Space Mono | 35 |
| IBM Plex Mono | 46 |
| Geist Mono | 51 |
| Geist Mono Variable | 72 |
| Commit Mono Variable | 87 |
| JetBrains Mono | 92 |

For a portfolio site, anything under 100 KB per face is acceptable. Subset to Latin-only via `glyphs` in next/font, or via `pyftsubset`, and you'll cut all of these by 30-60%.

---

## Final recommendations

### Top pick — body / editorial reading: **IBM Plex Mono**
The only free mono that genuinely reads at 16px for paragraph-length annotations. Warm enough to live next to hand-drawn diagrams. Yes, it's humanist where Basis is geometric — accept that tradeoff for legibility.

### Top pick — diagram labels (small, dense): **Space Mono** (or Departure Mono if diagrams are lo-fi)
Same foundry as Basis, same display-oriented design intent. At 11-13px on annotations and axis labels, its quirky terminals add personality the way Basis does. If diagrams have a sketched/pixelated character, swap in **Departure Mono** instead — it's purpose-built for that aesthetic.

### Top pick — code blocks: **Geist Mono**
Neutral, modern, slashed zero, no ligature noise, pairs with anything. Variable axis if you want one file.

### Combo recommendation (the actual stack)
Use **two faces**, not three:

1. **Geist Mono** as the workhorse — code blocks AND inline annotations. Neutral enough not to fight sans body text.
2. **Space Mono** as the accent — pull quotes, section labels, statistical callouts, anywhere the post wants to feel deliberately Basis-flavored.

This gives the Colophon DNA in display moments without committing all editorial reading to Space Mono's display-tuned proportions (which fatigue at body size). Font payload manageable: Geist Mono Regular + Bold (~104 KB) plus Space Mono Regular (~35 KB) = ~139 KB total woff2.

**Alternative for diagram-heavy work**: Geist Mono + Departure Mono. This is what Hollick himself uses on Making Software (Departure for titles, neutral mono for body), and is the move if the blog leans hard on hand-drawn illustration.

---

## Hosting in Next.js 15 (`next/font/local`)

**Yes, fully supported and recommended given TLS issues.** The official docs (verified via fetch of nextjs.org/docs/app/api-reference/components/font) show this exact pattern:

```ts
// app/fonts.ts
import localFont from 'next/font/local'

export const geistMono = localFont({
  src: [
    { path: './fonts/GeistMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/GeistMono-Bold.woff2',    weight: '700', style: 'normal' },
  ],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const spaceMono = localFont({
  src: './fonts/SpaceMono-Regular.woff2',
  variable: '--font-space-mono',
  display: 'swap',
})
```

Drop the `.woff2` files into `app/fonts/` (or `public/fonts/`). `next/font/local` self-hosts them, generates the CSS, and avoids any external request — bypasses Google Fonts TLS problem entirely.

---

## Sources

- `https://github.com/googlefonts/spacemono` — Space Mono source repo, OFL-1.1, Colophon-designed.
- `https://www.colophon-foundry.org/typefaces/basis-grotesque-mono-pro/` — Basis Mono Pro spec page (now redirects to MyFonts/Monotype).
- `https://github.com/JetBrains/JetBrainsMono` — JetBrains Mono README, OFL, v2.304.
- `https://github.com/vercel/geist-font` — Geist Mono README and woff2 directory, OFL-1.1.
- `https://github.com/IBM/plex` — IBM Plex Mono, OFL-1.1.
- `https://commitmono.com` + `https://github.com/eigilnikolajsen/commit-mono` — Commit Mono, OFL/MIT.
- `https://github.com/rektdeckard/departure-mono` — Departure Mono, OFL by Helena Zhang, 22 KB woff2.
- `https://fonts.google.com/specimen/Inconsolata/about` — Inconsolata description.
- `https://fonts.google.com/specimen/Cousine/about` — Cousine description.
- `https://fonts.google.com/specimen/Major+Mono+Display/about` — Major Mono Display.
- `https://fonts.google.com/specimen/Fira+Code/about` — Fira Code.
- `https://nextjs.org/docs/app/api-reference/components/font` — Next.js 15 `next/font/local` docs.

# CLAUDE.md — Repo Map

This repo holds two parallel things in one tree: a **deployed Next.js portfolio site** and a **research workspace** that feeds the site's blog posts. The three sub-workspaces are independent — code in `app/` does not import from `knowledge/` at runtime. Pick the workspace that matches the work, then follow that workspace's own README/CLAUDE.

## Posture: the blog posts ARE the learning artifacts

This is a personal portfolio + research workspace, not a ship-fast product. The blog posts are the output of a learning loop — they only land if the underlying understanding is real. **At any point of confusion — a Next.js feature you're hazy on, an MDX rendering quirk, a finance API behavior, a paper claim you're paraphrasing — stop and learn before proceeding.** Don't paper over uncertainty with `as any`, vibe-coded guesses, or "this should work." Cite primary sources via `<SourceNote>` rather than restating an LLM's summary.

This applies *especially* in the AI-coding spots where shortcuts are cheap: refactors, debugging, scaffolding new components. The 5-minute investment to understand the failure mode pays back the next time it happens. Treat "let me check" as a strength, not a weakness.

## The three workspaces

| Workspace | What it is | Where to start |
|-----------|------------|----------------|
| `app/`, `components/`, `lib/`, `content/`, `public/` | The deployed site (Next.js 15 App Router, TypeScript, Tailwind, Vercel) | [.claude/CLAUDE.md](.claude/CLAUDE.md) for coding rules, conventions, anti-patterns |
| `knowledge/` | Research synthesis. Three branches: compute-trades, israel-palestine, mse435-stanford | [knowledge/README.md](knowledge/README.md) for the branch index and source provenance |
| `content/blog/*.mdx` | Published artifacts — the surface that the other two workspaces feed | The MDX files themselves; cite `knowledge/perspectives/<branch>/...` via `<SourceNote>` |

## Where to do which kind of work

- **Editing or writing a blog post** → work in `content/blog/`, cite `knowledge/perspectives/<branch>/...` via the existing `<SourceNote tier="...">` pattern.
- **New source extraction** (transcript, paper, interview) → drop into `knowledge/sources/<branch>/`, then add a row to the matching table in [knowledge/README.md](knowledge/README.md).
- **New synthesis essay** → write into `knowledge/perspectives/<branch>/`. Cross-references inside the same branch should use bare filenames; cross-branch refs use the full `perspectives/<branch>/<file>.md` path.
- **In-progress blog scaffolding** (revision proposals, section plans, audits) → live in `knowledge/working/<branch>/`. Move out or delete when the artifact ships.
- **Site code change** (component, route, style) → see [.claude/CLAUDE.md](.claude/CLAUDE.md). Server Components by default; only add `"use client"` when needed.

## Shape conventions

Every research branch in `knowledge/` follows the same skeleton: `sources/<branch>/`, `perspectives/<branch>/`, `working/<branch>/`. The `mse435-stanford/` branch is self-contained with its own internal layout (course materials, not a Feynman-method synthesis branch). Top-level READMEs are indexes — they list what's in the folder and why; the content lives in the leaves. Nesting is capped at 3 levels.

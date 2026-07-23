# The engineering bar — crisp, minimal, intentional across every moving part

> **The thesis.** The bar is enforced in CI, not in docs (`engineering-bar.md:5`). That is the load-bearing design choice. It applies *uniformly* across the app code, the ETLs, the notebooks, the Code Engine functions, and the agent runtime — every moving part of an FDE engagement, at the same level of crispness. The reason the bar exists is not aesthetic; it is the insurance policy that makes everything else (flywheel, repackaging, monetization) physically possible.

## 1 · Why the bar is the prerequisite for everything else

Without a uniform bar, the flywheel fails. The graduation rule says *copy on day 1, graduate on the third reuse*. But "graduate" requires that the code being lifted out of an engagement actually be *liftable* — typed, tested, lint-clean, documented, side-effect-annotated. If a tool was written with `as any` and 400-line functions and no tests, no one can responsibly copy it into the next engagement. The third reuse never happens. The library never grows. The flywheel stalls.

Without a uniform bar, the monetization story fails. A solution is only repackageable to a second customer if changes are cheap. Changes are only cheap if the code is comprehensible to someone who didn't write it. The README states this directly: *"that portability only holds when the bar is high enough to make changes cheap"* (README:87).

Without a uniform bar, the FDE motion stops scaling at one person. The slop audit in `engineering-bar.md:26–40` makes this concrete — 0 of 9 projects had tests, 0 of 9 had CI, function-length runaways at 654 / 432 / 313 lines, the same `create-card-tool.ts` re-implemented at 80% overlap in two customer repos. That portfolio works *because* one person remembers everything. Adding a second person halves the team's velocity until the bar is set. Adding a third halves it again.

**The bar is the cheapest scaling intervention available.** Hiring is expensive; tooling is expensive; rewrites are expensive. CI gates are nearly free and they convert "this works on Jake's machine" into "this works, full stop."

## 2 · The 10 commitments — what they really enforce

The 10 commitments in `engineering-bar.md:47–266` are the actual contract. The framing this essay adds: they map cleanly onto **four invariants** the rest of the system depends on. Reading them as 10 rules is correct; reading them as four invariants makes them harder to forget.

| Invariant | Which commitments enforce it | Why it's load-bearing for the manufacturing motion |
|---|---|---|
| **The code is type-checked, end to end.** | #3 (strict TS), #4 (no undocumented `as any`) | A typed codebase is a *machine-readable spec* the next FDE (or agent) can lift from. Untyped code is folklore. |
| **The behavior is verified, not asserted.** | #1 (tests on every PR via diff-coverage), #5 (no empty catches), #7 (smoke test pre-publish) | An untested function is a claim, not a guarantee. Tests turn folklore into infrastructure. |
| **The gates are mechanical, not social.** | #2 (lint + format settled), #6 (one canonical script per op), #8 (CI day-one) | A social bar ("we *try* to write tests") collapses under deadline pressure. A CI gate doesn't. |
| **The code explains itself.** | #9 (function-length limits), #10 (docs that explain *why*) | A 600-line function is unreviewable. Docs that explain *what* the code does are dead weight; docs that explain *why* this approach beat the alternatives are the only durable form of knowledge transfer. |

The "AI slop" framing in the doc (`engineering-bar.md:3`) is the right enemy to name. The age we're in produces code that *looks* correct because an LLM produced it confidently. The bar is what catches the difference between "looks correct" and "is correct."

## 3 · The discipline that extends the bar past the app

The repo's commitments are written for the unified scaffold — the React+TypeScript+Vite layer. That's necessary but not sufficient. An FDE engagement has *five* moving parts (see RevRadar in `README:71–87`):

1. **The React app** (the visible surface)
2. **Code Engine functions** (the proxy that bypasses CORS for write-back)
3. **Python notebooks on Domo Automation** (the reasoning spine)
4. **Dataflows / Magic ETL** (the upstream transforms)
5. **AppDB collections** (per-app state, written back from the UI)

The bar has to extend uniformly across all five — and where it's loose, the engagement breaks.

### 3a · Code Engine functions

CE functions are *production code* that runs outside the app bundle. They are not "a glue layer"; they are the auth-bearing surface between the app and Domo APIs. The bar applies:

- One canonical pattern, documented at `docs/code-engine.md` (the `apiProxy` pattern), not re-invented per engagement.
- Side-effect annotations carry through from the tool standard (§5 of `tools/_standard.md`). A CE function that wraps a write tool is itself a write surface.
- Errors return structured payloads, never raw HTTP bodies (per `tools/_standard.md:200–204`).

The slop audit found `domo-toolshed/src/services/api-proxy.ts:45-46` doing defensive unwrapping of CE responses with uncommented `as any`. That's the exact category of bar-violation that costs the next FDE an hour of forensics every time.

### 3b · Python notebooks on Automation

The onboarding doc (`onboarding.md:89–108`) names the Python bar: uv + pyproject.toml + Ruff + mypy `--strict` on `.py` modules, pytest for tests. The trap is that notebooks are *exploratory* — `.ipynb` files are the right surface for thinking out loud, and trying to type-check them fights the workflow. The discipline:

- **Business logic lives in `.py` modules and is typed, tested, ruff'd.**
- **Notebooks call those modules.** The notebook is the orchestration; the logic is the import.

When this discipline holds, a notebook's logic can be lifted into the next engagement as a Python module. When it doesn't — when reasoning lives inline in a notebook cell — the next FDE re-implements it from scratch. The RevRadar Notebooks repo is the worked example; new pure-Python engagements clone that, not the unified scaffold (`README:69`).

### 3c · Dataflows / Magic ETL

This is the *least* enforced surface today and the most likely place for slop to enter the next engagement undetected. Dataflows are authored in Domo's UI, not in git. A poorly-named Magic ETL tile with no description is the structural equivalent of a 400-line function — unreadable, unreviewable, unmigrate-able.

The repo's `skills/magic-etl/` and `skills/dataflow-debugging/` (visible at `pantry/skills/`) are the agent-side enforcement: an agent that builds or edits a dataflow is required by the skill to name tiles, annotate transformations, and surface inputs/outputs. That's the closest thing to a "lint pass" for dataflows.

The bar extension here is: **every customer engagement that ships a dataflow ships a `dataflows/<slug>.md` description in the project repo** — a flat description of the tile sequence, the inputs, and the outputs, written when the dataflow is built, not after. This is what makes the dataflow portable when the next customer needs a similar one. (Not currently enforced; see open-question #3 below.)

### 3d · AppDB

AppDB is "the FDE's `localStorage`" — easy to use, easy to abuse. The cost of abuse is that the schema becomes implicit and the next FDE has to read the production data to understand the collection. The bar extension: **every AppDB collection that ships has a `collections/<slug>.md` description in the project repo** documenting the schema convention and the queries the app issues against it. (Same logic as 3c.)

## 4 · The agent-runtime bar — where the standards are most mature

The two `_standard.md` documents — `pantry/tools/_standard.md` (13 sections) and `pantry/skills/_standard.md` (10 sections) — are the *most mature* bar artifacts in the repo. They are also where the bar most clearly *pays back*: tools and skills are the surface that the next engagement reuses directly.

Three rules from the tool standard that earn their keep at the *team* level, not just per-tool:

**Description quality is the highest-leverage variable** (`tools/_standard.md:74`). Anthropic's writing-tools-for-agents guidance is the source: small description changes produce large behavior changes. This is the *one* rule that, if dropped, makes the agent itself less reliable. The standard makes description quality auditable (the 4-part structure in §3) instead of a matter of taste.

**Side-effect annotations on every tool** (`tools/_standard.md:107–137`). `readOnly`, `destructive`, `idempotent` — MCP-aligned, advisory, declared per-tool. This is what makes the safety gate switchable from a string-heuristic on tool names to a *declared contract*. One rename and the heuristic breaks; the declared annotation doesn't.

**Verifiers on every write tool** (`tools/_standard.md:206–217`). The verifier re-fetches the entity after a write tool succeeds and tells the model whether the result is what was promised. The card-creation verifier — *"VERIFICATION FAILED — do NOT create more cards"* on zero rows — is the canonical example. The verifier is the *only* way to catch an API that returns 200 on a payload that the database accepts but the renderer can't display.

The bar these standards encode is *the engineering bar applied to the agent runtime*. Same discipline; different surface. Both standards have a draft/canonical distinction (per-tool/per-skill); both have opportunistic migration; both refuse the big-bang rewrite. That posture is exactly the one new FDEs need to internalize: **the bar is what you hold the next thing you ship to, not what you retroactively impose on everything that's already shipped.**

## 5 · Vercel's React Best Practices skill — the natural next step

The user asked specifically about Vercel's React-best-practices skill (https://vercel.com/blog/introducing-react-best-practices). It is *not* a one-off code-quality post; it is a worked example of the same pattern Pantry already encodes:

- Vercel packaged 40+ React/Next.js performance rules into a *skill* (`vercel-react-best-practices`), distributed as Agent Skills, installable into Claude Code / Codex / Cursor / Opencode.
- The rules are organized by impact (critical → incremental).
- The skill loads when an agent writes or reviews React/Next.js code.
- The format is Agent Skills spec — `name` + `description` frontmatter + markdown body, just like `pantry/skills/`.

This is the same library shelf pattern Pantry uses for `card-creation`. The implication is concrete: **Pantry should add a `react-best-practices` skill that adapts Vercel's rules to the Domo-app shape.**

What it would carry, beyond Vercel's defaults:

1. The Domo-specific gotchas: HashRouter not BrowserRouter; IIFE single-file output; `process.env` defines; `base: './'` for iframe paths; `ryuu.js` initialization timing.
2. The Domo-specific anti-patterns that the audit named: `as any` in CE proxy unwrap, 600-line tools, inline `<style>` strings, empty `catch {}`.
3. The Pantry-specific *positive* patterns: TanStack Query wrapping `apiProxy`; Tailwind + design tokens via CSS custom properties; ESLint flat config from `_shared/`.

That skill becomes loadable in two runtimes (per `skills/_standard.md:50–67`): Claude Code on an FDE's laptop *and* the embedded agent inside Toolshed-shaped harness apps. Same content, two consumers, no fork.

This is also the *blueprint* for how the bar gets transferred — not via more onboarding docs, but via skills the model reads while the FDE writes. An FDE who has the skill loaded in Claude Code gets the bar enforced *as they code*, not weeks later in a slop audit. The bar moves left.

## 6 · The discipline as a *visible* thing — the explainer's job

The explainer's §1 names the bar in passing — *"the engineering bar is enforced in CI, not in docs"* — but never *shows* it. The 10 commitments are linked from §8 ("if you're writing code…") and that's it. For an outside reader, the bar is invisible. For a new FDE, the bar is a document they will (statistically) skim, not read.

Two concrete suggestions for the explainer ([`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md) carries them through):

1. **§1 should land "the bar is the moat" as a one-sentence punchline.** Current §1 leads with the library framing; the bar shows up as a footnote. The bar deserves its own load-bearing sentence in the pitch — something like *"the library only stays a library because every commitment is enforced in CI; an unenforced bar drifts to zero in three engagements."*
2. **Consider a small inline figure for §1 or §8: the four invariants from §2 of this essay as a 2×2.** Not a 10-bullet list; the principles-as-grid version. Hollick-mode visual register: warm cream, dark line, one accent on "the gates are mechanical, not social" because that's the load-bearing one.

The bar's existence is what separates *"we ship Domo apps"* from *"we manufacture solutions"*. Without it, every claim in the rest of the explainer about flywheel and graduation and repackaging is unbacked. With it, the rest follows.

## 7 · The legacy tail — what the bar has not yet reached

The bar is a *forward-looking* contract; existing projects migrate when feature work touches them (`engineering-bar.md:330`). [`06-project-forensics.md` §2a](06-project-forensics.md) inventories the legacy tail: four projects on legacy stacks (CRA + MUI + Redux Toolkit for RevRadar, RevRadar Demo, Inbound Radar; esbuild + vanilla TS for Toolshed pre-migration). The audit's three function-length sins (654 / 432 / 313 lines) all live in legacy projects. Ten projects sit on the unified stack.

The honest reading: the bar's framing — *"we have ten engineering commitments"* — is correct for the next project, and undersells how much current code does not yet meet it. The legacy-tail closes at the rate of one project per opportunistic touch. Not a problem; a tracked debt.

A second pattern worth naming, also from `06-project-forensics.md` §2c: **`create-card-tool.ts` exists in three forms today** — Toolshed canonical (660 lines), GoCanvas variant (319 lines, with extracted helpers), OPTradeChat variant (397 lines, fully inlined). The three diverged from a common starting point and now diverge from each other. This is the *exact* slop-audit finding from `engineering-bar.md:39`. The fix (a `@pantry/tools` package, or byte-identical-mirror enforcement in CI) is named in `tools/_standard.md:277` as deferred work. Worth promoting from deferred to scheduled — see [`06-project-forensics.md` §5](06-project-forensics.md) for the priority order.

## 8 · Open questions worth carrying forward

These are the bar-extension items the repo has not yet settled. Naming them so they don't get lost:

1. **Diff-coverage tooling.** `engineering-bar.md:57` declares diff-coverage as the gate but does not name the implementation (probably `coverage-py` or `diff-cover` integrated with Vitest's coverage output). Pick one; codify in `_shared/ci.yml`.
2. **The `as any` audit cadence.** §4 of the bar is enforced at PR time; what catches drift in existing files that haven't been touched? Suggestion: a quarterly slop audit re-run, scripted, output as a single artifact in `notes/`.
3. **The dataflow / AppDB bar extension.** §3c and §3d above are unenforced. The pattern is clear; the question is whether to put it in `engineering-bar.md` as commitments 11 and 12 or in a separate `dataflow-bar.md` / `appdb-bar.md`. My preference: same doc, two more commitments — the bar's existence as a single source of truth is part of why it works.
4. **Vercel React Best Practices skill — when to add.** Adding the skill is ~1 day of work (port the Vercel rules; add Domo gotchas; register in catalog + loader). Trigger: the next React-heavy customer engagement, so the skill is informed by real adaptation rather than guessed-at adaptation.

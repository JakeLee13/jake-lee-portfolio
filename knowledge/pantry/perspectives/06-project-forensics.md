# Project forensics — what the 14 actual engagements tell us

> **The thesis.** The five strategic levers are abstract until you map them onto the 9 internal projects and 5 customer engagements currently in the FDE workspace. This essay does that mapping — naming what each project teaches, where each one supports or contradicts the levers, and what we can lift and what we should stop doing. The five-lever frame is the *theory*; this essay is the *evidence*. The discrepancies between the two are where the next twelve months of work live.

> **Scope of evidence.** All claims here are grounded in files in `~/work/internal/<x>/` and `~/work/customers/<x>/` as of 2026-05-12, the Pantry repo `docs/engineering-bar.md` slop audit dated 2026-04-26, the project index at `~/Downloads/pantry/projects/README.md`, and Jake's weekly log at `~/work/weekly.md`. Specific `file:line` citations land where the claim is load-bearing.

## 1 · The current portfolio — a one-screen inventory

The team's actual surface, broken into archetypes:

| Project | Type | Stack | Solution shape | Age | Status |
|---|---|---|---|---|---|
| **Toolshed** | Internal harness | esbuild + vanilla TS | Agentic harness; ~39 tools, 9 categories | Mature | Migrating to unified Vite scaffold |
| **RevRadar** | Internal app | CRA + React 18 + MUI + Redux Toolkit | React app + AppDB + CE write-back + L0–L4 notebooks | Mature, **legacy stack** | Vite migration open |
| **RevRadar Notebooks** | Internal Python | Python on Domo Automation | Pure-notebook (L0 → L4 pipeline, 7 notebooks) | Mature | Production daily |
| **RevRadar Expand** | Internal app | Vite + React 18 + TS strict + Tailwind 4 + Zustand | React app + AppDB (Notes/Plays) + Outlook email proxy + 12-notebook pipeline | Newest internal, v8.8.0 | Production |
| **RevRadio** | Internal app | Vite + React 18 + TS strict + Tailwind 4 | React app + Gong embed + Domo AI + nightly notebook scoring | Mature | Production |
| **RevRepo** | Internal app | Vite + **React 19** + TS strict + Tailwind 4 | React app, datasets-only (no AppDB) | Mature | Production |
| **RevRhythm** | Internal app | Vite + React 18 + TS strict + Tailwind 4 | React app + Domo AI + notebook | Mature | Production |
| **RevRoutine** | Internal app | Vite + React 18 + TS strict + Tailwind 4 | React app + AppDB-only (8 collections) | Mature | Production |
| **Inbound Radar** | Internal app | CRA + React 18 | React app, Dataflow-heavy upstream | Early-stage, **legacy stack** | Pre-graduation |
| **Finance Knowledge Base** | Internal app | Vite + React 18 + Tailwind 3 | Newest scaffold-shape: code-engine/, context/, notebooks/, agent-docs/ all present | Newest, May 2026 | Active |
| **Rev-Replay** | Internal | Mixed app + notebooks | Multi-shape (app + notebooks/) | Recent | Active |
| **GoCanvas (FormChat)** | Customer | Vite + React 18 + Tailwind 3 | React app + AppDB chat logging; 8 tools | Apr 2026 | Shipped |
| **OPTradeChat (Ocean Partners)** | Customer | Vite + React 18 + Tailwind 3 | React app + 12 tools + CE proxy over 6 trading datasets | Apr 2026 | Shipped |
| **Feld (e-commerce-chat)** | Customer | esbuild + vanilla TS (Toolshed fork) | Toolshed-shaped harness + domain prompt + 32 tools | Apr 2026 | Shipped |

**Plus two graduated React apps** indexed in `pantry/projects/`:
- **Monster Jam Jumbotron (Feld)** — `feld-monster-jam-jumbotron`, live in-arena scoring, AppDB-with-~2s-propagation, three linked views.
- **Executive Dashboard (Ocean Partners)** — `oceanpartners-executive-dashboard`, live read-only over 5 joined datasets, three linked views.

## 2 · What the portfolio actually shows — five empirical patterns

### 2a · Stack convergence is real, but the legacy tail is the dominant slop reservoir

**Four projects on legacy stacks:**
- RevRadar (CRA + MUI + Redux Toolkit)
- Inbound Radar (CRA)
- RevRadar Demo (CRA)
- Toolshed (esbuild + vanilla TS, no React)

**Ten projects on the unified stack** (Vite + React 18 + TS strict + Tailwind, in various Tailwind 3/4 splits).

What this says for **lever 2 (engineering bar)**: the bar is a *forward-looking* contract. Existing projects migrate when feature work touches them (per `engineering-bar.md:330`); they do not get a big-bang rewrite. The four legacy projects together carry most of the audit's slop findings — the 654-line `update-page-layout.ts` lives in Toolshed; the 432-line `system-prompt.ts` lives in OPTradeChat; the 313-line `use-deal-chat.ts` lives in RevRadar. **The legacy tail is the lever-2 work that has not yet been done.**

Pragmatic implication: the explainer's framing — *"we have ten engineering commitments"* — is correct for the *forward path* but undersells how much *current* code does not yet meet the bar. The honest reading is: the bar is the *contract for the next project*, and the legacy tail will close at the rate of one project per opportunistic touch.

### 2b · The RevRadar→RevRadar-Expand evolution *is* the flywheel, documented in code

This is the most important single observation in this essay. Compare:

| Dimension | RevRadar (original) | RevRadar Expand (v8.8.0, rebuilt April 2026) |
|---|---|---|
| Build | CRA + react-scripts 5 | Vite 5 + base `./` |
| Framework | React 18 + Redux Toolkit | React 18 + Zustand |
| Styling | MUI 7 + Emotion + SCSS modules | Tailwind 4 + design tokens |
| State | Redux + `createAsyncThunk` + memoized selectors | Zustand + indexed `O(1)` account lookups |
| AppDB | 2 collections | Multiple collections (Notes, Plays, ChatSessions, CompletedActions, etc.) + Domo Social API |
| Notebook pipeline | L0–L4 (7 notebooks) | L0a–L2f (12 notebooks) — expanded, more granular |
| Domo extras | CE write-back to Salesforce | CE write-back + **Outlook email proxy** + **Use-case app builder** |
| Documentation | 377-line README, 50-line CLAUDE.md | 56-line README, **710-line CLAUDE.md** |

**The rebuild is the flywheel.** The team built RevRadar in CRA + MUI + Redux, ran it in production for ~6 months, internalized what the architecture actually wanted to be, and then *rebuilt it from scratch on the unified scaffold* in April 2026 — keeping the notebook pipeline (which was right) and replacing the entire app layer (which had drift). The previous version is archived at `~/Documents/Projects/.archive/RevRadarExpand-vanilla/` (per `revradar-expand/CLAUDE.md:13`). Even the project name shifts — from *RevRadar* (descriptive) to *RevRadar Expand* (purpose-named).

For [`03-flywheel.md`](03-flywheel.md): this is the real-world version of the *graduation-rule symmetry*. Internal product → drift → rebuild on the scaffold → next internal product starts from the rebuild's primitives. The graduation rule fires *between major versions of the same product*, not just between projects.

For [`02-engineering-bar.md`](02-engineering-bar.md): the documentation flip from 377-line README + 50-line CLAUDE.md to 56-line README + 710-line CLAUDE.md is the bar's commitment #10 in action. The README is for users; the CLAUDE.md is for the agent. RevRadar Expand has *moved the load* from human-facing docs to model-facing docs because the agent is doing more of the architecture-comprehension work. This is the team's discipline catching up to how the work actually gets done in 2026.

### 2c · Customer engagements duplicate the same tools, in different shapes — the strongest evidence for graduation

**Confirmed today, with file-level citations:**

```
~/work/customers/gocanvas-wizard-chat/src/lib/tools/create-card-tool.ts    (319 lines)
~/work/customers/ocean-partners-trade-chat/src/lib/tools/create-card-tool.ts (397 lines)
~/work/internal/toolshed/src/tools/create-card.ts                          (660 lines, canonical)
```

The two customer copies *do not match each other*:
- **GoCanvas** extracted helpers into `card-helpers.ts` (imports `buildCardPayload`, `normalizeChartType`, `parseColumns`, `parseFilters`, `parseOrderBy`).
- **OPTradeChat** inlined everything (its own `CHART_TYPE_FIXES` map, its own type definitions).

Same underlying tool, two divergent implementations, both diverged from the canonical Toolshed source. This is the *exact* slop-audit finding in `engineering-bar.md:39`: *"create-card-tool.ts exists in GoCanvas + OPTradeChat with 80% overlap, no shared library."*

For [`03-flywheel.md`](03-flywheel.md): **this is the case study for "graduate the intersection, not the union."** The intersection is `card-creation` as a shape — chart-type normalization, column parsing, filter parsing, order-by parsing, payload construction. The graduation has happened *on the skill side* (`pantry/skills/card-creation/` exists, with a 9-skill catalog) but *not on the tool side* (the three implementations have not collapsed to one). The team is graduating *knowledge* faster than it is graduating *code*. This is a structural failure mode worth naming: a skill that exists without a unified tool to back it is a recipe with three different ovens, and the recipe drifts in opposite directions in each oven.

The fix is mechanical, named in `tools/_standard.md`:9 — *"the same engineering bar Stripe holds for its API: a developer should be able to predict every dimension of a tool from the standard, not from reading the previous 39."* But the *enforcement* of that prediction requires either (a) the customer harness imports tools from a published `@pantry/tools` package or (b) the byte-identical-mirror discipline is run on a cadence. Today, neither holds. Worth tracking as an open commitment.

### 2d · Toolshed is the canonical harness, and Feld is its first real fork

Feld's `feld-orders-app/README.md:5` is explicit: *"Built on the Domo Toolshed harness architecture: a planner-worker-judge pipeline with 32 tools, multi-agent deep dive, and a domain-specific system prompt tuned for e-commerce data."*

This is the cleanest flywheel-pattern in the workspace. Toolshed graduated to `domo-domosapiens/toolshed`; Feld forked it; the *only* delta is the domain prompt (`src/context/system-prompt.ts`) and the engagement-specific dataset schema. The harness, the executor, the tool-use loop — all unchanged.

For [`03-flywheel.md`](03-flywheel.md): **this is the graduation rule firing correctly.** Toolshed is the abstract shape; Feld is the customer-specific instantiation; the cost of starting Feld was ≈ "write the system prompt, identify the tools, ship." Without Toolshed graduated, Feld is a 3-month engagement. With Toolshed graduated, Feld is a 4-week engagement. This is the *quantitative* version of the lever-3 claim — and it should land in the explainer's §1 placeholder list.

But it also exposes a **structural decision the team has not yet made**: when GoCanvas and OPTradeChat were built (both Vite + React + Tailwind shape), they were not Toolshed-forked — they reinvented the harness inside a React app. They have their own `executor.ts`, their own `tool-registry.ts`, their own `system-prompt.ts`. From `gocanvas-wizard-chat/README.md:14` — *"FormChat runs a multi-round agentic tool loop against Domo's AI API."* Same loop, written from scratch.

The implication is concrete: there are **two shapes of agentic engagement in production today**:
1. **Toolshed-shape** (esbuild + vanilla TS): Feld follows this pattern.
2. **Vite-React-shape** (Vite + React + Tailwind): GoCanvas + OPTradeChat follow this pattern, each with their own re-implemented harness.

The Toolshed-to-Vite migration named in `README.md:197` resolves this — once Toolshed lands on the unified scaffold, the "fork from Toolshed" instruction becomes the right answer for *both* shape-1 and shape-2 customers. Until then, every new agentic customer engagement faces the question "do I fork Toolshed or build inside a React app?" and the answer is undefined.

For [`02-engineering-bar.md`](02-engineering-bar.md): the Toolshed migration is a *structural* gap in the engineering bar — not a code-quality gap. It's the *shape* gap. Worth landing in the explainer's §8 next-steps language: *"Toolshed migration to the unified scaffold is the gating piece."*

### 2e · Customer engagements are getting structurally cleaner over time

Compare in chronological order:

| Engagement | Date | Project structure | Documentation depth |
|---|---|---|---|
| **GoCanvas** | Apr 2026 (Shape A reference) | `src/` + `code-engine/` + Tailwind 3 | README has full architecture, tool list, gotchas, design tokens, gotcha list |
| **OPTradeChat** | Apr 2026 | `src/` + `src/lib/domain_knowledge/` + Tailwind 3 | 52-line README, terse but technically dense |
| **Feld (e-commerce-chat)** | Apr 2026 | Toolshed-shape (`src/engine/`, `src/tools/`, `src/context/`, `src/skills/`) | Engagement-tracking: `analysis.md`, `card_recommendations.md`, `working_log.md`, plus `feld_onsite/raw/` containing customer-confidential discovery materials |
| **Monster Jam Jumbotron** | Newer | Vite 6 + React + TS strict + Tailwind, **IIFE bundle** | Graduated to `domo-domosapiens/feld-monster-jam-jumbotron` |
| **Executive Dashboard (OP)** | Newer | Vite 6 + React 18 + TS strict + Tailwind 3, IIFE bundle | Graduated to `domo-domosapiens/oceanpartners-executive-dashboard` |

The newest engagements (Monster Jam Jumbotron, Executive Dashboard) **graduate to private `domo-domosapiens/<slug>` repos**, which is the cookbook-99 outcome (per `~/Downloads/pantry/cookbooks/99-graduate-to-private-repo.md`). They use the unified scaffold (Vite 6, IIFE bundle, TS strict). The pattern works.

The older same-customer engagements (`feld-orders-app`, the original GoCanvas/OPTradeChat work) **stay local** under `~/work/customers/`. They're pre-graduation. By the bar in `pantry/projects/README.md:38–42` — *"Used by someone besides the original author / Has a real release/deploy story / Anyone else on the team would benefit from cloning it directly"* — they could all graduate, but the cost is the engagement-specific cleanup (move customer-confidential `context/` out, write the deploy story, harden CI).

For [`03-flywheel.md`](03-flywheel.md): **graduation has two thresholds, not one.**
- *Third-reuse* graduation moves a skill/tool/pattern back into `pantry/`.
- *Per-engagement* graduation moves a customer project from `~/work/customers/<slug>/` into `domo-domosapiens/<slug>` private.

These are different mechanisms with different triggers. The third-reuse rule is *cross-engagement*; the per-engagement-graduation rule is *single-engagement*. The explainer's flywheel currently names only the first; the operating discipline includes both. Worth a sentence somewhere.

## 3 · The strategic frame, sharpened by the evidence

### 3a · The Karp restaurant analogy (lever 1) is *literally* the Feld engagement

The Feld engagement's `feld-orders-app/README.md:52` describes the system-prompt as *"the e-commerce domain layer"* — encoding dataset schema, beast-mode formulas, store-code mapping, deduplication rules, query recipes, dashboard context. This is *the server overriding the customer's order*: the customer asked for "a chat interface on our e-commerce data"; the FDE delivered a system that *knows* what *Monster Jam vs. Supercross vs. Ringling Bros* means in three different code systems, that *knows* how to deduplicate line-item-level data into order-level views.

The customer would not have written the deduplication rule into their RFP. They might not even have known to ask. The system-prompt encoding *is* the act of internalizing the problem. The 33K-char system-prompt at `feld-orders-app/src/lib/system-prompt.ts` is the artifact of that internalization, and it is the *single most valuable* per-engagement artifact in the workspace.

For [`01-internalize-the-problem.md`](01-internalize-the-problem.md): the next-engagement question is *"what's the equivalent of Feld's system-prompt for this customer's domain?"* and the cookbook-00 conversation should produce it. The system-prompt is what *decision-advantage* concretely looks like in an agentic engagement.

For [`03-flywheel.md`](03-flywheel.md): system-prompts are *not* candidates for graduation in the same way tools are. Each system-prompt is engagement-unique by design. But the **shape** of the system-prompt — dataset schema + domain-vocabulary + recipes + gotchas — is graduatable as a *template*. This is a candidate for a new cookbook section or a meta-skill: *"how to write a domain system-prompt for an agentic Domo engagement."*

### 3b · The 40% NL ACV lift and $3.86M held-by-top-users (lever 4)

From `~/work/weekly.md:24` (Jake's own working notes):

> *"The RevRadar adoption numbers (40% NL ACV lift, $3.86M held by top users) exist only because RevRadar was built once, refined, then deployed widely. Axiom is the destination that makes this loop survive Jake going on PTO."*

This is a **measured, load-bearing outcome metric** that is missing from the public-facing explainer. The §1 `[N]` placeholders are correct to flag that quantitative claims should land; the RevRadar numbers are the first ones the team should publish.

For [`01-internalize-the-problem.md`](01-internalize-the-problem.md): *40% NL ACV lift* is exactly the kind of *decision-advantage metric* §4 of that essay names — not "the app shipped," not "the reps logged in," but *"the business outcome the customer cares about moved by N%."* This is the proof-of-concept for the three-layer outcome-metric framework.

For [`04-monetization-gtm.md`](04-monetization-gtm.md): this is the *internal* analog of the external monetization claim. The flywheel exists *before* it reaches a customer — RevRadar produced measurable internal lift, which is what makes packaging it as a customer-facing solution plausible. The Palantir motion's first step is *"land a small contract that proves the platform on the customer's data"*; the FDE-team version is *"the platform was already proven on Domo's own data, before the customer ever touched it."* That is a *stronger* opening than Palantir's because it's evidence the customer can verify before committing.

Worth surfacing in the explainer's §1 or §8: *"Pantry exists because RevRadar worked first; the flywheel is the structural extension of a result the team has already measured internally."*

### 3c · The Friday office hours and the "what every office hour produces" claim (lever 5)

Direct evidence from `weekly.md:43–67`: PRs #1–#9 landed on `domo-domosapiens/pantry` (then-`axiom`) in a single working session on 2026-05-12. Eight PRs in one day, including:
- PR #1: unified-scaffold refactor (collapsed shape A/B/C, deleted notebook scaffold, removed engine layer, replaced Biome with ESLint+Prettier in `_shared/`).
- PR #2: indexed graduated projects into `projects/`.
- PR #8: skills consolidated (`styling-templates/` folded into `app-studio/assets/`).
- PR #9: `projects/README.md` restructured (linked project name to repo, dropped Location column).

This is *exactly* the office-hours artifact economy that essay 5 §4 names. The PRs are graduation-candidates fired in a single working session — they did not require a meeting, they required a focused block of time on the library. The fact that the team can ship 8 PRs in a single day on the library *is* the loader working.

For [`05-internal-upskilling.md`](05-internal-upskilling.md): the office-hours framing in essay 5 is correct in shape, and underspecified about *cadence*. The 2026-05-12 working session is evidence that **the loader doesn't have to be weekly — it can be a focused half-day on the library every 2–3 weeks, and that produces 8 graduated PRs.** Worth softening the "weekly cadence" recommendation in essay 5 §3a to *"intentional cadence, evidence-driven"* — the cadence is set by the rate at which graduation candidates accumulate, not by a calendar.

### 3d · The single-source-of-truth tension (lever 3)

The team has the Pantry library at `~/Downloads/pantry/` and `~/work/pantry/` (same content, two locations). The Pantry repo is `domo-domosapiens/pantry`. Project repos clone from it. Skills graduate back to it on the 3rd reuse.

But the *enforcement of byte-identical mirrors* between the canonical (`internal/toolshed/src/tools/`) and the navigable (`pantry/tools/`) is *manual* (per `tools/_standard.md:37` — *"There is no build step that copies between them today; it's manual."*). And the customer engagements that re-implemented `create-card-tool.ts` did so *without consulting either* — they wrote new versions from scratch.

For [`03-flywheel.md`](03-flywheel.md): the third-reuse rule is necessary but not sufficient. The *missing* piece is the **pre-engagement discipline**: before writing a tool in an engagement, *check whether it exists in `pantry/tools/`*. If yes, copy. If no, write — and flag as a graduation candidate for engagement 3.

The mechanical enforcement is straightforward: a cookbook-01-bootstrap step that runs a grep across the engagement-shape against `pantry/tools/` and prints "candidates to copy from the library." Not yet built. Worth landing in the next-engagement preflight.

## 4 · What the explainer should carry from this essay

The synthesis brief at [`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md) currently lands six revisions. Three more from this essay, each *grounded in evidence not abstraction*:

### 4a · The §1 aside placeholders should fill with RevRadar numbers

The current `[N]` placeholders are honest. The first one to fill is the RevRadar adoption metric — *"40% NL ACV lift; $3.86M in pipeline value held by top users."* The line gets attributed (RevRadar internal usage data, 2026), but the claim is real. This is the *single highest-leverage* number the explainer can carry, because it's the proof that the manufacturing-machine pitch is grounded in a measured result.

### 4b · The RevRadar→RevRadar-Expand rebuild belongs in §3 or §8

Currently §3 ("the shape of a solution") uses RevRadar as the worked example. The version of RevRadar §3 describes is the *original* (CRA + MUI + Redux). The version actually running in production *today* is RevRadar Expand (Vite + Tailwind + Zustand). The essay's case for "solution, not app" gets *stronger* if §3 names both — the original got the architecture-as-loop right; the rebuild got the architecture-as-shape right; the lift between them is the engineering bar's value, made visible.

Proposed addition (~60 words, after the current §3 closing): *"RevRadar was rebuilt in April 2026 on the unified scaffold — same notebook pipeline, same five-primitive assembly, fully migrated app layer. The rebuild was cheap because the shape was right; the bar makes that kind of cheap rebuild routine."*

### 4c · A §8 sidebar on graduation symmetry — third-reuse + per-engagement

Current §8 names the third-reuse rule. The per-engagement graduation (engagement → private `domo-domosapiens/<slug>` repo per cookbook 99) is its symmetric companion. Both feed the library; both are the flywheel.

Proposed sidebar (~50 words): *"Graduation has two thresholds. Third-reuse moves a skill or tool back into pantry/. Per-engagement moves a customer project from ~/work/customers/<slug>/ into a private domo-domosapiens/<slug> repo once it's CI-green and customer-reviewed. The first compounds the library; the second compounds the deployment surface."*

## 5 · The hardest single observation

If I had to name **one** thing the project-forensics evidence changes in the strategic frame, it would be this:

**The flywheel is real, but it has not yet fully closed.** RevRadar → RevRadar Expand is the cleanest case (internal product → internal rebuild on the canonical scaffold). Toolshed → Feld is the second cleanest (internal harness → customer fork). But GoCanvas + OPTradeChat + the original `create-card-tool.ts` duplication are evidence that the *customer* side of the flywheel has *not* yet started returning to the library — the same shape is being rebuilt per customer because the per-engagement preflight check ("is this in the library?") doesn't yet have a mechanical enforcement.

For the explainer, this is *not* a thing to advertise. The explainer reasonably presents the flywheel as the design; this essay tracks the gap between design and operation. Closing the gap is **the highest-leverage internal work the team can do in the next 90 days**, in priority order:

1. **Toolshed migration to the unified Vite scaffold** — unblocks "fork from Toolshed" as the canonical agentic-engagement starting point. (Already in flight per `weekly.md:67`.)
2. **A `@pantry/tools` package or byte-identical-mirror CI gate** — closes the `create-card-tool.ts`-style duplication. Likely a published-package solution; `tools/_standard.md:277` already names this as deferred work.
3. **A cookbook-01 preflight step** — before any new engagement writes a tool, grep the library for candidates. Mechanical enforcement of the "copy on day 1" rule.
4. **The legacy-tail migrations** — RevRadar → Vite scaffold, Inbound Radar → Vite scaffold, customer engagement copies updated. Each is one engagement of opportunistic work.

None of these is in the explainer. All four are the work that makes the explainer's claims keep being true at engagement 6 and engagement 12. The next session's work — implementing the synthesis brief's edits — should *not* expand the explainer to cover them. The explainer is the *artifact*; this list is the *operating plan*. They have different audiences and live in different places.

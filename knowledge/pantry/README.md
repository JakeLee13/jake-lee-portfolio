# knowledge/pantry/ — the FDE manufacturing-machine corpus

**Created:** 2026-05-12. **Owner:** Jake.

This branch holds the strategic analysis behind the [`pantry-explainer`](../../style/sketches/pantry-explainer/index.html). The explainer is the *artifact*; this branch is the *thinking* the artifact has to carry — five strategic levers the Pantry has to land for an outside reader, a new FDE, and an existing FDE simultaneously.

The five-lever frame is Jake's, restated:

1. **Internalize the problem.** Deeply understand the customer's decision, business context, and operations. Karp's French-restaurant analogy: the server is part of the kitchen, sometimes telling the customer what they actually want. Sticky solutions get embedded into ops. Measurable outcomes.
2. **A very high engineering bar** across app code, ETLs, notebooks, Code Engine functions — every moving part crisp, minimal, intentional.
3. **The flywheel.** Internal projects → packaged "solutions" → deployed to other customers. Customer-custom work → graduated back internally. What do other companies do?
4. **Monetization + GTM.** How engagements get monetized; how the motion stays complementary to Domo; year-out vision; what Ramp / Modal / Cognition / Palantir do; smaller account size implications.
5. **Internal upskilling.** Get the team and the Domo org AI-pilled. Friday AI office hours as the anchor.

## What's in here

### Perspectives — the load-bearing essays

Each one synthesizes the lever from primary sources (pantry repo, comparable-motion research, the existing explainer prose, **and the live `~/work/` workspace**). Read top-to-bottom; the synthesis brief at the start pulls them into concrete explainer revisions; the project-forensics essay at the end grounds every abstract claim in actual code.

| File | Lever | What it argues |
|---|---|---|
| [`perspectives/01-internalize-the-problem.md`](perspectives/01-internalize-the-problem.md) | Problem-internalization | The FDE's job is to be the *server in Karp's restaurant* — close enough to the kitchen (Domo primitives) to override a customer's wrong order with the right one. What "deeply understand the problem" looks like as a repeatable motion (cookbook 00 + the RevRadar shape), what makes a solution sticky vs. demo-bait, and what measurable outcomes look like when the success metric isn't "app shipped." §6 grounds the lever in the Feld system-prompt — the literal artifact of problem-internalization. |
| [`perspectives/02-engineering-bar.md`](perspectives/02-engineering-bar.md) | Engineering bar | Why the bar is enforced in CI rather than docs. The Pantry's three-tier discipline — *compile invariants, prompt decisions, verify outcomes* — extended beyond the React app into ETLs, notebooks, and CE functions. Where Vercel's React-best-practices skill drops in as the natural next step. The bar is the *land-and-expand insurance policy*. §7 names the legacy-stack tail and the `create-card-tool.ts` triplication as the bar's outstanding work. |
| [`perspectives/03-flywheel.md`](perspectives/03-flywheel.md) | Flywheel | The graduation rule (copy day 1, graduate on the 3rd reuse) is the load-bearing pattern; the rest is plumbing. How Palantir's pattern-extraction motion compares; what makes solutions repackageable; the cost of premature abstraction at FDE-team scale. Internal → customer and customer → internal flows are *symmetric*. §8 maps the flywheel onto live evidence — RevRadar→Expand rebuild + Toolshed→Feld fork (closed loops) versus customer-tool duplication (open loop). |
| [`perspectives/04-monetization-gtm.md`](perspectives/04-monetization-gtm.md) | Monetization + GTM | This is the most experimental. The four reference patterns — Palantir (services as adoption fuel for product), Cognition×Infosys (hybrid pods), Ramp (FDE + SI partners + dedicated CSM), Modal (managed execution platform) — and which to clone vs. invert given a Domo-FDE-team-of-N at the customer-account-size we have. How services revenue stays *complementary* to Domo SaaS rather than competing. §6 names the 40% NL ACV lift on RevRadar as the highest-leverage external claim the team can cite. |
| [`perspectives/05-internal-upskilling.md`](perspectives/05-internal-upskilling.md) | Internal AI uplift | The Friday AI office hours is a *loader* for the Pantry, not a parallel program. How office hours convert into graduated artifacts. What gets the broader Domo org AI-pilled (versus the FDE team specifically). The signal that the team is moving up the curve: people stop asking "how do I prompt this" and start asking "where's the skill that already does this." §8 revisits the cadence with evidence — 2026-05-12 shipped 8 library PRs in one focused block; the loader is evidence-driven, not calendar-driven. |
| [`perspectives/06-project-forensics.md`](perspectives/06-project-forensics.md) | (cross-cutting) | Maps the five levers onto the live workspace — 9 internal projects + 5 customer engagements as of 2026-05-12. Names what each project teaches. Three load-bearing findings: (a) RevRadar's measured 40% NL ACV lift is the strongest single GTM asset; (b) RevRadar → RevRadar-Expand is the flywheel firing between major versions; (c) the `create-card-tool.ts` triplication across Toolshed/GoCanvas/OPTradeChat is the slop audit's exact finding still unresolved. §5 names a four-item operating plan for the next 90 days that the explainer should *not* advertise. |

### The synthesis brief

[`perspectives/00-synthesis-explainer-revisions.md`](perspectives/00-synthesis-explainer-revisions.md) — pulls all five levers into a concrete edit-list against the current `pantry-explainer/index.html`. Section-by-section: keep, sharpen, add, cut. This is what the next explainer-revision session should open with.

### Working

| File | What |
|---|---|
| [`working/handoff-2026-05-12-sketches-to-knowledge.md`](working/handoff-2026-05-12-sketches-to-knowledge.md) | The handoff doc that previously lived at `style/sketches/pantry-explainer/HANDOFF_TO_NEXT_SESSION.md`. Moved here because (a) per [`.claude/CLAUDE.md`](../../.claude/CLAUDE.md), speculative `HANDOFF_*.md` files don't belong scattered through the repo, and (b) the strategic-frame portion of that doc is what these perspectives extend. The handoff itself is partly stale — the explainer has since gained §1 (manufacturing pitch), §6 (three planes), and §8 (flywheel) — but the *strategic-frame* portion is intact and is the input to this branch. |

## Sources

This branch's primary sources are inside the workspace, not external — list rather than full-text mirror, because the canonical versions stay live:

| Source | Location | Why it's load-bearing |
|---|---|---|
| Pantry README | `~/Downloads/pantry/README.md` | The kitchen analogy, the five-primitive RevRadar shape, the graduation rule, the three planes |
| Pantry CLAUDE.md | `~/Downloads/pantry/CLAUDE.md` | The skills-as-library / copy-and-graduate posture, the invariants list |
| Engineering bar | `~/Downloads/pantry/docs/engineering-bar.md` | The 10 commitments, the slop audit, the recovery plan |
| Tool standard | `~/Downloads/pantry/tools/_standard.md` | The 13-section Stripe-tier contract — description quality, side-effect annotations, verifier hooks, telemetry |
| Skill standard | `~/Downloads/pantry/skills/_standard.md` | The graduation gate (7 criteria), the dual-runtime constraint, the body structure |
| Onboarding | `~/Downloads/pantry/docs/onboarding.md` | The stack-choice rationale; what every FDE has to internalize |
| The explainer | [`style/sketches/pantry-explainer/index.html`](../../style/sketches/pantry-explainer/index.html) | The 8-section artifact these perspectives revise |
| Palantir FDE — Pragmatic Engineer / a16z / MindStudio | web (cached 2026-05-12) | The reference motion this team is closest to |
| Cognition × Infosys announcement | https://cognition.ai/blog/infosys-cognition (2026) | Hybrid pods — closest analog for "services revenue accelerates product adoption" |
| Vercel React Best Practices skill | https://github.com/vercel-labs/agent-skills | The model for shipping engineering-bar rules *as* an agent skill |

## Conventions inherited from the rest of `knowledge/`

- Same skeleton: `sources/`, `perspectives/`, `working/`. `sources/` is empty in this branch — the primary sources live in the pantry repo or on the web; pulling them in would duplicate what's already canonical.
- Cross-references *within* this branch use bare filenames. Cross-references *across* branches use full `perspectives/<branch>/<file>.md` paths.
- The synthesis brief is numbered `00-` so it sorts first; the levers are `01-` through `05-`.
- Nesting capped at 3 levels (per the root [`CLAUDE.md`](../../CLAUDE.md)).

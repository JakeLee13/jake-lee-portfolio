# Synthesis — turning the five levers into explainer revisions

> **The brief.** The current `pantry-explainer/index.html` is eight sections and seven figures and is *good*. It already opens on the manufacturing-machine pitch and closes on the flywheel. The five-lever analysis in this branch surfaces six specific revisions, three new candidates, and zero outright deletions. The visual register stays locked; the prose voice stays locked. This is sharpening, not rewriting.
>
> The [`06-project-forensics.md`](06-project-forensics.md) essay grounds every claim in the actual workspace — 9 internal projects, 5 customer engagements, the live `~/work/` directory as of 2026-05-12. Three of the revisions below are *forensic-grounded*: they cite a specific measured outcome (RevRadar's 40% NL ACV lift), a specific evolution (RevRadar → RevRadar Expand rebuild), or a specific operational gap (the `create-card-tool.ts` triplication). Those are flagged inline.

## The five levers + project forensics, mapped to where they should land

| Lever | Essay | Where it lands in the explainer |
|---|---|---|
| 1 — Internalize the problem | [`01-internalize-the-problem.md`](01-internalize-the-problem.md) | §1 (one new paragraph), §3 (RevRadar prelude). The decision-advantage frame is the *input* that justifies the manufacturing-machine pitch. **Forensic anchor:** the Feld 33K-char system-prompt is the artifact this lever produces. |
| 2 — Engineering bar | [`02-engineering-bar.md`](02-engineering-bar.md) | §1 (one-sentence punchline that the bar is the moat); §8 ("if you're writing code…" link expanded). Optionally a small 2×2 figure. **Forensic anchor:** the legacy-stack tail and the `create-card-tool.ts` triplication are the gaps the bar has not yet closed. |
| 3 — Flywheel | [`03-flywheel.md`](03-flywheel.md) | §8 figure caption (name the 3rd-reuse rule); one sentence on internal↔customer symmetry; a sentence on the *two thresholds* (third-reuse + per-engagement). **Forensic anchor:** RevRadar→RevRadar-Expand rebuild + Toolshed→Feld fork are the cleanest closed-loop cases. |
| 4 — Monetization + GTM | [`04-monetization-gtm.md`](04-monetization-gtm.md) | §1 (economic-shape sidebar) and optionally §8 (year-out turn). Lower confidence than the others — gated on Domo-internal decisions. **Forensic anchor:** the RevRadar 40% NL ACV lift / $3.86M held-by-top-users is the single highest-leverage external claim. |
| 5 — Internal upskilling | [`05-internal-upskilling.md`](05-internal-upskilling.md) | §8 (one sentence on office hours as the library's loader). **Forensic anchor:** the 2026-05-12 working session shipped 8 library PRs in one day — proof the loader cadence is evidence-driven, not calendar-driven. |
| (Cross-cutting) — Project forensics | [`06-project-forensics.md`](06-project-forensics.md) | Not a separate explainer section. Surfaces in §1 (RevRadar number), §3 (RevRadar → RevRadar-Expand callout), §8 (graduation symmetry). Drives the internal *operating plan* the explainer does not advertise — see §10 below. |

None of the five demands a wholesale rewrite. Four of the five demand 1–2 sentences each. One — the GTM lever — demands a sidebar and a leadership conversation. The forensic findings fold into the existing levers as evidence, not as new sections.

## The section spine — keep / sharpen / add / cut

### §1 · the pitch — *Pantry is a flywheel for cheaper next engagements*

**Status: keep, sharpen.** The manufacturing-machine framing is right. The aside with `[N]` placeholders is the right shape — once measured, those become the load-bearing claims that prove the pitch.

**Revisions:**
- **Add one paragraph** on what the FDE actually does (the Karp-restaurant analogy implicit; *"deliver a solution, not an app"* explicit). Frames the *input* — the discipline that earns the right to manufacture — before the *output*. Currently the pitch jumps straight to the library; a reader who hasn't internalized that an FDE *is part of the kitchen* misses the load-bearing claim.
- **Add one sentence** naming the bar as the moat. Something like: *"the library only stays a library because every commitment is enforced in CI; an unenforced bar drifts to zero in three engagements."* The bar is mentioned in passing in the second paragraph; it deserves a load-bearing sentence.
- **Fill the first §1 aside placeholder with the RevRadar metric.** Per [`06-project-forensics.md` §3b](06-project-forensics.md), the team has a measured number from `~/work/weekly.md:24`: *"40% NL ACV lift; $3.86M in pipeline value held by top users."* Attribute it (RevRadar internal usage data, 2026) and ship it. This is the single highest-leverage replacement for the `[N]` placeholders — and it justifies the manufacturing-machine claim by pointing at a result the team already produced before any customer touched the library.
- **Optionally:** the economic shape sidebar from lever 4. *"Services exist to fund SaaS adoption, not the other way around; the library is the leverage that makes a small team execute at a large team's throughput."* This one is *conditional on Domo-internal alignment* — see lever 4's open questions. Hold for now; pencil-in for v3.

**Net addition:** ~120–150 words + one number filled, no new figure.

### §2 · what is it — *A monorepo organized by purpose, not by customer*

**Status: keep as-is.** The six-compartment FIG_01 is the explainer's load-bearing visual; the prose grounds the kitchen analogy cleanly. No revision needed.

The one consideration: the "where the leverage is — fill before sending" aside with `[N]` placeholders that currently sits in §1 could equally live here. Leaving it in §1 keeps the pitch density high; moving it to §2 keeps §1 cleaner. Author's call; not load-bearing.

### §3 · the shape of a solution — *Not an app sitting on data. An assembly with a loop back.*

**Status: keep, sharpen.** The RevRadar walkthrough is the explainer's clearest argument that *solution ≠ app*. FIG_02 (the five-primitive loop) is the right visual.

**Revisions:**
- **Add a phase-0 prelude paragraph** showing the *decision* RevRadar advantages before the assembly. Currently §3 opens with "the clearest way to show what *solution, not app* means in practice is to walk through one. RevRadar — an internal product — is the canonical example." Then immediately into the assembly. A reader misses *why* each primitive earns its place because they don't yet have the decision-advantage anchor.

  Proposed insert (~80 words, after the first paragraph): *"RevRadar's decision was named first, not last. Reps drown in deal context — what changed, what matters, what to do next is the question they cannot answer fast enough on their own. The five-primitive assembly below is reverse-engineered from that single decision: every layer is there because removing it breaks the speed at which a rep can answer the question. This is the order that matters — the decision constrains the architecture, not the other way around."*

- **Add a one-paragraph sidebar on the RevRadar → RevRadar-Expand rebuild.** Per [`06-project-forensics.md` §2b](06-project-forensics.md): RevRadar v1 ran on CRA + MUI + Redux Toolkit in production for ~6 months; in April 2026 the team rebuilt it on the unified Vite scaffold as RevRadar Expand, keeping the notebook pipeline (which was right) and replacing the app layer (which had drift). The original is archived at `~/Documents/Projects/.archive/RevRadarExpand-vanilla/`. The rebuild was cheap because the *shape* was right; the engineering bar is what makes that kind of rebuild routine. Proposed sidebar (~60 words): *"RevRadar was rebuilt in April 2026 on the unified scaffold — same notebook pipeline, same five-primitive assembly, fully migrated app layer. The rebuild was cheap because the shape was right; the bar makes that kind of cheap rebuild routine. The original is archived; the next version starts from the canonical scaffold."*

- **The current §3 closing paragraph** already lands the *"portability only holds when the bar is high enough"* point. Keep verbatim.

**Net addition:** ~140 words, no new figure.

### §4 · vocabulary — *Agent, workflow, chatbot, harness*

**Status: keep as-is.** The 2×2 small-multiples FIG_03 is the right visual. The vocabulary is non-negotiable; this section earns its keep.

No revision. If anything, this section is *slightly long* for what it argues; the prose could tighten by ~50 words, but the figure carries enough that the prose can drift slightly without harm. Author's call.

### §5 · inside the runtime — *Tools and skills are different things. You need both.*

**Status: keep as-is.** FIG_04 (the catalog vs. invocation diptych) is the explainer's most pedagogically dense figure and earns its space. The §5 prose closing aside on the rule of thumb — *"read tools rarely need a skill. Write tools usually do"* — is excellent.

No revision. The graduation reference at the end of §5 (the implied bridge into §6) could be tightened, but that's cosmetic.

### §6 · three planes of domo access

**Status: keep as-is.** This is the section that the prior handoff doc was most worried about and that current v2 has solved. FIG_06 is the right visual; the prose is correct. The single-auth-header gotcha is the kind of concrete operational detail that establishes credibility with technical readers.

No revision.

### §7 · one round, end to end — *The preview-first loop, with an automatic verifier*

**Status: keep as-is.** FIG_05 (the 5-phase vertical loop with three-tier brackets) is the explainer's most ambitious figure and reads correctly. The *"compile invariants, prompt decisions, verify outcomes"* tagline is the right close.

No revision.

### §8 · the flywheel — *Engagements pay for the next engagement*

**Status: keep, sharpen.** This is the section that takes the most revision per the analysis above, because it's where four of the five levers converge.

**Revisions:**
- **FIG_07 caption (current):** *"Pantry's flywheel turns four steps. The terracotta arc is the graduation return — improvements come home on the third reuse across engagements, which is what keeps the library tight."*

  **Proposed caption:** *"Pantry's flywheel turns four steps. The rule: **copy on day one, graduate on the third reuse across engagements**. The terracotta arc is the return; the third-reuse threshold is what keeps the library tight rather than sprawling — one reuse is happenstance, two is a pattern, three is structure."*

  The rule itself is already on the figure (the `3×` callout) but not in the caption. Naming it in the caption makes the figure self-contained.

- **Add one sentence to the §8 prose on internal↔customer symmetry.** Current §8 ends with the four-step loop. The symmetry — same library serves internal products *and* customer engagements — is implicit but never said. Proposed addition (after "Each turn lowers the cost of the next engagement…"): *"The same library serves internal products and customer engagements; that symmetry is the part that compounds — a pattern surfaced inside RevRadar shortens the next customer engagement, and a pattern surfaced in a customer engagement strengthens the next internal product."*

- **Add one sentence on office hours as a loader.** Currently the flywheel close presents engagements as the sole source of graduations. The Friday office hours are the *second* source, and naming them grounds the manufacturing claim in an ongoing motion. Proposed addition: *"The Friday office hours are the loader — engagement debriefs and live problem-solving sessions are where third-reuse patterns get spotted, drafted, and graduated."*

- **Consider** a §8 sidebar listing the *loaders* of the library (engagement debriefs, office hours, slop audit, customer-engagement work). Optional; could clutter the close. Leave for v3.

- **Add one sentence on the two graduation thresholds.** Per [`06-project-forensics.md` §2e](06-project-forensics.md): graduation has *two* mechanisms in practice, not one. Third-reuse graduates a skill/tool back to `pantry/`; per-engagement graduation (cookbook 99) moves a customer project from `~/work/customers/<slug>/` into `domo-domosapiens/<slug>` once it's CI-green and customer-reviewed. The first compounds the library; the second compounds the deployment surface. Both are flywheel motions. Proposed sentence (after the symmetry sentence): *"Two thresholds, not one — patterns graduate on the third reuse; projects graduate on the customer-reviewed close."*

**Net addition:** ~110 words, caption rewrite, no new figure.

## New figure candidates — argued, not decided

Three figure ideas surface from the analysis. None should be added without earning its place (per `style/diagrams.md` §9 — *could the prose alone make this claim?*). My calls:

### Candidate 1 — The four engineering-bar invariants (2×2)

From [`02-engineering-bar.md` §2](02-engineering-bar.md). The 10 commitments reduce to four invariants (typed end-to-end / verified not asserted / mechanical not social / explains itself). A 2×2 in the Hollick visual register — warm cream, dark line, one accent on "mechanical not social" — would carry the bar's *structure* in a way that prose currently doesn't.

**Verdict: don't add yet.** The 2×2 is a real claim but the bar is already named in §1 prose and §8 link-out; adding a figure would split the bar's argument across two places. Instead, *strengthen the §1 sentence* on the bar (per §1 revisions above) and link to `engineering-bar.md` from §8 with one more sentence of preview. If a future reader complains "I want to see the bar," then a figure is warranted; until then prose is cheaper.

### Candidate 2 — The library's three sources (multi-input flywheel)

From [`05-internal-upskilling.md` §8](05-internal-upskilling.md). A version of FIG_07 with three inflow arrows — engagements, office hours, slop audit — converging on the graduation arc.

**Verdict: don't add.** FIG_07's clarity is its *single loop* shape. Adding three input arrows breaks that. The multi-source point can land as a §8 sidebar (in prose) without the figure cost.

### Candidate 3 — The four reference motions (Palantir / Cognition / Ramp / Modal) as a small-multiples grid

From [`04-monetization-gtm.md` §2](04-monetization-gtm.md). Each motion as a panel with "clone / invert" annotations.

**Verdict: don't add.** This is GTM-content; the explainer's audience priority places GTM third (after pedagogy and operations). The four-motion comparison is essay-shaped and belongs in the perspective doc, not the explainer.

## Audience-priority check — does the revised explainer still serve all three?

The locked-in audience priority (from `working/handoff-2026-05-12-sketches-to-knowledge.md`):

1. **Outsider** — team buy-in, GTM alignment.
2. **New FDE** — onboarding.
3. **Existing FDE** — reference.

The revisions above:

- **For the outsider**, the §1 "what an FDE actually does" paragraph + the bar-as-moat sentence + the optional economic-shape sidebar all *increase* outsider comprehension of the strategic claim. The §3 phase-0 prelude makes RevRadar's value visible without requiring the outsider to internalize Domo-primitive vocabulary first.
- **For the new FDE**, the §3 prelude reinforces that decision-advantage is the criterion (the cookbook-00 frame). The §8 symmetry sentence and office-hours mention land the *motion* — what a new FDE is about to be part of, not just the artifact.
- **For the existing FDE**, the §8 caption rewrite and the bar-as-moat sentence both reinforce design decisions they already hold. Nothing in the revisions undermines reference value.

Net: revisions improve outsider clarity, improve new-FDE motivation, and don't degrade existing-FDE reference. ✓

## Quantitative claims worth landing — what numbers does the explainer carry?

The current explainer has two: `~23 lines of harness engine` (in FIG_03) and `41 tools / 9 skills / 207 chart types`. The §1 aside has `[N]` placeholders for three more:

- "**[N]** of a typical engagement's skills are pre-existing rather than written from scratch."
- "A new FDE ships a preview by day **[N]**."
- "Cycle time from kickoff to shipped solution has moved **[N → N]** weeks since the unified scaffold landed."

These should be *measured before publication*, not guessed. Each is a load-bearing claim an outside reader will want hard. My estimate of the right work to source them:

| Placeholder | Estimated work | Confidence in being able to measure it |
|---|---|---|
| Skill-reuse percentage | Count graduated skills loaded across recent engagements vs. net-new skill authoring. 1 hour of repo archaeology. | High — the data exists in git history. |
| New-FDE first-preview day | Ask the most recent new-FDE hire (if any); failing that, a synthetic measurement on a single test engagement. | Medium — needs a real new-FDE or a deliberate measurement run. |
| Cycle-time delta | Compare a pre-scaffold engagement's calendar to a post-scaffold engagement's. 2 hours of cross-referencing. | Medium — engagement-tracking discipline may not give clean before/after data. |

Additional numbers from lever 4 that *could* land if the team is willing:
- "**[N]** engagements per FDE per year, vs. **[N]**× the equivalent at a non-library team." Pure structural claim; multiplier currently placeholder.
- "**[N]**% NRR uplift on accounts with FDE engagement vs. unaccompanied accounts." Real number; would need Domo-internal data access.

The §1 aside is correct to flag these as placeholders. The right move: keep the placeholders visible (the explainer is honest about what it knows vs. what it estimates), and add a `notes/quant-claims.md` in the explainer's working folder that tracks the source for each number as they fill in.

## Naming pass

The repo and the explainer are aligned on **Pantry** as of v2 (the prior `axiom`/`fde` names are out). No additional rename pass needed. The naming pass in the prior handoff doc is *done*.

## Order of execution — what to do first

A suggested ordering for the next explainer-revision session, optimized for low-risk first / high-leverage second:

1. **§1 — add the "what an FDE actually does" paragraph.** ~30 minutes. Lowest risk.
2. **§1 — add the bar-as-moat sentence.** ~10 minutes.
3. **§1 — fill the first §1 aside placeholder with the RevRadar 40% NL ACV lift number.** ~10 minutes. Forensic-grounded. Highest single-claim leverage in the revision pass.
4. **§3 — add the phase-0 prelude paragraph.** ~30 minutes.
5. **§3 — add the RevRadar → RevRadar-Expand rebuild sidebar.** ~20 minutes. Forensic-grounded.
6. **§8 — rewrite the FIG_07 caption.** ~10 minutes.
7. **§8 — add the internal↔customer symmetry sentence.** ~10 minutes.
8. **§8 — add the office-hours-as-loader sentence.** ~10 minutes.
9. **§8 — add the two-thresholds sentence (third-reuse + per-engagement).** ~10 minutes. Forensic-grounded.
10. **Measure the remaining §1 aside placeholders** — 3–4 hours, separable from the explainer edit. (First one is filled in step 3.)
11. **Hold for v3:** the economic-shape sidebar (lever 4), the bar 2×2 figure, the multi-input flywheel figure. All require Jake / Domo leadership input.

Total prose-only revision: ~2.5 hours of work. Plus the measurement pass for the remaining placeholders.

## What to *not* do

Three temptations to resist:

1. **Don't add a fifth or sixth figure.** The explainer already has seven figures; the visual register is *dense*. Adding more dilutes the load-bearing ones.
2. **Don't expand into GTM-explainer territory.** Lever 4's analysis belongs in this perspective doc, not in the public-facing explainer. The explainer's outsider audience reads the strategic frame; they don't need a four-motion comparison to be persuaded.
3. **Don't blur the audience.** The explainer is for outsiders first, new FDEs second, existing FDEs third. The revisions above hold that order. If any revision starts feeling like internal-team housekeeping, cut it.

## The single-sentence test for the revised explainer

> *An outsider reads the explainer, closes the tab, and can articulate (a) what the FDE team manufactures, (b) why the library is the moat, (c) how a single engagement makes the next one cheaper, and (d) what makes the engineering bar load-bearing for all three.*

If yes, the explainer has worked. If no, sharpen further. Do not lengthen — lengthening dilutes.

## The operating plan — what the project forensics surfaces that does NOT belong in the explainer

The explainer is the *artifact*. The project-forensics essay surfaces an *operating plan* — work the team should do over the next 90 days to make the explainer's claims keep being true. These should not land in the explainer; they should land in the team's internal tracker. Listed here so the next explainer-revision session does not accidentally try to advertise them. From [`06-project-forensics.md` §5](06-project-forensics.md), priority-ordered:

1. **Toolshed migration to the unified Vite scaffold.** Unblocks "fork from Toolshed" as the canonical agentic-engagement starting point. Eliminates the current ambiguity where new agentic customer engagements face the question "do I fork Toolshed (vanilla TS) or rebuild inside a React app (Vite)?" Already in flight per `~/work/weekly.md:67`.
2. **Resolve the `create-card-tool.ts` triplication.** Either ship a `@pantry/tools` package, or enforce byte-identical mirrors between `internal/toolshed/src/tools/` and `pantry/tools/` via a CI gate. `tools/_standard.md:277` already flags this as deferred work — promote from deferred to scheduled.
3. **Add a cookbook-01 preflight step.** Before any new engagement writes a tool, grep the engagement-shape against `pantry/tools/` and print candidates to copy. Mechanical enforcement of the "copy on day 1" rule.
4. **Legacy-stack migrations.** RevRadar → Vite scaffold, Inbound Radar → Vite scaffold, RevRadar Demo → Vite scaffold. Each is one engagement of opportunistic work; none is urgent in isolation; together they close the legacy tail the engineering bar has not yet reached.
5. **Update the engineering-bar slop audit.** The audit at `engineering-bar.md:26–40` is dated 2026-04-26. Re-run quarterly. Track the 654/432/313-line functions, the empty-catch counts, the `as any` density. The audit's existence is what makes the bar *measurable*.

These are the operating-team's work, not the explainer's content. They appear here as a single list so the synthesis brief is complete and the next session can reference them without re-deriving them. Tracked separately in workspace `weekly.md`.

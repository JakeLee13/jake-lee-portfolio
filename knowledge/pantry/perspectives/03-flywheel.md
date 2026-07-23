# The flywheel — internal projects, customer engagements, and the graduation rule that ties them

> **The thesis.** The Pantry's flywheel is a *single mechanism* — copy on day 1, graduate on the third reuse — that runs in both directions: customer engagement → graduated to internal library, and internal product → repackaged to customer. The symmetry is the moat. Palantir's pattern-extraction motion is the closest large-company analog; the difference is that we run at *FDE-team scale*, which changes what we can copy and what we must invent.

## 1 · What the flywheel actually is, mechanically

The flywheel close in the explainer's §8 names four nodes — **engage → ship → extract → graduate → engage** — with the terracotta arc as the graduation return. That figure is correct, but it under-sells the rule that makes the flywheel *real*:

> **Copy on day 1. Graduate on the third reuse.** (CLAUDE.md:65, skills/_standard.md:40)

This is the single most important sentence in the repo. Unpack it:

- **Copy on day 1.** When a new engagement starts, the project repo *copies* from `pantry/skills/` and `pantry/tools/` into its own `src/skills/` and `src/tools/`. It is not a build-time dependency, not a git submodule, not an `npm` package. It is a *physical copy*. The project can drift; the project must drift, because customer-specific tweaks are part of why the engagement is custom in the first place.
- **Graduate on the third reuse.** When the same skill (or tool, or pattern) shows up across three different engagements with non-trivial overlap, *that's* the signal that the abstraction is real. Graduate it back to `pantry/`, with a commit message naming the three source projects. Anything below the third reuse is *speculation about future use*; anything above it is *evidence of structural reuse*.

The number is chosen for a reason. **One reuse is happenstance, two is a pattern, three is structure.** At FDE-team scale, this is the bar at which premature abstraction stops being the dominant failure mode and unprincipled sprawl starts. Below three reuses, the library bloats with one-off shapes nobody else needs. Above three, the library tightens.

The mathematical intuition: at three engagements, the cost of *not* graduating starts to dominate. The next engagement either re-copies-with-tweaks (cost: ~1 day of forensics per skill) or builds from scratch (cost: ~3 days). Graduating the canonical version once is roughly half a day. Three engagements × 1 day of forensics = the break-even point.

## 2 · Why the rule must be *one number*, not a process

A common alternative pattern — "we'll evaluate each candidate for graduation at the next team retro" — fails for two reasons:

1. **Retros are social.** Graduation decisions become political: "your project's pattern is mature, mine isn't yet." The right pattern can get pocket-vetoed by whoever has authority. Numbers don't have authority; they just count.
2. **Retros are intermittent.** Patterns that were obvious during the engagement get forgotten by retro time. The FDE who built the pattern is now on the next engagement and has lost the context to argue for it.

The third-reuse rule fixes both. It is *mechanical* — the system catches the pattern, not a person. It is *continuous* — graduation happens whenever the threshold is crossed, not on a retro cadence. And it is *legible* — anyone can audit "has this skill been used in three engagements?" without making a judgment call.

This is the same posture as the engineering bar (`02-engineering-bar.md` §2): **gates are mechanical, not social.** Same principle, different surface.

## 3 · Both directions — symmetric, and that symmetry is the moat

Most "platform" companies have a one-way flywheel: build internally → ship to customers. The Pantry flywheel is *symmetric*:

| Direction | What flows | What it enables |
|---|---|---|
| **Internal → customer.** | Successful internal product becomes a deployable solution shape. RevRadar's five-primitive assembly repackages by swapping dataset IDs and connectors (`README:87`). | Faster first-customer deployments of a new solution category. The work has already been de-risked. |
| **Customer → internal.** | A pattern invented for a customer engagement (a tool, a skill, a CE function, a notebook cadence) graduates back to `pantry/`, used by the next customer *and* the next internal product. | Internal products get *cheaper to build* over time. The next RevRadar-shaped internal product reuses everything the first one's adaptation surfaced. |

The diagonal — *internal product becomes a customer engagement's foundation, and a customer's adaptation comes back to improve the internal product* — is the *compound* version. RevRadar in production at a customer instance feeds back into RevRadar internal because the customer's data shape stress-tests the assumptions internal data couldn't.

The competitive moat: a one-direction flywheel improves *the product* faster than competitors who don't have it. A two-direction flywheel improves *the product, the library, and the next customer's deployment* faster than competitors with a one-direction flywheel. This is the structural reason a Pantry-shaped FDE team should out-execute a same-size FDE team without one.

## 4 · What other companies do — and what we should copy vs. invert

Four reference patterns. Each is a useful comparison; none is the answer.

### 4a · Palantir — the canonical FDE motion

The closest analog. Pragmatic Engineer's analysis, a16z's *Palantirization of Everything*, and MindStudio's writeup converge on the same shape:

- **FDEs are not consultants.** They write production code that goes live inside customer environments. They stay until it works.
- **Pattern extraction is the explicit goal.** *"FDEs are not tasked with delivering bespoke solutions indefinitely. Their real job is to identify patterns: abstractions that appear repeatedly across deployments and can be generalized into core platform capabilities."* (MindStudio, 2026)
- **The bespoke code becomes standardized infrastructure.** *"What begins as bespoke code becomes standardized infrastructure."*
- **Services revenue funds product adoption.** Services are *not* the primary revenue stream; they are the on-ramp for software subscription.

What to copy: the *explicit naming* of pattern extraction as a goal. The Pantry repo names it via the graduation rule, but the team-level discipline — *every engagement is mining for what abstracts* — should be as legible as the engineering bar.

What to invert: Palantir runs at *Goldman-Sachs scale* — a three-month bootcamp, deep on-site embedding, the customer can absorb a team. At Domo-FDE scale, engagements are weeks not quarters, and the customer absorbs *one or two* FDEs, not a team. The implication: **we cannot afford to discover patterns slowly.** The library has to do more upfront work because the engagement budget is smaller.

### 4b · Cognition × Infosys — hybrid pods

The closest 2026-recent analog. Cognition's Devin × Infosys partnership (cognition.ai/blog/infosys-cognition) is interesting because it makes the *hybrid* model explicit: human engineers + autonomous agents working as a single pod. Three deployment approaches:

1. Internal productivity (Devin inside the consulting firm).
2. Services delivery with hybrid pods (Devin alongside human engineers at the client).
3. Managed service provider capabilities (Devin-driven offerings).

What to copy: the hybrid framing. A Pantry-shaped FDE engagement is *already* a hybrid pod — a human FDE plus an agent (Toolshed-shaped harness) running on the same skills/tools library. Explicitly naming it as a "hybrid pod" makes the value proposition legible to customers who have seen the Cognition/Infosys announcement. They know what a hybrid pod means. We just have to claim the framing.

What to invert: Cognition/Infosys is an alliance between a tool company and a 300k-person SI. Domo FDEs are *neither* — we are an internal team at a SaaS company. The implication: **our hybrid pod is sold differently.** Not as "Domo provides the agent; the SI provides the humans," but as "Domo provides both, fully integrated, with the agent and the human sharing the same skills library."

### 4c · Ramp — FDE + SI partners + dedicated CSM

Ramp's enterprise-rollout language (ramp.com/enterprise) is a useful frame: *"forward-deployed engineers and SI partners ensure Ramp integrates cleanly with existing processes and tech stack."* FDEs at Ramp are *integration-focused*, not platform-focused. The pattern:

- Ramp experts lead implementation end-to-end (mapping workflows, configuring controls, training).
- FDE + SI partner do the technical integration.
- Dedicated CSM + 24/7 support carries the relationship after go-live.

What to copy: the *post-go-live* layer. Ramp's flywheel includes structured ongoing engagement, not just "ship and leave." A Pantry-shaped engagement that ends at the publish-day boundary leaves value on the table — and leaves the customer to maintain the solution they don't yet fully understand. A short post-go-live cadence (a single 30-minute weekly for 4–6 weeks) costs the FDE almost nothing and dramatically increases the probability of adoption-metric success.

What to invert: Ramp's customer is the office of the CFO. The customer is sophisticated about spend management; they know what they want. Domo FDEs often work with customers who *don't yet know* what their decision-advantage metric is (per `01-internalize-the-problem.md` §4). The implication: **the post-go-live cadence is not "are you still using it"; it's "let's confirm the decision metric moved."** That conversation is the one that retains the account.

### 4d · Modal Labs — managed execution platform

Modal is the *anti-pattern* worth naming for completeness. Modal sells a serverless GPU runtime; customers self-serve onto it; FDE-style services are minimal. The flywheel is "more customers run on the platform → more aggregate compute → lower unit costs → more customers." It is a product flywheel without a services component.

What to copy: the *self-serve* aspiration for the library. As `pantry/skills/` matures, more of it could be consumable directly by customer-side engineers (or by their own Claude Code instances pointing at our skills marketplace plugin). The skill-as-library pattern is already half of this; the question is whether to ship the *library itself* as a public artifact eventually.

What to invert: Modal's customer is a sophisticated ML engineer who can read GPU docs. Domo's enterprise customer is *not* that customer — they have data analysts and BI teams, not ML platform engineers. A purely self-serve play at Domo's customer base fails at the activation step. We need the FDE in the loop *at least* through the first engagement; self-serve is a year-3 possibility, not a year-1 strategy.

## 5 · Where the flywheel actually fails — failure modes worth naming

Three failure modes worth tracking. Each one is a place where the third-reuse rule is necessary but not sufficient.

### 5a · The "almost-graduates"

A skill or tool that is *almost* identical across three engagements but differs in one parameter or one branch. The graduation question: do we graduate the *intersection* (the common subset, leaving the differences as engagement-specific patches) or the *union* (the superset with configuration knobs)?

**The repo's answer is the intersection.** `skills/_standard.md:40` is explicit: *"Edit a skill here, then graduate the change into the consumer's `src/skills/` on a deliberate pass."* The skill describes the *domain*; the loader handles delivery; the engagement carries the customer-specific deltas in its own copy. Configuration knobs in skills are an anti-pattern because they explode the test surface (every knob combination becomes its own behavior).

This requires discipline: when graduating, *delete* the customer-specific branches as part of the lift. If you can't bring yourself to delete them, the abstraction is not yet mature; come back at engagement four or five.

### 5b · The "graduated too early"

A pattern that *appeared* to recur but actually didn't — the second instance was different enough that forcing the abstraction broke both. This is the dominant failure mode of premature abstraction.

The third-reuse rule is the defense, but it isn't bulletproof. The reinforcement: graduate with a *deletable* commit. If at the next engagement the pattern doesn't fit, the graduation is reverted — and the artifact that gets removed is the one in `pantry/`, not the engagement's copy. Engagement copies are sacred; library entries are *evidence*.

### 5c · The "stays in customer-land forever"

A pattern that obviously should be graduated but the FDE who built it is on three new engagements and never gets back to lift it. This is the *most common* failure mode at small-team scale, because nobody is full-time on library maintenance.

The mitigation: **the graduation step is part of cookbook 99**, not a side project. `cookbooks/99-graduate-to-private-repo.md` is the project-graduation step; it should include a checklist *of skills/tools/patterns from this engagement that have crossed the third-reuse threshold and need to be lifted back into `pantry/`*. The cookbook turns library maintenance from "someone should do this" into a step every FDE runs at the close of every engagement.

## 6 · The economics of premature graduation at our scale

A sub-thesis worth naming: **at FDE-team scale, the cost of premature abstraction is much higher than the cost of duplication.** This is the opposite of the conventional wisdom at large-team scale.

At Google or Stripe scale, duplication is expensive because there are 100 engineers who all need to internalize the duplicated thing. At FDE-team scale, there are ~5 engineers who can all hold the codebase in their heads. A second copy of `create-card-tool.ts` is cheap because everyone knows both copies exist; an over-abstracted `create-card-tool-v2.ts` with configuration knobs is expensive because nobody can hold the full behavior space.

The engineering bar's non-goal — *"We extract a shared library only when the same code appears in 3+ places. Two copies stay copies."* (`engineering-bar.md:331`) — is the codification. The graduation rule is the operationalization.

## 7 · What the explainer should carry through

Two adjustments land in [`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md):

1. **The current §8 flywheel figure (FIG_07) is good.** It already shows the four-step cycle with the graduation arc as terracotta. The improvement is in the *caption* — name the rule *"copy on day 1, graduate on the 3rd reuse"* explicitly under the figure. Right now the rule is in §1 prose and never lands under the diagram. The diagram is where it should anchor.
2. **§8 should add one sentence on the symmetry.** The current §8 frames flywheel as a forward loop (engagement → ship → extract → graduate). The *symmetry* — internal products feed the same library that customer engagements feed — is the part that makes the bet distinctive. A one-sentence addition: *"The same library serves internal products and customer engagements; that symmetry is what compounds."*

Neither is structural; both are sharpening of what's already there.

## 8 · Where the flywheel has and hasn't closed — evidence from the live workspace

[`06-project-forensics.md` §2b–§2e](06-project-forensics.md) maps the levers in this essay onto the 14 real engagements. Three observations worth carrying back to this essay:

1. **The flywheel *does* close on the internal side.** RevRadar (CRA + MUI + Redux) → drift in production for 6 months → *rebuilt from scratch* in April 2026 as RevRadar Expand on the unified Vite scaffold, same notebook pipeline, replaced app layer entirely. The rebuild's archive lives at `~/Documents/Projects/.archive/RevRadarExpand-vanilla/`. This is the third-reuse rule firing *between major versions of the same product* — not just between projects.
2. **The flywheel *does* close on the harness side.** Toolshed graduated to `domo-domosapiens/toolshed`; the Feld customer engagement forks it with only a domain prompt + dataset schema difference. The harness, executor, tool-use loop are unchanged. Without Toolshed graduated, Feld is a 3-month engagement; with it graduated, Feld is a 4-week engagement.
3. **The flywheel *has not yet* closed on the customer-tool side.** `create-card-tool.ts` exists in three divergent forms (Toolshed canonical 660L, GoCanvas 319L with extracted helpers, OPTradeChat 397L fully inlined). The team graduates *knowledge* (the `card-creation` skill) faster than it graduates *code* — a structural failure mode worth naming as the load-bearing operational gap for the next 90 days.

The fix, from `06-project-forensics.md` §5, is concrete and prioritized: (a) Toolshed migration to the unified scaffold (in flight), (b) `@pantry/tools` package or byte-identical-mirror CI gate, (c) a cookbook-01 preflight that greps the engagement against `pantry/tools/` before any new tool is authored, (d) opportunistic legacy-stack migrations.

A second symmetry observation: **graduation has two thresholds**, not one. The *third-reuse* rule moves a skill/tool/pattern into `pantry/`. The *per-engagement-graduation* rule (cookbook 99) moves a customer project from `~/work/customers/<slug>/` into `domo-domosapiens/<slug>` private. The first compounds the library; the second compounds the deployment surface. Both are flywheel motions; the explainer's §8 names the first; the operating discipline includes both.

## 9 · The unspoken question — when does the library stop growing?

A flywheel that grows monotonically eventually drowns in itself. The library's tightness is the load-bearing property. The repo currently has 9 skills and 41 tools; if those grew to 30 skills and 200 tools, the catalog itself becomes the bottleneck (system prompt size, model selection accuracy, FDE comprehension).

The hint at the answer: **the third-reuse rule pulls graduations *up*; there should be a parallel rule that pushes underused artifacts *down*.** A "demotion" rule — *if a skill or tool is not used in any engagement for N quarters, it moves to `references/` or gets archived* — is the symmetric companion. This is implied in `skills/_standard.md:171` (the "Demote" outcome of the audit), but it's not codified as a recurring discipline.

Year-2 worth tracking: the library's *churn* (graduations + demotions per quarter) is a better health metric than the library's *size*. A healthy library is one whose size is roughly constant but whose contents are rotating. That is the steady state the flywheel should converge on.

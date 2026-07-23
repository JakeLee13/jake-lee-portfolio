# Internalizing the problem — the FDE as Karp's restaurant server

> **The thesis.** An FDE engagement does not start with code. It starts with the customer's decision, the operations that decision sits inside, and the *gap* between what the customer asks for and what would actually move the business. The FDE's job is to be the server at Karp's French restaurant — close enough to the kitchen to override the order when needed, accountable for the customer's satisfaction at the end of the meal. The repo enforces that posture; this essay is the *why* underneath it.

## 1 · What customers ask for vs. what they actually need

Two failure modes bracket every FDE engagement:

- **Order-taker mode.** The customer says "we want a chat UI on our Salesforce data." The FDE ships exactly that. Demo dazzles, then dies the first time the data shape shifts. Pantry's README calls this out by name: *"vibecode a chat UI directly on raw Salesforce data, hand-roll every query inside the app, hope the LLM surfaces something useful. Ships in a week, dies the first time the data shape shifts"* (README:85). This is the wrong-genre mistake — a UI built on top of the customer's mental model of their problem, not on top of the actual decision they need to make.
- **Cook-in-the-back mode.** The FDE designs the "right" assembly, ships it, and the customer never adopts it because nobody asked for it. Solution-as-art, not solution-as-decision-advantage.

The repo's framing — *deliver a solution, not an app* (README:3, CLAUDE.md:7) — is the corrective. A solution is the right combination of platform primitives wired into a loop that creates **decision advantage** for the customer. Decision advantage is the criterion; everything else is implementation detail.

> Karp's restaurant analogy is the operating posture: *the server is part of the kitchen, and sometimes the right move is to say "trust me, you want this, not that."* That only works if the server (a) knows the kitchen well enough to be right, and (b) is accountable for the customer's experience at the end of the meal. The Pantry is the kitchen; the FDE is the server; the engagement is the meal. Get either side of that wrong and the analogy breaks.

## 2 · The motion that makes this repeatable

The repo encodes problem-internalization into the *order of operations* of every engagement, not into a checklist. Two artifacts carry the weight:

**Cookbook 00 — `explore-the-problem.md`** is *deliberately* the first cookbook, before `01 bootstrap-the-scaffold`. The README is explicit: *"Don't run `copier copy` first. Start with [cookbook 00 — Explore the problem]. … Start with the **solution question** — what combination of platform primitives will deliver the decision advantage the customer needs?"* (README:218–230). If a new FDE runs `copier copy` before reading 00, they are *building the wrong thing fast*. The cookbook flow encodes order; the engineering bar encodes quality. Both are non-negotiable.

**Cookbook 02 — `pull-instance-context.md`** is the second pillar. Before any solution shape is committed, the FDE surveys the customer's actual Domo instance — what datasets exist, what dataflows already run, which cards/pages people use, where the gaps are. *Context is the prerequisite for being able to override the customer's order.* You cannot tell the customer "no, you want this, not that" if you do not yet know what's in their kitchen.

The shape that holds these two cookbooks together: **the customer's decision lives in their instance, not in their RFP.** The RFP is a customer's best guess at what would help; the instance is a record of how they actually operate. Reading the instance is more informative than reading the RFP every time.

## 3 · What "sticky" actually looks like, mechanically

A solution that gets embedded into customer operations has four observable properties. Each one shows up in the RevRadar shape from the README (README:71–87), and each is a direct consequence of *solution, not app*:

| Property | Where it shows up in RevRadar | Why it makes the work sticky |
|---|---|---|
| **Multi-layer, not single-layer.** | Five primitives: connectors + datasets, notebooks on Automation, React app, AppDB, Code Engine. | Removing the app doesn't remove the value — the notebooks keep running on schedule. The cost of ripping out the FDE's work is the cost of ripping out *five integrations*, not one. |
| **A loop back from user to data, not just data to user.** | Rep corrections in AppDB → CE write-back to Salesforce → connector pulls back into the synthesis → next week's reasoning improves. | The system gets *better with use*. A static dashboard plateaus on day 30; a looped system compounds. |
| **Cadence is part of the design, not an afterthought.** | LLM where judgment is needed (daily / weekly), deterministic where rules are clear (hourly), vector for retrieval. | Different cadences become different runtime dependencies. The customer's calendar starts depending on the FDE's notebooks. |
| **Each layer doing what it's good at.** | Domo connectors for ingestion (Domo's actual strength), Python for reasoning (not React), AppDB for state, CE for write-back. | Replacing any layer requires re-deciding the *role* of that layer. The architecture is path-dependent in a way that locks in. |

The opposite — the demo-bait shape — is single-layer, one-way, single-cadence, single-tool. Ships in a week, dies the first time the customer's data team renames a column.

The stickiness is *load-bearing for monetization* (see [`04-monetization-gtm.md`](04-monetization-gtm.md) on Palantir's "switching cost is rebuilding the whole system"). It is also load-bearing for the **flywheel** — repeatable patterns only emerge if the same multi-layer shape has shown up enough times to abstract from (see [`03-flywheel.md`](03-flywheel.md)).

## 4 · Measurable outcomes — what to commit to before the engagement starts

The single biggest failure mode of a customer engagement is **outcome ambiguity**. The customer believes success looks like "we have the app live." The FDE believes success looks like "the right primitives are wired together." Neither is a measurable claim. Both leave the engagement open-ended, which is how 6-week projects become 6-month projects with no clear exit.

A useful definition of "measurable outcome" for a Domo-FDE engagement has three layers, each more rigorous than the last:

1. **Activity metric.** The thing is *running*. The app loads in the customer's instance. Notebooks are on Automation. CE functions return 200s. This is the floor; without it nothing else matters. It is also the *easiest to fake* — a demo is enough to satisfy this layer.
2. **Adoption metric.** Real users are reaching for the thing on their own. Reps log in voluntarily; AppDB shows corrections being made; dataflows are being scheduled; Code Engine calls show traffic from real users, not synthetic test runs. This is the layer most customers and most FDEs forget to track.
3. **Decision-advantage metric.** The thing changes a *measurable* business outcome the customer already cares about — pipeline velocity, churn rate, time-to-close, NRR. This is the metric a customer's CFO can connect to ROI. It is also the metric most engagements never commit to *before* starting, because committing is scary.

The Pantry-shaped engagement should aim to commit to all three before kickoff, in writing, in `engagement-brief.md` (a file the cookbook flow should produce in phase 00). The brief is not just for the customer; it is the *contract the FDE will be measured against*. Without it, "success" drifts to whatever was demoed last.

A note on layer 3: the customer often does not know what their decision-advantage metric *is*. The FDE's job, Karp-server-style, is to help them name it. *"You said 'better visibility' — what does that look like? Is it that the next pipeline review meeting takes 30 minutes instead of 90? Is it that the VP can answer 'who's at risk this week' in 60 seconds? Pick one. We'll measure that one."* This is the conversation cookbook 00 should produce.

## 5 · The internal-product corollary

The same posture applies to internal products. RevRadar is "the canonical example" precisely because the team had to be its own customer first — surfacing what reps actually decide, not what reps say they want, before the assembly shape became obvious. Internal projects are not "easier"; they are *the dress rehearsal* for the customer motion. If the team can't internalize an internal product's problem, the same team will not internalize a customer's problem either — they will just have a fresh excuse for why the customer's specs are wrong.

The flywheel cuts in here: internal projects that *successfully* hit the decision-advantage metric become candidates for repackaging (see [`03-flywheel.md`](03-flywheel.md)). Internal projects that only hit activity metrics are not candidates — they're prototypes the next engagement should not pay for.

## 6 · The Feld system-prompt — what problem-internalization looks like in code

[`06-project-forensics.md` §3a](06-project-forensics.md) names this in detail: the Feld customer engagement's 33K-char system-prompt at `~/work/customers/feld-ecommerce-chat/feld-orders-app/src/lib/system-prompt.ts` is the *literal artifact* of problem-internalization. It encodes the customer's dataset schema, beast-mode formulas, store-code mapping across three Shopify stores, deduplication rules for line-item-level data, query recipes, and dashboard context.

The customer did not ask for this. They asked for *"a chat interface on our e-commerce data."* The FDE-team's deliverable was a system that *knows* what *Monster Jam vs. Supercross vs. Ringling Bros* means in three different code systems and *knows* how to deduplicate line-item rows into order-level views — knowledge the customer would not have thought to put in their RFP.

This is the Karp-restaurant analogy made physical. The system-prompt is the server's *"trust me, you want this, not that"* compiled into a markdown document the model reads on every turn. For the next engagement, the cookbook-00 conversation should produce the *shape* of the system-prompt — *"what's the engagement-specific domain layer that makes the agent useful?"* — before any code is written.

## 7 · What this means for the explainer

The current explainer (`pantry-explainer/index.html`) hints at problem-internalization in §3 (the RevRadar walkthrough) and §8 (the flywheel close), but **does not name it as a discipline**. The pitch in §1 leads with the manufacturing-machine framing — which is the *output* — without grounding it in the *input*: "the FDE earns the right to manufacture by internalizing the problem first."

Two concrete revisions land in the synthesis brief ([`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md)):

1. **§1 (the pitch) gains a one-paragraph "what an FDE actually does" frame** before jumping to the library. The Karp-restaurant analogy is implicit in *"deliver a solution, not an app"* but never lands as an analogy a reader can carry. Naming it makes the rest of the explainer feel less like "we have a great repo" and more like "we have a discipline; the repo is its byproduct."
2. **§3 (RevRadar) gets a phase-0 prelude** showing the *decision* RevRadar was built to advantage — "what changed, what matters, what to do next" — before the five-primitive assembly. The current §3 jumps straight to the assembly; a reader who hasn't already internalized the decision-advantage frame can't follow why each primitive earns its place.

Neither revision is big — together it's ~150 words of new prose, no new figures. The cost of leaving them out is high though: the explainer becomes a *library tour* instead of an *operating manual*, and the manufacturing-machine pitch lands flat.

## 8 · The smallest set of guarantees the FDE motion owes the customer

Drawn from this essay, the three-line version Jake could put at the top of `cookbooks/00-explore-the-problem.md` if it isn't there already:

> Before scope is signed, we agree in writing on (a) the **decision** the customer is trying to make better, (b) what *adoption* looks like by week 4 — not just "live," but *used*, and (c) the single business metric that will tell both of us we succeeded. If we cannot name those three, we are not yet ready to build.

That is the contract. Everything in Pantry exists to deliver against it without re-inventing the floor every time.

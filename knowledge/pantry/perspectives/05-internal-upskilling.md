# Internal upskilling — Friday AI office hours as a loader for the Pantry

> **The thesis.** The Friday AI office hours is not a parallel program; it is the *loader* that converts informal team learnings into graduated Pantry artifacts. The metric that tells you the office hours are working is not "people attended" — it is the *count of skills, tools, and patterns that graduated into `pantry/` because someone surfaced them in office hours first*. The motion has to be load-bearing for the same flywheel everything else feeds.

## 1 · The frame — office hours as the on-ramp, not a teaching moment

The default failure mode for an internal AI-uplift program: it becomes *training*. Someone schedules a Friday hour, presents slides about prompt engineering, takes questions, everyone goes home. The program runs for a quarter, attendance drops, the program quietly ends. The team has learned to *hold opinions about AI*, not to *ship with AI*.

The corrective is to frame office hours as **the entry point to the library**, not as the curriculum. Two structural changes:

1. **Office hours are problem-driven, not topic-driven.** People bring real work — a Salesforce data export they're stuck on, a Magic ETL dataflow that's failing, a Domo app they want to add an agent surface to. The hour is spent *solving the problem in front of everyone*, with the relevant Pantry skill or tool loaded live. Nobody learns "prompt engineering"; everyone watches a real problem get solved with the actual library.
2. **Every office hour ends with a graduation candidate.** A skill that worked, a tool that surfaced a gap, a pattern that recurred. The week between office hours is when someone (anyone) drafts the graduation: a `references/` addition, a new skill candidate, a tool description rewrite. Next Friday, the graduation is the first item.

That second structural change is the one that closes the loop with [`03-flywheel.md`](03-flywheel.md). The office hours becomes a *first-class source* for the graduation rule — alongside customer engagements and internal projects. Patterns that would never have crossed the third-reuse threshold during engagement work *can* cross it via office hours, because office hours expose patterns the engagement-bound FDE didn't see.

## 2 · What "AI-pilled" actually means at the team level

The phrase "AI-pilled" gets used loosely. A useful operational definition has three layers, each more rigorous than the last:

1. **Reflex layer.** When confronted with a task that has a known agent-supported solution, the person reaches for the agent *first*, not as a fallback. They open Claude Code before they open a blank editor. They check whether a skill exists before they re-derive the approach from scratch. They install the `domo` plugin instead of writing curl commands by hand.
2. **Authoring layer.** When the person hits a gap — a tool that doesn't quite fit, a skill that's missing a decision they need — they *contribute back*. They don't just route around the gap; they file an issue, draft a skill, propose a tool. They are inside the library, not outside it.
3. **Architecting layer.** When scoping a new piece of work, the person thinks in terms of "what's the right combination of skills, tools, and primitives?" — not in terms of "what code do I write?" The library shapes the problem decomposition.

A team that has fully internalized the motion is *all three layers deep*. Most teams stop at layer 1 — "I use ChatGPT to write code now" — and never get to 2 or 3. The Friday office hours, framed as in §1, is what gets the team from 1 to 2. Getting from 2 to 3 takes longer and is harder to schedule.

## 3 · Two audiences — the FDE team vs. the broader Domo org

The user explicitly named both. They are *different motions* and conflating them is a mistake.

### 3a · The FDE team specifically (the inner ring)

This is the team that owns the Pantry. The bar for them is higher: layer 2 (authoring) is the minimum; layer 3 (architecting) is the aspiration. Office hours for the FDE team look like:

- **Peer review of skills in flight.** Someone shows the skill they're drafting, the table walks through the §4 graduation gate (`skills/_standard.md:96`), the team decides what's still missing.
- **Tool description workshopping.** A read-aloud of the four-part description structure (`tools/_standard.md:74–93`) on a real tool. This is the same exercise Anthropic publishes about, applied to our specific surface.
- **Engagement debriefs that turn into library entries.** Someone closes an engagement; the office hour after is a structured walkthrough of what should graduate.

The FDE team's office hours should be measured on **library throughput**: skills/tools graduated per quarter that were sourced from office hours. Not attendance, not satisfaction. The artifact count.

### 3b · The broader Domo org (the outer ring)

This is everyone else. Engineers, PMs, designers, support, sales engineers, customer-facing analysts. The bar for them is lower: layer 1 (reflex) is the win. Office hours for the broader org look like:

- **"Here's what the FDE team ships, and how you can use it."** A demo of a recent engagement, with a focus on the customer-decision-advantage outcome (per [`01-internalize-the-problem.md`](01-internalize-the-problem.md)), not the code.
- **"Here's the `domo` plugin; here's how to install it in your Claude Code."** The hosted MCP plane (the third plane in the explainer's §6) is the entry point for non-FDE staff. The fact that it's installable in 30 seconds is part of why it's the right entry point.
- **"Here's a problem from $YOUR_TEAM; let's walk through how we'd scope a solution."** Sales engineers and PMs especially benefit from watching the cookbook-00 conversation (decision → adoption → metric) play out on their own examples.

The broader-org office hours should be measured on **plugin-adoption metrics** (how many people have the `domo` plugin installed and active) and on *the inbound rate of well-scoped problems from non-FDE teams*. The second metric is the leading indicator of layer-1 adoption.

These two motions are different enough that they probably want different *cadences*. The FDE-team office hour is weekly because the team is small and the artifact-graduation rate is the thing being optimized. The broader-org office hour is probably bi-weekly or monthly because the audience is larger, the cadence is slower, and the content is more accessible.

## 4 · The artifact economy — what every office hour should produce

The discipline that makes office hours load-bearing instead of decorative: **every hour produces a durable artifact.** This is the same posture as the engineering bar (per [`02-engineering-bar.md` §2](02-engineering-bar.md)): outputs are mechanical, not social.

A working menu of artifact types, in roughly increasing cost:

1. **A `references/` addition** to an existing skill (a known-bad-payload gotcha; an edge case; a new chart type). Smallest unit. Should be one per office hour at minimum.
2. **A tool description rewrite** that surfaced as confusing during the problem-solving. Pull request that lands the day-of.
3. **A draft skill** that emerged because the same gap showed up twice. Not graduated yet; lives in `references/` of a neighbor skill or in `internal/toolshed/agent-docs/` per `skills/_standard.md:95`.
4. **A graduated skill or tool** — only when the third-reuse threshold is crossed, but office hours *increase the rate at which the threshold is detected*.
5. **A new cookbook section or update.** If the same gap shows up in office hours across multiple engagements, the engagement order itself probably needs an update (cookbook 00–05, 99).
6. **A new doc in `docs/`.** Rarest. Only when the gap is fundamental — a thing every engagement needs to know that wasn't written down.

Tracking these *by artifact type* (not by hour) is the metric that converts office hours from "good intentions" to "load-bearing for the flywheel." A quarterly review: 12 office hours produced N references additions, M tool rewrites, K draft skills, J graduated entries, P cookbook updates. Compare to the previous quarter.

## 5 · The connection to engagements — office hours surface what engagements hide

A claim that justifies the office-hour cadence: **engagements systematically *hide* patterns that office hours systematically *reveal***.

Why engagements hide patterns: the FDE inside an engagement is deeply context-loaded on the specific customer. The pattern they're using is *one variant* of a pattern that recurs across customers, but they cannot see the recurrence because they are inside one variant. Their pattern-extraction discipline is high (per `03-flywheel.md`), but it is *anti-correlated with depth in the current engagement*. The deeper you are in the customer's problem, the less you see the meta-pattern.

Why office hours reveal patterns: when multiple FDEs (or the FDE plus engineers from adjacent teams) are watching a problem get solved together, the *meta-observation* is the cheapest thing to spot. "Wait, that's the third time we've done that this month" is a sentence that only gets said in a room with multiple people who have done the third thing. It does not get said in the engagement, because the engagement contains only the one instance.

This is the *structural* reason office hours produce graduated artifacts at a higher rate than engagements alone do. It is also the *structural* reason office hours have to involve multiple FDEs together — a one-on-one mentoring session does not produce the same meta-observation density.

## 6 · The risk — office hours become a status meeting

The most common failure mode: office hours drift from problem-solving to status updates. Everyone reports what they shipped that week, the hour passes, nothing graduates.

Two defenses:

1. **The agenda is the queue of problems, not the queue of attendees.** Whoever has a problem to solve gets the time. If no one has a problem, the hour is cancelled. (Cancellation is *fine*; it is the right signal that the team is heads-down on real work and doesn't need the meta-layer this week.)
2. **The graduation candidate from last week is the first 10 minutes.** Someone owns it; they walk through what they drafted; the team accepts/rejects/iterates. If nothing graduated last week, that itself is data — *why didn't anything graduate?* — and is the first conversation of the hour.

Both defenses make the hour expensive to attend if you have nothing to contribute. That is the *correct* incentive. The hour is for moving the library forward, not for being seen.

## 7 · The broader-org motion — "AI-pilled" at company scale

The user named this as the explicit subgoal. The harder question is what *the broader Domo org* needs to internalize, given that they are not building the Pantry.

The thesis: **the broader org becomes AI-pilled when the Pantry's surface area becomes part of their existing tools**, not when they attend a training. Three concrete leverage points:

1. **The `domo` Claude Code plugin (the hosted MCP plane).** Already exists. The story is: any engineer at Domo can install the plugin in 30 seconds and start using the same hosted MCP toolkits the FDE team uses. The plugin is *the* on-ramp for layer-1 adoption across the org.
2. **The Pantry skills as a shared resource, not an FDE-only one.** Today the skills are scoped to FDE-team consumers (Toolshed + Claude Code via the FDE workspace symlinks). The architectural extension — a public-or-internal Domo skills plugin — would mean non-FDE engineers benefit from `card-creation`, `magic-etl`, `data-lineage`, etc. without having to learn what a "skill" is. They just have the plugin.
3. **The engagement debriefs go to the whole org.** A 15-minute Loom or async writeup per closed engagement, posted to a broadly-readable Slack channel. The content: the customer's decision, the solution shape, the outcome metric. Not the code. This is how the *strategic frame* of "solution, not app" spreads outside the FDE team.

The metric for broader-org adoption that I'd track: **the inbound rate of well-scoped problems from non-FDE teams.** If a PM messages the FDE team with "we want to build X," that's noise. If a PM messages with "we want to deliver the decision-advantage of X, and here's the metric that would tell us we succeeded" — that's signal. The latter is what a layer-1-adopted broader org looks like.

## 8 · The cadence question, revisited — evidence from 2026-05-12

This essay's §3a defaulted to a *weekly* FDE-team office hour. [`06-project-forensics.md` §3c](06-project-forensics.md) surfaces evidence that **the cadence should be intentional and evidence-driven, not calendar-driven**. On 2026-05-12, the team shipped *eight PRs in a single working session* on the Pantry library — unified-scaffold refactor, projects index, scaffold CI, library framing, three Dependabot fixes, skills consolidation, projects README restructuring (per `~/work/weekly.md:43–67`).

The loader works at *the rate graduation candidates accumulate*, not at a calendar interval. The right framing is closer to: *"every 2–3 weeks, a focused half-day block when 4+ graduation candidates are queued."* If the queue is shorter, defer. If it's longer, ship sooner. The discipline is that the block *exists* and *produces durable artifacts*, not that it fires on a particular day.

This matches the artifact-economy framing in §4 of this essay: 12 office hours produced N references-additions, M tool rewrites, K draft skills, J graduated entries, P cookbook updates. The unit of measurement is the artifact, not the hour. The 2026-05-12 working session is a single data point — *one* focused block produced 8 PRs of varying sizes — which is more output than a typical office-hour cadence would produce in a month.

## 9 · What the explainer should carry through

Adjustments for the synthesis brief ([`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md)):

1. **The internal-upskilling motion is currently not visible in the explainer at all.** This is intentional in the current draft (the explainer is the external-facing artifact) but worth a single sentence in §8 (the close): *"the same library, the same engineering bar, runs the team's Friday office hours — the loader that converts informal learnings into graduated entries."* Naming it grounds the manufacturing-machine claim in an actual ongoing motion, not a hypothetical.
2. **Optionally, a sidebar in §8 listing the "loaders" of the library** — engagement debriefs, office hours, the slop audit, the customer engagement itself. Each is a different *source* feeding the graduation rule. This makes the library feel *fed by multiple streams*, not just by customer work. (Optional; could be cut if it adds clutter.)

## 10 · Open questions

These are the parts the cadence has to settle as it runs:

1. **The FDE-team office-hour vs broader-org office-hour split.** Two distinct meetings or one with a structured first/second half? The single-meeting variant is easier to staff; the two-meeting variant is more focused. Worth experimenting; first answer is "two, on different days, at different cadences."
2. **The graduation-candidate ownership question.** Whoever surfaces the candidate in office hours doesn't necessarily have the bandwidth to draft it by next Friday. Who owns it between meetings? Default answer: the person who surfaced it. If that doesn't work in practice (because the surfacer is mid-engagement), the team rotates an "office-hours librarian" who owns the queue.
3. **The broader-org Slack channel for engagement debriefs.** Where does this live? Does Domo's internal Slack culture support it? Should it be a public-to-Domo Notion page instead? Implementation-level question that needs Jake or a Domo leader's input.
4. **Domo AI for the team itself.** The team builds with Domo AI; does the team also *use* Domo AI day-to-day for internal work (dashboards on engagement throughput, dataflows on library health metrics)? Dogfooding the platform is part of the AI-pilled story. If the team isn't using Domo AI for its own ops, that's a tell.

## 11 · The single-sentence test for whether the motion is working

> *In six months, when someone on the team hits a Domo problem, do they reach for the library before they reach for the editor?*

If yes, the motion has worked. If no, the office hours have become decorative and the bar (`engineering-bar.md`), the standards (`tools/_standard.md`, `skills/_standard.md`), and the graduation rule are not yet reflexive. The corrective is more office hours, with stricter discipline about producing graduation candidates, not fewer.

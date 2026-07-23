# Monetization + GTM — services that fund SaaS adoption, at FDE-team scale

> **The thesis (experimental).** The right monetization model for the Domo FDE motion is the *Palantir-shape inverted for our customer size*: services are not the primary revenue line, they are the **adoption accelerant** for Domo SaaS. The hard part is keeping services revenue *complementary* to Domo's existing motion rather than competing with it — and at Domo's account size, the engagement budget is too small to absorb Palantir's three-month bootcamp, so the **Pantry library has to do the work that Palantir's headcount does**. The library is the leverage.

> **Status: this is the lever I am least confident about.** The other four levers describe what *is* (in the repo) or what *should obviously be* (well-supported recommendations). This one describes what *might be*, conditional on choices Domo leadership has not yet made and which I do not have full visibility into. Treat every claim here as a hypothesis with a confidence rating, not a recommendation.

## 1 · The frame — services as a wedge, not a revenue line

The Palantir analysis (Pragmatic Engineer, a16z, MindStudio) converges on a single observation that we should adopt: **services revenue is a means to drive product adoption, not the primary revenue stream.** *"Unlike consulting firms, services are a means to drive product adoption, not the primary revenue stream. The reason is stickiness."* (MindStudio writeup, 2026)

The mechanics:

1. The FDE team builds a high-stickiness solution inside the customer's instance.
2. The cost of switching off Domo is no longer "a subscription fee" — it's "rebuild the operational system the FDE work was woven into."
3. The customer's renewal becomes a near-certainty; the expansion becomes the dominant growth lever.
4. Services revenue is a small line item that *exists to enable the renewal-and-expansion line item that follows*.

For Domo specifically, the SaaS contract is the line that has to grow. The FDE engagement is the *demonstration that the SaaS contract is worth growing*. If the engagement charges a margin similar to a consulting firm, it (a) prices the customer out, (b) competes with the customer's existing SIs, and (c) reframes Domo as "Domo, the consulting shop with a SaaS product attached." None of those serves the platform.

**Pricing implication:** services should price at *cost-plus*, not at margin. Confidence: medium-high. The number that matters is the *increase in customer SaaS spend after the engagement*, not the services line. If the average FDE engagement adds $100k in net-new SaaS ARR, the engagement should price at whatever covers cost — that's the right trade, even at zero gross margin on the services line.

## 2 · The four reference patterns — what to clone, what to invert

Each is a useful comparison. Each fails to be a complete answer for Domo-FDE-team scale.

### 2a · Palantir — services-as-adoption-fuel, at Goldman scale

Already laid out in [`03-flywheel.md` §4a](03-flywheel.md). The Palantir model only works because:

- **Customer size is enormous.** Goldman, Airbus, the Pentagon. Each engagement is multi-million dollars; each customer can absorb a team.
- **The product (Foundry, AIP, Apollo) is broad enough that pattern-extraction has a long runway.** Years of bespoke work distill into core platform capabilities.
- **The brand is a flywheel of its own.** Palantir-the-name is enough to open enterprise doors.

What we should clone:
- The *posture* — "services exist to drive software adoption" — fully (high confidence).
- The *pattern-extraction discipline* — every engagement is mining for abstractions (already in the repo; medium-high confidence the team executes it consistently).
- The *land-small-then-expand* contract structure — "Palantir's contracts start small. A first engagement might cover a short bootcamp and limited licenses." (MindStudio, 2026). This is exactly the shape an FDE engagement should take at our scale. (High confidence.)

What we cannot clone:
- The headcount-to-engagement ratio. We do not have Palantir-team-size FDE pods.
- The product-portfolio breadth. Domo's product surface is narrower; pattern-extraction has a shorter runway.
- The brand pull. Domo-the-FDE-team is not (yet) a category brand. The Pantry library *can be* — see §5 below.

### 2b · Cognition × Infosys — the hybrid pod, branded

Cognition+Infosys (cognition.ai/blog/infosys-cognition, 2026) is the *2026-recent* analog that has named what we are already doing without realizing it: a *hybrid pod* of a human FDE plus an agentic harness sharing the same skills/tools library. Three deployment modes (from the announcement):

1. Internal productivity.
2. Services delivery with hybrid pods.
3. Managed service provider capabilities.

What to clone:
- The *naming*. "Hybrid pod" is a phrase enterprise buyers have started to recognize. We should adopt it. The FDE motion is *literally* a hybrid pod (human FDE + Toolshed-shaped harness with `pantry/skills/` and `pantry/tools/`). Claiming the framing is free. (High confidence.)
- The *internal-productivity deployment*. The same Pantry-shaped agent that ships to customers also runs inside Domo to accelerate internal work. This is the upskilling story (see [`05-internal-upskilling.md`](05-internal-upskilling.md)). (High confidence.)

What to invert:
- Cognition is the tool vendor; Infosys is the SI delivering at scale. We are *both* in one team — Domo provides the agent, Domo provides the human FDE. That has implications: we do not have an SI partner's army to scale headcount, but we also do not have an SI partner's margin extraction. The customer pays for value, not for a chain of margins.

### 2c · Ramp — FDE + SI partners + ongoing CSM

Ramp's enterprise frame (ramp.com/enterprise) is the most operationally useful of the four. The land-and-expand mechanics:

- Ramp's experts lead implementation end-to-end.
- FDEs + SI partners do the technical integration.
- *Dedicated account management and 24/7 global support ensure customers continue to scale with confidence.*

What to clone:
- The *post-go-live structure*. As noted in [`03-flywheel.md` §4c](03-flywheel.md), a short post-go-live cadence (one 30-minute weekly for 4–6 weeks) is high-leverage for adoption metric success. Adoption is what justifies expansion. (High confidence.)
- The *customer-success owner separate from the FDE*. The FDE who built the solution is on the next engagement; the CSM owns the renewal and expansion conversation. Without that separation, expansion gets dropped because nobody is accountable. (Medium-high confidence. Depends on Domo's existing CS org structure, which I don't have full visibility into.)

What to invert:
- Ramp's customer signs up for spend management because they know they need it. Domo-FDE customers often sign up because they trust Domo broadly and want to "do something with AI" — the *specific* solution is what the FDE earns the right to define. The FDE's first job is to help the customer name what success looks like (see [`01-internalize-the-problem.md` §4](01-internalize-the-problem.md)).

### 2d · Modal Labs — the self-serve baseline

Modal (modal.com) is the *limit case* — services revenue is structurally zero; everything is the product. It's worth naming for what it tells us about *where* the FDE motion eventually goes if the library succeeds:

- More of the library becomes consumable directly by the customer's own engineers (or their own Claude Code instances pointing at a Pantry plugin).
- The FDE's role shifts from "build the thing" to "help you frame the problem; the agent and the library build the thing."
- Services line shrinks as a percentage of customer spend; SaaS line grows.

This is the *aspirational endpoint*, not the year-1 strategy. The library is not yet mature enough; the customer base is not yet AI-pilled enough. But the trajectory is the right one. (Medium confidence — this depends on how the customer base evolves and on Domo's product roadmap interactions.)

## 3 · The Domo-specific complication — staying complementary, not competing

This is the lever where I am least confident, because it depends on internal Domo dynamics I have only partial visibility into. The structural risk: an FDE team that monetizes services is *organizationally similar* to:

- Domo's own Professional Services org (if one exists in the form I imagine — partial knowledge).
- Domo's SI partner network.
- Customer-side BI consulting teams (Slalom, Accenture's data practice).

If the FDE team's services revenue grows as a competitor to any of those, two things happen: (1) internal politics, (2) the FDE team loses the partner ecosystem that helps it scale to customers it can't reach directly.

The defense:

1. **Pricing at cost-plus, not at margin** (per §1 above). This removes the competition vector with consulting firms — they cannot match a price that's not designed to make money.
2. **Scope at *seed*, not at *implementation*.** An FDE engagement is 4–8 weeks, ships a working solution that proves the SaaS purchase, and then *hands off to the customer or to a partner* for ongoing maintenance and expansion. The FDE team is not in the ongoing-services business. This keeps the team small and the partner ecosystem intact. (Confidence: medium. Depends on how the team is staffed and whether the team has agency over scope decisions.)
3. **Internal positioning: the FDE team's product is the Pantry, not the engagement.** Engagements are how the Pantry gets tested and graduated. Internally, the FDE team should be measured on *library health metrics* (graduation rate, reuse rate, skill catalog density) plus *adoption-metric success on the engagements those skills powered*. Not on services revenue. (High confidence — this is the right measurement frame regardless of org structure.)

## 4 · The smaller-customer-size implication — why the library is the leverage

Palantir's engagement budget can absorb a three-month bootcamp because each engagement is multi-million dollars. Domo's enterprise account size is meaningfully smaller — figures vary, but the average enterprise contract is in the $X00k–$X.Xm range, not the $X0m range. The implication is structural:

**Engagement budget = (account size × services-as-percentage) ≈ $50k–$300k per engagement.** At $300k, a single FDE for 6 weeks plus a partial-allocation CSM and minimal partner involvement is what the budget supports. There is no Palantir-style three-month bootcamp here.

So *every engagement has to be efficient at engaging the human FDE's time*. The Pantry library is *literally* the way that efficiency is achieved:

- Skills that the model already loads on demand mean the FDE doesn't re-write domain knowledge per engagement (the 41 tools and 9 skills exist *because* of this).
- The unified scaffold (`copier copy` + day-1 deployable) means the FDE doesn't burn week 1 on bootstrapping.
- The cookbook flow (00 → 99) means the FDE doesn't have to remember the engagement order from scratch.
- The graduation rule means the next engagement starts with everything the previous one learned, automatically.

**The library is the headcount substitute.** Palantir has 100 FDEs; we have 5 FDEs and a library. The library has to do the work that the 95 other Palantir FDEs would do. This is a *good* constraint to design under, because it forces the library to be excellent. A team that could afford to be sloppy with the library would be sloppy with the library.

This is the *quantitative claim* the explainer should carry: *"the Pantry library is what makes a 5-person FDE team execute at the throughput of a 20-person FDE team."* The number is unverified; the structural claim is solid. (Confidence: medium-high on the structure; the specific multiplier is currently a placeholder pending real measurement.)

## 5 · Year-out vision — what this could look like

If the levers in §1–§4 all land, the year-out shape is roughly:

| Dimension | Today | Year +1 (hypothesis) |
|---|---|---|
| **Engagement count.** | A handful per year. | 2× engagements with the same headcount, because the library does more work. |
| **Library size.** | 9 skills, 41 tools, 7 cookbooks, 1 scaffold. | 12–15 skills (with churn), 50–60 tools, 1 scaffold (still), 1–2 *graduated solution shapes* (RevRadar-shape, Toolshed-shape) packaged as reusable starters. |
| **Library distribution.** | Internal-only, plus the `domo@domo-product` Claude Code plugin. | A second public-or-customer-facing plugin for the Pantry skills/tools, distributed via the Claude Code marketplace; customers' own engineers install it to get the same skills the FDE team has. |
| **FDE team measurement.** | Services revenue or engagement-count. | *Library-driven adoption metrics on customer engagements*: % of engagement work done via existing library, days-to-deployment, customer adoption-metric success rate, NRR uplift on engaged accounts. |
| **Brand surface.** | Internal repo, no external visibility. | The Pantry explainer (this artifact) plus 1–2 conference-talk-shaped public artifacts that name the motion publicly — *"how the Domo FDE team manufactures solutions."* The motion becomes a credible technical artifact a customer can read before signing. |
| **Monetization.** | Services line, ambiguous. | Services line is *small, cost-plus, deliberate*. SaaS expansion on engaged accounts is the line that the FDE team's value gets attributed to. |

(Confidence: low-medium on most of these as specific predictions; medium-high on the *direction*. The exact magnitudes are placeholders.)

## 6 · Internal proof-of-concept — what the team can already credibly cite

[`06-project-forensics.md` §3b](06-project-forensics.md) surfaces a number from Jake's internal working notes (`~/work/weekly.md:24`) worth carrying back here: *"40% NL ACV lift, $3.86M held by top users"* — RevRadar's measured internal adoption impact at Domo.

This is the *strongest single asset* the monetization motion has. It reframes the Palantir-comparison structurally: Palantir's land-small-then-expand starts with *"prove the platform on the customer's data"* (per MindStudio's writeup, *"a first engagement might cover a short bootcamp and limited licenses"*). The FDE-team analog can start *one step earlier* — *"the platform already produced 40% NL ACV lift on Domo's own data; here's the same shape adapted to yours."* That is evidence the customer can verify before the engagement is even sized.

The single-line GTM implication: **every external pitch should open with the RevRadar number, not with the Pantry library.** The library is the *mechanism* that explains the throughput; the lift is the *outcome* that justifies the bet. The explainer's §1 placeholders should fill with this number first, attributed and dated (RevRadar internal usage data, 2026).

For the explainer's external audience, the line lands without needing to disclose Domo-internal pipeline detail: *"the FDE team's flagship internal product (RevRadar) produced a 40% lift in net-new-logo ACV among adopting reps; the Pantry library is the structural extension of that result to customer engagements."* Specific, measured, defensible.

## 7 · The brand surface — Pantry as a credible technical artifact

This is the part of the GTM that the explainer itself implements. The explainer at `style/sketches/pantry-explainer/index.html` is not just a documentation artifact — it is a *GTM asset*. Three audiences it serves (per the explainer's own §1):

1. **Outsiders.** Leadership, prospective customers' technical decision-makers, possibly conference audiences. Sees the manufacturing-machine framing and decides whether to take Domo's FDE motion seriously.
2. **New FDEs.** Onboarding. Sees the repo's discipline and decides whether to take it seriously.
3. **Existing FDEs.** Reference. Justifies design decisions.

For the outsider audience specifically, the explainer carries weight that no marketing-deck can carry: *the engineering bar is visible*. The tool standard (`tools/_standard.md` — 13 sections, citations to Anthropic, MCP, Stripe) is the kind of artifact that a technical buyer reads and concludes "these people know what they are doing." That is the brand surface.

The implication for GTM: **the Pantry repo, the explainer, the engineering-bar doc, and the standards should be visible to the right audiences.** Not on the public internet necessarily, but available as a shareable artifact (the single-file HTML explainer literally makes this easy) sent to a prospect's technical lead during evaluation. The hard sell is the demo; the soft sell is the engineering artifact.

(Confidence: high on the structure; the specifics of distribution are a leadership decision.)

## 8 · What the explainer should carry through

Two adjustments, both in the synthesis brief ([`00-synthesis-explainer-revisions.md`](00-synthesis-explainer-revisions.md)):

1. **A short paragraph in §1 (or as a sidebar in §8) on the *economic shape* of the motion.** The current §1 pitch is structural ("solution-manufacturing machine") but doesn't connect to economics. One sentence — *"services exist to fund SaaS adoption, not the other way around; the library is the leverage that makes a small team execute at a large team's throughput"* — lands the GTM thesis without dragging the explainer into deck-territory.
2. **A "where we go next year" close, optionally.** This is currently absent. The flywheel close in §8 ends with "engagements pay for the next engagement," which is good but inward-facing. A one-sentence outward turn — *"the year-2 ambition is the library distributed to customer-side engineers, not just to our team"* — gestures at the trajectory without committing to it. (Optional; could be cut if it dilutes the artifact's clarity.)

## 9 · Open questions

These are the parts I am explicitly uncertain about and would want Jake or Domo leadership to clarify before this lever ships into the explainer:

1. **Domo's existing Professional Services org structure.** I do not have full visibility into how it's organized, where the FDE team fits, or whether services revenue is centralized or distributed. The "stay complementary" thesis in §3 depends on this. (Need: org-chart-level clarity before proposing internal positioning.)
2. **Partner-ecosystem dynamics.** SI partners (Slalom, Accenture, regional Domo partners) are part of how Domo reaches accounts. The FDE motion has to slot *next to* them, not *instead of* them. The mechanism by which engagement scope handoffs happen is the operational question. (Need: a partner-handoff playbook, possibly co-authored with the partner team.)
3. **The actual engagement budget distribution.** §4's $50k–$300k range is my estimate, not a measured number. The Pantry library's leverage claim depends on this. (Need: actual engagement-pricing data.)
4. **The metric that the FDE team is measured on.** Today, ambiguous. The proposal in §3 is library-health + adoption-metric success, not services revenue. The leadership-level question: is the team willing to be measured that way? (Need: explicit leadership-level conversation.)
5. **Brand-surface distribution.** §6 proposes the Pantry repo and the explainer as a shareable technical artifact. Who decides which prospects see it, and through what channel? (Need: a single owner of the artifact's distribution.)

These five questions are *prerequisites* for the monetization+GTM lever to be more than a thought exercise. The other four levers (problem-internalization, engineering bar, flywheel, internal upskilling) can move forward without these answers. This one cannot.

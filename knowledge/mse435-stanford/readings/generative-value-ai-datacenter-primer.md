---
name: A Primer on AI Data Centers
description: Eric Flaningam's deep primer on AI data center economics, capex, power, cooling, and infrastructure players; MS&E 435 reading
type: reference
url: https://www.generativevalue.com/p/a-primer-on-ai-data-centers
author: Eric Flaningam
publication: Generative Value
source: MS&E 435 required reading
---

> Reader's note on scope: Flaningam's October 2024 piece is explicitly framed as "an introductory piece to a several part series." It is structurally a value-chain map and historical scaffolding, not a number-dense capex teardown. Where the brief asked for granular figures (e.g., $/kW build cost splits, PUE values, transformer lead times in months, neocloud vs hyperscaler margin stacks, $/GPU-hour pricing), this specific essay does **not** contain them — it gestures at the bottlenecks and points to follow-on pieces. I've extracted every concrete number Flaningam actually provides, and flagged the rest as "not in this primer; see follow-on series" rather than fabricate figures.

## TL;DR

- We are in the middle of "one of the largest computing infrastructure buildouts in history" — the AI data-center analogue to the ~1900 electric grid buildout, which itself was described as "astronomical mathematics" in dollar terms.
- The largest hyperscaler AI data centers are scaling toward **1 GW** of energy capacity per site. For reference, **New York City consumes ~5.5 GW**, so every five gigawatt-class data centers add a NYC-equivalent of load to the grid.
- Industry estimates have **US data-center capacity roughly doubling by 2030** off a base that grew steadily from the 2006 launch of AWS through 2023, then inflected sharply with the AI frenzy.
- Data-center scale has stair-stepped: **a few MW in 2001 → ~50 MW in the 2010s → "massive 120 MW" in 2020 → gigawatt class today.** Density is the second axis: data centers are now designed as integrated systems, not rooms of independent servers.
- The four-part value chain: (1) construction (land, shell, GC), (2) industrial equipment (electrical + cooling), (3) computing infrastructure (GPUs, CPU, memory, storage, networking, server), (4) energy supply (sources → generation → transmission → distribution).
- Power is THE binding constraint. AWS is putting **$11B** into an Indiana data-center campus and building **four solar farms plus a wind farm (600 MW combined)** to power it because grid expansion timelines are too slow.
- Co-location with nuclear is now table stakes for the largest builds — Flaningam's archetype is "building a GW data center next to a 2.5 GW nuclear power plant."
- Permitting is named, repeatedly, as a non-obvious bottleneck — across building, environmental, zoning, noise, right-of-first-refusal, plus local/state/federal layering. Liquid (and eventually immersion) cooling is the second industrial-side megatrend.

## The Data Center Stack (land → shell → power → cooling → networking → compute)

Flaningam organizes the stack into four layers, with the buildout flow proceeding roughly land/shell → industrial equipment → IT → power.

**1. Land and shell.** A compute provider — a hyperscaler, an AI lab, or a "GPU cloud" (neocloud) — either self-develops or partners with a data-center developer (Vantage, QTS, Equinix are the named examples) to find a plot of land with available energy capacity. Energy availability is now the gating attribute of land, not the other way around. A general contractor is then hired to manage construction and to subcontract electrical, plumbing, and HVAC trades; laborers relocate to the site for the duration. Once the shell is up, equipment installation begins.

**2. Industrial equipment — electrical.** The electrical chain begins at the **main switchgear** that connects to external energy sources. From there: **power distribution units (PDUs) → uninterruptible power supplies (UPSs) → cabling → server rack.** **Diesel generators** are the standard backup layer for outages.

**3. Industrial equipment — mechanical / cooling.** This is **chillers, chilling towers, HVAC equipment, and the liquid or air cooling loop that connects to the servers themselves.**

**4. Computing infrastructure (the IT layer).** Inside the server: GPUs/accelerators (Nvidia and AMD plus a long tail of accelerator startups, plus hyperscaler-internal silicon), a CPU still doing "complex operations and 'delegating' tasks" (downgraded but not obsolete), **memory** for hot data, **storage** (typically external) for cold data, and **networking** to connect components inside the server and across servers. The package is then a server, installed in a rack.

**5. Energy supply.** Four-stage chain — **sources** (fossil, renewables, nuclear) → **generation** (power plants for fossil; near-source for renewables) → **transmission** (high-voltage lines, transformers/substations stepping down voltage) → **utilities/distribution** managing last-mile delivery via **power purchase agreements (PPAs)**. Transmission + distribution = "the electric grid," managed locally; either layer can be the bottleneck depending on geography.

The essay does *not* publish a layered $/MW or % capex breakdown across land/shell/power/cooling/IT — that level of decomposition is promised in subsequent posts in the series.

## Capex Breakdown With Numbers

This is the section where the essay deliberately stays high-level. The concrete capex figures Flaningam does cite in this piece:

- **"The largest data centers cost billions of dollars"** across land, electrical and cooling equipment, construction, GPUs, and other compute infrastructure — i.e., $1B+ is now the top-of-stack unit.
- **AWS's Indiana campus: $11B**, accompanied by **four solar farms plus one wind farm totaling 600 MW** of dedicated generation. This is the only specific dollar figure for a single deployment in the essay and it serves as the headline example of hyperscaler vertical-integration into power.
- The series intends to break down "who supplies the components into the data center, and where opportunities may lie" — i.e., the percentage-of-spend cut by component is a future post, not this one.

What is **not** in this primer (so we don't manufacture it):

- No explicit $/kW or $/MW build cost.
- No %-of-capex split across land / shell / power / cooling / IT / networking.
- No hyperscaler-vs-neocloud build-cost differential in dollar terms.
- No $/GPU-hour pricing.
- No neocloud margin stack.

For MS&E 435 purposes: pair this primer with a SemiAnalysis or Dell'Oro teardown for those numbers.

## Power: Sourcing, Constraints, Gas vs Grid vs Nuclear, Transformer Lead Times

Power is the recurring protagonist of the essay. Key claims:

- Energy "is proving to be a key bottleneck [in] the AI data center buildout."
- "There's no easy way to increase energy capacity quickly." Two structural options: **on-grid** (preferred — more reliable, less work) and **off-grid** (on-site solar/wind/batteries, or behind-the-meter co-location with a power plant).
- The aspirational off-grid configuration explicitly invoked: **"building a GW data center next to a 2.5 GW nuclear power plant."** This is Flaningam's shorthand for the ratio of compute load to dedicated nuclear generation needed.
- The grid-side bottleneck is interconnection queue time — the essay links to LBNL's queues database (emp.lbl.gov/queues) showing the wait from a generator applying for transmission capacity to commercial operations. The piece does not cite a specific number of months/years in-text; it externalizes that detail to the LBNL chart.
- Long-term he is most optimistic about **nuclear + batteries.** Nuclear: "clean, reliable power; challenge is figuring out how to build nuclear in an economically viable way." He flags startup activity here without naming firms in this piece. Long-duration batteries are the renewables-firming complement: "store energy when there's an energy surplus and deploy energy when there's scarcity."
- Hyperscaler self-help: AWS's $11B Indiana campus + 600 MW of dedicated solar/wind is presented as the canonical pattern. Implicit point: when grid expansion is too slow, hyperscalers will internalize generation.
- Northern Virginia's dominance is path-dependent — it inherits the ARPANET (1969) buildout, which clustered around DC for government reasons. Successive generations of data centers stacked onto existing fiber and power infrastructure, which is now a liability (constrained capacity, moratoria — see the comment thread reference to Silicon Valley moratoria as well).

**Transformer / switchgear / generator lead times** are referenced as a *category* of bottleneck — "I've heard anecdotes of bottlenecks ranging from the lack of skilled workers to build transformers to permitting automation" — but specific lead-time durations are not given in this essay.

## Cooling: Air vs Liquid, Density Evolution

The density story is the most concrete physical-infrastructure argument in the essay:

- AI workloads dramatically increase **heat per server**, which forces a transition from air to liquid cooling.
- "The new generation of data centers will be liquid-cooled, and the next generation may be immersively cooled" — Flaningam stages the trajectory as **air → liquid (direct-to-chip / cold plate) → immersion.**
- Cooling pressure is downstream of two compounding trends: (1) the slowing of Moore's Law, which forces denser packing for performance gains, and (2) the systems-level redesign of the server itself (Nvidia's DGX H100 → POD → SuperPOD hierarchy) that brings GPUs physically closer for interconnect bandwidth, raising thermal density.
- The essay does not publish a kW/rack figure (e.g., "racks went from 5–8 kW air-cooled to 30–60 kW liquid to 100+ kW direct-to-chip"). That specific kW/rack ladder is not in this primer.
- No PUE numbers are quoted in the piece. No water-usage figures (gallons/MWh, WUE) are quoted in the piece.

The structural point Flaningam wants the reader to take away: cooling is no longer an HVAC afterthought; it is co-designed with the compute fabric, and the heart-and-blood metaphor is explicit — *"GPUs being the heart and data being the blood (this is why Google's TPUs' architecture is called a systolic array)."*

## Players and Roles

**Hyperscalers** — the demand side and the wallet. Building "systems-level data centers," vertically integrating into power (AWS Indiana), self-designing accelerators where useful. Hyperscalers are described as the "co-opetition" successors to AT&T's 1990s position: they own both the workloads and the infrastructure, which historically created mistrust and seeded a colocation industry.

**Data-center developers / colos / REITs** — Flaningam names **Vantage, QTS, and Equinix** as the developer/colo archetypes a compute provider works with to source land and energy. **Digital Realty** and **Equinix** are tagged historically as the post-AT&T independents that arose because telecom incumbents would prioritize their own data over tenants' during capacity squeezes. (Stack is mentioned in the brief but does *not* appear by name in this specific essay.)

**Neoclouds / GPU clouds** — referenced generically as "GPU cloud" in the buyer taxonomy (alongside hyperscaler and AI company). **Crusoe is the only neocloud named by name** in this piece, and it is called out specifically because it bundles **AI computing + energy services** — Flaningam treats Crusoe as the prototype of a vertically integrated AI cloud that internalizes the power problem. **CoreWeave and Lambda are not mentioned by name in this essay.**

**Compute / silicon** — **Nvidia** is the central character: "If you script out the perfect playbook of preparing for a technology wave, Nvidia has played it." Sells servers, PODs, SuperPODs, pioneered "accelerated computing" (offloading work from CPU to specialized hardware). **AMD** is positioned as "a legitimate alternative" and is flagged as having acquired **ZT Systems** to move up the systems stack. A long tail of "AI accelerator startups" is referenced via a (linked) market map rather than enumerated.

**Other infrastructure** — financiers, real estate developers, construction firms, GCs, electrical/HVAC subcontractors are acknowledged but not named. The comments thread flags facility and infrastructure design firms that operate before the GC arrives — explicitly noted as a gap in the piece.

**Permitting tooling** — **PermitFlow** is the one name dropped here, positioned as a beneficiary of permitting-automation demand.

## Economics: $/MW Build Cost, $/GPU-Hour Pricing, Neocloud vs Hyperscaler Margins

This is the section where the brief and the essay diverge most. Flaningam's framing in this piece is qualitative:

- The cost of AI compute is **plummeting** — drawn as the modern analogue to the cost of electricity collapsing during the 1900–1930 grid buildout.
- Capex is **"astronomical"** at the hyperscalers (the 1900-era electrification quote is reused intentionally).
- AWS Indiana = $11B + 600 MW dedicated renewables is the only specific build-cost example.

What is **not** here, and would have to be sourced elsewhere for MS&E 435:

- $/MW or $/kW total build cost (commonly quoted in the $7–10M/MW range for shell + power + cooling, ex-GPU; this essay does not state it).
- Hyperscaler vs neocloud build-cost spread.
- $/GPU-hour list pricing (H100, H200, B200) and how it has trended.
- Neocloud gross margin / unit economics (typical contribution after depreciation, power, financing).
- Any IRR or payback math on a GW campus.

The essay's *economic* contribution is conceptual: the parallel to the electric grid says (a) capex will look insane in real time and reasonable in retrospect, (b) there will be busts (the dot-com data-center slump is invoked as a warning against linear extrapolation), and (c) the unit cost of the underlying utility — kWh then, FLOPs/$ now — falls through the build cycle.

## Bottlenecks and Constraints

Flaningam's stack of binding constraints, in his order:

1. **Power capacity / interconnection queues.** The defining bottleneck. On-grid is preferred but slow; off-grid (renewables + storage + behind-the-meter generation, especially nuclear) is the workaround. Hyperscalers self-source when the grid won't move.
2. **Transformers and skilled trades.** Specifically: "lack of skilled workers to build transformers" is called out anecdotally. The supply chain for the *industrial equipment layer* is stretched.
3. **Permitting.** Repeatedly named as the most-mentioned bottleneck in his interviews. Permits are required for building, environmental, zoning, noise, plus right-of-first-refusal navigation, layered across local/state/national. Worse for energy than for the data center itself. PermitFlow is named as the software-leverage play.
4. **Land in legacy hubs (Northern Virginia, Silicon Valley).** Silicon Valley moratoria on power are flagged in the reader-comment thread; Northern Virginia is approaching its absorptive limit.
5. **Cooling capacity at high density.** Implicit — the air→liquid→immersion transition is itself a bottleneck because the supply chain for liquid-cooled servers and CDU infrastructure is new.
6. **GPU supply** is conspicuously *not* called out as the primary bottleneck in this piece — the framing is that the compute is being delivered; the building it goes into and the electrons that feed it are the choke points.

## Quotable Lines

- *"As one financier observed at the time, the amount of money required by the burgeoning US electrical system was 'bewildering' and 'sounded more like astronomical mathematics than totals of round, hard-earned dollars.'"* (1900-era electrification, used as the framing analogue.)
- *"We're currently in the midst of one of the largest computing infrastructure buildouts in history."*
- *"The term 'data center' doesn't do justice to the sheer scale of these 'AI Factories' (as Jensen affectionately refers to them)."*
- *"For every five of these mega data centers, we're adding an equivalent NYC to the grid."*
- *"From a few MW in 2001, to 50 MW in the 2010s, to 'massive 120 MW' data centers in 2020, to the gigawatt data centers of today."*
- *"Almost every tech company would prefer access to on-grid power: it's more reliable and less work to manage. Unfortunately, when that's unavailable, hyperscalers are taking matters into their own hands."*
- *"Building a GW data center next to a 2.5 GW nuclear power plant!"* (off-grid ideal)
- *"The new generation of data centers will be liquid-cooled, and the next generation may be immersively cooled."*
- *"This is why Nvidia sells servers and PODs, why the hyperscalers are building systems-level data centers, and presumably why AMD acquired ZT Systems."*
- *"If you script out the perfect playbook of preparing for a technology wave, Nvidia has played it."*
- *"GPUs being the heart and data being the blood — this is why Google's TPUs' architecture is called a systolic array."*
- *"Data centers saw massive investment throughout the dot com bubble, but that slowed significantly once the bubble burst (a lesson we should keep in mind when extrapolating data)."*
- Sam Altman quoted: *"After thousands of years of compounding scientific discovery and technological progress, we have figured out how to melt sand, add some impurities, arrange it with astonishing precision at extraordinarily tiny scale into computer chips, run energy through it, and end up with systems capable of creating increasingly capable artificial intelligence."*

## Implications for the Inference Compute Thesis

The piece is written before the inference-vs-training split became the dominant narrative, but several primitives carry forward directly:

1. **Power, not silicon, is the binding constraint on inference scale-out.** If the marginal cost of an inference token is dominated by the marginal cost of an electron, then the locus of competitive advantage moves to whoever controls (a) PPAs at scale, (b) behind-the-meter generation, and (c) the permitting/queue position to bring new MW online. Hyperscalers' willingness to do $11B + 600 MW of dedicated generation for a single campus is the demonstrated revealed preference.

2. **Inference workloads do not need to be co-located with training campuses, but they do need to be near users for latency.** Flaningam notes training "can be built anywhere" — the unstated corollary is that inference cannot. This pulls the geographic distribution of inference back toward dense, power-constrained metros (NoVa, Silicon Valley, Phoenix, Dallas), exactly the markets running into moratoria. That's a structural tailwind for **inference-optimized neoclouds** and **edge colos** that already hold scarce metro capacity.

3. **The integrated-system thesis (DGX → POD → SuperPOD; AMD acquiring ZT) is a training-side thesis.** Inference unit economics reward heterogeneity, lower-cost accelerators, and aggressive utilization. The piece's emphasis on systems integration is a hint that **inference will fragment further from training** in the next stack — different chips, different rack densities, different cooling envelopes, different geographies.

4. **Cooling density is a leading indicator of inference TCO.** Liquid → immersion lowers PUE and increases compute per watt. If inference is power-bound at the metro level, cooling-density innovation directly compounds inference economics. (The kW/rack and PUE numbers needed to model this are *not* in this essay; pull from a follow-on or from Uptime Institute / Synergy data.)

5. **Crusoe is the only inference-relevant neocloud named in the essay** — and Flaningam's specific reason is the AI-compute-plus-energy bundle. That is the prototype of the inference business model: the company that owns the electrons wins. CoreWeave/Lambda are conspicuously absent here; the piece's logic suggests they will need to either co-locate against power or be priced against operators that did.

6. **The dot-com-bust footnote is the macro hedge.** Flaningam quietly inserts a warning: data-center capex collapsed when the dot-com cycle inverted. The 2030 doubling-of-capacity forecasts are *estimates*. Any inference-compute thesis should price the tail risk that demand growth disappoints faster than supply commitments can be unwound — particularly because today's commitments include 20-year PPAs, multi-year transformer orders, and decade-class nuclear deals.

7. **Permitting is the most under-priced constraint.** If compute supply growth is gated by transformer skilled labor and zoning approvals more than by GPU shipments, then the implied long-duration scarcity in inference capacity is higher than the GPU-supply narrative suggests. That tilts the inference thesis toward existing-capacity holders (incumbent colos with brownfield power) and away from greenfield neocloud entrants.

## What This Primer Does Not Cover (Read Alongside)

For MS&E 435 students: this is the conceptual scaffold. To get the number-density the brief expected, pair it with:
- A SemiAnalysis "AI Datacenter Anatomy" piece for $/MW capex splits and kW/rack ladders.
- Dell'Oro / Synergy Research for hyperscaler capex tracking.
- Uptime Institute for PUE and water (WUE) benchmarks.
- Wood Mackenzie / EIA for transformer and switchgear lead times in months.
- Tegus / specialty research transcripts for $/GPU-hour pricing and neocloud margin stacks.

The Flaningam piece is the map; the numbers live downstream.

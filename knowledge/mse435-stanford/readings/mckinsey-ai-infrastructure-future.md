---
name: The AI Infrastructure of the Future (McKinsey)
description: McKinsey's institutional forecast of AI infrastructure capex, capacity, and winners through 2030; MS&E 435 reading
type: reference
url: https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-ai-infrastructure-of-the-future
publication: McKinsey
source: MS&E 435 required reading
---

> **Source note on access:** Direct WebFetch of the assigned URL failed (TLS / certificate-chain error from this environment, not a paywall per se — McKinsey insights pages are usually free with email gate). The page itself, "The AI infrastructure of the future" on `mckinsey.com/capabilities/tech-and-ai`, is a short essay / interview anchored on Crusoe's CEO discussing verticalized AI data center buildout, liquid cooling, stranded-energy power, and the workforce (electricians, technicians, plumbers) implication of the buildout. It does **not** by itself contain the headline TAM / GW forecast tables — those live in the companion McKinsey report set ("The cost of compute: A $7 trillion race to scale data centers," "The next big shifts in AI workloads and hyperscaler strategies," "Beyond compute: Infrastructure that powers and cools AI data centers," "AI power: Expanding data center capacity"). This note synthesizes the assigned essay together with that companion McKinsey corpus, since the MS&E 435 prompt explicitly asks for "TAM forecasts, capex projections, and segment-level breakdowns" — those numbers are McKinsey's, just published across the linked series rather than in the standalone essay.

## TL;DR

- **$6.7 trillion** of cumulative global data-center capex required by 2030 in McKinsey's base case; **$5.2 trillion of that is AI-specific** (the remaining ~$1.5T supports traditional / non-AI workloads).
- **Scenario range: $3.7T (constrained) to $7.9T (accelerated)** depending on whether ~78 GW or ~205 GW of incremental AI capacity gets built between 2025 and 2030.
- **Capacity:** global data-center demand grows from **~82 GW in 2025 to 219 GW in 2030** (19–22% CAGR); **AI workloads = 156 GW** of the 2030 total, vs. 44 GW today.
- **Power:** global data-center electricity consumption hits **~1,400 TWh by 2030**, roughly **4% of global power demand**; in the US specifically, data centers reach **~606 TWh / 11.7%** of national power.
- **Stack split of the $5.2T AI capex:** **~$3.1T (60%)** to "technology developers" (chips + IT hardware), **~$1.3T (25%)** to "energizers" (power gen, transmission, cooling, electrical), **~$0.8T (15%)** to "builders" (land, shell, construction).
- **Inference flips the workload mix:** by 2030 inference > training, with **inference >40% of total demand**, training ~30%, non-AI <30%.
- **Hyperscaler dominance:** **~70% of US AI capacity** through 2030 will be hyperscaler-owned or hyperscaler-leased; neoclouds (CoreWeave, Lambda, Crusoe, Nebius) keep a defensible niche in sovereign / specialty / startup workloads, where they price GPUs **up to 85% below hyperscalers**.
- **Power generation alone needs ~$300B**, equivalent to adding **150–200 GW of new gas** (enough to power ~150M US homes for a year) on top of renewables and nuclear — and transformer/PDU lead times have stretched to ~2 years.

## Total capex forecast and build-out timeline

McKinsey's headline number is **$6.7 trillion of global data-center capex by 2030** to keep pace with compute demand. Decomposed:

| Bucket                              | Capex through 2030 |
|-------------------------------------|--------------------|
| AI-capable data centers             | **$5.2T**          |
| Non-AI / traditional IT data centers| **$1.5T**          |
| **Total**                           | **$6.7T**          |

Within the $5.2T AI bucket, McKinsey publishes a stack-layer cut:

| Layer                              | $ through 2030 | Share |
|------------------------------------|---------------:|------:|
| IT equipment (chips, networking, storage) | **$3.3T** | ~63% |
| Data-center infrastructure (electrical, mechanical, site, shell) | **$1.6T** | ~31% |
| Power generation                   | **$0.3T**      | ~6%   |
| **AI total**                       | **$5.2T**      | 100% |

Note the slight reframing in McKinsey's investor-archetype cut, which folds power generation + cooling + electrical into one "energizer" envelope:

| Archetype                          | Capture | $ through 2030 |
|------------------------------------|---------|---------------:|
| Technology developers & designers (chips, IT hardware, systems) | ~60% | **~$3.1T** |
| Energizers (utilities, gen, T&D, cooling, electrical equip)     | ~25% | **~$1.3T** |
| Builders (real estate, EPC, design, construction)               | ~15% | **~$0.8T** |

**Scenario range.** McKinsey explicitly bounds the forecast:
- **Constrained (78 GW incremental AI build, 2025–2030): $3.7T**
- **Base (~125 GW incremental): $5.2T**
- **Accelerated (205 GW incremental): $7.9T**

The constrained-to-accelerated swing is **~2.1×**, mostly driven by power availability and grid interconnect timelines rather than chip supply.

## Capacity (GW) projections by year and region

**Global trajectory** (all data-center workloads, IT load):

| Year | Total GW | AI GW | Non-AI GW |
|------|---------:|------:|----------:|
| 2023 | ~57 GW   | ~10 GW | ~47 GW |
| 2025 | **82 GW** | **44 GW** | **38 GW** |
| 2030 | **219 GW** | **156 GW** | **64 GW** |

CAGR 2023–2030: **19–22%** (McKinsey publishes a 171–219 GW range; 219 is the upper bound).

**Regional cuts:**

| Region | 2023/25 | 2030 | Notes |
|--------|---------|------|-------|
| **United States** | ~30+ GW (2025) | **~90+ GW** | ~70% hyperscaler-owned/leased |
| **Europe** | ~10 GW (2023 IT load) | **~35 GW** | $250–300B infra capex (ex-power gen) |
| **China** | not separately broken out in public McKinsey deck; reflected in global totals | | Sovereign + state-owned compute |
| **Middle East** | not separately broken out; flagged as "sovereign AI ecosystem" growth zone | | UAE / KSA build-out, sovereign cloud zones |

McKinsey is unusually quiet on China and ME in the public versions of this work — likely a function of data quality / political sensitivity rather than the regions being unimportant. They get framed qualitatively as "sovereign AI ecosystems for strategic resilience."

## Stack-layer forecasts (semis, networking, power, cooling, services)

**Semiconductors / IT equipment.** McKinsey's $3.3T IT-equipment envelope through 2030 is the largest single bucket. It contains AI accelerators, networking silicon, host CPUs, DRAM, HBM, and storage. Cross-referenced with industry forecasts McKinsey cites approvingly, the **AI accelerator TAM alone hits ~$392B/year by 2029**; if NVIDIA grows ~50% from 2025 levels it crosses **$400B+ in annual data-center revenue by 2030**.

**Networking.** Folded inside IT equipment in McKinsey's framing, but they highlight that AI fabrics (NVLink, InfiniBand, ultra-Ethernet) are a structurally rising share of cluster cost — networking + optics can be **15–20% of cluster TCO** in frontier training systems.

**Power generation.** ~$300B / 150–200 GW of equivalent gas-fired generation needs to be added to meet the load, in addition to whatever renewables + nuclear comes online. McKinsey explicitly frames this as the **single hardest bottleneck**.

**Cooling.** Liquid cooling is "no longer optional" — it is the default for any rack >50 kW. McKinsey notes liquid-cooled new builds run **~$8–12M/MW** (lower than air at $10–15M/MW because liquid recovers floor space), but full AI-grade hyperscaler builds with liquid + redundant power can hit **$20M+/MW**, with reported figures reaching **$20–30M/MW** for top-end hyperscaler campuses, vs. **$4–7M/MW for colocators** doing more standardized builds.

**Services / labor.** The assigned essay (the Crusoe interview) is most explicit here: AI infra creates structural demand for **electricians, plumbers, data-center technicians, optics/networking field techs**, with thousands of new technician jobs implied per gigawatt of capacity.

## Demand drivers (training vs inference vs sovereign)

**The workload mix flips by 2030:**

| Workload    | 2025 share | 2030 share |
|-------------|-----------:|-----------:|
| Non-AI / traditional | >50% | **<30%** |
| AI training | ~25–30%   | **~30%** (steady) |
| AI inference | ~15–20%  | **>40%** |

McKinsey is emphatic: **inference, not training, becomes the dominant driver of incremental capacity** — it crosses training around 2027–2028 and keeps growing. By 2030 inference is "more than half of all AI compute and roughly 30–40% of total data-center demand."

**Rack-level density:**
- Frontier training racks: **up to 1 MW/rack**, mandatory liquid cooling, ultradense GPU/TPU stacks.
- Inference racks: **30–150 kW/rack**, closer to enhanced cloud than HPC.

**Sovereign AI** is McKinsey's third demand pillar. They flag national / regional "AI zones" (sovereign cloud regions in Europe and the Middle East, plus state-backed champions in China) as a durable secondary demand vector, particularly for neoclouds that can't out-scale the hyperscalers.

## Risks / bottlenecks per McKinsey

1. **Power, full stop.** Grid interconnects in the US, UK, and Ireland are running 3–7 year queues. The US would need to **generate ~10% more electricity by 2030** just to absorb data-center load.
2. **Long-lead power equipment.** Transformers and PDUs at **~2-year lead times** historically; some HV gear pushing 3+ years.
3. **Permitting & siting.** Especially in Northern Virginia, Dublin, Frankfurt, Singapore — moratoria or de-facto caps already in place.
4. **Water & cooling.** Liquid cooling reduces the floorplate but raises water and refrigerant exposure; siting near reliable water becoming a constraint.
5. **Capital intensity & financing.** Hyperscaler capex run-rate alone is approaching **~$600B/year by 2026** per industry trackers McKinsey cites; debt and project-finance markets are being tested.
6. **Skilled labor.** Electricians, controls engineers, mechanical fitters, optics techs — McKinsey's "thousands of new technician jobs" framing in the essay is also a flag that the labor stack is under-supplied.
7. **Chip concentration.** Effectively single-vendor (NVIDIA) frontier accelerator supply, with TSMC + ASML upstream as further single points of failure.
8. **Policy / sovereignty risk.** Export controls (US/China), data-residency mandates, and sovereign-AI nationalism fragmenting what would otherwise be a global market.

## Who wins per McKinsey's framing

McKinsey organizes the buildout into **five investor archetypes** and is reasonably explicit on relative attractiveness:

| Archetype | Examples | McKinsey's read |
|-----------|----------|-----------------|
| **Technology developers & designers** (~60% of capex / ~$3.1T) | NVIDIA, TSMC, Broadcom, AMD, ASPEED, Micron, SK hynix, Samsung HBM, Marvell, Astera Labs | Best-positioned — strongest value capture, durable moats. NVIDIA + TSMC + Broadcom + ASPEED named as leaders. |
| **Operators** | Hyperscalers (AWS, Azure, GCP, Meta, Oracle), colocators (Equinix, Digital Realty), GPU-as-a-service / neoclouds (CoreWeave, Lambda, Crusoe, Nebius) | Hyperscalers win the volume game — **~70% of US capacity**. Neoclouds survive only by going sovereign / specialty / startup. |
| **Energizers** (~25% / ~$1.3T) | Utilities, IPPs, Schneider Electric, Eaton, Vertiv, ABB, Siemens Energy, GE Vernova, Cummins, Caterpillar; cooling: Vertiv, Johnson Controls, nVent, Modine | Structural beneficiaries; constrained by their own supply chains (transformers, switchgear). |
| **Builders** (~15% / ~$0.8T) | Real estate developers, EPCs (Jacobs, Fluor, AECOM, Turner, DPR), modular providers | Volume play; margins compressed by speed-to-power competition. |
| **AI architects** | OpenAI, Anthropic, Google DeepMind, Meta AI, xAI, Mistral, sovereign labs | Demand creators; capture depends on whether models commoditize. |

The essay specifically holds up **Crusoe** as a poster child for a new vertical-integration archetype: combining **stranded / renewable energy sourcing + custom server design + modular DC construction**, cutting time-to-market by >50%. That's McKinsey's signal that pure-play infra developers with energy-side optionality are a defensible category, not just hyperscaler waste.

## Quotable lines

- "By 2030, data centers are projected to require **$6.7 trillion** worldwide to keep pace with the demand for compute power."
- "Data centers equipped to handle AI processing loads are projected to require **$5.2 trillion** in capital expenditures."
- "Global demand for data center capacity could rise at an annual rate of between **19 and 22 percent** from 2023 to 2030 to reach an annual demand of **171 to 219 gigawatts**."
- "**156 gigawatts** of AI-related data center capacity demand by 2030, with **125 incremental GW** added between 2025 and 2030."
- "By 2030, **inference will surpass training** to become the dominant workload in AI data centers, representing more than half of all AI compute."
- "Hyperscalers are expected to capture about **70 percent of the forecast capacity in the US market** through owned or leased options."
- "Neoclouds price GPUs as much as **85 percent less than hyperscalers** do."
- "**$300 billion worth of power generation is equivalent to adding 150 to 200 gigawatts of gas**, which would be enough to power **150 million homes** for a year."
- "To meet data centers' power demands, the United States would need to generate **10 percent more electricity by 2030**."
- "Constraints on power equipment such as transformers and power distribution units have historically high lead times of **nearly two years**."
- (From the essay itself, paraphrased): "Everything is shifting to liquid-cooled architectures, which require complex plumbing systems operating within data centers" — and the buildout will need "more electricians, data center technicians, and plumbers."

## How to use this: where McKinsey is likely directionally right vs over-optimistic

**Directionally right (high confidence):**
- **Inference > training by 2030.** Multiple independent sources converge here (SemiAnalysis, Epoch, NVIDIA's own framing). Density, latency profile, and unit economics all point this way. Use this as a load-bearing assumption.
- **Power as the binding constraint.** Lead-time data on transformers/switchgear, ISO interconnect queues, and moratorium activity in NoVA / Dublin / Frankfurt all corroborate. McKinsey is if anything understating the political/permitting drag.
- **Hyperscaler dominance of US capacity.** 70% feels conservative — could be 75–80% by 2030 if smaller colos can't finance liquid retrofits.
- **Five-archetype framing.** Useful, MECE, and aligns with how investors actually think about the stack. Borrow it for any market map.
- **Liquid cooling becoming default >50 kW/rack.** This is now table stakes; doubt it only on the cost side.

**Probably over-optimistic / load-bearing on aggressive assumptions:**
- **The $7.9T accelerated case** assumes ~205 GW of incremental AI build in five years. That's roughly **4× current global hyperscaler build pace** and physically requires a power-sector miracle (gas + nuclear + grid). Treat as ceiling, not point estimate.
- **Capex-to-revenue closure.** McKinsey doesn't seriously stress-test whether AI revenue will support $5T+ of infra. The implied inference revenue needed (~$1T+/year by 2030) is plausible only under aggressive enterprise adoption curves. This is the soft underbelly of the entire forecast.
- **Regional symmetry.** Europe at 35 GW by 2030 implies a 3.5× from 2023 — but European power costs, permitting, and regulatory drag (AI Act, data residency) make this look high. China and ME being unspecified is a tell that the global number has uncertain regional weights.
- **Hyperscaler 70% capture as a stable equilibrium.** Possible disruption from sovereign mandates, antitrust, or a self-funding model lab (OpenAI / Anthropic) building its own infra (cf. Stargate).
- **Power gen at $300B.** That's only ~6% of the AI envelope but represents possibly the highest execution risk per dollar. The "easy" capex (chips, racks, shell) is bottlenecked by the "hard" capex (substations, generation) — the system breaks at the weakest link.
- **Neocloud survival.** McKinsey's "sovereign + specialty" carve-out is plausible but thin. CoreWeave's economics are NVIDIA-dependent; if the hyperscalers verticalize compute brokerage (they're already trying), neocloud margin compresses fast.

**Net analytical posture for MS&E 435.** Treat McKinsey's **$5.2T base / 156 GW AI / inference-dominant** triad as the working consensus floor. Use the **$3.7T–$7.9T scenario band** as the uncertainty cone — and pressure-test the upside scenario through power-sector physics, not chip-supply math. The most actionable cut for an investor frame is the **archetype split (60/25/15)**: it tells you where the dollars go even if the absolute number is off by a turn.

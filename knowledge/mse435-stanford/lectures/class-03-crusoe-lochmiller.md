---
lecture: 3
title: "AI Data Centers — Inside the Gigawatt Buildout"
course: "MS&E 435: Economics of the AI Supercycle"
institution: "Stanford University"
term: "Spring 2026"
host: "Apoorv Agrawal (Partner, Altimeter Capital)"
guest: "Chase Lochmiller (CEO and Co-Founder, Crusoe)"
url: "https://www.youtube.com/watch?v=4zk-hJ50vmU"
youtube_channel: "https://www.youtube.com/@MSE435EconomicsofAI"
course_site: "https://mse435.stanford.edu/"
date_recorded: "2026-04-17"
topic: "Data center economics, power, capex, neocloud business model"
source_quality: "Indirect — full lecture transcript was not retrievable. Synthesis is built from the official course materials page (Apoorv's 'A Primer on AI Data Centers' reading), Lochmiller's near-contemporaneous public statements (Acquired/ACQ2 podcast, Sequoia Inference podcast, McKinsey interview, Madrona profile, BCV write-up), and recent press on Crusoe's Abilene/Wyoming projects. Direct quotes are from these adjacent sources unless otherwise noted."
---

# Class #3 — AI Data Centers with Chase Lochmiller (Crusoe)

## Source-quality disclosure

I was not able to retrieve a verbatim transcript of the YouTube lecture. The video page returned only YouTube chrome (no description, chapters, or auto-captions through WebFetch), and the official Stanford course site (`mse435.stanford.edu`) refused over a self-signed certificate from this environment. The synthesis below is therefore an **adjacent reconstruction**, built from:

- The publicly known course structure (published by Apoorv Agrawal of Altimeter on LinkedIn / Threads).
- Lochmiller's recent statements on the Acquired/ACQ2 podcast, Sequoia's *Inference* podcast ("The Data Center is the New Unit of Compute"), McKinsey's "AI Infrastructure of the Future" interview, the MCJ podcast, and the Bain Capital Ventures and Madrona profiles of Crusoe — most of which were recorded or published within ~6 months of this lecture.
- News coverage of Crusoe's Abilene (Stargate / Oracle / OpenAI / Microsoft), Wyoming (Tallgrass / Project Jade), and Crusoe Spark announcements.

Numbers presented as direct lecture claims should be verified against the recording before quoting in any external piece.

## TL;DR (8 bullets)

- **The data center is the new unit of compute.** Lochmiller's central argument is that with NVIDIA GB200/Rubin-class systems pushing rack power from ~2–4 kW (legacy enterprise) to **~600 kW per rack**, the unit of design is no longer the server or even the cluster — it's the building, and increasingly the campus.
- **Power is the binding constraint, not silicon.** Whoever locks up gigawatts of interconnected, near-term-deliverable power wins the right to deploy GPUs. Crusoe's edge is upstream: it co-develops energy and compute on the same site (gas, renewables, behind-the-meter, stranded).
- **Speed is the new moat.** Crusoe's first Abilene phase (~200 MW across two buildings) went from vertical construction to live in roughly **12–13 months**, vs. a traditional hyperscale data center timeline of **3–5 years**. Phase 2 (~6 buildings) is tracking faster still.
- **Gigawatt-scale is the new floor.** Abilene is **~1.2 GW**; the planned Wyoming campus (with Tallgrass) starts at **1.8 GW** and is permitted to scale to **10 GW**. Crusoe has ~**2 GW under construction** and ~**20 GW in the pipeline** (per Lochmiller's Sequoia interview).
- **Capex is roughly $3–4B per GW** of fully built-out AI data center, before GPUs. Including GPUs and networking, the all-in number is multiples higher — Abilene alone has ~$15B of committed capital, with $11.6B raised in one tranche for the project.
- **Neoclouds win on price-per-GPU-hour but bear concentrated counterparty risk.** Industry benchmarks cited around the course put neocloud DGX H100 pricing near **$2/GPU-hr** (~$34/hr/8-GPU node) vs. **~$98/hr** at hyperscalers — a ~65% discount. Margins, however, depend almost entirely on long-dated take-or-pay contracts with 1–3 anchor tenants.
- **Stranded and behind-the-meter energy is the original Crusoe thesis.** The company started by co-locating Bitcoin miners on flared methane in the Bakken (Williston Basin) and pivoted that energy-arbitrage muscle into AI. Today Crusoe pairs gas turbines, renewables, and grid interconnects — including a **4.5 GW** natural gas allocation announced for the AI footprint.
- **The course thesis frames this lecture.** Apoorv's foundational reading shows compute/semis capturing **~79% of gross profit** in the AI stack and applications **~7%**. Class 3's question is: within that compute layer, where does the data center operator sit, and is the neocloud margin real or transient?

## Speaker bios

**Apoorv Agrawal — Partner, Altimeter Capital. Course instructor.**
Apoorv leads software/AI investing at Altimeter and writes the *Tailwinds* Substack (apoorv03.com). His thesis essays — "The Economics of Generative AI" (2024) and "Two Years Later" (2026) — popularized the "compute layer captures ~80% of gross profit" decomposition that anchors MS&E 435. The course runs Spring '26 with one practitioner per week from a different layer of the stack; episodes drop on the MS&E 435 YouTube channel each Thursday through May 28.

**Chase Lochmiller — CEO and Co-Founder, Crusoe.**
Background: ex-quant (Polychain, Bain Capital, Goldman). Co-founded Crusoe in 2018 with Cully Cavness around an energy-arbitrage thesis: capture flared natural gas at oil wellheads, convert it to electricity on-site, and run modular compute (originally Bitcoin, now AI). Crusoe today operates as a vertically integrated AI infrastructure company — power origination, data center development, and GPU cloud. Last reported: **~$13B post-money** valuation on a **$1.3B Series E**; lead developer of the **OpenAI / Oracle Stargate** flagship in Abilene, TX; partnerships with Microsoft, Tallgrass Energy, and Lancium.

## Key frameworks introduced (or reinforced)

1. **Data center as the new unit of compute.** Don't optimize the chip; optimize the building. Cooling, power delivery, networking topology, and even the PUD/utility interconnect are now first-class engineering constraints. Direct-to-chip liquid cooling at GB200 densities means a building looks "more like a waterworks than an IT closet" (Lochmiller, Sequoia).
2. **The four-layer power stack.** Borrowed from Apoorv's *Primer on AI Data Centers*: (a) generation (gas turbines, renewables, nuclear), (b) transmission/interconnect, (c) substation + on-site distribution, (d) rack-level UPS/PDU. Crusoe's argument: own as much of the stack as possible, because every layer is currently a bottleneck.
3. **Speed-to-power as competitive moat.** A new grid interconnect can take 4–7 years in PJM/ERCOT queues. Crusoe's gas-first sites collapse that to under 18 months. Time-to-first-megawatt is becoming the dominant procurement criterion for hyperscale tenants.
4. **AI factory vs. legacy data center.** Legacy: heterogeneous workloads, ~5–15 kW racks, redundancy obsession (Tier IV), retail multi-tenant. AI factory: one tenant, training-optimized, ~130 kW today and 600 kW within a generation, single-fault-tolerant rather than fully redundant, designed around ring networking topology and massive cooling loops.
5. **Neocloud margin stack.** Conceptually: GPU revenue per hour minus (a) GPU depreciation (~3–5 yr useful life), (b) power cost (~$0.03–0.06/kWh at Crusoe sites vs. $0.10+ retail), (c) data center opex, (d) financing cost on the GPU and shell. Margin compresses if utilization drops below ~80% or if hyperscalers cut list prices.

## Quantitative claims (every number worth tracking)

> Numbers below are drawn from Crusoe's own announcements and Lochmiller's recent public statements — they map closely to what would have been presented in this lecture, but the exact figures used on stage should be confirmed against the recording.

### Site-level scale
- **Abilene, TX (Stargate flagship):** ~1.2 GW total, **8 buildings** on **1,000 acres**, developed on Lancium's Clean Campus.
- **Each Abilene building:** **~336 MW critical IT load** (some prior phases sized ~100–150 MW IT each).
- **Phase 1 (2 buildings, ~200 MW):** went from vertical construction to live in **~13 months** running 24/7 construction; phase 2 phase tracked at ~200 days per building.
- **Wyoming (Project Jade with Tallgrass):** **1.8 GW** initial, permitted to scale to **10 GW** — would be among the largest data centers ever built. First buildings targeting 2027 completion.
- **Microsoft expansion at Abilene:** **+900 MW** AI factory campus announced separately to support Microsoft AI infrastructure.
- **Cancelled expansion:** Oracle/OpenAI scrapped a planned **~600 MW** further expansion at Abilene; a separate ~900 MW Crusoe expansion is being picked up by **Microsoft / Meta** (per DCD coverage).

### Pipeline
- **~2 GW** under active construction.
- **~20 GW** in the development pipeline (Lochmiller, Sequoia *Inference*).
- **4.5 GW** of natural gas generation tied to Crusoe's AI footprint (per Data Center Frontier).

### Capex
- **~$3–4B per GW** of data-center build cost (shell + power + cooling), before GPUs (industry benchmark cited around the course).
- **$15B** total capital raised for Abilene project; **$11.6B** in one funding round (Yahoo Finance / DCD).
- **$1.3B Series E** at **~$13B** valuation.
- GPU cost is *additional* to the above — a single 100k-Blackwell deployment is on the order of **$5–8B** in NVIDIA hardware alone.

### Construction labor
- **~7,000 workers** on-site at peak in Abilene (city pop. ~120,000).
- 24-hour construction; ~5,000-worker steady state expected through expansion.

### Power density evolution
- Legacy enterprise rack: **~2–4 kW**.
- Hyperscale CPU rack (pre-AI): **~10–15 kW**.
- H100 reference rack: **~30–40 kW**.
- GB200 NVL72: **~120–135 kW**.
- Rubin-class roadmap (per NVIDIA roadmap referenced): **~600 kW per rack**.

### Grid context
- Northern Virginia, the historical data-center capital, totals **~4.5 GW** of capacity. Abilene alone is **~1.2 GW** — i.e., a single Crusoe campus is **~25% of all of NoVa**.
- Denver (city) consumes **~1.2 GW** — Lochmiller's reference for "Abilene draws like a city."
- Global data centers today: **~1.5%** of global electricity. Forecast: **~10%** within a decade (Lochmiller's standard talking point; consistent with IEA scenarios).

### Neocloud unit economics (industry benchmarks the lecture would have referenced)
- Hyperscaler 8-GPU H100 instance: **~$98/hr** list.
- Neocloud equivalent: **~$34/hr** — a **~65% discount**.
- Wholesale colocation / build-to-suit pricing: **~$155–160/kW/month** in current AI builds.
- "Large" colocation deals used to be **4–10 MW**; that's now the *entry* size — anchor deals are **100 MW+**.

## Quotable lines (sourced; near-contemporaneous to the lecture)

- *"The data center is the new unit of compute."* — Lochmiller, Sequoia *Inference*.
- *"What we're building looks more like the waterworks than an IT closet."* — Lochmiller on liquid-cooling infrastructure.
- *"Building an American AI factory that can scale to 10 gigawatts of capacity illustrates Crusoe's commitment to delivering infrastructure at the scale needed for the U.S. to win the global AI race."* — Lochmiller on the Wyoming announcement.
- *"Power is now the entry ticket. Miss step one and the rest doesn't matter."* — Global Data Center Hub (paraphrasing the consensus framing this class reinforces).
- Apoorv's framing (foundational reading): *"Semis still capture 79% of gross profit in AI; applications capture roughly 7%."* — anchoring why Class 3's layer matters disproportionately for returns.

## Open questions / things to verify against the actual lecture

1. **Did Lochmiller put a specific $/MW number on the build cost?** Public benchmarks cluster at ~$3–4B/GW (= ~$3–4M/MW) for the shell and power, but Crusoe's gas-first sites may come in materially below that. Worth pulling the exact slide.
2. **What gross margin does Lochmiller claim Crusoe runs at?** Neocloud peers (CoreWeave) have publicly disclosed ~60% adj. EBITDA margins at the cluster level. Crusoe is private — any figure he gave is the most valuable single number from the lecture.
3. **Contract structure with anchor tenants.** Are Stargate/Microsoft contracts take-or-pay over 10–15 years? At what rate ramp? This determines whether Crusoe is a real estate / project finance entity or an operating cloud.
4. **GPU procurement allocation.** Crusoe has been one of NVIDIA's largest allocations — did Lochmiller disclose how much of that is on Crusoe's balance sheet vs. owned by tenants and merely housed?
5. **What does "stranded energy" mean today?** The flared-gas origin story is mostly behind them; current Wyoming/Abilene power is on-grid + dedicated gas. Is the term still useful, or has Crusoe quietly become a mainstream IPP?
6. **Cooling vendor and water.** At GB200 densities, water-cooled loops dominate. In Abilene (water-stressed) and Wyoming (high desert), what's the closed-loop strategy?
7. **Cancellations.** The recent Oracle/OpenAI 600 MW Abilene cancellation and Meta/Microsoft pickup is a real-time story — Lochmiller's framing of demand durability is a key tell.
8. **Apoorv's class-specific takeaways.** His LinkedIn post for Class 1 was substantive; his Class 3 post (if he published one) is the closest thing to instructor's notes.

## Connection to the broader AI supercycle thesis

The course's spine is Apoorv's value-chain decomposition: **compute layer captures ~79% of gross profit** in the AI stack vs. ~7% for applications. Class 3 zooms inside the compute layer to ask: *who wins inside compute?*

Three competing answers are surfaced:
- **NVIDIA** (silicon) — captures the bulk of the dollar today via gross margin (~75%+) on GPU sales.
- **Hyperscalers** (Azure / AWS / GCP) — capture the recurring rent on top of NVIDIA, but face balance-sheet constraints once individual training runs cost $5–10B.
- **Neoclouds / data center operators (Crusoe, CoreWeave, Lambda, Nebius)** — capture the *spread* between cheap power + fast build + bulk GPU procurement and a price still substantially below hyperscaler list. The bear case: this spread compresses as hyperscalers catch up on price and as GPU depreciation accelerates with each NVIDIA generation.

Lochmiller's bet — and the reason he's the Class 3 guest — is that **vertical integration into power** makes Crusoe structurally cheaper than hyperscalers and structurally faster than co-los, which is the only way a neocloud earns a durable margin. The lecture is essentially the *ground truth* test of Apoorv's value-stack thesis: if the data center layer can earn 30%+ EBITDA margins on long-dated contracts at gigawatt scale, the AI supercycle's profit pool is wider than just NVIDIA + the hyperscalers, and infrastructure equity (public and private) re-rates accordingly.

The connecting thread to Class 1 (semis / NVIDIA) and Class 2 (model labs) is **flow of dollars**: tokens generated by labs → revenue paid to clouds → capex deployed into data centers (Crusoe) → GPU orders to NVIDIA → fab orders to TSMC. Class 3 is the layer where physical-world constraints (power, water, permitting, construction labor, supply chain for transformers and switchgear) become binding on what AI can actually compute.

## Sources used to reconstruct this summary

- MS&E 435 official site & materials page (`https://mse435.stanford.edu/`, `https://mse435.stanford.edu/materials.html`) — could not be fetched from this environment due to a self-signed cert chain; referenced via search snippets only.
- MS&E 435 YouTube channel (`https://www.youtube.com/@MSE435EconomicsofAI`).
- Class #3 video itself (`https://www.youtube.com/watch?v=4zk-hJ50vmU`) — title and channel only; transcript not accessible.
- Apoorv Agrawal, *The Economics of Generative AI* and *Two Years Later* (apoorv03.com).
- Sakeeb Rahman, summary post on Threads describing the course structure and Apoorv's "79% / 7%" framing.
- Sequoia *Inference* podcast — "The Data Center is the New Unit of Compute" with Chase Lochmiller.
- Acquired / ACQ2 — "Saving the Planet with Better AI Data Centers" with Chase Lochmiller.
- McKinsey — "How Crusoe powers and transforms AI with stranded energy."
- Madrona — "The Infrastructure of Intelligence: Inside Crusoe's AI Factory in Texas."
- Bain Capital Ventures — "Crusoe Climb: Betting on Power Before AI Was Cool."
- Crusoe.ai newsroom: Abilene 1.2 GW expansion, 900 MW Microsoft campus, Wyoming/Tallgrass 1.8 GW (scaling to 10 GW), Crusoe Spark modular factories, 4.5 GW gas allocation.
- Data Center Dynamics, Data Center Frontier, Tom's Hardware, The Register — coverage of Stargate cancellation and Microsoft/Meta pickup of Crusoe capacity.
- mlq.ai neocloud research and McKinsey "Neoclouds' challenges and next moves" — for industry benchmark pricing ($34 vs $98/hr; $155–160/kW).

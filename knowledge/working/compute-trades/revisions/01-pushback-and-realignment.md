# Compute-Trades — Deep Pushback, Alignment, and Inconsistencies

**Audit target:** `content/blog/compute-trades.mdx` (revision in tree as of 2026-05-11)
**Anchor sections under review:** "The allocation," "Benchmarking against Situational Awareness LP," "What breaks the thesis," and the explicit *exclusion* of power infrastructure from the core allocation.
**Method:** primary sources only where available (SEC EDGAR, FERC, LBNL, arXiv, company 10-Q/earnings). Analyst inference is marked `[INFERENCE]`. Author opinion is marked `[OPINION]`.

The post is built on a single thesis sentence: **"Margin flows to whoever owns the layer that cannot be scaled on demand-signal timelines."** This document tests every allocation line in the post against that thesis, against SA's actual disclosed book, and against three structural risks the post under-weights. The goal is to find every place where the *current* allocation does not obey the *stated* framework — and either correct the framework, the allocation, or surface the inconsistency honestly to the reader.

---

## Part 1 — The SA benchmark is built on three factual errors

The post's "Benchmarking against Situational Awareness LP" section is the most-citable comparison in the piece and the easiest one to get wrong, because it leans on a 13F snapshot without the surrounding filings. Three corrections are load-bearing.

### 1.1 — The "no Nvidia / TSMC" claim is wrong-for-the-right-reason

**What the post says:** *"SA has no Nvidia. Our read: Nvidia's disclosed $90B+ long-term contracts ring-fence near-term margin."*

**What the filings actually show:** SA's Q3 2025 13F (period 2025-09-30, filed via SEC EDGAR CIK 0002045724) disclosed **PUT options** against the entire semi complex:

| Position | Q3 2025 value | Q4 2025 |
|---|---|---|
| NVDA puts (1.6M sh underlying) | $298.5M | gone |
| TSM puts (270K sh) | $75.4M | gone |
| AVGO puts (230K sh) | $75.9M | gone |
| MU puts (300K sh) | $50.2M | gone |
| SMH (VanEck semi ETF) puts | $195.8M | gone |

Source: `https://www.sec.gov/Archives/edgar/data/2045724/000204572425000008/SALP13FinfotableQ3.xml`.

This changes the analytical claim in two ways:

1. **The post should not cite "no Nvidia" as a thesis-validating data point.** SA was actively *short* (via puts) the consensus semi complex through most of 2025. That's a stronger signal than "absent from the book," and it points the opposite direction from the post's framing — SA was hedging *against* the names the post is long.
2. **The Q4 unwind is itself an event worth interpreting.** [INFERENCE] Two readings: (a) SA closed the hedge because conviction in AI capex durability rose to the point that the paired short was a tax — bullish for the long names the post holds; or (b) the puts were bleeding theta during the H2 2025 melt-up and were closed under cost pressure — neutral, possibly bearish, for the same names because it would suggest SA's own conviction in the hedge thesis weakened. Without further disclosure or a Patel/Aschenbrenner interview clarifying, we cannot distinguish (a) from (b). The post should acknowledge the ambiguity rather than picking the bullish read by default.

**Also: ASML never appears in any SA 13F because ASML is a foreign issuer not on the SEC 13F-reportable list in the way TSM ADRs are.** "SA has no ASML" is mechanically meaningless. Strike it from the comparison.

### 1.2 — The leverage number ("$5B gross on $380M AUM") is off by ~3.5×

**What the post implies:** SA runs ~13× gross-to-net leverage, "structurally fragile to timing errors."

**What the primary filings actually show:**

- **Form ADV (2026-03-30):** Regulatory AUM = **$9,278,344,000** across 2 pooled vehicles (master-feeder structure).
- **Form D/A (2026-03-10), onshore vehicle:** Total interests sold = **$1.762B** to 93 investors.
- **Q4 2025 13F:** $5.517B disclosed long US-equity exposure.
- **Fortune (2026-03-05):** Reports "more than $1.5 billion under management" (capital, not RAUM).

Real ratio: **$5.5B disclosed 13F long / ~$1.8B equity capital ≈ ~3× gross leverage.** Comparable to a typical Tiger-cub long-short book, not the "structurally fragile" framing in the post. The "$380M AUM" figure circulating in older Substack writeups (linas.substack, etc.) is stale — from an earlier ADV before SA scaled.

**Why this matters for the post's argument:** the post leans on the SA-leverage point to justify *unlevered* exposure as "trading max upside for structural durability." That contrast is real but smaller than implied. A 3× book can absorb a 25% drawdown on a single concentrated position without forced liquidation; a 13× book cannot. The fragility argument should be rebuilt around **concentration** (top 5 = 64% of book, BE + CRWV alone = 38%) rather than gross leverage. Concentration is the actual fragility vector.

### 1.3 — The CORZ + CRWV positions are not two bets, they're one

The post lists CRWV ($1.21B), CORZ ($419M, 9.4% stake per 13D/A 2025-10-14), and IREN ($329M) as if they represent three independent BTC-miner-pivot bets. They do not.

- **CRWV's largest customer is Microsoft** (>50% of revenue, per S-1).
- **CORZ's largest customer is CoreWeave** (the Denton, TX site hosts ~12 EH/s of CRWV's GPU compute via a 12-year contract worth ~$9.7B, per CORZ 8-K Jun 2024).

So **CORZ is structurally a CoreWeave derivative — long CORZ is long the same end-customer (Microsoft) and the same operator (CRWV) one layer up.** The combined position is $1.63B (29% of the disclosed 13F book) on what is, economically, the same trade. The post's "concentrated AI-infra book" framing under-counts how concentrated.

**The investable insight here is the inverse of the post's read:** if you wanted to express the same conviction without the redundancy, the cleaner expression is **CRWV common + CORZ put-spread** (capture the CRWV beta, hedge the operational fragility of the host). SA is long both, which means SA is implicitly long the host's execution risk too. That is a *more* aggressive position than the post represents, not a more diversified one.

---

## Part 2 — Why SA built the book this way (the steelman)

The post correctly identifies SA's stance as "physical infrastructure over algorithms." But it does not explain *why* SA went there structurally. The actual reasoning, reconstructed from Aschenbrenner's June 2024 *Situational Awareness* essay, his Dwarkesh appearance (2024-06-04), and the Fortune coverage (2025-10-08 anchor LPs, 2026-03-05 thesis paraphrase):

### 2.1 — The Aschenbrenner essay's load-bearing claim is *trillion-dollar clusters*

The 165-page essay's central economic claim is that by 2027–2028, frontier training clusters cross $100B in capex per cluster and the binding constraint becomes electricity ("the 100GW cluster"), not chips. The essay devotes Chapter II.IV explicitly to power, with the framing that **AI scaling will consume single-digit percent of US electricity by 2028 and double-digit percent by 2030**, requiring new generation at WWII-mobilization tempo.

If you actually believe that framing, the investable corollary is mechanical:

- **Chip designers (NVDA, AVGO)** capture *current* margin but the multiple is already pricing in scaling. Asymmetry is poor.
- **Foundries (TSM, ASML)** are physically rate-limited but priced as such. Asymmetry is moderate.
- **The site-and-substation layer** is the layer the market has under-priced *because* it never mattered as a binding constraint until ~2024. A pre-existing 200MW interconnection at a powered site with cooling water rights is the asset that cannot be reproduced inside a 3-year capex window. Asymmetry is high.

This is why SA went heavy on: (a) Bloom Energy (behind-the-meter generation that sidesteps interconnect queues), (b) BTC-miner-pivots (existing interconnections and substations), (c) Lumentum/Coherent (the only layer between racks once you've built the site), and (d) Intel calls (binary turnaround bet on a *second* viable advanced foundry — pure optionality with defined loss).

The book is internally coherent *as an Aschenbrenner-essay expression*. The post's framework — "weight by bottleneck tightness, semis are 45%" — is a different thesis, not a refinement of SA's. The comparison section should make that distinction explicit rather than treating SA as a peer that arrived at "the same thesis with different weights." It's a *different thesis* about which layer is binding.

### 2.2 — The Bloom Energy concentration is the trade

SA went from $44M BE in Q3 to $911M in Q4 — a 20× increase, the single biggest conviction move in the entire file, including layered calls on top of common.

**The investable reasoning, primary-sourced:**
- Bloom solid-oxide fuel cells deploy in ~90 days on-site, behind-the-meter, sidestepping the interconnect queue entirely (Bloom data-center page, Brookfield $5B partnership).
- Oracle MSA covers 2.8GW of fuel-cell capacity; AEP deal covers 1GW worth $2.65B.
- Bloom is scaling fuel-cell manufacturing from ~1GW/yr (2025) to ~2GW/yr (end-2026).

**The bear case the post doesn't acknowledge:**
- BE trades at ~119× forward P/E (Whalesbook / Seeking Alpha aggregations as of 2026-03). The cell technology itself is not a moat — FuelCell Energy, Plug Power, Doosan HyAxiom all compete; Bloom's moat is install base + Brookfield channel only.
- Unit economics still partly indexed to natural gas; if NG prices rise under LNG-export and AI-driven demand (likely), behind-the-meter economics compress against grid.
- 2GW/yr manufacturing capacity is a *ceiling*, not a floor. Against ~30+GW of frontier-lab demand by EOY 2027 (per the post's own lab-math section), Bloom's TAM share is structurally <10% even with perfect execution.

**[OPINION]** The Bloom trade is correct in direction (time-to-power is the asset) but priced for flawless execution against a manufacturing ceiling that is small relative to the demand it serves. The post should engage with this position specifically rather than treating it as a generic "power" line item. If you don't have BE in your book and SA has it at 16.5% of disclosed long, you should explain why your time-to-power constraint thesis doesn't lead you to the same position.

---

## Part 3 — Where the post's allocation actually disobeys its own framework

The post's central sentence — *margin flows to the layer that cannot be scaled on demand-signal timelines* — implies a specific ranking. Apply the test strictly:

| Layer | Can it be scaled on a <2yr signal? | Allocation in post | Framework-consistent? |
|---|---|---|---|
| EUV (ASML) | No. ~70 tools/yr is a hard physics ceiling. | 20% | ✅ |
| Foundry leading-edge (TSM) | No. 3–4yr capex-to-production. | 15% | ✅ |
| Foundry leading-edge (Samsung) | No, but yield problem is binary. | 10% | ⚠ — contrarian, not bottleneck |
| HBM (MU/SK Hynix/SNDK) | Partially. HBM4 ramps 2026–2027. | 10% | ⚠ — see Part 4 |
| Chip design (NVDA) | Yes — multiple compresses on any algorithmic shock or custom-silicon win. | 14% | ❌ — framework-violating |
| Chip design (AVGO) | Partially — every ASIC routes through Broadcom IP. | 7% | ✅ |
| Neocloud (CRWV/ORCL) | **Yes.** Given GPUs + power, this layer is exactly the one that can be reproduced. | 9% | ❌ — framework-violating |
| Optical (COHR/LITE) | No. Coherent-optics supply is concentrated and cluster-scaling is superlinear. | 7% | ⚠ — probably underweight |
| Optionality (INTC calls) | Binary. Lottery ticket. | 3% | ✅ as sized |
| **Power infrastructure** | **No. Worst constraint of all (Part 4).** | **0%** | ❌ — biggest gap |

Two positions that the framework would reject and one that the framework would demand:

### 3.1 — Why NVDA at 14% violates the post's own thesis

The post defends NVDA on the basis of "$90B+ long-term contracts ring-fence near-term margin." That argument is *factual but framework-irrelevant*. The framework asks: *can this layer be scaled on demand-signal timelines?* Nvidia's substrate (TSMC N3/N2 + HBM) is rate-limited, but Nvidia itself — as a margin-capturing entity — is exposed to two scaling vectors the framework would flag:

1. **Custom silicon (Trainium, TPU, MTIA, MAIA) is exactly the "scale-on-demand-signal" layer.** Hyperscaler ASIC programs ramped in <24 months from announcement to first production silicon (TPU v4 → v5 was 18 months; Trainium2 → Trainium3 on TSMC 3nm was ~12 months between announcements). CUDA lock-in is the moat; that moat erodes asymmetrically — slowly under stable workloads, suddenly under a new workload category (e.g., the MoE+EP-dominant 2026 stack rewards architectural co-design with the silicon, which is exactly what custom ASICs deliver).
2. **The Hopper useful-life data point (7–8 years per Patel, Apr 2026) cuts directly against Nvidia's upgrade-cycle revenue assumption.** If H100s keep earning rental for 8 years, Nvidia's H200/B200/Rubin/Vera revenue is incremental rather than replacement. That's a *bull case for total capex but a bear case for Nvidia's share of incremental margin.*

**[OPINION] The defensible NVDA weight under the post's own framework is ~7%, not 14%.** Either the framework should explicitly carve out an "incumbent-with-near-term-rents" sleeve (in which case acknowledge NVDA is in that sleeve, not the bottleneck sleeve), or the weight should compress and migrate to AVGO + COHR/LITE which the framework would prefer.

### 3.2 — Why CRWV/ORCL at 9% violates the post's own thesis

This is the cleanest case of framework violation. The post's defense is *"CoreWeave 98% on 3+yr contracts — assets appreciate as inference demand grows."* That argument concedes the point — the contracted revenue is the *only* moat, because the underlying asset (a rented data center with rented GPUs) is the literal definition of a layer that can be scaled on demand-signal timelines.

Patel's own data point ($1.40/hr build cost vs $2.40/hr rental contracts = ~70% gross margin) is **not a moat indicator, it's a sucker-bait indicator** — 70% GMs on a CAPEX-intensive business with rentable inputs are exactly the kind of margin that compresses fastest. The CRWV trade works *only* in the supply-constrained window before Blackwell oversupplies or the next-gen Rubin cycle floods rental supply. That window is ~2026, possibly 2027 — short-duration by the post's own catalyst tracker.

**[OPINION] The CRWV/ORCL position should be sized as a tactical 2026 trade with a defined exit catalyst (when H200/B200 rental prices roll over), not as a structural allocation. 9% is too high if the framework is durable-margin-at-the-bottleneck.** SA is heavy here for a *different* reason — the CORZ+CRWV pair is a powered-site bet, not a GPU-rental bet. If you're long CRWV without CORZ, you're long the wrong leg.

### 3.3 — Why COHR/LITE at 7% is probably underweight

The disaggregated-serving derivation in the post is the cleanest mechanical argument in the entire piece: prefill/decode pool separation requires RDMA between pools (~620MB KV cache per 2K-token Llama-70B prefill must traverse 400-800Gbps optical), and the architecture is shipping in production now (DistServe, Splitwise, Mooncake). That's a *physics-not-narrative* trade.

Cluster-scaling math says optical demand scales **superlinearly** with cluster size (every doubling of GPUs requires ~2.5× the optical links because of east-west traffic patterns). Lumentum and Coherent are the two suppliers with credible volumes; II-VI's merger with Coherent put ~60% of the high-power InP laser market under one roof. SA holds LITE at $479M (5th-largest position) and added COHR at $89M — directional agreement at materially higher weight.

**[OPINION] 7% combined is conservative against the framework's own derivation. Defensible weight is closer to 10–12%, funded by compressing NVDA.**

---

## Part 4 — The biggest hole: power is not de-bottlenecked

The post excludes power infrastructure entirely, citing Patel's March 2026 Dwarkesh framing that *"US power is no longer the binding constraint — behind-the-meter gas + peaker-displacement can unlock a non-trivial share of US grid capacity."*

This is the single most fragile assumption in the post. The evidence for the counter-position is overwhelming and primary-sourced.

### 4.1 — Grid interconnect queues are getting worse, not better

LBNL *Queued Up: 2025 Edition* (data through 2024-12-31): ~10,300 active projects representing 1,400GW of generation + 890GW of storage waiting in interconnection queues. **Median time from request to commercial operation has doubled** from <2 years (projects built 2000–2007) to **>4 years (2018–2024)**. PJM (which contains Northern Virginia / Loudoun County, the largest data-center market in the world) is the worst — secondary trackers cite ~8 years application-to-COD in 2025. Dominion's NoVA territory faces ~4,000MW of new data-center load by 2028 against ~2,100MW of substation headroom.

**FERC's December 18, 2025 order directing PJM to write colocation rules is itself an admission that the queue is broken.** This is the same FERC that **rejected the Talen-Amazon Susquehanna ISA twice** (Nov 2024 2-1, then again April 2025) — meaning behind-the-meter at existing nuclear is now actively legally contested. Talen sued FERC in Jan 2025.

ERCOT: ~410GW of large-load interconnection requests as of March 2026, ~87% data centers. **Texas SB 6 (signed June 2025)** now requires $50,000/MW of cash collateral ($50M per GW) before a large load can interconnect — this *lengthens* practical delivery timelines, not shortens.

### 4.2 — Behind-the-meter gas has a ceiling defined by OEMs

The post treats behind-the-meter gas as elastic. It is not.

- **GE Vernova Q1 2026:** 44GW heavy-duty gas-turbine backlog + 12GW of slot reservations (56GW total) stretching into 2029–2030; production target ramping from ~50 to ~80 units/yr by 2026.
- **Mitsubishi Power:** sold out into 2028.
- **Siemens Energy:** backlogs through 2030; ramping to 70–80 heavy-duty units/yr.
- **RMI / IEEFA (Oct 2025):** both characterize this as a structural multi-year shortage.

Aero-derivatives (LM2500/LM6000) and Bloom SOFCs are the pressure-release valves. Bloom is scaling from ~1GW/yr to ~2GW/yr by end-2026. **2GW/yr against multi-hundred-GW of demand is rounding error.**

Even the showcase behind-the-meter deployments are slow:
- **xAI Memphis Colossus** installed 35 turbines under a permit allowing 15; the major-source permit was granted retroactively, and SELC/NAACP appeals are pending. The *legal* permitting reality is contested, not just slow.
- **Stargate Abilene (OpenAI/Crusoe)** is being powered by 29 GE Vernova LM2500XPRESS units (~1GW) — but the supply chain disclosed by Crusoe for the *next* 4.5GW does not yet have committed delivery slots.
- **Meta Hyperion (Richland Parish, LA)** was approved by LPSC for 3 Entergy gas units, then tripled to **10 units / ~7GW** — but Entergy's own filings put **first two units online 2028, third unit 2029**. That's the tell: even with a captured PUC and willing utility partner, first power is 2+ years out.

### 4.3 — Large power transformers are the under-priced choke point

Wood Mackenzie (Aug 2025): US transformer demand up **119% since 2019**. Nikkei: **Hitachi Energy LPT lead times at 30–40 months** with industry-wide quotes reaching 210 weeks (~4 years). This binds *regardless of generation source* — you cannot connect behind-the-meter gas to a GPU rack without LPTs and GSU step-ups.

- Hitachi Energy's $457M South Boston, VA plant doesn't reach full capacity until 2028.
- HD Hyundai's Alabama expansion targets initial production 2027, full ramp 2028.
- Wood Mac projects the deficit shrinks from 100% (2025) to <10% by 2030 — meaning **the binding period is exactly the 2026–2029 buildout window the post is allocating around.**

This is the cleanest example of a layer that fits the post's own framework — *cannot be scaled on demand-signal timelines, hard physical bottleneck, no second source at scale* — and is allocated 0%.

### 4.4 — Nuclear is real but slow and legally contested

- **Crane Clean Energy Center (TMI Unit 1, 835MW, Microsoft PPA):** Constellation pulled the in-service date to 2027; DOE issued $1B loan Nov 2025. *One reactor.*
- **Palisades (Holtec, 800MW):** restart slipped from end-2025 to Q1 2026; NRC still requesting steam-generator repair docs as of Feb 2026.
- **SMRs:** Holtec submitted its Palisades twin SMR-300 application Jan 2026; NRC safety/EIS *not expected until H1 2027*; commercial operation 2030+. NuScale UAMPS cancelled (2023). Vogtle 3&4 came in 7 years late, $17B over budget. **That's the lived precedent.**

Nuclear restarts give you ~2GW by 2027 against ~30GW of frontier-lab demand. The math doesn't close.

### 4.5 — The investable names if power IS binding

| Ticker | Bull case | Bear case |
|---|---|---|
| **GEV (GE Vernova)** | 44GW gas backlog + grid (transformers, HVDC); $163B total backlog Q1 2026. Best-positioned single name. | Cycle peak; margin reversion when turbine deflation hits 2028. |
| **VRT (Vertiv)** | $15B AI backlog, ~2.9× book-to-bill Q1 2026, 30% organic growth. | Extreme multiple (~50× fwd); hyperscaler concentration. |
| **ETN (Eaton)** | Switchgear/breaker pricing power; transformer-adjacent. | Diversified industrial drag. |
| **CEG / VST / TLN** | Behind-the-meter premium *if* FERC reverses Susquehanna. | Without FERC reversal, this is merchant power beta to AI — still positive, less binary. |
| **BE (Bloom)** | 2.8GW Oracle MSA + 1GW AEP deal + 90-day deployment. | 119× P/E; 2GW/yr capacity ceiling caps bull case. |
| **8001.T (Mitsubishi Heavy)** | Sold out through 2028; cleanest pure-play. | FX/governance overhang for USD investors. |

### 4.6 — The steelman of Patel's "power is no longer binding"

For Patel to be right, four things must hold simultaneously:

1. Gas-turbine OEMs hit ~30–40% production *growth* (not steady ramp). [Currently partial — GEV's 50→80 unit/yr target is ~60% growth but contingent.]
2. Air-permit pipelines like Memphis are not successfully enjoined. [Coin flip; SELC/NAACP track record is mixed.]
3. AI siting becomes fully nomadic — campuses move to wherever power exists (Wyoming, Louisiana, west Texas) rather than where fiber/latency dictates. [Breaks for low-latency inference workloads, holds for training.]
4. FERC reverses on colocation or PJM's new rules legalize behind-the-meter at scale. [Coin flip.]

**The honest re-reading of Patel's claim is:** *"The 2024-vintage form of the power constraint (gross generation shortage) has eased. The 2026-vintage form (interconnect queues, transformers, OEM backlogs, legal colocation rules) is different and still binding."* That is not the same as "power is no longer the binding constraint" — it is a *different* binding constraint with different equities. The post should restate Patel's claim accurately rather than inheriting it.

---

## Part 5 — Memory: the right direction, the wrong sizing

The post allocates 10% to MU + SK Hynix + SNDK on the basis that HBM consumes 4× the wafer area per GB versus standard DRAM and demand is structurally accelerating. Direction is correct. Sizing is too generous because the post's own "what breaks the thesis" section names the algorithmic-risk vector without pricing it.

### 5.1 — TurboQuant (Feb 2026) — what the selloff actually meant

Google's TurboQuant paper (arXiv 2504.19874, ICLR 2026 accepted) achieves **3.5 bits/channel at quality neutrality, 2.5 bits/channel at marginal degradation** — 4–6× compression vs BF16, calibration-free.

On March 25, 2026, MU fell ~3%, SNDK ~5.7%, WDC ~4.7%, STX ~4%. MU had already tumbled ~20% across six sessions into that print. **The cleanest analyst read (Wells Fargo, picked up in May rebound coverage):** NAND carries the impact, not HBM/DRAM. TurboQuant compresses *active* KV in HBM, where Jevons demand absorption is most likely.

**Calling it a "memory selloff" conflates SNDK (~all NAND) with MU (~21% NAND in Q2). The post's MU thesis should not be marked down on TurboQuant; the SNDK leg of the basket should be.**

Production status: SGLang feature request open (issue 21618); llama.cpp has unofficial port. **Not in vLLM or TensorRT-LLM as a first-class feature yet.** Two-quarter lag minimum before serving frameworks ship it by default. So the *direct* near-term threat is contained, but the *indirect* threat — hyperscalers re-underwriting Rubin-era orders against TurboQuant-enabled effective HBM capacity — is the transmission mechanism.

### 5.2 — MLA retrofit is closer to production than the post acknowledges

- **TransMLA** (arXiv 2502.07864) — converts any GQA model to MLA; on Llama-2-7B compresses 93% of KV and reports 10.6× speedup at 8K context.
- **MHA2MLA** (arXiv 2502.14837, ACL 2025) — retrofits with **0.3–0.6% of original training data**.

The post's framing — "adoption outside DeepSeek has been slow" — is correct *for inference*, but the retrofit literature changes the trajectory. The honest barriers to closed-lab adoption are mechanical: (a) MLA adds decode-time compute to reconstruct K/V (bad trade on bandwidth-rich, FLOP-poor pre-Blackwell), (b) doesn't compose with FlashAttention kernels, (c) closed labs have GQA-tuned long-context infra (paged KV, prefix caching) and won't refactor mid-cycle.

**Trigger for adoption: next-generation pretraining run from scratch.** 18–30 month horizon. The risk window for MU's HBM thesis cashes out in the 2027–2028 vintage — when Rubin orders get placed against a serving stack that has compounded MLA-style architectural compression + NVFP4 KV + sliding window for 18 months.

### 5.3 — The stacked upper bound

Compose the levers a 2027 production stack could plausibly run:
- MLA-style architectural compression: ~4× vs GQA
- NVFP4 KV vs FP8: 2× (Blackwell-only today; Rubin-default by 2027)
- Gemma-2-style 1:1 sliding/global mix: ~2× effective
- Prefix caching delta: ~1.2× incremental over today's 84–92%

**Multiplicatively: 16–20× per-token KV reduction vs today's GQA-FP8 baseline.** Plausibly 30× with eviction (StreamingLLM-style).

Against ~70% YoY HBM bit-demand growth, a 20× one-shot efficiency win delivered across 2026–2028 is a **~3 doublings credit** — roughly four years of demand growth absorbed in two years. That alone can take HBM bit-demand growth from ~70% to **sub-30%**, and in a downside case sub-20%, even without token volume decelerating.

### 5.4 — The supply side cushions but doesn't save

- SK Hynix HBM4 mass production slipped to end of Q1 2026; capacity ramp postponed from Q2 to Q3 (TrendForce 2026-01-09). M15X fab starts at ~10K wpm.
- Micron HBM4 1-beta high-yield ramp Q2 2026.
- Samsung +50% capacity by year-end (still yield-constrained).
- HBM3E pricing +20% for 2026.
- ASIC HBM demand alone +80% in 2026.

**The supply ramp is back-half 2027.** That is the exact window when the algorithmic compression stack finishes compounding. The risk is not "memory thesis is wrong" — it's "memory thesis is right for 18 months and then crosses over."

### 5.5 — The Jevons defense — when does it break?

The post leans on Jevons (every prior efficiency win absorbed by demand). That has held. The pattern breaks when (a) the efficiency win lands faster than capex can re-underwrite, *and* (b) the win lands on a serving substrate already saturated with sunk capital. NVFP4 KV fits both: ships in TRT-LLM now, no retraining required, ~2× effective HBM capacity on the exact GPU class hyperscalers bought in 2026 against FP8 economics.

**The mechanism that breaks Jevons isn't consumer demand failing — it's the next capex cycle being re-rated on the prior cycle's efficiency.** A hyperscaler that placed Blackwell orders against FP8 economics and discovers in mid-2026 that NVFP4 KV gives them 2× the underwritten serving capacity will revise Rubin orders downward, not upward. That's the transmission chain to MU's multiple.

**[OPINION] The defensible memory allocation is ~7%, weighted ~5% SK Hynix (HBM4 monopoly economics hold longest) + ~2% MU. Drop SNDK from the basket entirely (NAND is the actual TurboQuant casualty and SK Hynix carries the cleaner HBM exposure anyway).**

---

## Part 6 — Synthesis: the recommended revision

Apply the corrections above and the allocation reshuffles like this:

| Layer | Current | Recommended | Why |
|---|---|---|---|
| ASML | 20% | 20% | Hold — the strongest framework-consistent position |
| TSM | 15% | 15% | Hold — Taiwan tail risk priced via sizing |
| Samsung Foundry | 10% | 7% | Contrarian, not bottleneck; trim |
| Memory (SK Hynix + MU) | 10% | 7% | Drop SNDK; weight to HBM monopoly |
| NVDA | 14% | 7% | Framework-violating at 14%; size to incumbent-rents sleeve |
| AVGO | 7% | 9% | ASIC channel is more durable than NVDA |
| CRWV/ORCL | 9% | 5% | Tactical 2026 trade, not structural; defined exit |
| COHR/LITE | 7% | 10% | Underweight against framework's own derivation |
| INTC calls | 3% | 3% | Hold — correctly sized as lottery |
| **Power infrastructure (GEV + VRT + ETN + BE)** | **0%** | **17%** | **The biggest gap; multiple cleanest framework-consistent names** |
| Total | 95% (rounding) | 100% | |

**Power split (suggested):** GEV 7% + VRT 4% + ETN 3% + BE 3%. GEV is the cleanest single name (gas + grid + transformers under one ticker); VRT is the highest-conviction beta to liquid-cooling buildout; ETN is the transformer-adjacent play; BE is the time-to-power optionality SA is heavily long.

**Concentration check:** the revised book is ~52% in foundry+EUV+memory (the three framework-strongest layers), ~16% chip-design, ~15% optical+neocloud, ~17% power, ~3% optionality. Top three positions (ASML 20%, TSM 15%, GEV 7% — or COHR/LITE 10% combined) constitute ~45% of book vs ~45% in the current post (ASML+TSM+Samsung) — concentration unchanged, but rotated toward the binding bottleneck the post itself defines.

---

## Part 7 — What the post should change in the prose

Even before reweighting, three textual changes:

1. **The SA comparison should be rewritten** to acknowledge: (a) SA was short the semi complex via puts through Q3 2025; (b) SA's leverage is ~3× not ~13×; (c) CORZ is structurally CRWV-derivative; (d) BE is SA's single biggest conviction bet, not a basket entry; (e) SA's thesis is *different* from this post's, not a corroborating peer.

2. **The "no power" paragraph should be replaced** with a Patel-claim-deconstruction: "Patel argues the *2024-vintage* power constraint (gross generation) has eased. The *2026-vintage* constraints (interconnect queues, LPT lead times, OEM backlogs, FERC colocation rules) are different and still binding. We allocate accordingly."

3. **The NVDA defense should be honest:** Nvidia at 14% is an incumbent-rents bet, not a bottleneck bet. The framework would weight it lower; the allocation chooses to overweight on near-term contract visibility. Acknowledge the choice rather than reasoning past it.

---

## Appendix — Primary sources

**SA filings:**
- Q4 2025 13F: `https://www.sec.gov/Archives/edgar/data/2045724/000204572426000002/SALP_13FQ425.xml`
- Q3 2025 13F: `https://www.sec.gov/Archives/edgar/data/2045724/000204572425000008/SALP13FinfotableQ3.xml`
- Form ADV (2026-03-30): $9.28B RAUM
- Form D/A (2026-03-10): $1.762B onshore interests sold
- Fortune (2026-03-05): "more than $1.5B under management" + thesis paraphrase
- Fortune (2025-10-08): anchor LP disclosure (Collison ×2, Friedman, Gross)

**Power infrastructure:**
- LBNL *Queued Up: 2025 Edition* — `https://emp.lbl.gov/publications/queued-2025-edition-characteristics`
- FERC PJM colocation order (2025-12-18) — `https://www.ferc.gov/news-events/news/ferc-directs-nations-largest-grid-operator-create-new-rules-embrace-innovation-and`
- FERC Talen-Amazon Susquehanna ISA rejections (2024-11, 2025-04)
- Texas SB 6 (2025-06)
- GE Vernova Q1 2026 investor materials (44GW backlog + 12GW reservations)
- IEEFA *Global Gas Turbine Shortages* (2025-10); RMI gas-turbine analysis
- Nikkei Asia + Wood Mackenzie on Hitachi Energy 30–40 month LPT lead times
- Constellation DOE $1B loan release (2025-11)
- NRC Palisades + Holtec SMR-300 dockets
- Vertiv Q1 2026 release ($15B backlog, ~2.9× book-to-bill)
- Bloom Energy / Oracle 2.8GW MSA; Bloom / AEP $2.65B 1GW deal

**Memory + algorithmic risk:**
- TurboQuant: arXiv 2504.19874 (ICLR 2026)
- TransMLA: arXiv 2502.07864
- MHA2MLA: arXiv 2502.14837 (ACL 2025)
- Jamba: arXiv 2403.19887
- NVIDIA NVFP4 KV cache blog: `https://developer.nvidia.com/blog/optimizing-inference-for-long-context-and-large-batch-sizes-with-nvfp4-kv-cache/`
- vLLM quantized KV cache docs
- SGLang NVFP4 KV request (issue 11907); SGLang TurboQuant request (issue 21618)
- TrendForce HBM4 race (2026-01-09)
- TrendForce ASIC HBM demand +80% for 2026 (2025-07-21)
- SemiAnalysis: *Scaling the Memory Wall* — HBM roadmap

**Original post under review:**
- `content/blog/compute-trades.mdx` (this repo, as of 2026-05-11)

---

*End of revision document. Working artifact — move out or delete when the artifact ships to the post itself.*

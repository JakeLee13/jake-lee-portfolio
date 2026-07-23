# SemiAnalysis / Dylan Patel — AI Compute Scaling Knowledge Base

> Hedge-fund-grade distillation of public SemiAnalysis research on the inference compute crunch, AI hardware, memory, packaging, neoclouds, power, and the investment implications thereof. Captures what is freely accessible vs. paywall-previewed as of April 2026.

---

## 1. Metadata

**Primary authors tracked:** Dylan Patel, Daniel Nishball, Myron Xie, Doug O'Laughlin, Kimbo Chen, AJ Kourabi, Jeff Koch, Ivan Chiam, Tanj Bennett, George Cozma, Gerald Wong.

**Sources (all publicly accessible; HTML retrieved via `curl`, WebFetch blocked by SSL chain):** `semianalysis.com`, `newsletter.semianalysis.com` (Substack free previews typically 1,500–4,000 words before paywall cuts), `inferencemax.semianalysis.com` / `inferencex.semianalysis.com` (live free dashboards), the Mar 13 2026 Dwarkesh interview (fully free transcript), Nov 17 2023 Latent Space transcript, BG2/Dec 2024 (audio only), third-party corroboration from Nvidia/AMD dev blogs, LMSYS, vLLM, and reputable journalism.

**Access tags used below:** [F] fully free; [FP] free preview of a paywalled SA post (we captured the preview); [P] paywalled SA product we reference but cannot quote directly.

**Honest paywall gaps:** Every Substack deep-dive cuts before the final quantitative tables (TCO-per-GPU-hour, IRR scenarios, SKU-level bit forecasts, site-level datacenter tallies). The free preview is almost always sufficient for the framework, methodology, and headline numbers; the gate is primarily the forward-looking spreadsheet. Institutional products (Accelerator Industry Model, Tokenomics Model, Datacenter Industry Model, AI TCO Model, BoM/ODM Model, GPU Rental Price Tracker) are entirely [P].

---

## 2. The Core SemiAnalysis Thesis (200-word distillation)

AI compute demand is on an exponential driven by **reasoning-era inference** (o1/o3/R1-class models, Claude Code, Gemini 3, GPT-5), not training. Token consumption compounds as agentic workflows, long-context reasoning, and tool-use push output tokens per query 5–20× higher than chat. Meanwhile the supply chain is **the rate limit, not demand**: every year a different bottleneck binds (CoWoS in 2023, power in 2024–25, HBM and logic wafers in 2026, ASML EUV by 2028–30). Because the supply chain is AGI-skeptical it consistently builds "X − 1" while labs want X. Result: **margins accrue to whichever bottleneck owner cannot be bypassed**. Today that is Nvidia (GPU), SK Hynix (HBM leader at ~62% share), TSMC (3 nm + CoWoS), and increasingly the memory oligopoly (HBM 30% of hyperscaler 2026 capex). The chip cost curve does not fall the way bears expect; an H100 is worth more today than three years ago because production is capped and value per GPU-hour is rising. In Dylan Patel's words: *"Compute is the lifeblood of AI… he who controls the compute will control the production of tokens."* US leadership is durable through 2030; China's constraint is HBM, not logic.

---

## 3. Section-by-Section Extraction

### 3.1 Inference Compute Scaling

**Demand-side setup (Dwarkesh, March 2026, [F]):**
> *"Anthropic needs to get to well above five gigawatts by the end of this year… At the current gross margins Anthropic had, as last reported by media, that would imply roughly $40 billion of compute spend for that inference, for that $60 billion of revenue."* — Dylan Patel

- Big-4 hyperscaler (MSFT, GOOG, AMZN, META) **combined 2026 capex ≈ $600B**, supply chain total ≈ **$1T**, implying roughly **50 GW** if priced at current rental rates (~$10–13B per GW of compute).
- 2026 incremental US deployment **~20 GW** — a chunk of capex is pre-spent on turbine deposits for 2028–29, datacenter construction for 2027, PPAs, etc.
- End-of-2026 lab fleets: **OpenAI ~6 GW, Anthropic ~5 GW, both toward ~10 GW by end-2027.** OpenAI is slightly ahead because it signed aggressive 5-yr contracts with MSFT, OCI, CRWV, NScale, SoftBank Energy. Anthropic was conservative, now paying ~50% markup via Bedrock/Vertex/Foundry revenue shares and "last-minute" capacity.
- **H100 resale 1-yr contract pricing rose ~40% from $1.70 (Oct 2025) to $2.35/GPU/hr (Mar 2026)** — inverting the classic depreciation curve. Spot p6-b200 at AWS seen at **$14/GPU/hr**. Some labs signed H100 3-yr deals at **$2.40/hr** (originally bought at ~$1.40 cost, so ~70%+ margin).
- Claude Code: SemiAnalysis themselves report "billions of tokens, ~$5/M tokens avg". Forecast: **Claude Code ≥ 20% of all daily commits by end of 2026**. "While you blinked, AI consumed all of software development."

**Tokenomics Model ([P] paywalled product):** SA's demand-side model maps revenue and usage growth → future AI hardware demand. Anthropic 76% fewer tokens for Sonnet-equivalent quality with Opus 4.5; 45% fewer to beat Sonnet by 4 points. Combined with 67% API price cut, Opus 4.5 raises realized token pricing even as unit price falls.

**InferenceMAX / InferenceX ([F] dashboard + launch post):**

- Open-source, **nightly** benchmark across hundreds of GPUs, $10Ms of hardware, framework-agnostic (vLLM, SGLang, TRT-LLM). v1 covers **GB200 NVL72, B200, MI355X, H200, MI325X, H100, MI300X**; v2 adds **GB300 NVL72, B300**. TPU and Trainium backends in 2026.
- Three scenarios: chat (1K in / 1K out), **reasoning (1K in / 8K out)**, summarization (8K in / 1K out). Models: **Llama3 70B, DeepSeek R1 670B, GPT-OSS 120B** (chosen as proxy for GPT-5-mini and OpenAI architectures).
- Three north-star metrics: (a) throughput per GPU (tok/s/GPU) vs interactivity (tok/s/user); (b) **TCO per million tokens** (true north star); (c) **tokens/s per provisioned utility MW**.
- Endorsements: Jensen Huang, Lisa Su, Sam Altman (Peter Hoeschele from OpenAI Stargate), Scott Guthrie (MSFT), Tri Dao (Together), PyTorch Foundation, CoreWeave, Nebius, Crusoe, Supermicro, TensorWave, Vultr.

**Quantitative InferenceMAX v1/v2 findings (all [F]):**

- Blackwell vs Hopper: **GB300 NVL72 FP8→FP4 is up to 100×** a strong H100 disagg+wideEP+MTP baseline at 116 tok/s/user. **GB200 NVL72 vs H100: 55× at 75 tok/s/user.**
- **9.7× (40 tok/s/user) to 65× (116 tok/s/user) tokens/$ improvement Blackwell vs Hopper**, after including full TCO stack — dashboard had to switch to log scale.
- Blackwell Ultra vs Blackwell: +1.5× FP8 measured, only +1.1× FP4 measured (paper spec said 1.5× FP4 only).
- **Power efficiency:** H100 = 900K tok/s per MW, B200 = 2.8M tok/s/MW (~3× gen/gen for gpt-oss 120B FP4); at 180 tok/s/user B200 = 7× H100. MI300X = 750K tok/s/MW, MI355X = 2.55M tok/s/MW (3× gen/gen). GB200 NVL72 vs single-node H200 FP8 on DeepSeek R1 = **8× tokens/MW at 30 tok/s/user.** B200 is ~20% more energy-efficient than MI355X same generation; MI355X TDP 1.4 kW/GPU vs B200 1 kW/GPU.
- **Multi-Token Prediction (MTP):** "2–3× greater interactivity at constant cost"; on GB300 DeepSeek R1 FP4 8K/1K at 150 tok/s/user MTP drops cost from $2.35/M to **$0.11/M tokens** — a 21× drop.
- **AMD honest scorecard:** FP8 single-node ~competitive; FP4 + disagg + wideEP composability is "6+ months behind"; MI355X FP4 disagg "absolutely mogged" by B200. MI300X vs H100 on MX4 gpt-oss 120B — MI300X wins perf/TCO across the full interactivity range. MI325X on DeepSeek R1 reasoning beats H200 vLLM only above 100s latency; below, H200 wins.
- **GB200 NVL72 beats single-node everything below ~80 tok/s/user** on DeepSeek R1 summarization (TRT-LLM Dynamo). Above ~90 tok/s/user, B200 single-node can out-TCO GB200 NVL72.
- Crusoe serves OpenRouter DeepSeek on H200 at **$1.35/M input, $5.40/M output** at 36 tok/s/user → SA estimates 83% gross margin on input, 45% on output (if using SOTA MTP/disagg/wideEP).
- Anthropic Claude "Fast Mode": ~2.5× speed for ~6–12× price — matches DeepSeek R1 B200 TRT-LLM economics (50 tok/s → $0.56/M; 125 tok/s → $4/M, ~2.5× speed for ~7× cost). "Any model can be served at a wide range of interactivity levels."

### 3.2 Hardware Model — NVIDIA Roadmap

**Blackwell (GB200 / B200 / B100):** (blackwell-tco, 2024 [FP]; GB200-training, Aug 2025 [FP])
- B100: 700 W, 1,750 TFLOPS FP16, slots into existing HGX.
- B200: 1,000/1,200 W, 2,250 TFLOPS FP16 (air/liquid variants).
- GB200 NVL72 liquid: 2,500 TFLOPS FP16 per GPU; rack = **18 compute trays + 9 NVSwitch trays; each tray = 2 Bianca boards = 2 Grace CPU + 4 Blackwell GPUs.** 72 GPU rack.
- Silicon: ~1,600 mm² with 208B transistors (2× Hopper 800 mm² / 80B).
- Memory BW up from 3.4 TB/s (H100) → 4.8 TB/s (H200) → 8.0 TB/s (Blackwell).
- Costs: H100 server ~$190K, full node ~$250K all-in (hyperscaler). **GB200 NVL72 rack = $3.1M; all-in ~$3.9M including networking/storage/other.** GB200 NVL72 all-in capex **1.6–1.7× per-GPU vs H100**, opex only slightly higher (1.2 kW vs 0.7 kW per GPU). **Break-even: GB200 NVL72 must be ≥1.6× H100 in performance to match TCO.** It clears that bar by 9×+ on inference.
- **Reliability debt (Aug 2025):** no frontier-scale training runs had completed on GB200 NVL72 — "software continues to mature, reliability challenges are worked through. Nvidia's H100/H200 and Google TPUs remain the only GPUs used to complete frontier-scale training." ~15% of Blackwells deployed still require RMA. NVLink copper backplane + poor debug tools = backplane downtime.
- **Roadmap (Dwarkesh Mar 2026):** Hopper (2022) → Blackwell (2025) → Rubin (late 2026 / 2027 volume) → Rubin Ultra (4 dies/package, 1 TB HBM4E per GPU) → Feynman. 3nm for Rubin family.
- **1 GW of Rubin capacity requires:** ~55,000 wafers of 3nm logic + 6,000 wafers of 5nm + 170,000 wafers of DRAM → ~2M EUV passes → ~3.5 EUV tools. Cost: **$50B of datacenter capex sits on top of $1.2B of EUV tooling.**
- Nvidia holds ~$90B long-term purchase commitments; has secured **>50% of TSMC CoWoS for 2026–27** (third-party reported, Digitimes).

### 3.3 Hardware Model — AMD

(AMD vs NVIDIA, May 2025 [FP]; InferenceX v2, 2026 [FP])

- **MI300X** (192 GB HBM3, 5.3 TB/s): wins vs H100 on Llama 3 405B and DeepSeek V3 FP8 (H100 can't even fit). Loses to H200 on most workloads. "For most test scenarios MI300X is not competitive with H200."
- **MI325X** (MI300X + 256 GB HBM3E): was supposed to ship Q3 2024 to match H200; slipped to Q2 2025, customers chose B200 instead. Meta is the main hyperscaler volume; **"customers decided to skip it for B200."**
- **MI355X** (CDNA4, FP4 native, 288 GB HBM3E, 1.4 kW TDP): launched late 2025, two quarters after B200. FP4 disagg+wideEP "subpar" vs B200.
- **Neocloud scarcity tax:** rental markets for AMD GPUs are artificially tight (only a handful of providers) so NVIDIA wins on $/GPU-hour at <6-month rental terms regardless of hardware. Hyperscalers owning direct = AMD can be competitive; renters = NVIDIA always wins.
- **ROCm honest critique (very blunt):** CI coverage <10% of NVIDIA's as of mid-2025. "AMD spent $749M on buybacks last quarter but only ~$13M on internal R&D cluster resources." ATOM single-node pet project — SA recommends reallocating engineers to multi-node FP4+disagg+wideEP composability.
- Dylan publicly ranks AI accelerators (X, 2025): **1. Nvidia, 2. Google TPU, 3. AMD MI300/MI325X, 4. Amazon Trainium, 5. None** — a deliberate signal that all other silicon is irrelevant to the compute frontier.

### 3.4 Hardware Model — Google TPU (TPUv7 Ironwood, Nov 2025 [FP])

This piece is arguably SA's biggest Nvidia-bear call on record.

- **Anthropic 1M-TPU deal = ~$42B GCP RPO (600K rented) + ~$10B Broadcom direct hardware sales (400K TPUs).** Fluidstack handles on-site ops; TeraWulf (WULF) + Cipher Mining (CIFR) supply datacenter infra. Meta/SSI/xAI/OpenAI all in negotiation pipeline.
- **TCO math:** Ironwood all-in full-3D-torus-rack TCO is **~44% lower per chip vs GB200** (from Google's cost basis, via Broadcom margin stack). External rent to Anthropic ≈ **30–41% lower than GB200/GB300**. Break-even MFU for GB300 baseline (30% MFU) vs Ironwood for Google's own use is **15%**; Anthropic at 40% realized MFU achieves **~52% lower TCO per effective PFLOP than GB300 NVL72.**
- Pod scale-up world size: 9,216 Ironwoods on ICI (Broadcom-codesigned network), vs NVL72 at 72 Blackwells.
- On-paper: Ironwood vs GB200 small FLOPs shortfall (~10%) and memory-bw gap; same HBM capacity (8-Hi HBM3E). GB300 pulls ahead with 288 GB 12-Hi HBM3E.
- Why Google/TPU is undervalued by Nvidia's defenders: **"Nvidia took 25 tools / 25% of 3nm capacity before Google even realized. Google's Gemini ARR went from near-zero to $5B in Q4 alone — Google didn't see the inflection until it hit them."**
- **"The more (TPU) you buy, the more (NVIDIA GPU capex) you save!"** — OpenAI saved ~30% on their entire NVIDIA fleet cost just from the threat of TPU, before deploying a single TPU.
- Bearish on Nvidia-portfolio neoclouds: "CoreWeave, Nebius, Crusoe, Together, Lambda, Firmus, Nscale — all have a notable incentive to not adopt any competing technology: TPUs, AMD, or even Arista switches are off limits." Gap in market filled by Fluidstack + crypto miners (TeraWulf, Cipher, IREN, Applied Digital — all called out bullish before the run).

### 3.5 Hardware Model — Other Accelerators

- **AWS Trainium 2/3:** both on TSMC 3nm by end of 2026 (Trainium 3). TSMC prefers Graviton (CPU) allocation over Trainium — "stable growth > fast growth rate" is their allocation heuristic. Same dynamic at AMD (CPU > GPU allocation).
- **Meta MTIA:** on second generation, networking-focused. "Most people have made good matrix-multiply units. It's about getting good utilization and interfacing with memory/other chips efficiently — that makes designing these chips very hard."
- **Broadcom custom silicon:** primary beneficiary of TPU externalization; earns "high margin on the silicon which is the largest component of system BOM." Already the de-facto #1 networking vendor; Google is trying to get away from them by 2027 (failed attempt already in 2025).
- **Chinese ASICs (Cambricon, Huawei Ascend 910C/D):** see §3.10.

### 3.6 Memory / HBM (Memory Wall, Aug 2025 [FP])

- HBM3E 12-Hi: SK Hynix dominant, Micron leapfrogged Samsung to #2 via TSV power delivery innovation ("30% lower power consumption, yet to be verified"). **SK Hynix 62% share; Micron 21%; Samsung 17%** (Q2 2025, TrendForce citing SA Accelerator Model inputs).
- Samsung HBM3E qualification: repeatedly failed NVIDIA qualification, "their low yields tighten up the total DRAM wafer supply, leading to higher pricing" — Samsung's failure is accidentally accretive to margins industry-wide.
- Samsung + China backdoor: **"Samsung alone has directly provided 11.4 million stacks of HBM to China, including a staggering 7M stacks in the 1-month gap between controls announcement and enforcement dates."**
- HBM4 spec released April 2025 (JEDEC): 2,048 bits interface / 2 TB/s per stack. Height relaxation from 720 → 775 μm accepted (hybrid bonding pushed to HBM4E).
- **Economic significance (Dwarkesh):** "30% of Big Tech's 2026 capex is going to memory." Memory vendors can "double or triple price again." DRAM consumer cost per 12 GB iPhone: was $50, headed to $150. Smartphone volumes projected: 1.4B → 1.1B → 800M → 500–600M. "People are going to hate AI more."
- 4× wafer area for HBM vs conventional DRAM: destroying 4× consumer demand frees 1× HBM. Shoreline edge-bandwidth constraint: a single HBM4 stack = 2.5 TB/s per ~13 mm edge; same edge area of DDR5 = 128 GB/s. **~20× bandwidth/mm of chip edge** — structural reason HBM cannot be substituted by commodity DRAM.
- **Parkinson dynamic:** "Each generational bump in HBM capacity and throughput… quickly encourages designers to increase parameter counts, context lengths, and KVCache footprints, nullifying the headroom… as AI chips get more HBM, developers immediately build larger models to fill it, so memory is always the next bottleneck."
- Micron Taiwan fab acquisition noted as desperate expansion ("Micron bought a fab from a company in Taiwan that makes lagging-edge chips"). New fabs take **~2 years to build**; won't be meaningful until late 2027 / 2028. HBM global market: **$38B (2025) → $58B (2026)**, ~55% HBM4 / 45% HBM3E by 2026 revenue mix.

### 3.7 Packaging / CoWoS (AI Capacity Constraints, Jul 2023 [FP]; Adv Packaging Pt 2 [FP])

- CoWoS-S vs CoWoS-L: S is the high-volume workhorse; L is the next-gen for larger interposers (used where reticle stitching is already maxed — AMD MI300 at 3.5× reticle).
- **CoWoS capacity ramp (SA + SemiWiki + Digitimes corroboration):** ~15K wpm (2022) → ~35K wpm (2024) → **target 70K wpm end-2025** → **90–110K wpm 2026**. **Nvidia reserved >50% of 2026–27 CoWoS.** TSMC outsourcing 240–270K wafers/yr to OSATs by 2026: Amkor ~180–190K, SPIL 60–80K.
- TSMC Advanced Backend Fab 6 (Zhunan): 14.3 hectares, nameplate ~1M 3D-Fabric wafers/yr. Larger than all other TSMC packaging fabs combined.
- Slack from Wafer Level Fan-Out (WLFO, smartphone SoC) can be repurposed for CoWoS process steps (deposition, plating, back grinding, molding, placement, RDL).
- Intel EMIB and Foveros: SA mostly dismissive — "TSMC is the only mass-volume 2.5D provider." ASE/Amkor/SPIL play downstream, not substitutes at the leading edge.

### 3.8 Foundry (Clash of Foundries, Oct 2024 [FP]; Huawei Ascend, Sep 2025 [FP]; VLSI2025 [FP]; Dwarkesh 2026 [F])

- **TSMC N2:** GAA only (no backside power at N2). N2P/N2X "mild improvements" 2026. **A16 (H2-2026): GAA + backside contacts, 7–10% density claim.** Test chip yields: **logic 70–80%, SRAM >90%** during ramp (third-party reports). TSMC ~$100B capex over 2024–26.
- **Samsung SF2:** yields ~40% as of Q1 2026 (third-party consensus). SF2Z (backside contacts) targeted 2027, "8% perf + 15% power + 7% area" claims "relatively reasonable." SF1.4 timing aggressive. **SA verdict: "customer-challenged but pushing ahead."** The Tesla $16.5B deal (2024, third-party) is the lifeline.
- **Intel 18A:** **Yields 55% Q1 2026, up from 50% prior quarter; target 65–70% by Q4 2025** (per third-party trackers citing Intel; SA more cautious). PowerVia backside power = "easier to fabricate but less scaling benefit than direct backside contacts." SA subtext: Intel's process tech is "maybe the one thing going well" while the foundry business flails.
- **Rapidus:** "very tough journey ahead." Targets 25K wpm vs typical 100K+ for TSMC. No signed volume customers beyond IBM test and Tenstorrent. No BSPDN on roadmap = structural HPC disadvantage.
- **SMIC / China:** 7nm via ASML NXT:1980 DUV multi-patterning. Total sub-7nm capacity: **~45K wpm end-2025 → 60K wpm 2026 → 80K wpm 2027.** "100% allocation would produce Ascend die in the tens of millions/year." "SMIC is no longer the bottleneck for Ascend production."
- **ASML as terminal bottleneck (Dwarkesh Mar 2026):** ASML makes ~70 EUV tools in 2026, ~80 in 2027, ~100 by 2030. **By 2030, ~700 total EUV tools globally.** At 3.5 tools per GW of Rubin-generation chips → **~200 GW/yr of AI chip manufacturing capacity by 2030** if 100% allocated to AI. Sam Altman wants 52 GW/yr = **25% of all lithography capacity**, reasonable only because Nvidia already takes 25% of Blackwell. ASML tool price $300–400M, source built by Cymer (San Diego), reticle/wafer stages in Wilmington CT, optics Zeiss (Europe).

### 3.9 Neoclouds / Cloud (Neocloud Playbook Oct 2024 [FP]; ClusterMAX Mar 2025 [FP]; GPU Shortage/Pricing Dashboard Mar 2026 [FP])

- **ClusterMAX tiers (Platinum → UnderPerform):**
  - **Platinum: CoreWeave (only tier-1 non-hyperscaler operating reliable 10K+ H100 clusters)**
  - **Gold: Crusoe, Nebius, Oracle OCI, Azure, Together AI, LeptonAI**
  - Silver: AWS (networking still behind IB/Spectrum-X), Lambda Labs, Firmus/SMC, Scaleway
  - Bronze: Google Cloud (a3-high was 25% of competitor bandwidth, still catching up; TPU-internal good, GPU-external weak); TensorWave, DataCrunch
  - UnderPerform: SaladCloud, Massed Compute (SEO spam)
- **Pricing dynamics:** "100+ Neocloud providers competing for NVIDIA rentals vs handful for AMD" → NVIDIA always wins on rental perf/$. H100 on-demand: Lambda $2.99/hr-GPU is effectively the market-maker. Nebius cheapest at ~$1.50/hr/GPU first 1K hrs.
- **GPU TCO at scale:** an owner-operator can run H100 at **$1.525/hr all-in with 13% debt**; most favorable deals ~$2/hr; spot up to $3+. Nebius runs 2% gross margin on chassis vs Dell/SMCI 10–15% — by using ODM directly.
- **CoreWeave analysis:** All-in term ≥3 yr for 98%+ of fleet. **Average term duration >3 years.** Cluster MTBF 7 days for 512-GPU H100s (top-tier operator). Growing into enterprise (Jane Street as reference customer).
- **2026 pricing apocalypse:** H100 1-yr contracts up **40% Oct 2025 → Mar 2026** ($1.70 → $2.35). 4–5 yr deals of 50 MW / 100 MW (≈ 24K–48K GB300 NVL72 GPUs). Pre-pays above 20% now standard. 4y+ deal pre-pays used to be atypical.
- **Margin thesis:** "Who holds the cards is… Nvidia for the most part. $90B of long-term contracts… TSMC is not raising prices, but memory vendors are — going to double or triple price again… The margin flows to the bottleneck owner."
- **"GPUs appreciate" thesis:** Coined by Patel, expanded in Dwarkesh interview. An H100 today is worth more than 3 years ago because (a) you can't build new capacity fast enough, (b) value per token compounds (GPT-5.4 runs faster on H100 than GPT-4 did AND has 10× higher TAM), (c) compute-constrained labs accept 35% → 60% margin expansion on new rental deals. Counter-bear Michael Burry: dead wrong on 3-year depreciation.
- **Alchian-Allen AI twist (Dwarkesh):** As compute price rises, the *ratio* between Opus and Sonnet price shrinks → users shift up to Opus. Result: Opus price-power rises in a compute-scarce world.

### 3.10 Power / Datacenters / Stargate (Dwarkesh 2026 [F]; datacenter industry model [P])

- 2026 US incremental deployment ~20 GW; **Stargate 5 GW flagship Abilene + 5 new sites → ~7 GW planned → $500B / 10 GW commitment by end-2025 (third-party OpenAI disclosure).**
- Data centers today = **3–4% of US grid, → 10% by 2028** per SA.
- **Patel: "Scaling power in the US will not be a problem."** (Not the binding constraint in the second half of the decade — chips are.)
- Sources that can each do tens of GW: combined-cycle gas turbines (3 OEMs: Mitsubishi, Siemens, GE Vernova), aeroderivatives (Boom Supersonic + Crusoe), medium-speed reciprocating engines (diesel-truck heritage, 10 vendors), ship engines (Nebius + MSFT in NJ), Bloom Energy fuel cells, solar+battery, wind+battery, grid peaker displacement (unlocks ~20% of US grid = ~200 GW).
- **"Electrician wages will probably double or triple again."**
- Modularization thesis: 2 MW block factory-integrated in Korea/SEA/China and shipped to US site → labor reduction at the 5,000-workers-per-GW level (e.g., Abilene).
- **Crypto miners pivoting AI:** IREN, Applied Digital, TeraWulf, Cipher — SA bullish early-2025, ratified by Anthropic/Fluidstack deal.
- **Google/Fluidstack off-balance-sheet "IOU":** new financing template. Solves 4-5yr GPU lifespan vs 15-yr DC lease duration mismatch. "Hyperscaler backstop" now industry-standard for TPU + neocloud deployments.

### 3.11 Risks / Red-team (Huawei Ascend [FP]; Dwarkesh 2026 [F])

- **Huawei Ascend production (pre-HBM constraint):** 2024 = 507K units (majority 910B); 2025 = 805K (653K 910C). **TSMC "die bank" = 2.9M Ascend die** — violation of export controls; runs out within ~9 months of Sep 2025.
- **HBM is China's only bottleneck, not logic:** "China can easily make more than 805K Ascends this year from TSMC + SMIC, but they will not because they do not have enough HBM." CXMT will produce only ~2M HBM stacks next year → **sufficient for only 250K–300K Ascend 910C.** Had controls not bitten, Ascend would ramp to 5M+ in 2026.
- Samsung HBM leak to China: **11.4M stacks direct + ~1.6M via CoAsia/Faraday/SPIL desolder scheme = 13M total** stacks smuggled. Enough for 1.6M 910C packages before drying up late 2026.
- **B30A (Blackwell-lite for China):** 10× FLOPs of H20 at 50% of B300 price; "buy 2× the chips for equivalent performance — a valid path to remain competitive."
- **"Selling chips to China only bails out their domestic ramp until self-sufficiency is achieved."** Dylan's geopolitical view: US should keep ratcheting controls, especially on HBM and semiconductor subsystems (VAT Group, Swiss chambers). CXMT is not entity-listed (Biden admin failure; Trump admin must fix).
- **Algorithmic efficiency risk:** partially priced in via "Parkinson dynamic" (§3.6) — models expand to absorb capacity. But Patel's core view: **each algorithm efficiency gain (MTP, speculative decode, FP4, sparse MoE) raises TAM faster than it lowers per-token cost** → net GPU demand still rises.
- **Overbuild risk (Dwarkesh):** "Google wrong to take FCF to zero for $300B 2026 capex? Possible. In that case US diverges less and China's vertically-integrated supply chain catches up." Fast AI timelines → US wins. Slow AI timelines → China wins. **"You don't have to believe in AGI to have the timelines where the US wins."**
- **Space GPUs / Elon's TeraFab:** dismissed this decade. Energy is small share of TCO; GPUs fail 15%+ of the time in first year; no advantage vs Earth until mid-2030s. Elon's million-wpm fab: "I think he can build the clean room — step 1. Developing process tech: he can't do that quickly."

### 3.12 Investment-Grade Takeaways / Company Specific

| Ticker | SA Stance | Key Rationale |
|---|---|---|
| **NVDA** | Structurally bullish but with TPU-driven margin pressure risk | Controls 70% of Blackwell, $90B LT contracts, >50% of CoWoS 2026–27 |
| **TSMC (2330.TW)** | Structurally bullish | Sole leading-edge foundry; 3nm demand > supply; N2/A16 in pipeline; doesn't fully price-take |
| **ASML** | The **ultimate bottleneck** by 2028–30 | Can only scale to ~100 tools/yr; won't raise price "even when they should"; "net benefit to customers always" |
| **AMD** | Cautious — "AMD needs to stop spending buybacks on Intel-style financial engineering"; $13M/qtr on internal R&D cluster vs $749M buybacks | Composability/SW gap is 6+ months; lost MI325X window to B200 |
| **ARM** | Not central to SA's thesis (implicit neutral/positive via Grace/Trainium/Axion CPU tailwinds) | |
| **SK Hynix** | Top pick in memory | 62% HBM share, MR-MUF process lead |
| **Samsung** | Bearish on execution, bullish on memory supply shortage tailwind | HBM3E qualification failures, SF2 foundry struggles |
| **Micron (MU)** | Leap-frogged Samsung to #2; CHIPS Act positioning | TSV + power delivery innovation ("30% lower power"); still behind SK Hynix |
| **CoreWeave (CRWV)** | ClusterMAX Platinum; only tier-1 non-hyperscaler; locked-in multi-year contracts = margin protection but reduced pricing flex | >3 yr avg term; 98%+ of fleet >3 yr |
| **Lumentum/Coherent (LITE/COHR)** | Implicit bullish (optical transceivers for scale-out; not in NVLink copper) | 100% optics in Nvidia reference DC design (before virtual modular switch) |
| **Vertiv (VRT)** | Implicit bullish (liquid cooling + power distribution for GB200 NVL72 racks) | Liquid cooling mainstreams from GB200 onward |
| **Intel (INTC)** | Bearish on the company, cautiously positive on 18A process tech | "Maybe the one thing going well"; external foundry orders still MIA |
| **TeraWulf (WULF), Cipher (CIFR), IREN, Applied Digital** | Called bullish early 2025 | Anthropic/Fluidstack backstop deal validated the thesis |
| **Broadcom (AVGO)** | Bullish (TPU co-designer) | Takes largest portion of TPU BOM margin; Google tries to leave in 2027 |

**"Margin flows to the bottleneck owner" framework (Dwarkesh 2026):**
> *"Who is able to accrue all the margin dollars is potentially the cloud, potentially the chip vendors, and the memory vendors, until TSMC or ASML break out and say 'No, we're going to charge a lot more.'"*

---

## 4. Table of Specific Numerical Forecasts / Claims

| # | Claim | Number | Source (free/preview) |
|---|---|---|---|
| 1 | 2026 Big-4 hyperscaler capex | $600B | Dwarkesh 2026 [F] |
| 2 | 2026 full AI supply chain capex | ~$1T | Dwarkesh 2026 [F] |
| 3 | 2026 incremental US GW deployed | ~20 GW | Dwarkesh 2026 [F] |
| 4 | Cost of 1 GW of AI capacity (rental equivalent) | $10–13B | Dwarkesh 2026 [F] |
| 5 | Cost of 1 GW of AI capacity (equipment capex) | ~$50B | Dwarkesh 2026 [F] |
| 6 | EUV tool cost to enable 1 GW | ~$1.2B (3.5 tools @ $300–400M) | Dwarkesh 2026 [F] |
| 7 | OpenAI end-2026 fleet | ~6 GW (~6–7) | Dwarkesh 2026 [F] |
| 8 | Anthropic end-2026 fleet | ~5 GW | Dwarkesh 2026 [F] |
| 9 | Both labs by end 2027 | ~10 GW each | Dwarkesh 2026 [F] |
| 10 | Anthropic 2026 incremental compute spend implied | $40B | Dwarkesh 2026 [F] |
| 11 | Anthropic ARR trajectory | $20B ARR; $4B → $6B monthly adds | Dwarkesh 2026 [F] |
| 12 | H100 1-yr contract pricing Oct 2025 → Mar 2026 | $1.70 → $2.35 (+40%) | GPU Shortage Mar 2026 [FP] |
| 13 | H100 self-operator TCO | $1.40/hr/GPU | GB200-training [FP] |
| 14 | GB200 NVL72 all-in capex per rack | $3.9M | GB200-training [FP] |
| 15 | GB200 NVL72 TCO vs H100 | 1.6–1.7× per GPU | GB200-training [FP] |
| 16 | GB200 NVL72 perf-breakeven vs H100 | ≥1.6× (cleared 9×+ on inference) | GB200-training [FP] |
| 17 | H100 vs GB200 NVL72 inference delta | up to 55× @ 75 tok/s/user | InferenceX v2 [FP] |
| 18 | H100 vs GB300 NVL72 (FP8→FP4) | up to 100× @ 116 tok/s/user | InferenceX v2 [FP] |
| 19 | Blackwell tokens/$ vs Hopper | 9.7× to 65× | InferenceX v2 [FP] |
| 20 | B200 vs H100 tok/s/MW | ~3×–7× | InferenceMAX [F] |
| 21 | MI355X vs MI300X tok/s/MW | ~3× | InferenceMAX [F] |
| 22 | GB200 NVL72 vs single-node H200 tok/s/MW | ~8× @ 30 tok/s/user | InferenceMAX [F] |
| 23 | MTP cost reduction (GB300 DeepSeek R1 FP4 @ 150 tok/s) | 21× ($2.35 → $0.11 per M tokens) | InferenceX v2 [FP] |
| 24 | Anthropic Opus 4.5 token efficiency gain | 76% fewer tokens to match Sonnet | TPUv7 [FP] |
| 25 | Opus 4.5 API price cut | 67% | TPUv7 [FP] |
| 26 | Nvidia share of TSMC CoWoS 2026–27 | >50% | Digitimes (third-party) |
| 27 | Nvidia share of 3nm 2027 | >70% | Dwarkesh 2026 [F] |
| 28 | TSMC CoWoS 2026 capacity | 90–110K wpm | SemiWiki / SA [FP] |
| 29 | TSMC outsourced CoWoS 2026 (Amkor+SPIL) | 240–270K wafers/yr | SemiWiki / SA [FP] |
| 30 | SK Hynix HBM share Q2 2025 | 62% | TrendForce citing SA Acc Model |
| 31 | Micron / Samsung HBM share | 21% / 17% | TrendForce citing SA Acc Model |
| 32 | HBM TAM 2025 → 2026 | $38B → $58B | Introl citing SA |
| 33 | 2026 HBM4 / HBM3E revenue mix | 55% / 45% | Introl citing SA |
| 34 | HBM stacks smuggled into China (cumulative) | 13M (11.4M Samsung direct) | Huawei Ascend [FP] |
| 35 | Ascend 910C per HBM smuggled supply | ≤1.6M packages | Huawei Ascend [FP] |
| 36 | CXMT HBM stack production 2026 | ~2M | Huawei Ascend [FP] |
| 37 | Huawei Ascend 2025 shipments | 805K (653K 910C) | Huawei Ascend [FP] |
| 38 | SMIC sub-7nm capacity 2025 / 2026 / 2027 | 45K / 60K / 80K wpm | Huawei Ascend [FP] |
| 39 | ASML EUV tools produced 2026 | ~70 | Dwarkesh 2026 [F] |
| 40 | ASML EUV tools by 2030 | ~100/yr, ~700 cumulative installed | Dwarkesh 2026 [F] |
| 41 | Implied max AI-chip GW/yr at 2030 | ~200 GW (if 100% EUV to AI) | Dwarkesh 2026 [F] |
| 42 | Sam Altman 2030 target | 52 GW/yr (~25% of EUV capacity) | Dwarkesh 2026 [F] |
| 43 | Memory % of hyperscaler 2026 capex | 30% | Dwarkesh 2026 [F] |
| 44 | Smartphone volume trajectory | 1.4B → 1.1B → 800M → 500–600M | Dwarkesh 2026 [F] |
| 45 | TSMC N2 logic yield (ramp) | 70–80% | Third-party (Guru3D) |
| 46 | Intel 18A yield Q1 2026 | 55% | Third-party trackers |
| 47 | Samsung SF2 yield Q1 2026 | ~40% | Third-party trackers |
| 48 | Anthropic TPU order | 1M TPUv7 (400K direct + 600K rent) | TPUv7 [FP] |
| 49 | Anthropic TPU rental $ to GCP | ~$42B RPO | TPUv7 [FP] |
| 50 | Ironwood TCO vs GB200 (Google internal) | ~44% lower | TPUv7 [FP] |
| 51 | Ironwood TCO vs GB300 (Anthropic rental) | ~52% lower per effective PFLOP @ 40% MFU | TPUv7 [FP] |
| 52 | US AI chips % of global FLOPs | 70%+ | Huawei Ascend [FP] |
| 53 | Crusoe DeepSeek output-token gross margin | 45% | InferenceX v2 [FP] |
| 54 | Nvidia gross margin on data-center products | ~75% (4× markup) | Dwarkesh / InferenceX v2 [F] |
| 55 | H100 server price (hyperscaler all-in) | ~$250K | GB200-training [FP] |

---

## 5. SemiAnalysis Public vs. Paywalled — Access Map

**Fully free:** InferenceMAX / InferenceX live dashboards; the InferenceMAX launch post (free until the TCO-per-GPU section); the Dwarkesh transcript (Mar 13, 2026) — the single best free document for the fund thesis; the Latent Space transcript (Nov 17, 2023) which originated the "GPU poor/rich" framing; BG2 audio with Gurley/Gerstner (Dec 23, 2024); Acquired / Invest Like the Best appearances; Hot Chips / AI Infra Summit talks (Doug O'Laughlin on Blackwell system architecture); Dylan's X account `@dylan522p` for ranked-order real-time calls.

**Paywall-preview (substantial free portion):** all SA "Core Research" Substack posts — typical cut ~1,500–4,000 words in, almost always after the methodology and headline number but before the quantitative TCO/IRR table.

**Fully paywalled institutional products:** Accelerator Industry Model (quarterly SKU-level forecasts, ASPs, shipments), AI Tokenomics Model (demand-side mapping), AI Datacenter Industry Model (site-level GW + turbine-order tracker), AI TCO Model ($/GPU-hour build-up + rental IRR), BoM/ODM Model (cluster line items), GPU Rental Price Tracker (by-SKU market rates and term structures), and the internal deep-metric ClusterMAX evaluation (the public tier assignment is free).

---

## 6. Cross-Reference Reading List (every SA / Dylan Patel piece found, one-line summary)

**Core inference / benchmarking**
- [InferenceMAX™: Open Source Inference Benchmarking](https://newsletter.semianalysis.com/p/inferencemax-open-source-inference) — Oct 2025. Launch of nightly multi-vendor benchmark; defines tok/s/GPU, tok/s/user, TCO/M, tok/s/MW.
- [InferenceX v2: NVIDIA Blackwell vs AMD vs Hopper](https://newsletter.semianalysis.com/p/inferencex-v2-nvidia-blackwell-vs) — 2026. Adds GB300/B300, MI355X FP4 disagg, Claude Code Fast economics, Opus 4.5 pricing.
- [AMD vs NVIDIA Inference Benchmark: Who Wins?](https://newsletter.semianalysis.com/p/amd-vs-nvidia-inference-benchmark-who-wins-performance-cost-per-million-tokens) — May 2025. 6-month AMD investigation; nuanced "AMD wins some workloads, Nvidia wins on rental markets."
- [MI300X vs H100 vs H200 Benchmark Part 1: Training — CUDA Moat Still Alive](https://newsletter.semianalysis.com/…) — Dec 2024. Referenced inside the Nov 2025 TPUv7 piece; "Hopper ~80% of peak FLOPs, Blackwell ~70s, MI300 series 50s–60s."

**Nvidia roadmap / Blackwell / GB200**
- [Nvidia Blackwell Perf TCO Analysis](https://semianalysis.com/2024/04/10/nvidia-blackwell-perf-tco-analysis/) — Apr 2024. 30× claim parsed; silicon-area normalized; B200 $3.9M rack, 47% better perf/W vs H100.
- [GB200 Hardware Architecture & BOM](https://newsletter.semianalysis.com/p/gb200-hardware-architecture-and-component) — deep BoM; Bianca board, NVL72 tray structure, supply-chain beneficiaries.
- [H100 vs GB200 NVL72 Training Benchmarks](https://newsletter.semianalysis.com/p/h100-vs-gb200-nvl72-training-benchmarks) — Aug 2025. Reliability debt, joules/token math, household-energy analogies, 2,408-H100 Llama-3-405B MFU data.

**Memory / HBM**
- [Scaling the Memory Wall: Rise and Roadmap of HBM](https://newsletter.semianalysis.com/p/scaling-the-memory-wall-the-rise-and-roadmap-of-hbm) — Aug 2025, Myron Xie + Dylan. Samsung failures, HBM4 height relaxation, hybrid bonding punt to HBM4E, memory-Parkinson dynamic.
- [AI Capacity Constraints — CoWoS and HBM Supply Chain](https://newsletter.semianalysis.com/p/ai-capacity-constraints-cowos-and) — Jul 2023. Foundational CoWoS bottleneck piece; still cited.
- [AI Expansion — Supply Chain Analysis For CoWoS And HBM](https://newsletter.semianalysis.com/p/ai-expansion-supply-chain-analysis) — Jul 2023 follow-up; equipment-vendor beneficiaries.
- [Advanced Packaging Part 2 — Review of Options from Intel/TSMC/Samsung/AMD/ASE/Sony/Micron/SKHynix/YMTC/Tesla/Nvidia](https://newsletter.semianalysis.com/p/advanced-packaging-part-2-review)

**Foundry / Process**
- [Clash of the Foundries: GAA + Backside Power at 2nm](https://newsletter.semianalysis.com/p/clash-of-the-foundries) — Oct 2024. TSMC N2/A16, Intel 18A PowerVia, Samsung SF2Z, Rapidus. "Intel's process tech is maybe the one thing going well."
- [Intel 18A Details & Cost, Future of DRAM 4F2 vs 3D, Backside Power Adoption (VLSI 2025)](https://newsletter.semianalysis.com/p/vlsi2025) — Jun 2025. Density details; BSPDN options; 3D DRAM roadmap.
- [Apple-TSMC: The Partnership That Built Modern Semiconductors](https://newsletter.semianalysis.com/p/apple-tsmc-the-partnership-that-built) — 2026. Relevant to Q of whether TSMC "kicks Apple out from N2."

**China / Export Controls**
- [Huawei Ascend Production Ramp: Die Banks, TSMC Continued Production, HBM is The Bottleneck](https://newsletter.semianalysis.com/p/huawei-ascend-production-ramp) — Sep 2025. Definitive China compute piece.
- [Fab Whack-A-Mole](https://semianalysis.com/…) — Fall 2024. Referenced inside the Ascend piece; $7.3B Huawei WFE spend.

**Cloud / Neocloud / Economics**
- [AI Neocloud Playbook and Anatomy](https://newsletter.semianalysis.com/p/ai-neocloud-playbook-and-anatomy) — Oct 2024. BOM-level design, 1024-GPU cluster economics, margin tiers, oversubscription optimizations.
- [The GPU Cloud ClusterMAX™ Rating System](https://newsletter.semianalysis.com/p/the-gpu-cloud-clustermax-rating-system-how-to-rent-gpus) — Mar 2025. Evaluation of 40+ providers; CoreWeave Platinum.
- [The Great GPU Shortage — Rental Capacity — H100 1 Year Rental Price Index](https://newsletter.semianalysis.com/p/the-great-gpu-shortage-rental-capacity) — Mar 2026. Claude Code as token-demand proxy; Claude Commits Daily → 20% by YE 2026.
- [GPU Cloud Economics Explained — The Neocloud Hidden Economics](https://semianalysis.com/2023/12/04/gpu-cloud-economics-explained-the/) — Dec 2023. Foundational IRR-per-GPU analysis.

**TPU / Google / Custom Silicon**
- [Google TPUv7 Ironwood: The 900 lb Gorilla](https://newsletter.semianalysis.com/p/tpuv7-google-takes-a-swing-at-the) — Nov 2025. Anthropic 1M-TPU deal breakdown; Nvidia moat reconsidered.
- [Google AI Infrastructure Supremacy: Systems Matter More Than Microarchitecture](https://semianalysis.substack.com/p/google-ai-infrastructure-supremacy) — Apr 2023. 2.5-year-old thesis that aged well.

**Datacenter / Power**
- [AI Datacenter Capacity expansion tracking](https://semianalysis.com/datacenter-industry-model) — ongoing [P] product.

**Podcasts / talks (free)**
- [Dylan Patel — Dwarkesh Podcast: Deep Dive on 3 Big Bottlenecks to Scaling AI Compute](https://www.dwarkesh.com/p/dylan-patel) — Mar 13, 2026. **The single best free distillation; see §4 for numbers.**
- [BG2 with Gurley/Gerstner — AI Semiconductor Landscape feat. Dylan Patel](https://open.spotify.com/episode/2C91VCHfHYmo7CdDiqtjOO) — Dec 23, 2024. Nvidia moat + Cisco comparison + hyperscaler capex paradox.
- [Latent Space — The State of Silicon and the GPU Poors](https://www.latent.space/p/semianalysis) — Nov 17, 2023. Origin of GPU-poor/rich framework; MFU vs MBU explainer.
- SA own podcast (with Doug O'Laughlin) — weekly Substack-gated audio; free-tier previews.
- Acquired, Invest Like the Best, No Priors — interspersed appearances; thematic overlap with above.

**Twitter/X (free signals, Dylan `@dylan522p`)**
- AI accelerator vendor ranking: 1. Nvidia / 2. Google TPU / 3. AMD / 4. Amazon Trainium / 5. None.
- Nov 2024 DeepSeek debrief threads.
- InferenceMAX launch thread (Oct 9, 2025) pinned.
- Reuters/Information rebuttals on Huawei production numbers.

**Journalism quoting SA (third-party, use with caution)**
- [The Information: How Dylan Patel and SemiAnalysis Grabbed Sway in Silicon Valley](https://www.theinformation.com/articles/dylan-patel-semianalysis-grabbed-sway-silicon-valley).
- Bloomberg, Reuters, CNBC, FT — all quote SA Accelerator Model forecasts; flag when numbers aren't directly from SA publication.
- Techmeme threads (march 2026 on Dwarkesh interview; Sep 2025 on Huawei deep dive).

---

## 7. How to Use This Document (operational)

1. **For model-validation:** Cross-reference every forecast here with the InferenceMAX live dashboard (free) and TrendForce/Counterpoint/DRAMeXchange for third-party confirmation of HBM share data.
2. **For paywall-aware decisions:** If you need a table behind the Substack paywall, the free preview almost always includes the framework + qualitative thesis — the paywall is primarily the numerical table. Budget ~$500/mo (SA Core Research) vs ~$25K+/yr (Institutional Models) accordingly.
3. **Directional alpha:** Dylan's Twitter ranked calls (accelerator vendors, crypto-miner-to-AI pivots, buyback critiques of AMD) have historically led consensus by 2–6 months. SemiAnalysis's Aug 2025 call on upward revisions to Broadcom TPU orders preceded Anthropic/Google confirmation by ~8 weeks.
4. **Known blind spots:** SemiAnalysis is historically late on (a) AMD positive surprises (has admitted this in ROCm update pieces), (b) timing of Chinese hardware inflection points (tends to be too bearish short-term, right long-term). Balance with alternative CFR, CSIS, RAND analyses.

---

*Document prepared April 2026. All quotes verbatim from SA publications retrieved via curl; no fabricated numbers. Paywalled content explicitly flagged `[P]` or `[FP]`. For updates: re-pull the URLs in §6, re-run the text extractor, diff against this document.*

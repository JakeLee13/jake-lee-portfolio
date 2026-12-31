# Knowledge Base

Personal learning project. Structured notes and perspective essays using the Feynman method — ingest sources, extract key claims, then synthesize perspective essays that force real understanding.

**Approach:** If you can't explain it clearly from a given perspective, you don't understand it yet.

**Created:** 2026-04-10

---

## Topic branches

### 1. Israel-Iran-Palestine Conflict (2026-04-10)

Multi-perspective synthesis of the regional conflict from Western/Enlightenment, Geopolitical, Israeli, Palestinian, and Iranian lenses.

| Directory/File | Purpose |
|----------------|---------|
| `sources/israel-palestine/` | Source extractions: `wikipedia-israel-palestine.md`, `netanyahu-lex-389.md`, `kushner-lex-399.md`, `deutsch-short-history.md` |
| `timeline/timeline.md` | Master chronological timeline |
| `perspectives/israel-palestine/` | Perspective essays: `western-enlightenment.md`, `geopolitical.md`, `israeli.md`, `palestinian.md`, `iranian.md` |
| `working/israel-palestine/questions.md` | Contradictions and open questions |

### 2. AI Compute Supply Chain — Inference Layer + Investment Thesis (2026-04-21)

Deep technical + investment research for the `content/blog/compute-trades.mdx` post. Focus: how LLM inference actually works as a served system, the mechanism by which the compute crunch materializes, and where margin lives — written to the standard a serious multi-strat hedge fund would apply.

#### Sources (raw primary material)

| File | Purpose |
|------|---------|
| `sources/compute-trades/inference-serving-deep.md` | 14-topic technical deep-dive: prefill/decode asymmetry, KV cache, continuous batching, PagedAttention, speculative decoding, disaggregated serving, parallelism, quantization, serving frameworks, reasoning economics, agentic inference. ~4,500 words with arXiv citations. |
| `sources/compute-trades/inference-economics.md` | 12-topic market analysis: token pricing deflation curve, margin capture by layer, cost structure, demand explosion, reasoning economics, hardware tiers, latency markets, prompt caching, compute starvation, geographic infra, open vs closed weights, sovereign AI. ~4,500 words. |
| `sources/compute-trades/caleb-writes-code.md` | Transcript extractions from Caleb Writes Code's ML systems videos — the 5-stage inference pipeline frame, Groq/LPU vs HBM-GPU, TurboQuant, inference engine taxonomy, KV cache math, serving economics. |
| `sources/compute-trades/dwarkesh-dylan-patel.md` | Full transcript extraction and investment-grade analysis of Dylan Patel's March 13, 2026 Dwarkesh podcast appearance. The bottleneck rotation model, H100-is-worth-more-today thesis, lab capacity math, 25 quotable claims. ~7,000 words. **Partially superseded by the April 2026 Invest Like The Best episode on specific numbers — see `invest-like-the-best-dylan-patel-2026-04.md`.** |
| `sources/compute-trades/invest-like-the-best-dylan-patel-2026-04.md` | **Newest Dylan source (April 23, 2026).** Patrick O'Shaughnessy interviews Dylan right after Opus 4.7 launch and before Mythos is public. Major updates: Anthropic GM floor of 72% (up from ~35%), ARR $35-45B with +$10B/month, Mythos L4→L6 capability jump in 2 months, model hoarding thesis, CPU bottleneck (new leg), TSMC $100B 2028 capex, H100 7-8 year useful life confirmed, "phantom GDP" framework, public backlash prediction (3 months), robotics 6-18 month window. Includes SA's own $7M/yr internal token spend case study (28% of salary). 20 quotable claims + delta table vs March Dwarkesh. ~6,500 words. |
| `sources/compute-trades/semianalysis-scaling.md` | Public SemiAnalysis corpus — InferenceMAX/X benchmarks, Memory Wall, TPU Ironwood, ClusterMAX, Clash of Foundries, Huawei Ascend. 55 numerical claims indexed, 20+ articles cross-referenced. ~6,400 words. |
| `sources/compute-trades/agentic-compute-demand.md` | The compounding-demand mechanism quantified: five independent multipliers (reasoning, tool loops, multi-agent, MCP, long-horizon), with specific per-task token math, METR horizon doubling, Jensen's 1,000,000× frame, Anthropic's 15× multi-agent disclosure. ~5,100 words. |
| `sources/compute-trades/dwarkesh-asianometry-dylan-2024.md` | **Foundational** Oct 2, 2024 Dwarkesh episode with Jon Y (Asianometry) + Dylan Patel. The *structural* premises the 2026 Dylan interview takes for granted: industry stratification (70/25/5 share patterns), "N2 shouldn't exist" economics, Liang Mong Song / SMIC saga, Huawei "996" culture, Pascal's wager for AI capex, and the jigsaw-puzzle critique of US export controls. The timestamped 6928s mark is Dylan's origin story ("Reddit shit-poster to running SemiAnalysis"). ~6,800 words. |
| `sources/compute-trades/robotics-voice-inference.md` | **Embodied AI + voice inference extraction (2026-04-26).** Sony AI ACE table tennis paper (Nature 2026), the VLA landscape (RT-2, OpenVLA, π0, Helix, GR00T, Gemini Robotics, Tesla Optimus), Apple Intelligence + PCC + M5 Ultra, Alexa+ on Trainium2, ChatGPT Realtime pricing, Gemini Live, edge-silicon survey (Jetson Thor, Tesla AI5, Apple ANE, Qualcomm), memory architecture (HBM vs LPDDR5X), and the wake-word/always-on agent stack. Four-agent parallel research dump. ~5,000 words. |
| `sources/compute-trades/reiner-pope-blackboard.md` | **Inference-physics primary source (2026-04-29).** Reiner Pope (CEO MatX, ex-Google TPU/compilers) on Dwarkesh: blackboard derivation of why batch size, sparsity, and KV cache shape token cost; the 20ms HBM "drain time" cadence; why pipelining is unwise; RL-driven 100× over-Chinchilla overtraining; deducing inference memory costs from API pricing (Gemini's 200K crossover → 1.7 KB/token KV). |
| `sources/compute-trades/reiner-pope-dwarkesh-transcript.md` | Full timestamped transcript of the Reiner Pope × Dwarkesh episode (2h13m). Companion to `reiner-pope-blackboard.md`. |
| `sources/compute-trades/reiner-pope-flashcards-raw.txt` | Raw flashcard JSON (problems + LaTeX solutions) accompanying the Pope lecture, sourced from `reiner-flashcards.vercel.app`. Used as an answer key for working through the inference-physics math. |
| `sources/compute-trades/hollick-how-data-is-stored.md` | Storage-stack primer (filesystems, block layout, GPU memory hierarchy) — referenced by inference-serving discussions of HBM vs DRAM vs SSD spill paths. |
| `sources/compute-trades/rare-earth-history-timeline.md` | **Chronological history, 1787–2026 (2026-09-22).** Module 0 of the learning-module series. Seven eras: discovery (Ytterby 1787 → promethium 1945), Mountain Pass's rise (1949–65, the europium/color-TV monopoly), the magnet breakthrough (Strnat's SmCo 1966, Xu Guangxian's cascade extraction theory, Sagawa/Croat's independent 1982 NdFeB co-discovery, Deng Xiaoping's 1992 "Middle East has oil, China has rare earths"), the West's self-inflicted collapse (Mountain Pass's 1984–98 pipeline spills, 2002 shutdown), the 2010 Senkaku-triggered price spike and Molycorp's 2015 bankruptcy, and MP Materials' deliberate 2017–2023 rebuild. All dates WebSearch-verified. ~2,400 words. |
| `sources/compute-trades/mp-materials-magnet-stack.md` | **Rare-earth-to-magnet supply chain (2026-09-13).** MP Materials (NYSE: MP) full stack — Mountain Pass mine, crack-and-leach/solvent-extraction separation, Fort Worth "Independence" + "10X" magnet manufacturing. Exact structure of the July 2025 DoD deal ($400M equity, $110/kg NdPr floor, 100% 10X offtake) and the Apple ($500M) and GM offtakes. China's 91–94% separation/magnet-manufacturing share and the 2025 export-control escalation. NdFeB/SmCo grade taxonomy, magnet content per EV/wind-turbine/humanoid-robot unit, and a derived unit-economics table sizing humanoid-robot magnet demand against MP's planned capacity. ~6,200 words. |
| `sources/compute-trades/humanoid-actuator-stack.md` | **Humanoid mechanical/actuator stack + Sept 2026 production reality check.** Fills the mechanical-hardware gap `embodied-inference-thesis.md` left open (actuator taxonomy, PM-motor counts per robot, BOM cost breakdown — actuators are 50–56% of unit cost, battery ~0.5%) and corrects that essay's now-stale Tesla-specific production/timeline claims (Digital Optimus/Grok has not shipped; China is ~97% of actual 2026 humanoid volume, not Tesla). Also covers the Sept-2026 state of the "LLM-as-System-2" convergence (Gemini Robotics 2, Figure Helix 02, GR00T N2, new entrants OpenAI + Meta). ~6,500 words. |

#### Perspectives (Feynman synthesis)

| File | Purpose |
|------|---------|
| `perspectives/compute-trades/inference-serving.md` | Why prefill/decode asymmetry drives the entire serving stack; why KV cache (not weights) is the real frontier. |
| `perspectives/compute-trades/inference-demand-thesis.md` | **The single most important synthesis document.** The five-multiplier compounding model, why supply can't keep up, the bottleneck rotation, the H100-appreciation thesis, why efficiency is losing the race, and what this means for the blog. |
| `perspectives/compute-trades/investment-thesis.md` | **The hedge-fund-grade framework.** Margin stack per layer, position-by-position portfolio construction with bull/base/bear cases, entry signals, exit logic, SA benchmarking, risk framework, and the "one-page pitch." Written to the standard a multi-strat fund would apply. |
| `perspectives/compute-trades/embodied-inference-thesis.md` | **Does the compute thesis extend to robots and voice?** Synthesizes `robotics-voice-inference.md` against the existing demand thesis. Answer: bifurcated. Robotics inference is overwhelmingly *onboard* on edge silicon with LPDDR (not HBM); the HBM tailwind is on the training side, amortized. Voice splits three ways: Alexa+ on Trainium (real cloud demand, but Anthropic not NVIDIA), ChatGPT Realtime on NVIDIA/HBM (real and growing), Apple Intelligence routed mostly to Apple-Silicon PCC (TSMC tailwind, HBM-neutral). The 10× extension is *always-on background voice agents* (2027–2028); the secondary extension is VLAs crossing 100B params and being forced to cloud. Includes 8 specific portfolio adjustments. **Carries a September 2026 update note at the top** flagging that the Part 4 Tesla case study's production/timeline specifics are now stale — see `humanoid-materials-thesis.md`. |
| `perspectives/compute-trades/humanoid-materials-thesis.md` | **Does the compute thesis extend to the robot's BODY — actuators and magnets — and is MP Materials the vehicle? (2026-09-13)** Synthesizes `humanoid-actuator-stack.md` + `mp-materials-magnet-stack.md`. Two findings that cut in different directions: (1) the humanoid production/LLM-interface story the April essay assumed has partly not happened — Tesla's Digital Optimus is stalled and 97% of real 2026 volume is Chinese-vendor-driven, not Tesla; (2) MP Materials' investment case (DoD deal, Apple deal, GM contract, China export controls) does NOT depend on humanoid robots — it's an EV/defense/consumer-electronics/China-decoupling thesis already largely priced. Humanoid magnet demand is real optionality with less substitution risk than the EV leg, but is a rounding error through 2027 and only plausibly first-order by 2035 under bullish, unverified assumptions. Proposes MP Materials as a small (~1%) Watchlist/Optionality position **outside** the core AI-compute portfolio, with full bull/base/bear cases. |

#### Working docs (in-progress scaffolding for the blog)

| File | Purpose |
|------|---------|
| `working/compute-trades/blog-revision-proposal.md` | V1 + V2 proposed changes to `content/blog/compute-trades.mdx`. V1 focuses on inference serving depth; V2 adds inference-time compute, bottleneck rotation as investment framework, margin stack table, hedge-fund comparison, catalysts watchlist. Net ~4,400 words of additions across 16 discrete proposed changes, with implementation sequencing. |
| `working/compute-trades/blog-section-embodied-voice-plan.md` | Plan for the ~250-word embodied/voice bifurcation section that preempts the obvious robot/voice question on the blog. |
| `working/compute-trades/blog-section-humanoid-materials-plan.md` | **(2026-09-13)** Plan for extending the existing "robots and voice" section with the actuator/magnet materials finding. Recommends a ~330-word continuation (not a new H2) covering the BOM finding (actuators 50–56% of cost, battery ~0.5%) and resolving "does this mean I should buy MP Materials" with the unit-economics arithmetic — concluding MP stays outside the allocation table since its 2025 re-rating (DoD/Apple/GM deals) doesn't depend on robots. |
| `working/compute-trades/compute-trades-depth-audit.md` | Research scaffolding notes — what's covered, what's thin, where to deepen. |

**Raw transcripts:** `/tmp/caleb_transcripts/*.en.vtt` (Caleb videos), `/tmp/dylan_dwarkesh/` (Dwarkesh backup), `/tmp/semi_industry/` (pending, semiconductor industry video).

### 3. MS&E 435 — Economics of the AI Supercycle (2026-04-27)

Stanford spring 2026 course (Apoorv Agrawal, Altimeter) on the economics of the AI build-out. Foundational context that feeds the compute-trades branch — Apoorv's pyramid (semis 79% / infra 14% / apps 7% of GP) is the cleanest single decomposition of where dollars sit. Self-contained branch with its own README.

| Directory/File | Purpose |
|----------------|---------|
| `mse435-stanford/README.md` | Branch index, source-quality disclosure, reading order |
| `mse435-stanford/lectures/` | Class-by-class extractions (Apoorv solo, Madra/Gerstner, Lochmiller) |
| `mse435-stanford/readings/` | Apoorv's Economics of GenAI essays + McKinsey + Generative Value |
| `mse435-stanford/synthesis/mse435-to-blog-mapping.md` | How MS&E 435 updates `content/blog/compute-trades.mdx` and the compute-trades perspectives |

---

### 4. Robotics Trades (2026-12-30)

Research for `content/blog/robotics-trades.mdx` (not written yet): the stack from materials to whole robots, and where control and profit sit over 10-30 years. One file per layer in `sources/robotics-trades/`; each separates opened primary sources from search summaries and lists what it could not verify.

| File | Layer |
|---|---|
| `sources/robotics-trades/01-atoms-materials.md` | Rare earths, magnets, copper, lithium |
| `sources/robotics-trades/02-actuators-motion.md` | Motors, reducers, screws, bills of materials |
| `sources/robotics-trades/03-sensing-hands-energy.md` | Sensors, hands, batteries, power chips |
| `sources/robotics-trades/05-compute-models-data.md` | On-robot and training compute, models, data |
| `sources/robotics-trades/07-integrators-markets.md` | Robot makers, markets, robot-versus-worker cost |
| `sources/robotics-trades/09-investing-lens-profit-pools.md` | Nomad letters, where profit pooled in past machines |

Earlier robotics notes stay where they are in `compute-trades/` (the files with `humanoid`, `robotics`, `embodied`, `mp-materials` and `rare-earth` in their names). The layer files above correct several of their claims.


## How to Navigate

Every research branch has the same shape: `sources/<branch>/` for raw extractions, `perspectives/<branch>/` for synthesis, `working/<branch>/` for in-progress scaffolding. The `mse435-stanford/` branch is self-contained and follows its own internal layout. Nesting is capped at 3 levels.

| Directory | Purpose |
|-----------|---------|
| `sources/<branch>/` | What each source says — factual extraction, key quotes, no opinion |
| `perspectives/<branch>/` | Synthesized essays — the Feynman output |
| `working/<branch>/` | In-progress scaffolding (proposals, audits, open questions) — moves out when the artifact ships |
| `timeline/` | Chronological backbone (Israel-Palestine branch only — a compute-trades timeline is a future addition) |
| `mse435-stanford/` | Self-contained Stanford course branch (lectures + readings + synthesis) |

---

## Israel-Iran-Palestine — Sources

| Source | Type | Length | Perspective/Bias | Status |
|--------|------|--------|------------------|--------|
| [Wikipedia: History of Israeli-Palestinian conflict](https://en.wikipedia.org/wiki/History_of_the_Israeli%E2%80%93Palestinian_conflict) | Encyclopedia | ~350 lines extracted | Attempts neutrality | Done |
| [Netanyahu on Lex Fridman (#389)](https://lexfridman.com/benjamin-netanyahu-transcript/) | Podcast transcript | ~1hr 11min | Israeli PM, right-wing | Done |
| [Kushner on Lex Fridman (#399)](https://lexfridman.com/jared-kushner-transcript) | Podcast transcript | ~3hr 48min (43k words) | US admin, Abraham Accords architect | Done |
| [David Deutsch: A Short History of Israel](https://www.daviddeutsch.org.uk/papersarticles/a-short-history-of-israel/) | Essay | ~15k words | Pro-Israel, Popperian | Done |

**Source bias:** All four sources lean Israeli/Western. Three are explicitly pro-Israel. No Palestinian voice is represented directly.

---

## AI Compute Supply Chain — Sources

| Source | Type | Focus | Status |
|--------|------|-------|--------|
| Primary research synthesis (general-purpose agent) | Research pull of Orca, PagedAttention, DistServe, Mooncake, EAGLE, DeepSeek V3, Sarathi-Serve, NVFP4 docs, SemiAnalysis InferenceMAX | Inference serving techniques | Done |
| Economics research synthesis | Epoch AI, Stanford AI Index, Anthropic/OpenAI/Anthropic disclosures, SemiAnalysis, Together/Fireworks pricing, DeepSeek reports | Market structure + margin | Done |
| [Caleb Writes Code](https://www.youtube.com/@CalebWritesCode) | YouTube channel | Visual ML-systems explainers, supply chain, inference engines | 30 videos pulled |

**Cross-reference:** Where Caleb promises "Part 2" coverage (speculative decoding, disaggregated serving, PagedAttention internals), fall back to `inference-serving-deep.md` which covers those from primary sources.

---

## Key Insights (Israel-Palestine Branch)

### Where the sources agree
- The conflict is fundamentally about two national movements claiming the same territory
- Arab rejection of the 1947 partition plan was a pivotal mistake/decision
- Iran's proxy strategy is a central destabilizing force
- The peace process has failed repeatedly across 12+ attempts

### Where they disagree
- **Who's to blame**: 100% Palestinian (Netanyahu) → structural on both sides (Kushner)
- **Camp David 2000 offer**: 73% immediately (Wikipedia) vs. ~96% (Deutsch) — factual discrepancy

---

## Provenance convention

This branch uses an explicit verifiability tier for every load-bearing claim:

- **[P] Primary** — company filing, earnings call, model card, peer-reviewed paper, spec sheet. Independently checkable.
- **[A] Analyst** — number SemiAnalysis / TrendForce / similar publishes from their own tracking. Methodology is theirs; we trust the aggregation.
- **[S] Speaker claim** — stated by a named individual on a podcast / interview with no independent source. Informed estimate or opinion, not fact. Distinguishes well-positioned-observer-evidence from measurement.
- **[D] Derived** — my own calculation or synthesis built on claims from other tiers. Check the inputs.

Almost every "Dylan Patel said" number in this branch is `[S]` — which does NOT mean it's wrong, but does mean it is not a substitute for a primary disclosure. When an investment decision depends on a figure, upgrade to the underlying data (paid SemiAnalysis products, ASML investor materials, company disclosures) before acting.

---

## Key Insights (Compute Supply Chain Branch)

### The single fact that drives everything (technical) [P]
**Prefill is compute-bound. Decode is memory-bandwidth-bound. The same GPU does both.** Roofline analysis (Williams et al. 2009) formalizes the dichotomy; recent serving-system papers (Sarathi-Serve arXiv:2403.02310, Splitwise arXiv:2311.18677) describe inference-specific implications. Every serving optimization of the last five years is a response.

### The single fact that drives everything (economic) [S, based on Patel framing]
Patel's organizing argument: **the binding constraint rotates up the stack each year, and each subsequent bottleneck has a longer lead time.** CoWoS (2023–24) → Power (2024–25) → HBM + N3 logic (2026–27) → ASML EUV tool production (2028–30). The rotation framing is his; the underlying lead times are industry-standard and verifiable. Source: Patel on Dwarkesh (March 13, 2026).

### The demand mechanism (the five multipliers)
Five independent multipliers stack on every task:

- **Reasoning tokens (3–20×)** — Gemini 2.5 Flash pricing step from thinking toggle is [P] via Google pricing; ARC-AGI o3-high task-cost estimates are [A] (ARC Prize + Toby Ord revisions).
- **Tool-use loops (4–10×)** — Anthropic's published "4× chat baseline" and Claude Code 45K token system prompt are [P] via Anthropic docs.
- **Multi-agent fan-out (3–15×)** — Anthropic's 15× figure and BrowseComp 80% variance are [P] via Anthropic engineering blog (June 2025).
- **MCP/skill context (+30–60K tokens)** — MCP tool token counts [A] from third-party token counters; vendor tool caps [P] from Cursor / Copilot docs.
- **Long-horizon runtime** — Sonnet 4.5 30-hour run [P] via Anthropic launch post; Devin ACU pricing [P] via Cognition.

The 1,000,000× total-demand figure is from **Jensen Huang at GTC 2026 [S, vendor-presentation]**. Vendor framing; treat as directional.

### The anti-bear frame
**GPUs are appreciating — H100 rental up 40% in 6 months per SemiAnalysis's tracker [A].** The "Hopper built at $1.40/hr TCO rented at $2.40/hr for 2–3 years" math is Patel on Dwarkesh [S]; underlying TCO model is SA's paywalled AI Cloud TCO Model. Michael Burry's semiconductor short position (via Scion Asset Management 13F filings) [P] is the commonly-referenced contra-position.

### The supply-side constraint
ASML's EUV tool shipment cadence is [P] via ASML investor disclosures. Patel's year-by-year numbers (~70/80/100 tools; ~700 cumulative by 2030) are broadly consistent with ASML guidance but the specific yearly figures are his analyst extrapolation [S/D]. The "3.5 tools per GW of Rubin" ratio is from SA's AI Accelerator Model [A paywalled]; the implied "~200 GW ceiling" is [D] built on that ratio.

### The X−1 frame [S]
Patel's investable frame on Dwarkesh: frontier labs plan for the demand they model (X); supply chain plans conservatively (X−1 or X÷2). Speaker framing; the underlying supply chain conservatism is corroborated by capex-guidance-vs-lab-spend divergence in public data but the specific characterization is his.

### The hedge-fund portfolio structure [D]
Margin stack across 11 layers with tier characterization (GM, pricing power, scale). Derived synthesis. Specific GM figures come from a mix of [P] (Nvidia, TSMC, ASML public financials), [A] (SemiAnalysis ClusterMAX tiers, HBM market-share tracking), and [S] (some Patel / SA podcast framing). Details in `perspectives/compute-trades/investment-thesis.md`.

### What could break the thesis
Three bear cases, stacked probability ~35% over 5 years [D, my own estimate]:
1. **Demand collapse / dot-com 2.0** — counter: H100 prices rising per SA's tracker [A], not falling. ARR growth widely reported [secondary press]. Consistent with bull thesis.
2. **Algorithmic efficiency breakthrough cuts HBM demand** — counter: observed pattern through 2022–2026 is efficiency gains absorbed by larger models (Patel calls this the "Parkinson dynamic" [S]). TurboQuant (Google, Feb 2026) demonstrated 2–3× KV compression [P paper]; memory-stock reaction was reported but exact magnitude should be verified before citation.
3. **Taiwan geopolitical shock** — un-hedgeable.

**Newly-named risk, April 2026 [S]:** public backlash. Patel on Invest Like The Best predicts large-scale protests within 3 months. **Important:** specific incident claims (e.g., "Molotov at Sam Altman's home twice in two weeks") are Patel's, not independently verified against credible security reporting. Treat as hearsay until confirmed.

---

## What changed in April 2026 (vs March 2026 baseline)

The April 23, 2026 *Invest Like The Best* interview with Patel updated several figures from his March 13, 2026 *Dwarkesh* appearance. **Every figure in this table is `[S]` — Patel's stated estimate** — except where otherwise noted. Direction is consistent with secondary press reporting; specific magnitudes are his.

| Variable | March 2026 | April 2026 | Tier |
|----------|-----------|-----------|------|
| Anthropic ARR | $20B | $35–40B, $40–45B by air date | [S] direction corroborated by trade press; magnitude Patel-only |
| Anthropic monthly incremental ARR | $4B → $6B | ~$10B/month | [S] Patel-only |
| Anthropic gross margin | ~35% (funding-doc leak) | ~72% floor | [D] Patel's back-of-envelope math from assumption all incremental compute went to inference; the 35% anchor is [P] via The Information's funding-doc reporting |
| Hopper useful life | "not 5 years" | 7–8 years | [S] Patel-only; underlying re-signing data is in SA's paywalled tracker |
| Mythos (Anthropic frontier) | Not mentioned | Available internally since Feb 2026; L4→L6 capability jump; 5–10× token cost; selective cyber release | [S] Patel claims, Anthropic has neither confirmed nor denied publicly |
| Model hoarding | Implicit | Explicit Patel thesis — narrowing frontier-model distribution | [S] prediction, not observation |
| CPU bottleneck | Not discussed | "Completely sold out" — RL environments + agent-output serving | [S] framing is Patel's; hyperscaler capex increasing consistent with direction |
| TSMC 2028 capex | Not quoted | ~$100B "real possibility" | [S] Patel forecast; TSMC has not issued 2028 guidance |
| Robotics timing | Not discussed | 6–18 month window for few-shot breakthroughs | [S] prediction |
| Public backlash | Not flagged | Named risk, 3-month prediction | [S] prediction; specific incident claims unverified |
| Phantom GDP | Not discussed | New framework | [S] framing credited to SA economist Malcolm |

**The pattern matters:** a tightly-positioned analyst is revising his own numbers in one direction only, six weeks apart. That's a signal. It is not audited data. For investment decisions, upgrade the underlying figures via primary sources (Anthropic disclosures where they exist, SemiAnalysis paid products, secondary press) before acting.

**The trajectory has moved further toward the bull case, not closer to the bear case, in 6 weeks.**

---

## The Feynman Test (Compute Supply Chain)

*If you had to explain to a smart 15-year-old why serving AI is fundamentally different from running a model on your laptop, what would you say?*

Running a model on your laptop is cooking for one person. Inference serving is running a restaurant during Saturday dinner rush — one kitchen, a long menu, hundreds of simultaneous orders with wildly different prep times. The difference between a profitable restaurant and a failing one isn't the food. It's kitchen choreography. Modern LLM serving is kitchen choreography for GPUs: how you stack prep work (prefill) with plating (decode) across many orders, how you reuse prep (prompt caching, KV cache), how you route special orders to stations designed for them (disaggregated serving, specialized chips). Every technique in the serving stack — continuous batching, PagedAttention, speculative decoding, disaggregated prefill/decode — is solving the same problem: GPUs have two fundamentally different bottlenecks (compute and memory bandwidth) and a well-run serving stack keeps both as close to saturation as the workload allows. Whoever does this best wins the margin.

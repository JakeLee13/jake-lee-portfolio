# The Inference Demand Thesis — Why the Crunch Is Coming

**Feynman test:** If a smart 15-year-old asks you, "Why do people keep saying AI is running out of compute when chips get twice as good every year and tokens get ten times cheaper every year?" what do you tell them?

**Answer:** Because one ChatGPT question in 2023 used about 1,000 tokens. One question asked through an AI coding agent today uses about 100,000 tokens. One question asked through a reasoning model that calls five sub-agents and runs for 30 hours uses about *180 million* tokens. Demand is compounding 10–1,000× faster than supply or efficiency can catch up. Jensen Huang said it cleanly at GTC 2026: "compute demand per workload rose ~10,000× in two years; usage rose ~100×; total demand is up ~1,000,000×." The cheaper and more efficient inference gets, the more work we find for it to do. Jevons' paradox, at compute scale.

This essay synthesizes four primary sources into one unified model:
- `sources/compute-trades/dwarkesh-dylan-patel.md` — Dylan Patel's bottleneck model and inference economics on the March 13, 2026 Dwarkesh podcast
- `sources/compute-trades/semianalysis-scaling.md` — the full public SemiAnalysis corpus (InferenceMAX, Memory Wall, TPU Ironwood, ClusterMAX, Clash of Foundries)
- `sources/compute-trades/agentic-compute-demand.md` — the specific multiplier math of agents, tool use, reasoning, long-horizon autonomy
- `sources/compute-trades/inference-serving-deep.md` / `sources/compute-trades/inference-economics.md` — the serving-layer and market economics

The goal: a single load-bearing mental model of *how* the compute crunch materializes, ready to feed the investment framework and the blog.

---

## The one-line thesis

**Inference demand compounds through five independent multipliers — reasoning tokens, tool-use loops, multi-agent fan-out, MCP/skill context, long-horizon runtime — each of which is growing on its own curve. Stack them, and per-task demand grew ~1,000× in 24 months. Efficiency gains (FP4, MTP, PagedAttention, MLA, prompt caching) cut per-token cost ~10×/year, but never fast enough. The gap opens faster every quarter. Margin flows to whoever owns the layers that cannot be scaled on demand-signal timelines — and by 2028, that layer is ASML.**

---

## Part 1: The five compounding multipliers

### Multiplier 1 — Reasoning (3–20×)

o1/o3/R1/Gemini Thinking models don't just answer — they think. Thinking = hidden reasoning tokens, billed at output rates.

- A simple query: a few hundred reasoning tokens.
- A complex planning task: 10,000+ reasoning tokens.
- **Gemini 2.5 Flash:** toggling thinking on raises output pricing from $0.60/Mtok → $3.50/Mtok — a **6× unit-economic jump** from a single flag.
- **ARC-AGI, the cleanest intelligence-vs-compute benchmark:**
  - o3-low: ~33M tokens/task, ~$17–$200/task depending on revision
  - o3-high: ~172× more compute than o3-low; "billions of tokens per problem"; **~$30,000/task** at revised estimates
  - Chollet's framing: *"Any search-based approach can always score higher if given more compute; you can no longer assign a score to an approach, only to the combination of an approach plus a compute budget."*
- **METR task-horizon doubling: every 4 months in 2024–2025** (faster than the 7-month historical rate). Horizon is roughly proportional to tokens per task — so task-level demand is doubling every 4 months *just from the horizon extension*, independent of usage growth.

**Key consequence:** reasoning inverts the I/O token ratio. Traditional chat is input-heavy. Reasoning is output-heavy. **This shifts hardware demand toward decode-bound, high-HBM-bandwidth parts.**

### Multiplier 2 — Tool-use loops (4–10×)

Every tool call is a round-trip. The agent reasons, calls a tool, the tool runs, the result is appended to context, the model reasons again, calls another tool, and so on.

- **Claude Code base payload:** 45,000 tokens before the user types a word (system prompt + tool schemas + memory files + skill descriptions + MCP schemas).
- **Typical 30-minute Claude Code session:** >100,000 tokens from command outputs alone.
- **Anthropic's own number:** *"Agents typically use about 4× more tokens than chat interactions."*
- Without caching, agents would be uneconomic. Claude Code runs at **84–92% cache hit rate, 81% cost reduction.** The cache is what keeps margins alive.
- **Key insight:** a tool-loop agent is running the model O(N) times where N = tool calls. N is typically 5–50. The loop structure is the multiplier.

### Multiplier 3 — Multi-agent fan-out (3–15×)

Multi-agent systems are tool-use, but the tool is another LLM. Every child agent carries its own context window, runs its own tool loops, and returns results to a parent.

- **Anthropic's multi-agent research system (direct quote):** *"Multi-agent systems use about 15× more tokens than chats."*
- **Architecture:** Opus lead agent + 3–5 Sonnet sub-agents in parallel, up to 10+ for complex research.
- **Token usage explains 80% of performance variance** on BrowseComp — the clearest evidence that raw compute *is* the product.
- **Math:** if lead context = 100K, N=5 sub-agents at 50K each: total ≈ 400K tokens per query. A 2023 chat turn was ~1K. **That's a 400× multiplier from multi-agent alone.**
- **Agent Teams (Feb 2026):** Anthropic's newer pattern, ~15× standard usage.

### Multiplier 4 — MCP / skill / tool zoo context bloat (+30–60K tokens baseline)

MCP (Model Context Protocol) is the dominant standard for agent tool integration. Every tool an agent *could* use adds context baseline.

- **Single MCP tool definition:** 280–320 tokens
- **GitHub MCP server:** ~40 tools ≈ 12,000 tokens baseline
- **Five MCP servers, 50 tools:** 30,000–60,000 tokens — up to **30% of the context window before any user prompt.**
- **Cursor cap:** 40 MCP tools max
- **GitHub Copilot:** 128 MCP tools max
- This is a *fixed cost per session* — it compounds with turns, not with requests.

Anthropic's Skills system tries to progressively disclose this, but GitHub issue #39686 documents Claude.ai silently injecting **~6K tokens per session with no opt-out**.

### Multiplier 5 — Long-horizon runtime (1 min → 30 hours → days)

The scariest multiplier. Agents used to run for one minute. Now they run for hours. Soon: days.

- **Claude Opus 4:** ~7-hour autonomous runs
- **Claude Sonnet 4.5 (Sept 2025):** 30+ hours of continuous autonomous coding, 11,000 lines of production code in a single run
- **AWS Bedrock AgentCore:** 8-hour long-running agents with session isolation
- **Back-of-envelope:** a continuously-running Sonnet agent at 25 calls/min × 4K tokens/call = 100K tokens/minute = **6M tokens/hour = 180M tokens / 30-hour run.**
- **Devin ACU pricing:** $8–9/hour. A 30-hour run = $240–270 of pure inference.

Now multiply this by the number of engineers × organizations × 24-hour clocks. Background monitoring agents running at 1 inference/second at 2K tokens/call = **172.8M tokens/day/agent**. The long-tail demand from "agents that sit on your dashboard watching" hasn't even started.

### What happens when you stack them

The multipliers don't add — they multiply. A single "user-facing task" in 2026 vs 2023:

| Scenario | Tokens per task |
|----------|-----------------|
| 2023 ChatGPT turn | ~1,000 |
| 2026 Claude chat | ~5,000 |
| 2026 Claude Code session | ~100,000 |
| 2026 multi-agent research (Anthropic) | ~400,000 |
| 2026 long-horizon coding agent (Sonnet 4.5, 30 hrs) | ~180,000,000 |
| 2026 ARC-AGI o3-high task | billions |

**That's 6+ orders of magnitude of dispersion in "one task."** The average user-facing task consumes ~1,000× more tokens in 2026 than 2023. This is Jensen's number: 10,000× workload growth × 100× usage growth = **1,000,000× total demand growth in two years.**

---

## Part 2: Why supply can't keep up

Dylan Patel's core frame on Dwarkesh: the bottleneck rotates through the stack every year or two, and each subsequent bottleneck has a *longer lead time*. By 2028–2030 the binding constraint is ASML, whose production ceiling is physics.

### The bottleneck rotation (Dylan's timeline)

| Year | Binding constraint | Lead time to scale |
|------|---------------------|---------------------|
| 2023–24 | CoWoS advanced packaging | Months (solved) |
| 2024–25 | Power + data centers | 1–2 years (~solved for 2026) |
| 2026–27 | HBM memory + N3 logic wafers | 2–3 years |
| 2028–30 | **ASML EUV tool production** | **3–5 years** |

### The numbers that make ASML the terminal bottleneck

- ASML produces **~70 EUV tools/year in 2026**, ~80 in 2027, ~100 by 2030
- Cumulative global fleet by 2030: **~700 tools**
- **3.5 EUV tools per GW** of Rubin-class capacity
- Ceiling: ~200 GW/year of AI chip manufacturing if 100% allocated to AI (it won't be)
- Altman's "gigawatt per week" target = 52 GW/year = **25% of global lithography capacity**

### The memory crunch (the 2026–27 bottleneck)

Dylan's most quantified claim: **30% of Big Tech's 2026 capex is going to memory** — roughly $180B of the $600B hyperscaler capex is DRAM/HBM.

Why it can't be substituted:
- **HBM4 stack:** 2,048-bit interface, 2.5 TB/s per ~13mm shoreline
- **DDR5:** 64–128-bit, 6.4–8 Gt/s = 64–128 GB/s for the same shoreline
- **~20× bandwidth-per-edge gap** — structural, not fixable
- Agentic workloads are bandwidth-sensitive. "No one wants Claude Slow Mode."

Who benefits:
- **SK Hynix:** 62% HBM share, MR-MUF process lead, first to HBM3E, leading HBM4
- **Samsung:** struggling on HBM3E qualification, but the failure *tightens total DRAM supply* — accretive to industry pricing
- **Micron:** leap-frogged Samsung to #2 via TSV innovation ("30% lower power"); CHIPS Act positioning
- **Consumer impact (Dylan):** iPhone DRAM cost $50 → $150; smartphone volumes 1.4B → 500–600M. "People are going to hate AI more."

### The 4× wafer area problem

HBM consumes ~4× the DRAM wafer area per GB vs DDR5 (TSVs, keep-out zones, process steps, looser design rules). HBM's share of total DRAM output: ~5% (2023) → ~23% (2026). This directly crowds out consumer memory. Micron exited the Crucial consumer brand. SK Group's chairman warned the conventional memory shortage could last 4–5 years.

### The consumer-to-AI shift is tapped out

Dylan's most important claim, worth quoting directly:

> "But now there's no more capacity for the mobile and PC industries—which used to be the majority of the semiconductor industry—to shift over to AI. Nvidia is now the largest customer at TSMC and SK Hynix, the largest memory manufacturer. It's sort of impossible for the sliding of resources away from the common person's PCs and smartphones to shift any more towards the AI chips."

**For three years the AI buildout drafted on slack capacity in mobile/PC supply chains. That option is gone.** Every incremental gigawatt from here has to be manufactured *new*.

---

## Part 3: The H100-is-worth-more-today thesis

Dylan's signature claim, articulated most clearly on Dwarkesh:

> "Let's take GPT-5.4. GPT-5.4 is both way cheaper to run than GPT-4 and has fewer active parameters… When you look at an H100, it can serve more tokens per GPU of 5.4 than if you had ran GPT-4 on it. So it's producing more tokens of a model that is of higher quality… What is the maximum TAM for GPT-4 tokens? Maybe it was a few billion dollars, maybe it was tens of billions of dollars… For GPT-5.4, that number is probably north of a hundred billion. …an H100 is worth more today than it was three years ago."

The mechanics:
- **Hopper build cost:** $1.40/hr TCO over 5-year depreciation
- **Historical rent:** ~$2/hr at 35% GM
- **Current observed rent:** as high as **$2.40/hr on 2–3 year signed deals** with AI labs
- **That's ~70%+ gross margin on Hopper TWO YEARS into its five-year life.**
- **Spot B200 at AWS:** $14/GPU/hr at 2026 highs
- **H100 1-yr contracts rose 40% from Oct 2025 → Mar 2026** ($1.70 → $2.35)

This is the anti-Burry argument. The conventional GPU bear case says chips depreciate as newer generations arrive. Dylan's counter: *in a supply-constrained world, price is set by value-extractable today, not by replacement cost.*

And the Alchian-Allen twist: as H100 rental cost rises, the *ratio* between Opus and Sonnet narrows. Users shift *up* the quality curve. **Opus price-power rises in a compute-scarce world.**

---

## Part 4: The lab-level demand math (Dylan on Dwarkesh)

The most concrete piece of the entire Dylan interview:

> "If you look at what Anthropic has done over the last few months, with $4 billion or $6 billion in revenue added, we can just draw a straight line and say they'll add another $6 billion of revenue a month… That's going to add $60 billion of revenue across the next ten months. At the current gross margins Anthropic had, as last reported by media, that would imply they have roughly $40 billion of compute spend for that inference, for that $60 billion of revenue. That $40 billion of compute, at roughly $10 billion a gigawatt in rental costs, means they need to add four gigawatts of inference capacity just to grow revenue."

Unpacking:
- **$10B per GW per year** is the denominator converting inference spend to GW
- **Anthropic EOY 2026 target:** 5–6 GW (up from ~2.5 GW today)
- **OpenAI EOY 2026:** roughly same, slightly higher
- **Both labs EOY 2027:** ~10 GW each
- **Global AI deployment today:** ~20 GW
- **Projected 2027:** likely 40+ GW just between OpenAI and Anthropic

Add Google (Gemini Q4 2025 ARR went from "next to nothing" to **$5B** in a single quarter — the fastest product ramp in cloud history), xAI, Meta, and the sovereign clouds (G42, HUMAIN, IndiaAI, Scaleway, Nscale, Mistral), and you get the supply-demand gap that Dylan claims **no one in the supply chain is building for**.

### Why the supply chain builds X−1

Dylan's other quotable frame:

> "OpenAI and Anthropic know they need X. Nvidia is not quite as AGI-pilled. They're building X − 1. You go down the supply chain, everyone's doing X − 1. In some cases, they're doing X ÷ 2."

Each layer in the stack is staffed by people who don't believe the AGI demand curve. They build conservatively. The binding constraint is whichever X−1 layer has the longest lead time — because if you're wrong about demand at the end of the decade, you can't order another EUV tool next week.

---

## Part 5: Efficiency gains — real, but losing the race

The bear case says: "Sure demand is growing, but efficiency is growing faster. DeepSeek R1 showed 20–50× cheaper reasoning."

The data says: efficiency is real, but demand is growing faster. Every efficiency gain of 2024–2026 has been *absorbed* by demand growth rather than reducing total compute consumption.

Efficiency gains that shipped:
- **Continuous batching + PagedAttention:** ~23× throughput improvement, 2022–2024
- **FP8 → FP4 quantization:** 2× gen/gen throughput on Blackwell vs Hopper
- **MLA (Multi-head Latent Attention, DeepSeek):** 10–14× KV cache compression
- **Multi-Token Prediction (MTP):** 2–3× interactivity at constant cost; 21× cost drop on GB300 DeepSeek R1 with MTP (per InferenceMAX)
- **Speculative decoding:** 1.5–3× decode speedup
- **Prompt caching:** ~8× effective cost reduction for agentic workloads
- **Disaggregated serving:** 2× goodput on DistServe; 25% TTFT improvement on Mooncake
- **GB300 vs H100 (InferenceMAX):** up to **100×** on strong baselines; **9.7× to 65× tokens/$** improvement gen over gen

**Stacked, this is probably a 1,000× tokens-per-dollar improvement from 2022 to 2026.**

And yet:
- Anthropic revenue: $4B → $20B ARR in 18 months, 36× growth
- OpenAI tokens: 6B/min (8.64T/day); Anthropic >15B tokens/min
- Claude Code: 326K daily commits by March 2026 (~9.7% of all commits)
- H100 prices *up* 40% in 6 months
- GPU depreciation *reversed*

The demand multipliers outran the efficiency multipliers. Inference is on track to be **~75% of AI compute by 2030** — the opposite of the 2020 assumption that training dominates.

---

## Part 6: Why the demand curve is hard to break

The three most credible demand-side bear cases, and their counters:

### Bear 1: "Algorithmic efficiency will crash HBM demand."
Google's TurboQuant paper (Feb 2026) demonstrated 2–3× KV compression — Micron/WDC/SanDisk dropped 7%+ the day of publication. MLA already achieves 10–14× structural compression.

**Counter (Dylan's "Parkinson dynamic"):** *"Each generational bump in HBM capacity and throughput quickly encourages designers to increase parameter counts, context lengths, and KVCache footprints, nullifying the headroom. As AI chips get more HBM, developers immediately build larger models to fill it, so memory is always the next bottleneck."* Jevons wins on every efficiency lever the industry has shipped.

### Bear 2: "The Mag 7 is overbuilding. Revenue won't justify capex."
$600B of 2026 hyperscaler capex requires massive AI revenue to justify.

**Counter:** Anthropic is at $20B ARR growing 36× in 18 months. OpenAI is at $12B+ ARR. Gemini Q4 2025 was $5B alone. H100 rental prices are *rising* 40% in 6 months — if supply were overbuilt, prices would fall. Dylan: *"Fast AI timelines → US wins. Slow AI timelines → China wins. You don't have to believe in AGI to have the timelines where the US wins."*

### Bear 3: "Reasoning-task complexity plateaus. Agents hit a diminishing-returns wall."
The fundamental demand-side risk. If task complexity tops out, compute-per-task saturates.

**Counter:** METR's time-horizon doubling is accelerating, not decelerating (4 months vs historical 7 months). Sonnet 4.5 ran 30 hours autonomously. The trajectory is toward *more* autonomy, not less. The Chollet compute-to-accuracy curve is log-linear — every unit of capability costs exponentially more compute, so even saturated complexity would mean exponential compute growth.

---

## Part 7: What this means for the blog post's thesis

Four specific updates:

### 1. The bottleneck rotation is the frame
Use Dylan's CoWoS (2023–24) → power (2024–25) → HBM + logic (2026–27) → ASML (2028–30) sequence as the backbone of the investment thesis. Not as a static allocation but as a **moving target**. Size positions by where the bottleneck is *moving to*, not where it is today.

### 2. Demand growth is mechanical, not speculative
The five-multiplier model is *observable*, not projected. Anthropic published the 15× multi-agent number. METR measured the horizon doubling. Jensen cited the 10,000× workload growth at GTC. These aren't forecasts — they're the actual 2024–2026 data. **Future demand is the extrapolation of current behavior, not a bet on new adoption.**

### 3. "GPUs appreciate" is the right anti-bear frame
Burry's GPU depreciation short is demonstrably wrong with Dylan's numbers: H100 prices up 40% in 6 months, 70%+ margins on 2-year-old hardware. The blog's current paragraph on this is good — extend it with the transaction data.

### 4. The supply chain builds X−1
This is the cleanest investable insight. The *gap between what labs want and what the supply chain is building* is the margin opportunity. The layers that ultimately get built to satisfy demand will accrue rent. The layers that get built X−1 versus demand will be the structurally-short ones that can mark up prices.

---

## The synthesis in one paragraph

AI compute demand is compounding through five independent mechanisms (reasoning, tool loops, multi-agent fan-out, MCP context, long-horizon runtime) that multiply together to produce ~1,000× per-task demand growth in 24 months. Efficiency gains — real and large — compound 10×/year and lose the race. The supply chain has been drafting on consumer slack for three years, and that option is now exhausted: Nvidia is TSMC's biggest customer, SK Hynix's biggest customer, and the consumer-to-AI capacity shift is tapped out. The binding constraint rotates up the stack every year — CoWoS (2023–24), power (2024–25), HBM + logic (2026–27), and by 2028–30, ASML's physical tool-production ceiling. Each bottleneck has a longer lead time than the last, so the gap *widens* over time. Margin flows to whoever owns the layer that cannot be scaled on demand-signal timelines. The serious hedge-fund bet is not to guess which chip wins — it's to own the bottleneck-at-each-stage, sized by asymmetry and time horizon, and to *rotate* as the constraint moves up the stack.

That rotation — and the margin stack at each layer — is what the investment framework in the next document has to make investable.

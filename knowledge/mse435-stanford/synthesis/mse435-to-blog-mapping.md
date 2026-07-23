---
name: MS&E 435 → Blog/Perspective Mapping
description: How the Stanford MS&E 435 readings update or reinforce existing perspectives and the in-progress compute-trades blog post
type: project
source: synthesis of MS&E 435 ingestion + existing knowledge base
---

# MS&E 435 → Blog & Perspective Mapping

This doc maps the new Stanford MS&E 435 material to the existing knowledge base and to the in-progress [content/blog/compute-trades.mdx](../../../content/blog/compute-trades.mdx). The aim is to show, claim by claim, what the course **adds**, what it **confirms**, and what it **falsifies or pressures**.

## The single most important update

**Apoorv Agrawal's 2024 → 2026 longitudinal essay is the cleanest external check on the compute-trades thesis.** The thesis of the blog post — that margin sits in the layers that cannot be scaled on demand-signal timelines, and that today that means semiconductors — is what Apoorv calls "the physics of the AI industry." His two-year retest delivers the empirical receipts:

| Claim in compute-trades.mdx (paraphrased) | Apoorv 2026 data point | Verdict |
|---|---|---|
| "Margin flows to whoever owns the layers that cannot be scaled on demand-signal timelines" | Semis: 79% of GP. App-layer GM compressed 17-22 pts (50-55% → 33%) even as the layer 12x'd | **Confirmed empirically** |
| "Compute demand per workload rose ~10,000×; total demand up ~1,000,000×" (Jensen at GTC 2026) | Hyperscaler capex $443B (2025, +73% YoY) → $600B+ (2026 projected, ~$450B AI-directed) | **Confirmed at the capex layer** |
| "App-layer margin recovery via batching/distillation/quantization/MoE/custom silicon" (the hopeful 2024 read) | App GM compressed 17-22 pts despite all five levers being in production | **Falsified for now** — inference COGS scaled faster than the levers |
| "ASML is the binding constraint by 2028" (compute-trades framing) | TPU is the only ASIC that's compressed NVIDIA pricing (~30% cuts cited). All other ASIC programs in production but unproven at scale for training | **Open** — Apoorv's framing is "Semi is a one-player game"; the question is whether one player → many at the lithography/packaging layer too |

## Direct updates to existing perspectives

### [knowledge/perspectives/compute-trades/inference-serving.md](../../perspectives/compute-trades/inference-serving.md) — needs Groq → NVIDIA update

Class #2 (Madra/Gerstner) and Apoorv's foundational essay both confirm: **Groq → NVIDIA closed (~$20B technology licensing + leadership transfer)** during late 2025/early 2026. The "only credible non-NVIDIA inference accelerator" became NVIDIA. This is empirical confirmation of Apoorv's "one-player game" framing for the silicon layer, and a material update to any perspective that treated Groq as the canonical alt-silicon inference bet. Rewrite that section.

### [knowledge/perspectives/compute-trades/inference-demand-thesis.md](../../perspectives/compute-trades/inference-demand-thesis.md) — strengthens the duopoly leg

The demand thesis turns on five compounding multipliers (reasoning, tool-use, multi-agent, MCP/skill context, long-horizon runtime). Apoorv adds a sixth observation: **demand is also concentrating at the buyer level**. App layer is $60B annualized, of which ~$45B is OpenAI + Anthropic. That two-buyer concentration is what makes 10GW Broadcom + 1M TPU + 6GW AMD deals possible — the buyers have the volume to underwrite multi-year custom-silicon programs. Smaller app companies pay rack rates. **Pricing-power asymmetry inside the app layer is structural.** This deserves a callout in the perspective.

### [knowledge/perspectives/compute-trades/investment-thesis.md](../../perspectives/compute-trades/investment-thesis.md) — gets the cleanest single number

Apoorv's pyramid is the clearest external validation of the "selling shovels" framing:

| Layer | Revenue (annualized, Apr 2026) | Gross Margin | Gross Profit | Share of GP |
|---|---|---|---|---|
| Semi | ~$300B | ~73% | ~$219B | ~79% |
| Infra | ~$75B | ~55% | ~$40B | ~14% |
| Apps | ~$60B | ~33% | ~$20B | ~7% |

Use this as the anchor table. The mirror image — semis 79% of GP in AI vs 6% in cloud — is the most quotable single fact in the entire course corpus.

## Direct updates to compute-trades.mdx

The blog post is in-progress. The four most useful insertions from MS&E 435:

### 1. The "mirror image" frame as a setup for the margin section

Currently the post uses the Daniel Gross "AGI Trades" framing as the rhetorical entry. Apoorv's mirror image is a stronger anchor for a finance-literate reader:

> "The AI stack is not just inverted vs cloud — it is the mirror image. Semis capture 79% of gross profit in AI vs 6% in cloud. Apps capture 7% in AI vs 70% in cloud. Two years and 5x growth moved the semi share by only 8 points. At that pace, parity with cloud is well over a decade away."

That paragraph belongs near the top, ideally before the inference-serving stack walk. It frames *why* the rest of the post matters — without this frame, a reader could accept all the technical detail and still conclude "but the apps will catch up soon."

### 2. The CEO triumvirate on capex

The blog post needs a paragraph or sidebar acknowledging that the capex bet is on-record from the three biggest spenders. Apoorv stages this cleanly with three Q4 2025 earnings call quotes:

- **Andy Jassy:** "As fast as we're adding capacity right now, we're monetizing it."
- **Sundar Pichai:** "AI investments and infrastructure drive revenue and growth across the board" — but also acknowledges "elements of irrationality" in the current scale of AI investing.
- **Mark Zuckerberg:** "I think it's the right strategy to aggressively front load building capacity. In the worst case, we would just slow building new infrastructure for some period while we grow into what we build."

The Pichai "elements of irrationality" line is the most important phrase in the corpus for anyone modeling a possible capex correction. It belongs in the post as the steelman against the bull case.

### 3. The Crusoe / data-center-as-unit-of-compute frame

Class #3 (Lochmiller) introduces the framing **"the data center is the new unit of compute"** — racks went from 2-4 kW (legacy) to 600 kW (Rubin-class), so the building, cooling loop, and substation are now first-class engineering objects, not commodities around the compute. The Abilene phase delivered ~200 MW from vertical-construction to live in **~13 months vs. a 3-5 year industry baseline** by collapsing the grid-interconnect bottleneck via co-developed gas generation.

For compute-trades.mdx, this is the missing physical-layer paragraph. The post currently goes from inference economics straight to silicon — Crusoe is the right bridge: "before the silicon is the substation, and the substation has a multi-year wait."

### 4. The McKinsey total-addressable-buildout numbers

The McKinsey reading provides the institutional capex/capacity forecast that pairs with Apoorv's CEO-quote evidence:

- Total global data-center capex by 2030: **$6.7T**, of which **$5.2T is AI-specific** (scenario range $3.7T–$7.9T)
- Capacity: **82 GW (2025) → 219 GW (2030)** total; AI portion **44 GW → 156 GW**
- Power: **~4% of global electricity**; US data centers **~11.7% of US power** by 2030
- Capex stack: 60% IT equipment / 25% DC infrastructure / 15% power generation
- Workload flip: **inference > 40%, training ~30%, non-AI < 30%** of demand by 2030

Worth a sentence in the post: "McKinsey's institutional forecast puts AI-specific data-center capex at $5.2T through 2030, with inference workloads crossing training as the larger demand category by 2030." That single line gives the inference-economics thesis a quantitative TAM anchor without sounding speculative.

## What MS&E 435 does NOT change

Several things in compute-trades.mdx are not pressured by the new material and should stand:

- **The serving-layer technical detail** (prefill vs decode roofline, KV cache math, MLA, NVFP4, attention sinks). MS&E 435 is an economics seminar, not a serving-internals seminar; the technical substrate stays sourced from SemiAnalysis / vLLM / TRT-LLM / papers.
- **The five-multiplier demand model.** Apoorv's evidence is at the dollar-share level; the multiplier model is at the per-task level. They sit at different levels of abstraction and don't conflict.
- **The ASML / lithography binding-constraint argument.** Not addressed by Apoorv at all. Class #2 touches on "HBM, CoWoS packaging" as the bottleneck stack-up but doesn't land on EUV directly.

## What MS&E 435 *might* falsify

One claim to watch: the implicit assumption in the inference-demand thesis that **app-layer pricing power is durable**. Apoorv's data argues the opposite — app-layer GM compressed 17-22 points in two years despite every cost lever being deployed. If the bottleneck migrates from supply to *demand-side pricing power* by 2028, the "margin sits in semis" thesis hardens further, but the secondary "margin migrates to the apps that own the agentic stack" thesis weakens.

Counterpoint: the app-layer GM compression is heavily skewed by the OpenAI + Anthropic duopoly's growth, which is being financed by capacity contracts that price below long-run break-even. Once the duopoly stops subsidizing growth (or once they reach scale where COGS-leverage kicks in), GM may recover. The MS&E 435 corpus does not resolve this — it documents the compression and notes that levers exist but are not yet outrunning growth.

## Suggested next moves

1. **Update [content/blog/compute-trades.mdx](../../../content/blog/compute-trades.mdx)** with: (a) the mirror-image frame in the intro, (b) the three CEO quotes as a sidebar/section on the capex bet, (c) the Crusoe data-center-as-unit-of-compute paragraph between inference economics and silicon, (d) the McKinsey TAM numbers as a one-line anchor.
2. **Update [knowledge/perspectives/compute-trades/inference-serving.md](../../perspectives/compute-trades/inference-serving.md)** with the Groq → NVIDIA closing.
3. **Update [knowledge/perspectives/compute-trades/investment-thesis.md](../../perspectives/compute-trades/investment-thesis.md)** with Apoorv's pyramid table as the anchor decomposition.
4. **Add a Consumer-AI sub-perspective** that summarizes Apoorv's three-part series — currently the perspectives folder leans heavily on infrastructure / inference. The Consumer AI series is rich enough (smile-curve retention, $25B ad TAM, the YouTube-not-Netflix monetization arc) to deserve its own perspective doc rather than being stranded in the readings folder.

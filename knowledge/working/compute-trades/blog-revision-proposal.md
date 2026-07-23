# Proposed Revisions: `content/blog/compute-trades.mdx`

**Goal:** Shift the blog post's center of gravity toward inference serving and the inference-time compute demand mechanism — the layer where tokens actually get produced and where the compute supply chain monetizes. The current post is strong on hardware (GPU → HBM → TSMC → ASML) but treats inference as a short tutorial and treats demand as narrative. We want inference to be the **load-bearing section** that drives the rest of the stack, and we want the investment framework to read like a **serious multi-strat fund would write it** — margin-by-layer, bottleneck-rotation sized, correlation-adjusted.

**Guiding principle:** The thesis gets stronger, not weaker, when we center inference. The hardware layers downstream (HBM capacity, optical networking, CoWoS, EUV) are all tightening *because* inference demand has a specific shape — prefill/decode asymmetry, exploding KV cache, reasoning token volumes, agentic loops, long-horizon autonomy. Lead with the shape, then show how it cascades into supply chain constraints, then show the margin stack, then rotate capital through the constraints as they move up the stack.

**Major additions since v1 of this proposal:** Incorporated Dylan Patel's March 2026 Dwarkesh interview (the cleanest public articulation of the bottleneck rotation + H100 appreciation thesis), SemiAnalysis's public InferenceMAX/Memory Wall/TPU Ironwood research, and the quantified agentic-compute-demand mechanism (Anthropic's own 15× multi-agent multiplier; Jensen's 1,000,000× demand growth number). New sections proposed below cover inference-time compute, the bottleneck rotation as an investment concept, and a proper margin stack table.

---

## Section-by-section proposed changes

### Change #1: Rewrite the opening frame (lines 7–18)

**Current:** The post opens with a Claude Code dark-mode anecdote, then says "this post traces a single inference request through every layer." The inference framing is present but loose.

**Proposed:** Sharpen the anchor sentence. One concrete addition — pull in Caleb's 5-stage frame explicitly, because it's the cleanest mental model and it sets up every subsequent section.

> Suggested rewrite of line 14:
>
> "This post traces a single inference request through every layer of the AI compute supply chain. The serving stack has five stages: **model → loading → prefill → decoding → serving**. Each stage is a response to a single brutal fact about how GPUs work — **prefill is compute-bound; decode is memory-bandwidth-bound; and the same silicon has to do both**. That asymmetry is the reason every layer below (HBM, CoWoS, foundries, EUV tools) is tightening the way it is."

This sets the reader up to expect inference as the *driving* force, not the preamble.

---

### Change #2: Replace the "What actually happened" section (lines 21–62) with a deeper inference walkthrough

**Current:** Five short subsections (tokenization, prefill/KV cache, MoE, agentic loop, physical path). Accurate but shallow. Missing: the prefill/decode asymmetry explicitly, continuous batching, PagedAttention, speculative decoding, prompt caching, reasoning tokens.

**Proposed structure — rewrite around the 5-stage Caleb frame:**

1. **Model + loading** (brief) — mention that a HuggingFace model is artifacts (safetensors + config.json), not an executable, and that the inference engine (vLLM / TRT-LLM / SGLang) turns it into a running server. This lets you hint at the serving framework landscape without going deep.

2. **Prefill: compute-bound** — explain arithmetic intensity. "On an H100, prefill sits around 200–400 FLOPs per byte of HBM traffic. Tensor cores hit ~92% utilization. This phase looks a lot like training."

3. **Decode: memory-bandwidth-bound** — "Milliseconds later, the same GPU is generating output tokens one at a time. Arithmetic intensity collapses to 1–2 FLOPs per byte. Tensor cores drop to ~28% utilization. The wall-clock floor is `model_weight_bytes / HBM_bandwidth`. For Llama-3 70B at FP16 on H100: ~42 ms per token at theoretical peak." **This is the single most important technical addition.**

4. **The KV cache — the real memory tenant** — replace current KV cache paragraph with the actual math. Include the Llama-3 70B / 128K context example: 40 GB per user, 80 GB H100, 140 GB of weights → you can't fit even one long-context user on one GPU. Mention MLA (DeepSeek) and how it compresses KV 10–14×.

5. **Serving: continuous batching + PagedAttention** — NEW SUBSECTION. Explain why Orca's iteration-level scheduling was a ~10× throughput improvement; why vLLM's PagedAttention maps OS virtual memory to KV cache; why this cut tokens-per-dollar ~23× vs older stacks. **This is the single biggest software win of the last five years and the current post doesn't mention it.**

6. **Speculative decoding** — brief. A draft model proposes cheap tokens; the target model verifies them in one forward pass; accepted tokens are free. 1.5–3× speedup. Works because decode has spare compute while it waits on memory.

7. **The agentic loop** — keep current content but tighten. Add prompt caching: Anthropic 90% / OpenAI 50% discount on cached inputs. For a 20-round Claude Code session with a stable 50K-token system prompt, this is ~8× effective cost reduction. This is the single most important economic feature for agents.

8. **The reasoning shift** — NEW SUBSECTION. o1/o3/R1 changed the I/O ratio. Output (thinking) tokens now often exceed input tokens. Per-task cost goes from cents to ~$20 (o3 on ARC-AGI). Demand shifts hard toward decode-bound workloads. Inference is projected to hit 75% of AI compute by 2030.

9. **The physical path** — keep existing paragraph. It's the transition to the hardware sections.

**Length:** This grows from ~300 lines of current content to ~500 lines of new content. Needed. The inference walkthrough should be the post's deepest technical section, not a preamble.

---

### Change #3: Add a new major section — "How inference actually gets served"

Insert after the "Not everyone uses it this way" consumption-modes section (after line 79) and before "The thesis" (line 83).

**Rationale:** The consumption-modes section talks about *where* inference comes from (consumer app vs agent vs backend API). But nothing explains *how* the GPU fleet behind all four modes is actually organized. This is where disaggregated serving, specialized chips, and the bifurcating inference market belong.

**Proposed content (new section):**

```markdown
## How inference actually gets served

All four consumption modes share the same underlying challenge: how do you keep tens of thousands of GPUs producing tokens for millions of concurrent users, across context lengths from 2K to 1M, at latency SLAs from 50ms to minutes? The answer is a stack of techniques that barely existed two years ago.

### The prefill/decode divorce

Once you accept that prefill is compute-bound and decode is memory-bound, running them on the same GPU pool looks wasteful. In 2024–2025, the industry answered by separating them.

**DistServe** (OSDI '24) showed 2× goodput by running prefill and decode on different GPU pools with KV cache transferred between them. **Mooncake** (Kimi, 2024) built a global KV-cache-centric scheduler with 25% lower TTFT. **DeepSeek's production deployment** on 96× H100 achieves 52.3k input / 22.3k output tokens/second per node using disaggregated serving + MLA + large-scale expert parallelism.

NVIDIA's 2025 Dynamo platform is explicitly built around disaggregation. The implication for the supply chain: **inference GPU fleets can be heterogeneous.** The prefill pool wants high FP8/FP4 compute (Blackwell). The decode pool wants high HBM bandwidth per dollar (H200 or specialty hardware).

### The inference-specific silicon bet

Groq took the decode-is-memory-bound insight to its logical extreme: eliminate HBM entirely. Their LPU has 230 MB of on-die SRAM at 80 TB/s — orders of magnitude faster than HBM but ~100× less capacity. Cerebras WSE-3 has 44 GB of on-wafer SRAM at 21 PB/s. OpenAI signed a $10B Cerebras deal in January 2026 running through 2028.

These aren't replacing NVIDIA. They're splitting off the decode-heavy, small-to-medium-model, text-inference edge — where determinism and tokens/sec matter more than model flexibility. NVIDIA's ~$20B Groq acquisition (completed late 2025) is Jensen buying a hedge: the LPX rack pairs with Rubin NVL72 for trillion-param workloads, "up to 35× more tokens per MW" (per NVIDIA GTC 2026).

### Two inference markets, not one

The inference serving layer is bifurcating:

- **Commodity market: $/million tokens.** Together, Fireworks, DeepInfra, Bedrock, Azure OpenAI, DeepSeek. Competes on price per token for batched workloads. Margins 10–20% at open-source hosts; 40–46% at frontier labs.
- **Latency market: tokens/sec per user.** Groq (300 tok/s), Cerebras (450–2,212 tok/s), Core42 (3,000 tok/s per user). 5–20× faster than GPU-based APIs. Charges a premium for voice agents, coding assistants, real-time workflows.

Both markets drive demand for the same scarce resources — HBM, optical networking, fab capacity. But they prioritize different parts of the chip mix, and that shapes who sells what.

### The prompt caching margin lever

One of the most underappreciated 2024–2025 features: **prompt caching.**

- **Anthropic:** 90% discount on cached input tokens (5-min or 1-hour TTL).
- **OpenAI:** 50% automatic discount.
- **Google Gemini:** similar.

This single feature transformed agentic inference economics. A Claude Code session makes 20+ tool-call loops per request, each carrying a 50K+ token system prompt and context. Without caching, that's 1M+ input tokens per session at full input rate. With caching, it's one write at 1.25× then 20 reads at 0.10× — **~8× effective cost reduction for the same work.**

For providers, cache hit rate is a direct margin lever. For customers, context engineering around cache boundaries is the new prompt engineering. For agents, caching is not an optimization — it's what makes the economics work at all.
```

---

### Change #4: Update "The thesis" section with the inference-specific angle (lines 83–100)

**Current:** Argues margin flows to whoever controls the tightest bottleneck, shifting from power → logic/memory → EUV.

**Proposed addition (a new paragraph after the existing thesis, before the insight cards):**

> "The missing piece: **inference demand has a specific shape that makes each downstream bottleneck tighter than the headline number suggests.** The KV cache for a 1M-token context eats more HBM than the model's weights. Reasoning models invert the input/output token ratio and push demand toward decode-bound, bandwidth-hungry silicon. Agentic workloads multiply request volume by 20× through tool-call loops. Every efficiency gain — PagedAttention, continuous batching, speculative decoding, MLA, FP4, prompt caching — has been absorbed by demand growth. The compounded 1000× tokens-per-dollar improvement from 2022 to 2026 didn't reduce GPU demand. Reasoning and agents spent it all."

This positions inference as the *mechanism* by which the bottleneck thesis plays out, rather than a separate topic.

---

### Change #5: Update "The demand accelerant" section (lines 425–432)

**Current:** Cites Eric Jang on compute starvation; names Claude Code at 4% of GitHub commits.

**Proposed additions:**
- The 2026-Q1 Claude Code commit share is actually ~9.7% (326K daily commits per the economics research). Update the number.
- Add reasoning-token math: o3 on ARC-AGI is $20/task. DeepSeek-R1 matches o1 at 3–5% the price. The "compute starvation" thesis isn't just about cheap queries — it's about *expensive* ones (reasoning, agents, long-context) growing faster than cost reductions can absorb.
- Add projected 2027 inference GPU fleet numbers (from Anthropic disclosures / SemiAnalysis): 7–8 GW by 2027 for Anthropic alone. Altman's "gigawatt per week" target. Current: ~20 GW deployed globally.

---

### Change #6: Update "What breaks the thesis" section (lines 499–512)

**Current:** "Algorithmic efficiency" is the second risk, treated generically.

**Proposed rewrite of that paragraph:**

> "**Algorithmic efficiency.** The demand-side risk is specific: algorithmic breakthroughs that reduce HBM consumption. Google's TurboQuant paper (Feb 2026) demonstrated 2–3× KV cache compression via random rotation + precomputed Gaussian codebooks — Micron, Western Digital, and SanDisk dropped 7%+ the day of publication. DeepSeek's Multi-head Latent Attention already compresses KV ~10–14× structurally. Mamba and state-space models have O(1) memory per token (no KV cache). Each of these breakthroughs has so far been absorbed by demand growth (Jevons), but that pattern isn't guaranteed to hold. If a 10×-KV-compression architecture ships alongside a 10× per-token cost drop in a single year, HBM demand flattens."

This makes the risk concrete and name-drops specific research that moves markets.

---

### Change #7: Add a new allocation-adjacent callout

**Current:** The allocation table (line 446) weights 45% semis, 15% memory, 21% chip designers, 16% infra, 3% optionality.

**Proposed:** Add a single sidebar or callout after the allocation that says:

> "**Inference-layer watchlist (not in the allocation).** Speculative positions that could matter if the inference bifurcation accelerates: Groq (now part of NVIDIA — already in NVDA exposure), Cerebras (private, watch for IPO — OpenAI is a $10B customer through 2028), Together AI (private, watch for IPO — GPU fleet backed by H100 pricing), Tenstorrent (private, RISC-V inference play). Publicly tradeable: Arm (AGI CPU play, agentic workloads), Vertiv (VRT — liquid cooling for AI racks, already appreciating), Celestica (CLS — AI networking/infrastructure)."

This acknowledges inference-layer businesses without overcommitting.

---

### Change #8: Update the subtitle / metadata

**Current:** "I typed a request into Claude Code. What actually happened? A deep dive from token generation to EUV lithography — tracing every layer of the AI compute supply chain."

**Proposed tweak:** Acknowledge the inference focus.

> "I typed a request into Claude Code. What actually happened? A deep dive through the inference serving stack — prefill, decode, KV cache, and the agentic loop — then down the physical stack to the $380M machines that made it possible."

---

## What NOT to change

- **Keep the hardware sections.** GPU, HBM, foundry, EUV sections are strong and specific. Don't dilute them. The inference material should *precede* them as setup, not replace them.
- **Keep the SA Portfolio benchmarking.** Still the strongest market validation.
- **Keep the Alchian-Allen and "GPUs appreciate" callouts.** Both are memorable and correct.
- **Don't add more components.** The post already has a lot of custom MDX components. New text content should use existing components or plain markdown.

---

## Summary of net changes

| Section | Action | Rough word delta |
|---------|--------|------------------|
| Intro (lines 7–18) | Sharpen framing with 5-stage inference pipeline | +50 words |
| "What actually happened" | Major rewrite — 5-stage structure with prefill/decode depth, KV cache math, continuous batching, PagedAttention, speculative decoding, prompt caching, reasoning tokens | +800 words |
| New section: "How inference actually gets served" | Add before "The thesis" | +700 words |
| "The thesis" | Add inference-shape paragraph | +100 words |
| "Demand accelerant" | Update numbers, add reasoning-token math, 2027 projections | +150 words |
| "What breaks the thesis" | Replace algorithmic efficiency paragraph with specific breakthroughs | +80 words |
| Allocation | Add inference-layer watchlist callout | +80 words |
| Subtitle | Minor tweak | 0 |

**Net addition: ~1,900 words.** The post currently sits around 6,500 words. Post-revision ~8,400 words — still readable, and the inference depth justifies it.

---

## Recommended sequence for the rewrite

1. **First:** Add the "How inference actually gets served" section (biggest net addition, strongest new content, shows the reader you understand the serving layer).
2. **Second:** Rewrite "What actually happened" in the 5-stage structure (touches the most lines, hardest single change).
3. **Third:** The smaller edits (thesis paragraph, demand accelerant numbers, breaks-thesis paragraph, allocation callout, subtitle).

Doing it in this order means each later step benefits from the mental model established by the earlier ones.

---

## Open question for the author

The current post is labeled `[In Progress]`. Some of the proposed additions (reasoning economics, prompt caching depth) are genuine new claims with specific numbers; others (PagedAttention, Orca) are well-documented but technical. Decision to make: **how technical is the target reader?**

- If the target is informed generalists (AGI-pilled retail investors, SV folk): go heavier on the economic/market framing (bifurcation, margins, token pricing curve, prompt caching). Keep the deep technical material to one section they can skim.
- If the target is engineers: go deep on the PagedAttention / speculative decoding / disaggregated serving mechanics and trust the reader to follow.

The current post reads like it's for the first audience with aspirations toward the second. The proposed additions preserve that balance but tilt slightly more technical. Worth a judgment call before we start editing the MDX.

---

# V2 ADDITIONS — Inference-Time Compute + Investment Thesis Upgrade

This section is the April 2026 extension to the revision proposal, incorporating the Dylan Patel / Dwarkesh interview, the SemiAnalysis public research corpus, and the quantified agentic-compute-demand research. These changes are the single most important upgrade to the blog — they take the post from "good supply-chain explainer" to "publishable hedge-fund-grade thesis."

## V2 Change #A: Add the "Inference-time compute is the demand engine" section

**Placement:** Insert as a new section after "What actually happened" (post line 62) and before "Not everyone uses it this way" (line 67). Alternatively, integrate into the demand-accelerant section at the end of the post. The first option is stronger — it reframes the post from "tokens flow through hardware" to "tokens *compound* through hardware."

**Proposed content:**

```markdown
## The five multipliers — why inference demand is compounding faster than efficiency

Single-turn chat uses about 1,000 tokens per question. The same question asked through a coding agent uses about 100,000 tokens. Asked through an Anthropic multi-agent research system, 400,000 tokens. Asked through a 30-hour autonomous coding agent, **180 million tokens**. Asked as an ARC-AGI puzzle on o3-high, **billions of tokens and ~$30,000 of inference.**

That 6+ orders of magnitude dispersion isn't projected — it's measured. And it's stacking five independent multipliers, all growing on their own curves:

**Multiplier 1: Reasoning (3–20×).** o1, o3, R1, Gemini Thinking all burn hidden thinking tokens billed at output rates. Gemini 2.5 Flash's "thinking on" toggle raises output pricing from $0.60/Mtok to $3.50/Mtok — a 6× step from a single flag. METR measured task-horizon doubling every 4 months in 2024–2025 (faster than the historical 7-month rate). Horizon scales roughly with tokens per task, so per-task demand is doubling every 4 months *just from the horizon extension*, before any usage growth.

**Multiplier 2: Tool-use loops (4–10×).** Every tool call is a round-trip: reason → call → result → reason → call. Anthropic's own number: "Agents typically use about 4× more tokens than chat interactions." Claude Code payloads alone are 45,000 tokens before the user types a word. Without prompt caching (84–92% hit rates, 81% cost reduction on Claude Code), agent economics don't work at all. The cache is a load-bearing economic feature, not an optimization.

**Multiplier 3: Multi-agent fan-out (3–15×).** Parent agents spawn child agents. Each child carries its own 200K context, runs its own tool loops, returns a summary. Anthropic's explicit number: "Multi-agent systems use about 15× more tokens than chats." Token usage explains 80% of variance on BrowseComp. Architecture: Opus lead + 3–5 Sonnet sub-agents in parallel, up to 10+ for complex research.

**Multiplier 4: MCP / skill / tool-zoo context (+30–60K tokens baseline).** Every MCP tool definition runs 280–320 tokens. Five MCP servers with 50 tools = 30,000–60,000 tokens of context consumed before any user prompt. Cursor caps at 40 MCP tools; GitHub Copilot at 128. The tool-surface-area-you-know-about is a fixed per-session cost that compounds with turns.

**Multiplier 5: Long-horizon runtime (1 min → 30 hrs → days).** Claude Opus 4 ran 7 hours. Claude Sonnet 4.5 ran 30 hours, generating 11,000 lines of production code in a single continuous session. Back-of-envelope for a 30-hour run at 25 calls/min and 4K tokens/call: **180M tokens per session.** Devin prices agent-compute at $8–9/hour; a 30-hour run is ~$250 of inference alone.

Stack them. The multipliers multiply. Per-task demand grew ~1,000× in 24 months. And this is measured behavior, not projected adoption.

### Efficiency is real — and losing

Every efficiency gain that matters has shipped in the last 24 months:
- **Continuous batching + PagedAttention:** ~23× throughput improvement
- **FP8 → FP4 quantization:** 2× gen/gen Blackwell vs Hopper
- **MLA (DeepSeek):** 10–14× KV cache compression
- **MTP on GB300:** 2–3× interactivity at constant cost; 21× cost drop on DeepSeek R1
- **Speculative decoding:** 1.5–3× decode speedup
- **Prompt caching:** ~8× effective cost reduction for agents
- **Disaggregated serving:** 2× goodput (DistServe), 25% lower TTFT (Mooncake)
- **GB300 vs H100 (InferenceMAX):** up to **100×** on strong baselines

Stacked: roughly **1,000× tokens-per-dollar improvement, 2022 → 2026.**

And yet: Anthropic's ARR grew from $4B to $20B in 18 months (36×). OpenAI runs 8.64T tokens/day. Claude Code went from 4% to 9.7% of GitHub commits, targeting 20% by end of 2026. H100 rental prices rose 40% in six months.

Jensen Huang at GTC 2026 summarized: *"Compute demand per workload rose ~10,000× in two years; usage rose ~100×; total demand is up ~1,000,000×."* Inference is on track to be **~75% of AI compute by 2030**. The opposite of the 2020 assumption that training would dominate.

**Every efficiency gain has been absorbed by demand growth.** This isn't a forecast — it's observable behavior. Dylan Patel's "Parkinson dynamic" (as memory capacity grows, models immediately expand to fill it) is just Jevons' paradox operating on a log-linear curve.
```

This is the most important single addition to the post. It turns the demand argument from narrative ("AI is growing") into measurable compounding (five multipliers × log-linear efficiency). **Placement and density of this section matters — it needs to precede the supply-chain sections so readers understand the demand shape before seeing how the supply bottlenecks respond to it.**

## V2 Change #B: Reframe the bottleneck timeline as investment rotation

**Current state (lines 93–99):** The BottleneckTimeline component exists but is framed as descriptive. "Each layer has a different lead time."

**Proposed upgrade:** Add explicit *capital rotation* framing. The rotation isn't just a timeline of *what* constrains — it's a timeline of *where margin flows*, and a serious investor rotates positions with it.

**Proposed new paragraph (insert at line 98, after "As the shorter-lead-time problems get solved..."):**

```markdown
### The rotation is the investment thesis

The timeline isn't just describing what's scarce. It's describing where margin flows over time. Each bottleneck has its own capital rotation window:

- **2023–24 (CoWoS packaging):** Already played out. TSMC captured; early neocloud positions (CoreWeave pre-IPO) captured most of the upside.
- **2024–25 (Power + data centers):** Played out. Vertiv, Eaton, Schneider, crypto-miner-AI pivots (TeraWulf, Cipher) all appreciated. Best gains behind us.
- **2026–27 (HBM + N3 logic):** The binding constraint today. SK Hynix, Micron, TSMC, Nvidia. Memory vendors locking in 3-year deals with "double or triple price" expectations per Dylan Patel. This is where current capital deploys.
- **2028–30 (ASML EUV tool production):** The terminal bottleneck. Physics caps ASML at ~100 tools/year by 2030, ~700 total installed fleet. At 3.5 tools per gigawatt of Rubin-class chips, that's a ~200 GW/year ceiling for all advanced chip manufacturing — if 100% were AI-allocated, which it won't be. Altman's "gigawatt-per-week" target consumes 25% of the entire world's lithography. ASML is the longest-hold position precisely because the constraint binds last.

The key investment move is matching *position duration* to *bottleneck timing*. Neocloud positions are shorter-duration (2026 plays). Memory is 2026–28. Foundry is 2026–28 with N2 optionality extending to 2030. ASML is the multi-decade hold. Rotating capital as constraints move up the stack — not chasing the constraint that's currently priced — is the edge.
```

This upgrade turns the existing timeline component from "interesting diagram" into "investment framework". Low cost (one paragraph) but high impact on the post's sophistication.

## V2 Change #C: Add a proper margin stack table

**Current state:** The post has an AllocationTable component (line 447) that shows weights per ticker. It has no *why* — no layer-by-layer margin analysis.

**Proposed addition:** Insert a compact margin-stack table between the "Demand accelerant" section and the "Live tracker" section (around line 433). This is what makes the allocation defensible.

**Proposed MDX (new component needed or use a markdown table):**

```markdown
## The margin stack

Every layer of the stack has someone taking a cut. Here's where the margin lives and why.

| Layer | GM | Pricing power | Scalability | Investment stance |
|-------|----|----|----|----|
| **EUV tools** (ASML) | 50%+ | High but self-restrained | **Hard-capped at ~100 tools/yr by 2030** | Terminal bottleneck |
| **Leading-edge foundry** (TSMC) | 50%+ | Rising | Wafer-constrained | Core long |
| **Advanced packaging** (TSMC CoWoS) | 40%+ | NVDA reserves >50% | Capacity-bottlenecked | Embedded in TSMC + NVDA |
| **HBM memory** (SK Hynix, MU, Samsung) | 50%+ rising | "Double or triple again" | 4× wafer area tightens supply | Core long |
| **GPU silicon** (NVIDIA) | 75%+ | $90B LT contracts locked | CoWoS-capped | Core long |
| **Custom silicon** (Broadcom TPU/MTIA) | 60%+ | Rising | TSMC-capped | Core long |
| **Optical transceivers** (COHR, LITE) | 30–35% | Consumables ("more unreliable than GPUs") | Superlinear w/ cluster size | Satellite long |
| **Datacenter power/cooling** (VRT) | 30–35% | Liquid cooling mandatory | Solved-ish | Trim |
| **Neoclouds (top tier)** (CRWV) | 45–55% | Rising 40% in 6 mo | Utilization-dependent | Selective |
| **Frontier labs** (OpenAI/Anthropic/Google) | 40–46% blended | Rising on Opus tier | Spending 2–3× revenue on capex | Access via partners |
| **Token resellers** (Together, Fireworks, DeepInfra) | 10–20% | Commoditizing | Easy entry | Avoid |

**The framework:** margin flows to whoever owns the layer that can't be scaled on demand-signal timelines. Today that's HBM, advanced packaging, and foundry. By 2028, it's ASML. Between now and then, we rotate.

One common misconception worth correcting: the 70%+ gross margin figures circulating for frontier labs are *compute-only* margins on paid API. Fully-loaded (including free tier, ChatGPT subscription economics, and the current revenue-share markups that Anthropic is paying to Bedrock/Vertex/Foundry for capacity), 2025 blended GM for OpenAI is ~46% and Anthropic ~40% — revised *down* from earlier projections. If labs aren't printing money yet, the margin is further down the stack. Which is exactly where the capex is going.
```

This table is the investment thesis in one glance. It answers the question every sophisticated reader has after the supply-chain walkthrough: "OK but who actually makes money from all this?"

## V2 Change #D: Upgrade the "GPUs appreciate" section with transaction data

**Current state (lines 152–163):** The section covers the thesis at a conceptual level (GPT-4 → GPT-5.4 TAM shift, Alchian-Allen effect).

**Proposed upgrade:** Add Dylan's specific transaction data, which is the cleanest possible refutation of the Michael Burry GPU depreciation short. This turns a conceptual argument into an empirical one.

**Proposed paragraph additions (after line 157):**

```markdown
The transaction data makes this concrete. Per Dylan Patel's March 2026 disclosure, Hopper was built at roughly **$1.40/hour TCO** on a 5-year depreciation schedule. Historical rentals ran ~$2/hour at ~35% gross margin. Current signed 2–3 year deals with AI labs run **$2.40/hour** — that's roughly **70% gross margin on hardware two years into its five-year life**. H100 1-year contract prices rose 40% between October 2025 and March 2026 ($1.70 → $2.35/GPU/hr). Spot B200 at AWS has hit $14/GPU/hr.

If supply were overbuilt, prices would fall. They're rising. This is the GPU depreciation bear case (Michael Burry short from summer 2024) inverted in real-time. In a supply-constrained world, price is set by value-extractable-today, not by replacement cost.
```

## V2 Change #E: Reframe demand accelerant with specific lab economics

**Current state (lines 425–432):** Quote from Eric Jang; Claude Code at "4% of GitHub commits."

**Proposed upgrade:** Replace with Dylan's specific lab capacity math, which is the best public articulation of the demand-supply gap.

**Proposed replacement paragraph:**

```markdown
## The demand accelerant

Anthropic added $4B of ARR in January 2026. $6B in February. At Dylan Patel's baseline — $10B/GW/year rental cost — serving 60 more billion dollars of revenue over the next ten months requires roughly **4 more gigawatts of inference capacity** on top of their current ~2.5 GW. Target end-of-year 2026: 5–6 GW. OpenAI roughly the same, slightly higher. Both labs target **10 GW each by end of 2027.** Global AI deployment today sits at ~20 GW. By 2027, OpenAI and Anthropic alone will need 40+ GW — and that's before Google (Gemini Q4 2025 went from nothing to $5B ARR in a single quarter), xAI, Meta, and the sovereign AI buildouts (G42, HUMAIN, IndiaAI, Scaleway, Nscale, Mistral).

As Dylan put it on Dwarkesh: *"OpenAI and Anthropic know they need X. Nvidia is not quite as AGI-pilled. They're building X − 1. You go down the supply chain, everyone's doing X − 1. In some cases, they're doing X ÷ 2."* The gap between what labs want and what the supply chain is building *is the margin opportunity*. It compounds every quarter the AGI-pilled buyers keep buying and the AGI-skeptical suppliers keep building X − 1.

Claude Code itself sits at **9.7% of GitHub commits** as of March 2026 (up from ~4% when this thesis started), with SemiAnalysis forecasting 20%+ by year-end. As they put it: *"While you blinked, AI consumed all of software development."* Each doubling of autonomous task-horizon (now doubling every 4 months per METR, faster than the historical 7-month rate) unlocks more of the information-work TAM. Each unlock creates more inference demand than any efficiency gain compresses.
```

## V2 Change #F: Upgrade "What breaks the thesis" with the Parkinson dynamic

**Current state:** Good framing but generic on algorithmic efficiency risk.

**Proposed upgrade:** Make the risk concrete *and* show why the industry has already stress-tested it.

**Proposed paragraph replacing "Algorithmic efficiency":**

```markdown
**Algorithmic efficiency.** The demand-side risk is specific: a breakthrough that actually reduces HBM demand. Google's TurboQuant paper (Feb 2026) demonstrated 2–3× KV cache compression via random rotation + precomputed Gaussian codebooks — Micron, Western Digital, and SanDisk dropped 7%+ the day of publication. DeepSeek's Multi-head Latent Attention already compresses KV ~10–14× structurally. Mamba and state-space models have O(1) memory per token (no KV cache at all).

The counter is Dylan Patel's "Parkinson dynamic": *"Each generational bump in HBM capacity and throughput quickly encourages designers to increase parameter counts, context lengths, and KVCache footprints, nullifying the headroom. As AI chips get more HBM, developers immediately build larger models to fill it."* Every major efficiency gain of 2022–2026 (PagedAttention, continuous batching, FP8, FP4, MLA, MTP, prompt caching, disaggregated serving) has been absorbed by demand growth. The compound result was 1,000× tokens-per-dollar improvement and 40% *rising* H100 prices over the same period.

But the pattern isn't guaranteed. If a 10×-KV-compression architecture ships alongside a 10× per-token cost drop in a single generation, HBM demand could flatten for 6–12 months. The leading signal: watch memory-vendor order books. If SK Hynix, Micron, and Samsung start cutting HBM3E production guidance, the Parkinson dynamic has finally broken.
```

## V2 Change #G: Add a "What the hedge funds miss" section

**New section.** Proposed placement: after the SA Portfolio benchmarking section (after line 487), before "Questions I keep asking" (line 490).

**Rationale:** The SA benchmarking section implicitly invites comparison to hedge fund positioning. This section makes the comparison explicit and positions your framework as a *refined* version of Aschenbrenner's, with specific reasons for divergence.

**Proposed content:**

```markdown
## Where even the best-positioned funds are underexposed

Aschenbrenner's Situational Awareness LP is the clearest public AI-thesis portfolio. Its 13F shows conviction in the physical infrastructure and memory layers. But compared against a layer-by-layer margin stack, three positions stand out as *missing* from the SA book:

- **Zero ASML.** The terminal 2028–30 bottleneck, with the tightest supply curve in the entire stack (100 tools/year ceiling). SA may believe foundry is correctly priced, or that the 2030 horizon is too long for a leveraged book. But ASML is the only pick in the entire supply chain where the constraint is *physics*, not capital allocation.
- **Zero TSMC.** The sole leading-edge foundry. N2 ramps in 2026, CoWoS capacity fills a demand curve that is effectively infinite, and TSMC has explicit pricing power but has chosen to not fully exercise it — a margin expansion option that compounds over time. Taiwan risk is real but partially hedgeable.
- **Zero NVIDIA.** $90B in long-term contracts, CoWoS reservation above 50% through 2027, Rubin roadmap executing on annual cadence, the Groq acquisition locking up the inference-specialized silicon bet. SA may believe margin migrates from chip designers to infrastructure providers. Our reading: Nvidia's $90B contract book is load-bearing through at least Rubin Ultra, and the multiple will compress before the revenue does.

SA's 14× gross leverage means the fund is structurally fragile to timing errors. **The unlevered version of the same thesis trades maximum upside for structural durability** — and in a 2028–30 bet where the binding constraint literally cannot be scaled faster than ASML can physically produce tools, durability matters more than leverage.
```

## V2 Change #H: Add a "Catalysts to watch" section

**New section, replacing or extending "Questions I keep asking."** Hedge-fund-grade posts don't just have open questions — they have a dated **watch list** of specific numerical thresholds that would confirm or break the thesis.

**Proposed replacement/extension:**

```markdown
## What I'm watching quarterly

These are the thresholds that would confirm or break the thesis. I track them every quarter. If any of the bear signals trigger, size down. If the bull signals confirm, size up.

**Bull confirmations:**
- Anthropic ARR hits 5+ GW capacity by EOY 2026 (Dylan's number; tracks lab-demand thesis)
- TSMC CoWoS capacity hits 90K+ wpm in 2026, 110K+ in 2027
- ASML order book extends through 2028+ with High-NA bookings
- SK Hynix + Micron HBM pricing double in 2026 contract cycle
- H100 1-yr rental pricing continues rising past $2.35/hr
- Claude Code share of GitHub commits crosses 15% in 2026
- METR task horizon doubling stays under 6 months
- Anthropic monthly ARR additions stay above $4B/month

**Bear signals:**
- H100 rental prices fall (not rise) for two consecutive quarters
- Anthropic monthly ARR growth decelerates to <10% MoM for 3 consecutive months
- METR task horizon doubling stalls past 12 months
- A TurboQuant-scale algorithmic efficiency breakthrough *ships in production* (not just a paper)
- Meaningful Chinese hardware adoption outside China (Huawei 920/930 in non-sanctioned markets)
- Hyperscaler 2027 capex guidance comes in below $600B
- TPU v8 benchmarks show >40% TCO advantage over Rubin at matched latency

None of these are guaranteed. All are observable. The job is to update quarterly and rotate when the signals diverge from the thesis.
```

---

## V2 net changes summary

| Section | Status | Word delta |
|---------|--------|------------|
| V1 changes (1–8) | Still in force | +1,900 words |
| V2.A: Five multipliers / inference-time compute | New major section | +850 words |
| V2.B: Bottleneck rotation as investment thesis | New paragraph | +300 words |
| V2.C: Margin stack table | New table | +350 words |
| V2.D: GPUs appreciate upgrade | Replace/extend | +150 words |
| V2.E: Demand accelerant rewrite | Replace | +200 words |
| V2.F: Parkinson dynamic in breaks-thesis | Replace | +100 words |
| V2.G: Where hedge funds miss | New section | +250 words |
| V2.H: Catalysts to watch | Replace Scorecard | +300 words |

**V1+V2 combined net addition: ~4,400 words.** Post grows from ~6,500 → ~10,900 words. This is at the upper bound of readability but warranted — the V2 additions are the difference between a good explainer post and a publishable investment thesis.

## Recommended implementation order (V2)

1. **First (highest impact, lowest touch):** V2.A (five multipliers section) — the single biggest frame upgrade
2. **Second:** V2.C (margin stack table) — makes the allocation defensible
3. **Third:** V2.B (bottleneck rotation) — a single paragraph, huge framing upgrade
4. **Fourth:** V2.D (GPUs appreciate transaction data) — empirical upgrade to existing argument
5. **Fifth:** V2.E (demand accelerant rewrite) — replaces weaker content
6. **Sixth:** V2.G (where hedge funds miss) — differentiates from SA
7. **Seventh:** V2.H (catalysts to watch) — makes the post dynamic, tracked
8. **Eighth:** V2.F (Parkinson dynamic) — small polish

Do V1 changes first if you want a solid but non-differentiated post. Do V2 on top to get the hedge-fund-grade thesis. V2 without V1 is possible but the inference serving groundwork in V1 is load-bearing for the demand-multiplier section in V2.A.

## Companion output: investment thesis

The full hedge-fund-style investment framework (margin stack per layer, portfolio construction with position sizes, bull/base/bear per position, entry signals, exit logic, SA comparison) is in `knowledge/perspectives/compute-trades/investment-thesis.md`. That document should inform — but not be directly copied into — the blog post. The blog is a thesis; the investment document is the *operating* thesis. Keep them separate.

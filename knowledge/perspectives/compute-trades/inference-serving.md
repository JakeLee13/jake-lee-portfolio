# The Inference Serving Perspective

**Feynman test:** If you had to explain to a smart 15-year-old why serving AI responses is fundamentally different from running a single model on a laptop, what would you say?

Running a model on your laptop is like cooking for one person in a home kitchen — you do whatever's easiest, cost per meal is high, and you optimize for the meal you're making right now. **Inference serving is running a restaurant during Saturday dinner rush.** You have one kitchen (the GPU), a long menu (every context + model combination), and hundreds of orders arriving simultaneously with different prep times. The difference between a profitable restaurant and a failing one isn't the food — it's kitchen choreography. Modern inference serving is kitchen choreography for GPUs.

This essay is the synthesis of `sources/compute-trades/inference-serving-deep.md`, `sources/compute-trades/inference-economics.md`, and `sources/compute-trades/caleb-writes-code.md`. The goal is to explain *why* the inference serving layer matters to the compute supply chain thesis — not just describe the techniques.

---

## The one fact that drives everything

**Prefill is compute-bound. Decode is memory-bandwidth-bound. The same GPU does both.**

That sentence is the root of virtually every design decision in modern serving. Let me unpack it:

When a request arrives, the model first processes all the input tokens in parallel — the **prefill** phase. One big matrix multiplication per layer. Arithmetic intensity is high (200–400 FLOPs per byte of memory movement on H100). Tensor cores light up. This phase looks a lot like training.

Then the model starts generating output tokens, one at a time — the **decode** phase. Each new token requires reading the entire model's weights *plus* the full KV cache of previous tokens from HBM to produce a single token of output. Arithmetic intensity collapses to ~1–2 FLOPs per byte. The bottleneck is no longer compute — it's how fast the GPU can *read* its own memory.

This asymmetry produces a seemingly impossible tension:
- During prefill, tensor cores hit ~92% utilization.
- Milliseconds later during decode, they drop to ~28%.
- You paid for both cycles. One of them is wasted.

**Every serving optimization in the last five years is a response to this single problem.** Continuous batching masks it by overlapping prefills and decodes from many users. PagedAttention packs KV cache efficiently so you can fit more users per GPU. Speculative decoding compensates for decode's memory-boundedness by using spare compute to verify cheap draft tokens. Disaggregated serving (prefill on one pool, decode on another) solves it architecturally. FP4 exists because decode is memory-bound, so reducing bytes-per-weight directly buys throughput.

When Caleb Writes Code repeats the line *"compute bottlenecks you solve by throwing more GPUs; bandwidth bottlenecks define how fast inference actually is,"* this is what he means. And when SemiAnalysis publishes a cost-per-million-tokens comparison, the number is mostly a function of how well the serving stack navigates this asymmetry.

---

## The KV cache is the real frontier

The second big shift in mental model: **for modern long-context models, the KV cache is the dominant memory consumer, not the weights.**

The math is simple and brutal:
```
KV_bytes = 2 × n_layers × n_kv_heads × head_dim × seq_len × batch × dtype_bytes
```

For Llama-3 70B at 128K context (BF16, GQA): **~40 GB of KV cache per single user.** On an 80 GB H100, a single 128K-context user leaves 40 GB — and the model weights are 140 GB. You can't even fit *one* concurrent long-context user on one GPU. Caleb's back-of-envelope for Kimi K2 Thinking: 1.7 MB/token, 140 GB VRAM left after INT4 weights → 80,000 tokens *total across all users.*

This is why:
1. **Long context isn't free, it's exponentially expensive.** Anthropic charges different rates for input vs output tokens and offers 90% discounts on cached inputs because they're pricing KV-cache residency, not FLOPs.
2. **DeepSeek's MLA (Multi-head Latent Attention) is as important as their MoE.** MLA compresses K and V into a shared low-rank latent; reconstructs full K,V at attention time. Result: ~70 KB/token versus ~1 MB+/token for a comparable MHA model. That's 10–14× smaller. Half the reason DeepSeek can undercut OpenAI on price.
3. **TurboQuant and other KV compression techniques move markets.** Caleb's TurboQuant explainer notes the paper dropped Micron/WDC/SanDisk stocks >7% in a day. 2–3× KV compression means the same GPU fleet serves more users — direct hit to HBM/DRAM demand.
4. **Specialized KV architectures are the frontier.** Mamba and state-space models have O(1) memory per token (no KV cache at all). Hybrid architectures (Jamba) mix attention and SSM layers. The reason they haven't won isn't quality — it's that the CUDA ecosystem has 6 years of attention-optimized kernels.

**Translation for the compute supply chain thesis:** When Dylan Patel says "memory is the bottleneck," he's partly talking about HBM supply, but he's more talking about the fact that KV cache *eats all the HBM you can throw at it* as context and batch size grow. The supply side (SK Hynix HBM4) and the demand side (1M token contexts, long reasoning chains, agents with giant conversation histories) are racing each other.

---

## Why continuous batching was a 10× price drop

Between 2022 and 2024, the price of a GPT-3.5-quality token dropped 280×. Some of that is smaller models. Some is hardware generations. But a huge chunk is pure software: **the Orca paper (OSDI '22) and its child, vLLM's PagedAttention.**

Pre-Orca, serving worked like this: batch N requests together, run them to completion, ship the responses. Short requests got stuck behind long ones. GPUs idled on the tail. Throughput was maybe 5–10× worse than the hardware could do.

Orca introduced **iteration-level scheduling**: schedule at the granularity of one decode step, not one full request. When any request finishes, a new one slots into its batch position instantly. Combined with selective batching (attention is per-request because of different KV caches, but MLP matmuls batch across requests), Orca reported 36.9× throughput at matched latency.

vLLM (Kwon et al., SOSP '23) added **PagedAttention** — a direct port of OS virtual-memory paging to KV cache management. Pre-PagedAttention, inference engines reserved worst-case contiguous KV space per request, wasting 60–80% of HBM on fragmentation. PagedAttention chunked the cache into small blocks indexed by a block table, bringing waste under 4%. Combined effect: ~23× over HuggingFace TGI in realistic serving.

Every major serving stack in 2026 ships this: vLLM, TensorRT-LLM ("in-flight batching"), SGLang, TGI, LMDeploy, DeepSpeed-Inference.

**Why this matters for the thesis:** Continuous batching + PagedAttention is the *software half* of the Jevons-paradox argument. Each efficiency gain doesn't reduce compute demand — it expands the set of applications that can afford tokens. 4% commit rate → 20% commit rate for Claude Code is the demand-side story. 23× throughput improvement in the serving stack is the supply-side story. Both compound.

---

## The prefill/decode divorce (disaggregated serving)

Once you accept that prefill is compute-bound and decode is memory-bound, the obvious next step is: **why are we running them on the same GPU pool?**

You aren't, anymore. In 2024–2025, disaggregated serving became standard at scale:
- **DistServe (OSDI '24):** prefill and decode on separate GPU pools, KV cache transferred between them. 2× goodput.
- **Splitwise (Microsoft, ISCA '24):** same idea, different architecture.
- **Mooncake (Kimi, arXiv 2407.00079):** global KV-cache-centric scheduler. 25% lower TTFT.
- **DeepSeek's 96× H100 production deployment (2025):** 52.3k input / 22.3k output tokens/sec per node. Disaggregated + MLA + large-scale EP.

The architectural implication: **inference-optimized chip fleets can be heterogeneous.** The prefill pool wants high FP8/FP4 compute (Blackwell shines here). The decode pool wants high HBM bandwidth per dollar (H200, or specialty hardware like Groq's SRAM-based LPU). NVIDIA's own 2025 Dynamo platform is explicitly built around disaggregation.

Caleb's Groq video captures the extreme end of this: **Groq LPU bets that decode is so memory-bound that you should eliminate HBM entirely and do everything in on-die SRAM.** 230 MB at 80 TB/s. The tradeoff is you can't handle big models or variable context — which is why NVIDIA's acquisition positions LPX as a *specialized rack* that pairs with Rubin NVL72 for trillion-param workloads. Best of both worlds: HBM for capacity, SRAM for decode-heavy paths.

**Thesis connection:** The blog currently treats "GPU demand" as monolithic. It's not. **Inference demand is splitting into distinct buckets** (prefill, decode, long-context, low-latency, batch) each with different hardware preferences. This is the most important thing the blog post could add — it changes which chips win.

---

## The reasoning shift is a phase change

In late 2024, OpenAI released o1. In January 2025, DeepSeek released R1. In March 2025, Anthropic shipped extended thinking. Reasoning models fundamentally changed what "one inference request" costs.

**Pre-reasoning:** a user question → a few hundred tokens of response → done.

**Post-reasoning:** a user question → thousands to hundreds of thousands of "thinking tokens" (hidden from the user) → final answer. o3 on ARC-AGI hits 87.5% at **~$20 per task** — thousands of dollars of inference per benchmark run.

Three structural consequences:

1. **Token volumes per request exploded by 10–1000×.** Demand for the *same* hardware spiked. This is what Jensen means by "pre-train → post-train → reasoning → agentic" scaling: each phase expanded compute consumption by an order of magnitude.

2. **The I/O ratio inverted.** Traditional chat: input tokens > output tokens (long prompts, short replies). Reasoning: output (thinking) tokens >> input tokens. This shifts demand *hard* toward decode-bound workloads — which shifts hardware demand toward high-HBM-bandwidth parts and inference-specialized architectures.

3. **Inference compute began to dominate training compute in the fleet.** Current projections (SemiAnalysis, Anthropic disclosures): **inference will be ~75% of AI compute by 2030.** The original Scaling Laws paper framed training as the main cost. The 2025 reality is inference.

**This is the single biggest update to your blog's thesis that came out of this research.** The AI compute supply chain isn't just about building bigger training clusters. It's about a *different* kind of capacity — one optimized for decode-heavy, long-context, variable-length workloads. That changes which parts of the stack capture margin.

---

## Who captures the margin (and why it's not obvious)

The inference stack has at least five margin layers:
1. **Silicon supplier** (NVIDIA, AMD, custom ASICs) — high margin (75%+ for NVIDIA), captured via pricing power
2. **HBM supplier** (SK Hynix, Samsung, Micron) — structurally tight, margin expanding
3. **Cloud / neocloud** (CoreWeave, Together, Lambda, hyperscalers) — 20–70% depending on utilization
4. **Inference serving framework** (vLLM, TRT-LLM, closed-source lab stacks) — usually internal, hard to monetize directly
5. **Frontier model lab** (OpenAI, Anthropic, Google) — ~40–46% *gross* margin currently, revised down from earlier 70%+ projections

The surprise is in layer 5. OpenAI and Anthropic's *actual* 2025 gross margins (~46% and ~40% respectively) are well below SV-pitch-deck estimates. The compute-only margin on paid API is closer to 70%, but free tier and ChatGPT subscription economics drag it down. This is why Anthropic is reportedly revising their 70%-by-2027 projection.

**This matters because it reframes where bottleneck rent flows.** If labs aren't printing money on inference (and they aren't, yet), the margin is further down the stack — exactly where SemiAnalysis's thesis points (GPU, HBM, foundry, ASML).

**The cheaper-per-token trend doesn't save the lab economics.** DeepSeek showed R1 can run at 3–5% the price of o1. Closed-source labs can respond by improving quality at fixed price (Claude Sonnet 4.6 = same $3/$15 as 3.5 Sonnet was) but this just locks the margin in place. The capex war is won on the supply side — by whoever owns the tightest bottleneck.

---

## The prompt caching revolution (underrated)

One of the most important margin levers in 2025–2026 is the most boring: **prompt caching.**

- **Anthropic:** 90% discount on cached input tokens (writes are 1.25× normal, reads are 0.10×). Cache TTL = 5 minutes (default) or 1 hour (configurable).
- **OpenAI:** 50% automatic discount on cached tokens. No user action required.
- **Google Gemini:** similar cached-token discounts.

This single feature transformed agentic inference economics. Claude Code or Ramp Inspect makes 20+ tool-call loops per request, each carrying a 50K+ token system prompt and context. Without caching, that's 1M+ input tokens per session, at the full input rate. With caching, it's 1M tokens *written once at 1.25×* then 20 reads at 0.10× — **an ~8× effective price reduction for the same work.**

**Implications:**
1. For providers, cache hit rate is a direct margin lever. A 50% cache hit rate means roughly half the KV cache compute becomes a fixed-cost memory read, not a full prefill.
2. For customers, context engineering around cache boundaries is the new prompt engineering. Stable system prompts, agent tool schemas, and conversation prefixes sit in cache; dynamic suffixes don't.
3. **Agents amplify the compounding.** A single agent run touches the cache dozens of times. Cache behavior dominates cost for any multi-turn workload.

The blog post should mention this. It's one of the most economically significant inference features shipped in 2024–2025 and it's invisible from the outside.

---

## What this changes in the compute supply chain thesis

The existing blog post argues: **margin flows to whoever controls the tightest bottleneck** (power → logic/memory → EUV), with ~45% allocated to the semiconductor layer.

The inference-layer research mostly *reinforces* this — but adds nuance:

1. **"GPU demand" is not monolithic.** It's splitting into prefill-optimized, decode-optimized, long-context, low-latency, and batch sub-segments with different hardware preferences. B200 wins prefill, H200/Groq/Cerebras compete on decode, GB200 NVL72 wins long-context. **This is the most important nuance to add.**

2. **HBM is even more bottlenecked than the post suggests.** KV cache consumption at 2026 context scales (1M tokens, reasoning chains, agent loops) means HBM capacity per GPU is the binding constraint, not HBM bandwidth alone. The HBM4 capacity doubling (16-high stacks) isn't a nice-to-have — it's existential for long-context inference.

3. **Algorithmic efficiency is a real threat but hasn't materialized.** MLA, FP4 inference, PagedAttention, continuous batching, speculative decoding, prompt caching — each of these compressed per-token cost 2–10×. Combined, inference cost dropped ~1000× tokens-per-dollar from 2022–2026. **But demand grew faster.** Reasoning, agents, and long context absorbed every efficiency gain. The "what breaks the thesis" section should call out TurboQuant-style algorithmic breakthroughs as the main demand-side risk — Caleb's point that TurboQuant dropped memory stocks 7% in a day is the cleanest signal.

4. **Inference-specialized silicon is real but narrowly applicable.** Groq, Cerebras, Sambanova, Tenstorrent are not sideshows — OpenAI signed a $10B Cerebras deal through 2028. But their architecture (SRAM-heavy, deterministic) maps to specific workloads: text decode, small-model, low-variance. They're not replacing NVIDIA; they're splitting off the decode-heavy edge. **This is a real new entry in the allocation table.**

5. **"Tokens as a product" is a real market.** The blog's consumption-modes section is right that the demand surface is expanding. But under the hood, inference is bifurcating into two markets: the $/Mtok commodity market (Together, Fireworks, DeepSeek, hyperscaler endpoints) and the tokens/sec latency market (Groq, Cerebras, Core42). These are structurally different businesses with different margin profiles. The post should acknowledge both.

---

## The synthesis: what the blog post should center

If the existing blog post's mental model is "tokens flow through GPUs → HBM → foundries → ASML," the updated model is:

**"Tokens flow through *asymmetric* phases — prefill and decode — each with their own optimal hardware, each running at different points of the compute-vs-bandwidth tradeoff, all fighting for the same HBM. The inference serving layer exists to keep both phases saturated. The compute supply chain's demand is shaped by this asymmetry, and the hardware mix reflects it."**

That reframe lets the blog make a stronger claim than the current draft: not just "AI demand is growing" but "**AI demand has a specific shape, and the bottlenecks in the supply chain line up with that shape.**"

Concrete blog changes proposed in the next section.

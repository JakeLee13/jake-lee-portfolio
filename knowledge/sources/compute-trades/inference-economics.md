# The Economics and Market Structure of LLM Inference Serving (2023–2026)

A durable knowledge base for the AI compute supply chain blog post. Focus: inference as a *served product* — where margin lives, how costs break down, why the market is bifurcating into commodity ($/Mtok) and latency (tokens/sec) tiers, and how the supply chain above the hardware layer actually works.

---

## 1. Token Pricing: The Deflation Curve (2023 → 2026)

The single most important fact in this market: **quality-adjusted token prices have fallen roughly 10× per year for three straight years, with recent windows closer to 200×–900× per year for specific capability levels.** This is not a normal industry — it's more like flash memory in the 2000s, except the price curve is steeper.

### Frontier closed-source pricing history

**OpenAI (input / output per 1M tokens):**
- GPT-4 launch (Mar 2023, 8K): **$30 / $60**
- GPT-4 Turbo (Nov 2023): ~$10 / $30
- GPT-4o (May 2024): **$2.50 / $10** — advertised at launch as 50% cheaper than Turbo
- GPT-4o mini (Jul 2024): **$0.15 / $0.60**
- o1-preview (Sep 2024): **$15 / $60** — note: reasoning tokens billed as output
- o3-mini (Jan 2025): **$1.10 / $4.40** — 63% cheaper than o1-mini while scoring higher on STEM benchmarks
- GPT-5.2 (2026): **$1.75 / $14**

From GPT-4 launch to GPT-5.2, raw input price fell ~17× and output price fell ~4×. Quality-adjusted, the decline is vastly larger — Epoch AI's dataset shows the price-for-GPT-3.5-quality fell from **$20/Mtok to $0.07/Mtok between Nov 2022 and Oct 2024 — a 280× drop**.

**Anthropic (Claude) pricing trajectory:**
- Claude 3 Opus (Mar 2024): **$15 / $75**
- Claude 3 Sonnet (Mar 2024): $3 / $15
- Claude 3.5 Sonnet (Oct 2024): **$3 / $15** — anchor price point held
- Claude 3.5 Haiku: $1 / $5
- Claude Opus 4.6/4.7 (2026): **$5 / $25** — a 67% price drop from Claude 3 Opus for a vastly smarter model
- Claude Sonnet 4.6: $3 / $15 (stable anchor)
- Claude Haiku 4.5: $1 / $5

**Note a contrarian observation:** Anthropic has held Sonnet at $3/$15 for 18+ months and shipped quality improvements rather than cutting price. Opus cuts ~67% over two years. Haiku held at $1/$5. This suggests Anthropic is treating these as **fixed price tiers** where quality improves within the tier — not chasing the DeepSeek-style race to zero.

**Google Gemini (2026):**
- Gemini 2.5 Pro: **$1.00–$1.25 / $10** (jumps to $2.50 input above 200K context)
- Gemini 2.5 Flash: **$0.30 / $2.50**

### Open-source hosted pricing (Llama 70B, 2025)

- **DeepInfra**: $0.23 input / $0.40 output — lowest in market
- **Together AI**: $0.88 (blended)
- **Fireworks**: $0.90 (blended)
- **Cerebras**: $0.10/Mtok for Llama 3.1 8B
- **Groq**: ultra-cheap, tokens/sec-first (see Section 7)

This is ~10–20× cheaper than calling Claude Sonnet at $3/$15.

### DeepSeek: the floor-breaker

DeepSeek V3 and R1 (Jan 2025) reset the market floor:
- **DeepSeek V3**: $0.27 input / $1.10 output (with off-peak discounts previously pushing input to ~$0.07)
- **DeepSeek R1**: $0.55 input / $2.00 output (since reduced to $1.68 output)

Sam Altman himself observed R1 runs **20–50× cheaper than OpenAI's comparable reasoning model**. Even after DeepSeek ended off-peak discounts (Sep 5, 2025), their rates sit 10–30× below Claude/GPT-5.

### The quality-adjusted curve

Research using Artificial Analysis + Epoch AI data (Nov 2025) found **price-for-fixed-benchmark-quality has fallen ~5×–10× per year on frontier models, with post-Jan-2024 rates closer to 200×/yr (median) and 900×/yr (fastest)**. Stanford's 2025 AI Index reports a 280-fold drop for GPT-3.5-level performance in 18 months.

**Back-of-envelope:** If you locked in a use case at GPT-4 launch pricing ($60/Mtok output) and that use case only needed GPT-3.5-level quality, you'd now be paying ~$0.07/Mtok for equivalent quality — an 857× cost reduction.

---

## 2. Who Captures Margin

Inference is a stacked business. At each layer, someone takes a cut.

### Frontier labs (OpenAI, Anthropic, Google) — the model layer

**Anthropic 2025 gross margin (The Information, Oct 2025):** projected ~40% for API/business customers; inference costs came in **23% higher than expected**. Including free-tier Claude, margins drop to ~38%. Anthropic previously projected >70% GM by 2027 — now revised down.

**OpenAI 2025 gross margin:** ~46% blended, including free ChatGPT. OpenAI has also guided toward 70%+ by 2029. Per SaaStr's analysis of leaked figures, OpenAI's **compute-only gross margin on paid API is ~70%** — meaning most margin drag comes from free users and ChatGPT subscription overhead, not API economics.

**Key insight:** The ~$0.70 of every $1 of API revenue that doesn't go to compute funds R&D (training), not direct model-serving profit. The "70% margin" figure circulating in SV pitch decks refers to compute gross margin, not fully-loaded economics.

### Token resellers (Bedrock, Azure OpenAI, Vertex AI) — the distribution layer

- **Azure OpenAI**: mostly same per-token pricing as OpenAI direct; total effective markup 15–40% depending on tier/region/PTU vs PAYG (TokenMix analysis: average customer pays 22% more than OpenAI direct because of minimum commitments, PTU inefficiency, and bundled enterprise features).
- **AWS Bedrock**: markup embedded; comparisons suggest Bedrock pricing is 5–20% lower than Azure OpenAI for equivalent models, with per-call billing structure.
- **Vertex AI**: similar pattern, Google passes through model provider pricing with platform margin added.

**The reseller margin is not on the token price itself but on the enterprise bundle** — VNet integration, SOC2 compliance, private links, content filtering, regional residency. Enterprises pay for the enterprise wrapper, not the tokens.

### Open-source hosts (Together, Fireworks, DeepInfra) — the inference specialists

These companies serve Llama, DeepSeek, Qwen, Mistral at razor-thin margins. Together AI pricing for Llama 70B ($0.88/Mtok blended) against rented H100s at ~$2.50/hr (2025) with 900 tok/s throughput per GPU works out to **compute cost of ~$0.77/Mtok** — leaving less than 15% gross on the token itself. They make it up on:
1. Volume (inference scale-out)
2. Fine-tuning and dedicated deployments (~2–4× standard rate)
3. Batch/async tiers
4. Custom silicon (Fireworks FireAttention, vLLM-like stacks)

### Neoclouds — the GPU-as-a-service layer

**CoreWeave 2025:** $2.1B revenue in H1 2025; $5B+ annual run rate; $87.8B revenue backlog by late 2025 (40% from Meta; $22.4B in OpenAI deals). CoreWeave's EVP: *"Inference is the way to monetize AI."* ABI Research projects inference will be **80% of neocloud workload by 2030**.

**Lambda 2025:** $250M+ in H1 2025.

**Full neocloud segment:** Revenue exceeded **$25B in 2025** (DCD). Growth trajectory to 2030 implies $100B+ segment.

Neocloud gross margins on GPU rentals are ~40–50% on reserved, much lower on spot. The big question: when depreciation catches up (H100 typically 4-year depreciation but pricing fell from $8/hr to <$2/hr in 2024), can this business sustain itself?

### The "Jevons paradox" question

Coined by Satya Nadella in Jan 2025 when DeepSeek released R1 and tanked Nvidia briefly: *"Jevons paradox strikes again! As AI gets more efficient and accessible, we will see its use skyrocket, turning it into a commodity we just can't get enough of."*

The empirical evidence supports him:
- Anthropic revenue grew from $381M (2024) → ~$4.5B (2025) → ~$14B annualized (early 2026) — **~36×** in 18 months.
- OpenAI processes 6 billion tokens/minute (~8.6T/day) as of late 2025, 20× growth in 2 years.
- Azure processed 100T tokens in Q3 2025, 5× YoY.
- Fireworks ("State of Agent Environments") claims the ecosystem now generates **50T tokens/day** of agent activity.

**Contrarian view (Northeastern economists):** Jevons assumes the good is a production input with elastic demand. LLMs may hit a demand ceiling when tasks are saturated. The steel-man for Jevons is agent loops — where demand appears unbounded as agents can always think longer, retry more, call more tools.

---

## 3. Cost Structure of Running Inference

### GPU rental rates (2025 → early 2026)

**H100 80GB:**
- On-demand median: **$2.85–3.50/hr** (down from $8/hr in early 2024)
- Specialized providers: $2.01–2.10/hr (Spheron, GMI)
- Reserved: $1.85–1.89/hr for 1-year
- Spot: 40–60% discount on on-demand when available

**H200:**
- Typically $3.00–4.50/hr on-demand; adds 40% more HBM vs H100 for memory-bound inference.

**B200:**
- On-demand: $4.90 → $5.95/hr (21% *increase* from Apr 2025 to late 2025 due to scarcity)
- 36-month reservation: as low as **$2.25/hr**
- AWS spot auctions: bidding hit **$14/hr** in March 2026 as capacity tightened
- SemiAnalysis: "By March 2026, impossible to find H100s, H200s or B200 rental capacity for any term. Rental pricing broke above $2/hr/GPU for 1-year contract and shot up 15–20% by mid-to-late February." — a sharp reversal of the 2024 glut.

### Utilization & throughput assumptions

Profitable inference requires high GPU utilization (>60% of theoretical peak). Key variables:
- **Batch size**: batch=8 vs batch=256 is a 10–30× difference in cost-per-million-tokens on the same GPU.
- **TP (tensor parallelism)**: TP=8 dominates latency-sensitive workloads for Llama 70B; TP=4 is more throughput-friendly for long decode.
- **Prefill vs decode**: Nvidia Dynamo's key insight — **disaggregate prefill (compute-bound) from decode (memory-bound)** onto separate GPU pools. Reported 30× throughput gains on DeepSeek R1.
- **KV cache memory**: dominant memory consumer at long contexts. Batch size × sequence length × layers × heads × head_dim × 2 bytes.

### Back-of-envelope: Llama 70B output token cost

Assumptions: vLLM on 8×H100 (TP=8), ~900 tok/s per GPU at reasoning-style 1K/4K I/O ratio (SemiAnalysis benchmarks), rental at $2.50/hr/GPU.

- 8 GPUs × $2.50/hr = $20/hr = $0.00556/sec
- Throughput per 8-GPU node: ~900 tok/s at high batch (single replica, many concurrent users)
- Actually for TP=8 at low batch latency-sensitive it's lower — batch of 256 users gets aggregate ~5,000–7,000 tok/s across the node in output

Taking ~5,000 agg output tok/s per 8-GPU replica:
- $20/hr / (5,000 tok/s × 3,600 s) = **$0.00111 per 1K output tokens = $1.11/Mtok**

At Together's $0.88/Mtok blended price (input+output), gross margin is tight — **~10–20%** on raw compute. This matches the observation that open-weights hosts are in a commoditized race.

### Anthropic/OpenAI reported cost-to-serve

Neither discloses officially. The Information (Oct 2025) reported Anthropic inference costs came in 23% above plan. Reverse-engineering from ~$14B ARR at ~40% GM = ~$8.4B inference COGS; if that serves ~1.4 quadrillion tokens/year, back-of-envelope blended COGS is ~**$6/Mtok**. Compare against posted pricing of $3–$25/Mtok: roughly consistent with 50–70% compute GM on API tokens.

---

## 4. Demand-Side Explosion

### Claude Code: the inflection point

SemiAnalysis published *"Claude Code is the Inflection Point"* in 2025 projecting Claude Code reaches **20%+ of all daily GitHub commits by end of 2026**. By March 15, 2026, Claude Code was at **~9.7% of global public commits — 326,000 daily commits**.

Anthropic ARR trajectory:
- Mid-2025: ~$3B annualized
- Early 2026: ~$14B annualized

Back-of-envelope: $14B / $10 average blended token price = **~1.4 quadrillion tokens/year** = ~3.8T tokens/day. This is roughly 40% of OpenAI API throughput (~8.6T/day), a huge position for a company that had $381M revenue 18 months earlier.

### Agent token volumes

Fireworks' "State of Agent Environments" reports **50 trillion tokens/day** generated by agent workflows across the ecosystem. A single Cursor/Windsurf session with Claude Sonnet 4.6 on a large codebase can burn **8%+ of a Pro weekly quota** in one session. Complex refactoring sessions cost $10–$20 in API credits per run.

Per-session back-of-envelope for a coding agent:
- System prompt + tool schema: ~20K tokens (cached, $0.03 read)
- 50 tool-call roundtrips × (5K context + 2K output): ~350K tokens
- At Sonnet pricing ($3/$15): ~$4–$6 per deep session
- With prompt caching hit-rate ~80%: ~$1–$2 per session

Devin, Cognition's autonomous agent, is reported to consume tokens at levels that make a single 1-hour task cost $5–$20 in inference. Cursor's Pro tier now bills actual token consumption with overages at API rates, reflecting how variable/expensive these workloads are.

### Reasoning models: 10×–1000× token amplification

OpenAI o3 and DeepSeek R1 generate **hundreds to tens of thousands of reasoning tokens** per query, invisible to the user but billed as output. A single o1 hard-math query can produce 30K+ thinking tokens before emitting the answer. This shifts the input/output ratio drastically toward output — and output is 4–5× more expensive than input across providers.

**Impact on GPU demand:** reasoning pushes workloads toward **long-decode, low-batch regimes** — which is memory-bandwidth-bound, not compute-bound. This is why HBM capacity and bandwidth (HBM3e → HBM4) matter more than raw FLOPs for the inference fleet.

---

## 5. Reasoning Model Inference Economics

Reasoning models fundamentally changed the market by breaking the link between cost-per-token and cost-per-answer.

### Cost-per-answer vs cost-per-token

For a classical chat model: cost = $/Mtok × tokens_per_answer (stable, ~500 tokens).

For a reasoning model: **cost = $/Mtok × (visible_tokens + hidden_thinking_tokens)** — where hidden thinking can be 10× to 1000× visible output.

- o1-preview at $60/Mtok output × 30K thinking tokens = **$1.80 per hard math problem**.
- o3-mini at $4.40/Mtok × 30K = $0.13 per problem — but at "high reasoning effort" the thinking can balloon further.
- DeepSeek R1 at $2.00/Mtok × 30K = **$0.06 per problem** — 30× cheaper than o1-preview for comparable quality.

This is the true source of R1's disruptive effect: not just cheap tokens, but cheap *reasoning*, which is the only place where token volume scales unboundedly.

### Why reasoning skews input/output ratio

Traditional chat: 70/30 input/output is common. Agentic + tool-use: 90/10 because tool output dumps fill context. Reasoning models invert this: 30/70 or worse, because thinking tokens dominate.

Providers charge 4–5× more for output than input — so reasoning models monetize the expensive side of the pricing curve. This is why Nvidia Dynamo specifically targets **MoE + reasoning** workloads with disaggregated serving — the market structure is changing beneath the hardware.

### Demand shift toward memory-bandwidth-bound

Decode-heavy workloads are bottlenecked on memory bandwidth (reading KV cache), not FLOPs. This is why:
- B200 (8 TB/s HBM3e) > H100 (3.35 TB/s HBM3) for reasoning inference
- Groq and Cerebras, with on-chip SRAM bandwidth orders of magnitude higher than HBM, excel at reasoning
- AMD MI300X (5.3 TB/s, 192GB) beats H100 on large-model inference by 35–40% in memory-bound regimes

---

## 6. Hardware Tier for Inference (2025–2026)

### Nvidia's tier

- **H100** (2022): 80GB HBM3, 3.35 TB/s; ~900 tok/s on Llama 70B reasoning-style; still workhorse but aging.
- **H200** (2024): 141GB HBM3e, 4.8 TB/s; ~40% better inference economics for long context.
- **B200** (2025): Blackwell, 192GB HBM3e, 8 TB/s. Supports **NVFP4** — 4-bit floating point — doubling throughput vs FP8 for compatible layers. Backlog 3.6M units through mid-2026.
- **GB200 NVL72** (2025): 72 Blackwell GPUs in one NVLink domain (130 TB/s aggregate), 1.44 EXAFLOPS FP4, liquid-cooled rack. Nvidia claims **30× faster real-time trillion-parameter inference** vs H100 generation. This is purpose-built for MoE+reasoning serving.
- **Nvidia Dynamo** (2025): open-source distributed inference framework (supports vLLM, TRT-LLM, SGLang). Disaggregates prefill/decode, reports **30× gain on DeepSeek R1**. This is Nvidia's answer to "how do we keep inference on Nvidia when custom silicon is coming?"

### Why FP4 matters

Blackwell's second-gen Transformer Engine is the first production hardware supporting NVFP4 (a 4-bit float format with scaling). This approximately halves HBM bandwidth pressure on decode and doubles effective throughput for compatible layers. For reasoning workloads (decode-dominated), FP4 is a ~1.5–2× cost reduction that isn't available on H100.

### Challenger silicon

- **AMD MI300X** (192GB, 5.3 TB/s, ~$15K): 35–40% faster than H100 for LLM inference on models that fit in single-GPU memory. MI300X cloud rental ~$4.89/hr vs H100 $4.69/hr, with MI300X cheaper per Mtok at small batch. Lambda Labs: MI300X serves **2.3× more concurrent users** than H100 at 70B.
- **MI325X** (256GB, late 2024): matches or beats H200 for inference.
- **MI355X** (288GB, H2 2025): 8× uplift claim, CDNA 4 architecture.
- **Groq LPU**: 300 tok/s on Llama 2 70B *per user* — "ten times faster than an H100 cluster." Business model is tokens/sec SLA, not $/Mtok.
- **Cerebras WSE-3**: 450 tok/s on Llama 3.1 70B, 1000+ tok/s on 405B. **OpenAI signed a $10B+ deal (Jan 2026) for 750 MW of Cerebras compute through 2028.** IPO targeted Q2 2026.
- **SambaNova**: 580 tok/s on 70B with 0.2s TTFT (best in class).

### Hyperscaler custom silicon

- **Google Ironwood TPU v7** (2025): 4,614 TFLOPS per chip, 192GB HBM, 7.2 TB/s. Inference-specific. Google claims ~4× better $/token than comparable Nvidia on internal workloads.
- **AWS Trainium 2** (Nov 2024): 96GB memory per chip; 6TB RAM / 185 TB/s bandwidth aggregated in large setups; 30–40% better price-performance than H100 for training. **Trainium 3** due 2026.
- **Microsoft Maia 200** (2025): custom inference ASIC.
- **Meta MTIA 2i** (Jun 2025): 44% lower TCO than Nvidia GPUs for DLRM ad-serving; being extended to LLM inference.

**Custom ASICs for inference growing at 44.6% CAGR** (Introl), targeting inference workloads that now represent ~two-thirds of all AI compute.

---

## 7. Latency Markets: The $/sec Tier Emerges

The market is bifurcating into two distinct pricing models:
1. **Commodity $/Mtok tier** — batch-friendly, latency-tolerant (Together, Fireworks, DeepInfra, Bedrock).
2. **Premium tokens/sec/user tier** — sub-10ms TBT, voice/coding/trading use cases.

### Who pays for latency

- **Voice agents** (ElevenLabs, Vapi, Retell): need <300ms TTFT and 50+ tok/s steady-state.
- **Coding assistants** (Cursor, Claude Code): benefit from 100+ tok/s for tab completion.
- **Trading/quant**: pay 10×+ for single-digit-ms response.
- **Consumer chat**: less sensitive — 20 tok/s is fine.

### Latency-tier providers

- **Cerebras**: 2,212 tok/s on Llama 3.1 8B; 1,000+ tok/s on 405B. **Core42 (UAE) delivers 3,000 tok/s per user** using Cerebras hardware.
- **Groq**: 619 tok/s on Llama 3.1 8B, 300 tok/s on Llama 2 70B.
- **SambaNova**: 580 tok/s on 70B.

These providers are **5–20× faster than GPU-based APIs** on the same open-source models. They don't compete on $/Mtok — they compete on tokens/sec/user as a distinct product.

### Regional latency

For agent workloads, every round-trip matters. Bedrock's regional endpoints (us-east-1, eu-west-1, ap-northeast-1), Azure OpenAI's regional deployments, and Core42's Dublin/Abu Dhabi footprints all reflect the "inference moves closer to the user" dynamic.

---

## 8. Prompt Caching: The Most Important Pricing Innovation of 2024

Prompt caching transformed margin structure for agentic workloads.

### Anthropic (launched Aug 2024)

- **Cache read: 0.10× standard input** (90% discount)
- **Cache write: 1.25× standard input** (5-min TTL) or 2.0× (1-hour TTL)
- Min cacheable block: 1,024 tokens
- Break-even: 1 cache read (5-min) or 2 reads (1-hour). Trivially profitable for any repeated prompt.

### OpenAI (launched Oct 2024)

- **Cached tokens: 50% discount** — automatic, no API changes.
- Caches tokens in 128-token increments for prompts ≥1024 tokens.
- Caches cleared after 5–10 min inactivity; 1 hour max.
- Latency benefit: up to 80% TTFT reduction on long prompts (150K+ tokens).

### Google Gemini

- Context caching available with similar economics, pricing varies by context size.

### Why it's a massive margin lever

For the **provider**: cached KV attention is effectively free compute — you've already spent the prefill FLOPs once, and on cache hit you skip the most expensive step. You charge 10–50% of the original price for near-zero marginal cost — **pure margin expansion** on repeat traffic.

For the **customer**: a RAG app with 50K-token system prompt queried 1K times/day saves **85–90%** vs processing the prompt fresh each time. One developer documented dropping from $720/mo to $72/mo.

### Why agents amplify this

Coding agents have enormous, stable system prompts (tool schemas, file trees, guidelines). In Claude Code, the system prompt + tools is often 15–30K tokens. Every roundtrip is a cache hit after the first. This is why Anthropic has been able to hold Sonnet at $3/$15 — the effective per-request price for agent users is closer to **$0.30/$15** on the input side.

**This is also why the "23% inference cost overrun" at Anthropic is consistent with a 40% gross margin:** cache hit rates probably came in lower than modeled, or cache memory pressure increased hardware requirements.

---

## 9. The Compute Starvation Thesis

### Sam Altman's gigawatt trajectory

Altman's public goal (2025): **"factory that can produce a gigawatt of new AI infrastructure every week."** OpenAI's own compute projections (leaked to investors):
- 0.2 GW (2023) → 0.6 GW (2024) → **1.9 GW (2025)**
- Anthropic's ramp: 1.4 GW (2025) → 3–4 GW (end-2026) → 7–8 GW (end-2027)

Total AI compute footprint hit ~25 GW globally by end-2025; Altman's roadmap implies **>100 GW by 2027**.

### Leopold Aschenbrenner's view

In *Situational Awareness* (June 2024): by 2027 inference fleets will be large enough to "generate an entire internet's worth of tokens every single day." Aschenbrenner's core thesis is that compute scaling + algorithmic efficiency + "unhobbling" (agents) creates a 2027 AGI window. Inference compute, not training compute, is the binding constraint after a certain point because agentic systems consume tokens proportional to the number of deployed agents × task complexity.

### Dylan Patel / SemiAnalysis view

SemiAnalysis's "Tokenomics Model" argues:
- Custom silicon increasingly favored for inference — subject to software maturity and networking assumptions.
- **"The name of the game is ramping up capacity as fast as possible to sell more tokens to the world."**
- Advanced TSMC nodes (N3, N2) are 100% allocated through 2026.
- Microsoft has **GPU clusters sitting idle** waiting for power connections — the bottleneck has shifted from chips to electricity.

### Inference vs training split

- 2023: ~33% inference / 67% training
- 2025: ~50% / 50% (the crossover year)
- 2026: ~67% inference / 33% training
- 2029 projection: ~65% inference (Gartner)

**This crossover is the single most important structural shift in the compute market.** Training is lumpy capex ("build once"); inference is recurring opex ("serve forever"). As inference becomes majority, GPU demand becomes less peaky and more utility-like.

### What's constrained, in order

1. **Power (electricity + grid)** — the *actual* binding constraint now per Microsoft's admission of idle GPUs.
2. **HBM capacity** — SK Hynix + Samsung + Micron fully booked.
3. **TSMC N3/N2 advanced nodes** — allocated.
4. **GPU packaging (CoWoS)** — constrained.
5. GPUs themselves — previously the binding constraint, now downstream.

---

## 10. Geographic + Infra for Serving

### Neoclouds and specialty inference

- **CoreWeave** (pivoting from crypto to AI, now primarily inference): $5B+ ARR, $87.8B backlog, major OpenAI + Meta anchor tenants.
- **Lambda**: $500M+ ARR trajectory; diverse mix of training and inference.
- **Together AI, Fireworks, DeepInfra, Replicate, Hyperbolic**: open-weights inference specialists.
- **Groq, Cerebras, SambaNova**: inference-specific hardware + cloud.

### Hyperscaler inference endpoints

- **Azure OpenAI**: 20+ regions, PTU (provisioned throughput units) for guaranteed capacity.
- **AWS Bedrock**: 10+ regions, converse API, reserved throughput pricing.
- **Vertex AI**: global Google infra, TPU-backed for Gemini.

### Edge inference

- **Cloudflare Workers AI**: Llama 3.1 70B available globally; 80+ tok/s for 8B models; 300ms TTFT worldwide; new Infire engine (2025) for proprietary speedup. Edge makes sense for small models and personalization; frontier models still centralized.
- **Fastly**: lighter presence, embedding and small-model inference.

### Why inference moves closer to users than training does

Training is a handful of massive sites (Microsoft Goodyear AZ, Meta Richland LA, Oracle Abilene TX) with GW-scale power. Inference demands:
- Low latency to users (regional)
- Data residency (sovereignty)
- Smaller unit of deployment (8–72 GPUs, not 100K)

---

## 11. Open Weights vs Closed Weights Economics

### The break-even math

For a use case that *can be served* by Llama 3.3 70B:
- **Self-host**: ~$1.11/Mtok raw compute (from §3 back-of-envelope) + 2.5–3× operational overhead = **$2.80–$3.30/Mtok fully loaded**.
- **Together/Fireworks**: $0.88–$0.90/Mtok (they get economies of scale the individual cannot).
- **GPT-5.2**: $14/Mtok output.
- **Claude Sonnet 4.6**: $15/Mtok output.

Break-even vs GPT-5 API for self-host: **~256M tokens/month (~8.5M/day)** for 70B-class work. Break-even vs Llama 4 self-host: **~6.8M tokens/month**.

One healthcare AI customer (TokenMix case study): self-hosting cost $10,400/mo ($4,300 GPU + $6,100 engineering); OpenAI API equivalent was $1,870/mo. Paying **5.6× more for control**.

Consensus takeaway: **API until you hit ~11B tokens/month**, then hybrid.

### Where open weights actually win

- **Long context**: flat-rate pricing via hosted open models vs tiered input pricing on closed (Gemini jumps 2× over 200K).
- **Privacy/compliance**: HIPAA, SOC2, data residency.
- **Fine-tuning**: closed APIs only offer limited PEFT; full finetune requires open weights.
- **Cost at extreme volume**: DeepSeek V3 self-hosted can hit $0.10–$0.20/Mtok at high utilization.

### Where closed weights still dominate

- **Peak quality on hard reasoning** (o3, Opus 4.7).
- **Latest features** (image-in, video, tool use reliability).
- **Operational ease**.

### DeepSeek's disruption

DeepSeek V3/R1 demonstrated GPT-4-class quality at **$0.27 input / $1.10 output** — forcing every open-source host to reprice. DeepSeek also released weights, meaning anyone with 8×H200s could run R1 at cost. This caused a multi-week Nvidia selloff in Jan 2025 (though it recovered as Jevons paradox kicked in).

**Contrarian point:** DeepSeek R1 reportedly uses **4.6× more energy at inference than Claude** per equivalent task (humai.blog analysis). The "cheap" DeepSeek is cheap in dollars only because Chinese compute is subsidized / electricity is cheap / GPU capital is socialized.

---

## 12. Sovereign AI

### Why countries want local inference

- **Data sovereignty**: financial, health, government data cannot leave.
- **Latency**: <20ms TTFT requires regional POPs.
- **Strategic autonomy**: not being able to serve your citizens during a geopolitical rift.
- **Industrial policy**: building domestic chip/cloud/AI stack.

### Key sovereign players (2025–2026)

- **UAE (G42 / Core42)**: partnership with Microsoft + OpenAI; Abu Dhabi sovereign cloud; AED 13B ($3.54B) Digital Strategy 2025–2027. Core42 delivers **3,000 tok/s per user** via Cerebras. Dublin HQ for Europe (Dec 2025).
- **Saudi Arabia (HUMAIN)**: announced $10B+ AI infrastructure spend; Nvidia partnership.
- **India**: IndiaAI mission, ~10K GPUs targeted; hosted open-model inference for Hindi/Tamil/etc.
- **France (Mistral, Scaleway)**: European alternative, hosting Mistral Large locally.
- **Nscale (UK)**: aggressive neocloud expansion; OpenAI deal partner.
- **Core42 Europe** (Dublin): sovereign cloud for EU enterprises.

### The ASML → TSMC → Nvidia → neocloud → sovereign cloud chain

Sovereign clouds are the final destination of much of the hardware supply chain. They pay premium prices because they require:
- Air-gapped deployments
- In-country support
- Regulatory-compliant stack
- Multi-year contracts

This is where Nvidia's highest-margin systems end up — they're not in the commodity $/Mtok market.

---

## 13. Summary: Where the Margin Actually Lives

Stacking everything:

| Layer | 2025 GM | Notes |
|-------|---------|-------|
| ASML EUV | ~55% | Monopoly |
| TSMC N3/N2 | ~53–59% | Capacity-constrained |
| Nvidia (data center) | ~75% | Pricing power via CUDA moat |
| Hyperscalers (training) | Low/negative (capex cycle) | Loss-leader for long-term positioning |
| Hyperscaler inference resale | +15–40% markup | Enterprise wrapper, not tokens |
| Frontier labs (API) | 40–70% compute-only | Drags on free users + training R&D |
| Neoclouds (training) | ~40–50% reserved | Declining as depreciation catches up |
| Neoclouds (inference) | ~30–40% | Commoditizing rapidly |
| Open-source hosts | 10–20% | Pure commodity |
| Latency-specialty (Groq/Cerebras) | Unknown (high) | Premium product tier |
| Prompt caching | ~90% margin on hit | The hidden lever |
| Sovereign clouds | High (locked-in enterprise) | Premium capture |

### Two headlines

1. **Margin is migrating upstack and downstack simultaneously.** Hardware (Nvidia, HBM, TSMC, ASML) stays fat. Frontier model APIs stay OK-to-good (50–70% compute GM). The middle — resellers, neoclouds, open-source hosts — gets squeezed. Sovereign and latency-specialty find niches.
2. **The sustained price decline (10×/yr quality-adjusted) is a gift to application-layer companies and a curse to model providers.** If you built on GPT-4 at launch and the feature still works today at $0.07/Mtok, your unit economics got a 280× improvement. If you ARE GPT-4, you've had to ship GPT-4o → o3 → GPT-5.2 just to hold revenue. This is why Anthropic and OpenAI are pushing so hard into **product layer** (ChatGPT, Claude Code, Claude for Enterprise) — the API business alone can't capture Jevons gains; only product layers can.

### Contradictions worth flagging

- **"Inference is cheap and getting cheaper" vs "inference GPUs are scarce and getting scarcer"** — both are simultaneously true because quality-per-dollar falls while absolute token volume rises 10–20×/yr.
- **"70% gross margin on API" (OpenAI investor pitch) vs 46% reported (The Information)** — the gap is free users + subscription overhead.
- **"DeepSeek is 30× cheaper" vs "DeepSeek uses 4.6× more energy"** — dollar price vs physical cost diverge when compute is subsidized.
- **"Jevons paradox will save us" vs demand may hit a ceiling** — agentic workloads are the pro-Jevons steel-man; task-saturated consumer use is the counter.
- **"Custom silicon will kill Nvidia" vs Nvidia's 75% margin holds** — TCO advantage for hyperscaler ASICs exists but CUDA moat + Dynamo + pace of new Nvidia silicon (GB200 → GB300 → Rubin) prevent share loss.

---

## Sources (primary references used)

- SemiAnalysis: *Claude Code is the Inflection Point*; *AMD vs NVIDIA Inference Benchmark*; *The Great GPU Shortage*; *Tokenomics Model*
- The Information: *Anthropic Lowers Gross Margin Projection*
- SaaStr: *Have AI Gross Margins Really Turned the Corner?*
- Stanford AI Index 2025; Epoch AI inference price trends
- Artificial Analysis benchmarks; Nov 2025 arXiv *Price of Progress* paper
- Anthropic pricing + prompt caching docs; OpenAI Prompt Caching blog
- Nvidia Technical Blog: *GB200 NVL72 + Dynamo for MoE inference*
- Cerebras, Groq, SambaNova performance benchmarks
- DeepSeek API docs (v3, R1 pricing)
- TokenMix, IntuitionLabs, Vantage, AIPricingMaster comparative analyses
- Leopold Aschenbrenner, *Situational Awareness* (Jun 2024)
- Sam Altman, *Abundant Intelligence* blog
- Satya Nadella, Jan 2025 DeepSeek/Jevons tweet
- CoreWeave, Lambda Q2/Q3 2025 earnings; Fireworks *State of Agent Environments*
- Cloudflare Workers AI blog posts (2025 Birthday Week)
- Core42/G42 press releases; Abu Dhabi sovereign cloud announcements
- Dwarkesh Patel podcast interview with Dylan Patel (compute bottlenecks deep-dive)

# Caleb Writes Code — Inference & ML Systems Content

**Source type:** YouTube channel (video explainers with auto-generated transcripts)
**Channel:** [Caleb Writes Code](https://www.youtube.com/@CalebWritesCode) (creator: Caleb Eom)
**Bias / stance:** Independent creator, sponsorship-funded. Pro-NVIDIA-infrastructure-reality, skeptical of hype. Tagline "where every second counts" — latency-first framing.
**Transcripts extracted via:** `yt-dlp` auto-captions saved at `/tmp/caleb_transcripts/*.en.vtt`
**Pulled:** 2026-04-21

---

## Why this source matters

Caleb is one of the few independent creators who does **visual ML-systems explainers** rather than pure tutorials or hype coverage. His content clusters around the exact intersection this blog post cares about: inference serving, memory hierarchy, GPU economics, and the supply chain. Many of his videos predate or directly anticipate frames used by SemiAnalysis and the Jensen GTC talks. This file captures the relevant transcripts as durable knowledge.

---

## Video inventory (relevant subset, chronological)

| Date | Title | ID | Length | Topic cluster |
|------|-------|----|--------|---------------|
| 2025-04-12 | LLM Timeline Explained (2020–2025) | `-l-vIGscWsA` | 8:57 | Architecture background |
| 2025-07-28 | Transformer Explained | `nZrZOI0oRuw` | 6:55 | Architecture background |
| 2025-09-07 | Energy Demand in AI | `AN7c5S9k5L0` | 12:25 | Training/serving power math |
| 2025-11-24 | Graphic Cards for AI | `z83-C4iwwEk` | 11:47 | Consumer GPU tiers |
| 2025-11-30 | AI Chip Supply Chain Explained (w/ Bycloud) | `uJTwH_IK9QE` | 10:36 | Supply chain |
| 2025-12-11 | Space Data Center Explained | `mHKGP5TAxyQ` | 9:09 | Infra (orbital) |
| 2025-12-27 | NVIDIA "Acquires" Groq | `kc_QqFugzbw` | 6:24 | LPU vs GPU |
| 2026-01-01 | Limits of LLMs | `_pY-JXtkW6g` | 8:14 | Architecture |
| 2026-01-06 | NVIDIA Vera Rubin | `BKrngEu-8h4` | 6:12 | Rubin platform |
| 2026-01-12 | CoreWeave Insolvency Crisis | `WPRbhr5ak4Y` | 11:37 | Neocloud risk |
| 2026-01-15 | AI Subscription vs H100 | `SmYNK0kqaDI` | 10:10 | Inference unit economics |
| 2026-02-02 | DRAM Shortage Crisis explained | `qJtHp9ph01Y` | 11:07 | Memory supply |
| 2026-02-18 | World Models explained in 10min | `ECWC-YlAk1o` | — | Architecture |
| 2026-03-08 | The Economics of Neoclouds | `9u2hCf8FlW0` | 14:34 | Neocloud ROI |
| 2026-03-12 | **Inference Engines (Part 1)** | `uqUZ_H_m2Yg` | 8:36 | **Core inference framing** |
| 2026-03-26 | How GPU is scaling with AI (NVIDIA GTC interview) | `SUXn_hbKpEw` | 13:20 | Rack-scale inference |
| 2026-03-30 | Arm AGI CPU explained | `3hltZHxTeRI` | 9:37 | Agentic CPU |
| 2026-04-02 | **TurboQuant Explained** | `7V0Vt2QzMDk` | 11:22 | KV-cache quantization |
| 2026-04-20 | **Why Inference is hard** | `B18zBnjZKmc` | 15:14 | **Model loading + quantization** |

**Most directly load-bearing for our blog:** the three bolded videos.

---

## The 5-stage inference pipeline (Caleb's scaffolding)

In "Why Inference is hard" Caleb introduces a clean 5-stage mental model that maps directly onto the supply chain thesis:

1. **Model** — the weights + config.json artifacts (not an executable)
2. **Loading** — SSD → RAM → VRAM, including quantization choices
3. **Prefill** — processing input tokens, compute-bound
4. **Decoding** — generating output tokens, memory-bandwidth-bound
5. **Serving** — batching, scheduling, SLO management across many concurrent users

Video 1 ("Why Inference is hard") covers stages 1–2 in depth; Part 2 (unpublished as of 2026-04-21) will cover 3–5. Inference Engines (Part 1) previews the serving layer.

**This 5-stage frame is the cleanest scaffolding I've seen for introducing inference to non-ML readers.** The blog post's current "tokenization → prefill/KV → MoE → agentic loop → physical path" walk-through can borrow this structure wholesale and benefit.

---

## Video 1: "Why Inference is hard" (B18zBnjZKmc, 2026-04-20)

### Key claim: the model isn't an executable

What you download from Hugging Face is a set of *artifacts*:
- `model.safetensors` — the weight tensors (~15 GB for Gemma-4)
- `config.json` — architecture spec: number of layers, attention heads, attention variant, vocab size

An **inference engine** is what turns artifacts into a running server. Analogy: "Recipe + ingredients vs. a prepared dish."

### Inference engine taxonomy (by implementation language)

| Category | Examples |
|----------|----------|
| C++ | llama.cpp |
| Python-first | vLLM, SGLang |
| Mixed (Rust/C++/Python) | TGI, TensorRT-LLM |

**Counterintuitive claim:** raw language overhead is *not* the main differentiator. vLLM (Python) often beats llama.cpp (C++) because the real wins are memory layout, scheduling, and kernel choice — not language-level inner-loop speed.

### The loading problem

Weights live on SSD → must reach GPU VRAM via RAM.
- Traditional path: eager full copy (slow, expensive RAM usage)
- Modern path: **mmap (memory-map)** — OS lazily pages from SSD into RAM as needed

**Key math:** PCIe Gen4 NVMe ≈ 7 GB/s. A 5% eviction of a 15 GB model = 750 MB → **~107 ms latency** to re-page. This is why llama.cpp's "first token in under 10 seconds for Qwen-3.5" is possible.

Tradeoff with vLLM:
- **Heavy init overhead** (graph compilation, scheduler warmup) — can take minutes to start serving
- But once warm, wins on concurrent throughput

### Quantization: the compression zoo

Caleb catalogues formats like the zip/tar/rar analogy:

**Weight quantization formats:** RTN, AWQ, FP8, GGUF, EXL2/EXL3, NVFP4, bitsandbytes

**Algorithms:**

1. **RTN (Round-to-Nearest)** — simplest. Per-tensor / per-channel / per-group min-max scaling. INT8 = [-128, 127]; INT4 = [-8, 7]. Fine for most weights but loses fidelity on outliers.

2. **Symmetric vs asymmetric** — GGUF Q4_0 is symmetric (1 extra value = scale). Q4_1 asymmetric (2 values, adds bias).

3. **K-quants (Q4_K_S, Q4_K_M)** — hierarchical. 256-weight super-group containing 8× 32-weight sub-groups with mixed precision: normalization layers at full precision, output projection + FFN gate at 6-bit, rest at 4-bit. **Q4_K_M is the most popular GGUF quant.**

4. **AWQ** — calibration-dataset-based. Find *salient weights* via activation magnitude; scale those up before quantizing to protect them.

5. **EXL2 / EXL3** — salient weights found via the **Hessian** (∂²L/∂w²). Uses *mixed bit-width*: high-sensitivity groups at 4–6 bit, low-sensitivity at 2–3 bit. Fastest tokens/sec and lowest perplexity on Llama-2 13B in his benchmark.

6. **Hardware-native quants** — FP8 (Hopper tensor cores), **NVFP4** (Blackwell tensor cores). Run natively on silicon, no software emulation.

### Why GGUF still dominates hobbyist workloads

Consumer-grade cards cap at 32 GB VRAM (hobbyist) or 60–70 GB (enthusiast). GGUF supports hybrid RAM+GPU offload — parts of the model live in system RAM, parts in VRAM, cost: some layers run slower. Datacenter workloads don't need this because they have enough HBM.

### What Part 2 promises (not yet published)

"Disaggregated inference, speculative decoding, scheduling, concurrency, and KV cache management." These are exactly the topics the blog post should cover in depth.

---

## Video 2: "Inference Engines (Part 1)" (uqUZ_H_m2Yg, 2026-03-12)

### The scaling shock (core framing)

Two metrics tell the whole story:
- **Context window:** ~2k tokens (2021) → **1M tokens** today
- **Model size:** hundreds of millions → **trillions** of params

Underlying infra (PCIe, HBM, NVMe) improved 2–5× per generation. But model scaling outpaced it by 10–100×. The gap is what inference engines exist to close.

### Historical scheduling insight (AlpaServe-style paper)

Referred to as "opposerve paper" (transcript misspelling of AlpaServe):
- Intentionally **splitting one model across 2 GPUs** gave **1.3× performance improvement** over one-model-per-card.
- Reason: split → near-100% utilization + handles bursty traffic better.
- Pareto case (80% GPT-2 / 20% GPT-1 traffic): splitting gave **6.6× lower latency**.

### SLO framing

Real inference latency = theoretical forward pass × safety factor.
- Single forward pass = 0.4 s
- SLO scale = 5× → SLO cap = 2 s
- Anything above 2 s = failed request

Under the SLO budget there's slack you can spend on batching, retries, speculative decoding.

### Why the old frame is obsolete

Today's models are so large that multi-model scheduling is irrelevant:
- Grok-4 ≈ **2T parameters**
- In INT4: **~1 TB of memory**
- "Even the newest Rubin chip needs at least 4 of them" to hold one model

The optimization shifted from **"schedule different models concurrently"** → **"serve one giant model optimally."**

### Modern inference-engine optimizations (ranked)

1. **Batching** — group N inbound requests within SLO slack, read weights from HBM once, do bigger matmul/layernorm/softmax/attention at batch scale. Avoids repeated HBM reads (the actual bottleneck).

2. **Kernel fusion** — inference engines fuse commonly co-occurring ops to cut kernel-launch overhead.

3. **KV-cache memory management** — context blew up 500× (2k → 1M), so KV cache dominates VRAM. Can't predict output length upfront → can't know how much to reserve.
   - **vLLM's breakthrough: PagedAttention** — borrowed OS virtual-memory paging, applied it to KV cache. "Blew other inference engines out of the water."

### Named engines

SGLang, vLLM, TensorRT-LLM, NVIDIA Dynamo (promised in Part 2).

---

## Video 3: "TurboQuant Explained" (7V0Vt2QzMDk, 2026-04-02)

### Market context

TurboQuant paper (Google, 2026) "impacted Micron / Western Digital / SanDisk stocks, dropping more than 7%" — because it implies less DRAM/HBM is needed for the same quality. **This is exactly the kind of algorithmic-efficiency risk your blog's "what breaks the thesis" section flags.**

### Key distinction

TurboQuant is **lossy** compression (vs zip/PNG/FLAC lossless). Allows "near-minimum distortion while reducing KV-cache dimension to much lower precision." Contrasts with **SnapKV / PyramidKV** which *drop* irrelevant KV entries — TurboQuant *preserves* attention but stores at lower precision.

### The common mental-model error

"KV cache can easily take up just as much room as the model's weights."

Most readers think of weights as "the big thing" — but at long context, KV cache equals or exceeds weights. Quantizing KV directly impacts throughput + context length.

### Algorithm intuition

1. **Normalize** the input (divide by vector norm) → unit vector
2. **Random rotation matrix** → spreads "spiky" concentrated values into Gaussian distribution (Central Limit Theorem)
3. Because distribution is now known-Gaussian, **precompute an optimal codebook per bit-width** (1-bit, 2-bit, ...) via **Max-weight algorithm**, stored in a one-time lookup table
4. Residual error handled by **QJL algorithm** (Johnson-Lindenstrauss-based, 2024 paper) operating on dot-product / inner-product error instead of MSE

### Two error metrics

- **MSE** for codebook reconstruction
- **Inner-product error** for attention-score fidelity (QJL)

### Bottom-line claim

2–3× reduction in KV memory → same GPU can serve more users or longer context → "huge impact on the aggregate demand of graphics cards when it comes to inference."

---

## Video 4: "NVIDIA 'Acquires' Groq" (kc_QqFugzbw, 2025-12-27)

### The money

- Groq revenue: **<$500M after 9 years**
- Effective acquisition price: **$20B**
- Why: NVIDIA hedges on inference market; acquires IP + top talent to launch inference-specific chip (LPX, revealed at GTC 2026)

### Architectural contrast (the key inference insight)

| | NVIDIA GPU | Groq LPU |
|--|------------|----------|
| Memory type | **HBM** (stacked DRAM) | **SRAM** on-die |
| Capacity | 80–190 GB | few hundred MB |
| Bandwidth | 3.35 TB/s (H100), 8 TB/s (B200) | Orders of magnitude faster |
| KV cache | Loaded/unloaded dynamically | Lives in-place |
| Flexibility | Can handle any model/context | Deterministic, pre-reserved |

### The bottleneck claim

"The bottleneck isn't computation — compute is fast; the limitation is memory, specifically KV cache."

This is Caleb's single most load-bearing inference claim. It's the exact thesis the blog post should center.

### Tradeoffs

- **LPU wins:** text inference at small-ish models, predictable latency (deterministic)
- **LPU loses:** training, fine-tuning, vision/video/multimodal, RAG, variable context
- **GPU wins:** L1/L2 cache pooling, batching, sharding, MoE flexibility
- **Groq Cloud product:** limited to <70B parameter models (Kimi K2 exception, likely INT4)

### Why NVIDIA did the deal

- Jensen hedging that AI data center growth peaks ~2028
- Robotics/humanoids flagged as speed-sensitive target
- LPX = rack-scale inference accelerator paired with Vera Rubin NVL72
- "**O(N²) attention scaling**" called out as driver

---

## Video 5: "How GPU is scaling with AI" (SUXn_hbKpEw, 2026-03-26)

Interview with NVIDIA's Joe DeLaere + Stuart Pitts (ex-Groq) at GTC 2026.

### Jensen's 4-phase scaling frame

**pre-training → post-training → reasoning → agentic**

Each phase consumes more inference compute than the last. Reasoning is the accelerant; agentic is the multiplier.

### The "20–70B underserved band"

- Derek Jones / Epoch AI analysis: researchers went from uni workstations to cloud, skipped the 20–70B band
- Now well-served: GPT-OSS 20B, Nemotron-3 Nano 32B, Qwen 3 32B
- This is the sweet spot for inference economics — large enough to be capable, small enough to fit

### Precision trajectory

FP16 → INT8 → INT4 → **NVFP4** (Blackwell+)

### DGX / NVL72 progression (direct Joe DeLaere quotes)

- **DGX-1 (2016):** 8× P100, NVLink 1 @ 160 GB/s, 128 GB total VRAM
- Pascal → Volta → Ampere → Hopper: each adds lower precision + faster NVLink
- **Blackwell NVL72 (2024):** 72 GPUs in one NVLink domain; originally "35× better perf/W vs Hopper"; latest benchmarks: **50× more tokens per MW**

### Pod architecture

Separate racks for each function:
- Vera CPU rack
- NVL72 GPU rack
- BlueField DPU rack (AI-native storage)
- Spectrum-X network rack
- **LPX (Groq) inference rack**

### Stuart Pitts on the LPX

- "NVIDIA Grok 3 LPX" = rack-scale inference accelerator paired with Rubin NVL72
- **Sells bandwidth** — LPU's SRAM is fast but small → pairs with Rubin HBM for capacity
- Together: **up to 35× more tokens per MW** for trillion-param models at 400K context

### The "token factories" framing

"New subcategories of inference" — high-volume/low-cost tokens vs "genius-level smarts" tokens = **up to 10× revenue opportunity for token factories.**

This maps directly onto the blog's "margin flows to bottleneck owners" thesis, but at the *product* layer: different token types have different prices.

---

## Video 6: "AI Subscription vs H100" (SmYNK0kqaDI, 2026-01-15)

### The naive math

- H100 80GB ~$30k
- 6-yr subscription @ $200/mo = $14,400
- NeoCloud rent: ~$2.20/hr/H100
- 4 friends pooling subscription budget = $57,600 → can buy H100 (with power + cooling)
- Michigan electricity @ $0.20/kWh × 24 × 6yr × 0.35 kW ≈ $3,700 power + $3,700 cooling (PUE 1.5–2)
- **TCO ≈ $37–44k**

### The reality

To actually serve Kimi K2 Thinking (1T MoE, 32B active, 384 experts):
- **Full precision:** 14 H100s minimum
- **INT4:** still 3–8 H100s
- DGX H100 (8 cards) = $285–300k
- **TCO including power/cooling ≈ $400k** — "close to US median home price"

### KV cache back-of-envelope

`KV_size_per_token = 2 × num_layers × hidden_size × precision_bytes`

For Kimi K2: **~1.7 MB/token**
- DGX H100 after loading INT4 weights (~500 GB): only 140 GB left for KV
- 140 GB / 1.7 MB ≈ **80,000 tokens total across all users**
- Divided across 28 users = ~2,850 tokens per person max (before activations/overhead)

### Punchline

Hyperscalers beat this with massive batching/parallelism — that's why they can offer 400k–1M context at <$5/M input tokens. **Legitimate cost advantage, not subsidy.**

### API vs subscription

- API pricing bakes unit cost into the price
- Subscription loss-leads because they want you hooked on the platform

---

## Video 7: "Energy Demand in AI" (AN7c5S9k5L0, 2025-09-07)

### Training GPT-4 estimate

- 1.7T params, 13T pre-training tokens, ~2×10²⁵ FLOPs
- 25,000 A100s for ~3 months
- HGX server = 8× A100, 3–6 kW; HGX H100 ≈ 10+ kW; HGX B200 more
- 25k GPUs / 8 = **3,125 HGX servers**

### Three-axis parallelism (walks through in sequence)

- **Tensor parallelism** — intra-node, across 8 GPUs via NVLink, splits a single matmul
- **Pipeline parallelism** — splits layers across multiple HGX servers; GPT-4 ~120 layers → 15 pipelines × 8 GPUs = 120 GPUs per model instance
- **Data parallelism** — replicate the full model; with 25k GPUs ÷ 120 = ~200 GPT-4 replicas training in parallel

### Energy arithmetic

6.5 kW × 24 h × 90 d × 3,125 servers ≈ **44 GWh** to train GPT-4 = "small city of 50,000 people's monthly consumption"

### Inference dominates over time

- GPT-4 inference cluster ~128 GPUs (8-way TP × 16-way PP)
- **~0.3 Wh per query**, 2.5B queries/day, 700M WAU → **750 MWh/day** = **67 GWh over 90 days** serving
- **With PUE 1.2**: training 44→52.8 GWh, serving 67→**80 GWh / 90 days**
- Data centers were 4.4% of US electricity in 2023; projected **8–10% by 2030**

### Infra responses

- XAI Colossus = 30 methane turbines in Memphis
- Stargate = **5 GW capacity / 400k GB200 GPUs**
- Meta building natural gas
- China: 609 GW solar + 441 GW wind + 27 reactors under construction

### Inference-efficiency levers

- GB200 hardware
- MoE
- Quantization
- **Speculative decoding**
- Better training (smaller models matching frontier quality)

---

## Video 8: "DRAM Shortage Crisis explained" (qJtHp9ph01Y, 2026-02-02)

### Memory hierarchy walkthrough

| Tier | Capacity | Bandwidth | Example |
|------|----------|-----------|---------|
| CPU cache | KB–MB | ~TB/s | Ryzen 5: L1 384 KB / L2 3 MB / L3 32 MB |
| RAM | 8–32 GB consumer | ~50 GB/s | Deepseek R1 671B @ 1.58-bit = ~130 GB min, spills to SSD |
| SSD | TB | 7 GB/s (NVMe Gen4) | "Lucky to get 10 tok/s" |
| Consumer VRAM | 8–32 GB | 736 GB/s | RTX 4080 Super, GDDR6X 256-bit |
| **H100 HBM3** | **80 GB** | **~3.3 TB/s** (819 GB/s per stack) | Datacenter |

### Why DRAM prices spiked (Oct 2025)

- Samsung raised memory prices ~80% across products
- OpenAI secured **900,000 DRAM wafers/month from Samsung + SK Hynix** for Stargate → **~40% of global DRAM output**
- SK Hynix cut NAND production 10% to shift to HBM; Micron conservative; Kioxia 4.8M → 4.7M
- Long fab expansion cycles (2–5 years)
- Historical cyclicality + price-fixing history (DOJ 2016 Samsung case)

### The key inference framing

"Bottleneck from compute can be overcome by throwing more GPUs at it; **faster inference is bandwidth-bound**."

---

## Video 9: "The Economics of Neoclouds" (9u2hCf8FlW0, 2026-03-08)

### Unit economics

- Buy H100 ~$25k, charge $2.30/hr market rate
- 4-yr life → ~$80k revenue at 100% utilization = **28% CAGR**
- **Below 55% utilization, broad-market stocks beat it**

### NVIDIA parallelism paper (cited)

- 8-way model parallelism = **77% efficiency** vs single card
- **512 GPUs = 74% efficient** (non-linear scaling losses)

### "Scheduling as Tetris"

Customers want GPUs in geometric blocks (same node), not just N-count. This is why fragmentation kills utilization.

### Chip heterogeneity = liability

CUDA vs ROCm vs TPU vs Trainium vs Groq vs Cerebras = you can't load-balance across inventory. NVIDIA homogeneity is a feature.

### Asset-backed loans

XAI etc. use GPUs as collateral — holds value so far. Matches the Patel "GPUs appreciate" thesis.

### SemiAnalysis taxonomy

- Giants (CoreWeave)
- Emerging
- Sovereign

---

## Video 10: "NVIDIA Vera Rubin" (BKrngEu-8h4, 2026-01-06)

CES 2026 Rubin platform specs:

### Rubin stack components

- **Vera** CPU
- **Rubin** GPU
- **NVLink 6 Switch**
- **ConnectX-9 SuperNIC**
- **BlueField-4 DPU**
- **Spectrum-6 Ethernet Switch**

### Rubin GPU performance (NVFP4)

- **35 PFLOPS training** (3.5× Blackwell)
- **50 PFLOPS inference** (5× Blackwell)
- **NVLink 6 BW: 3.6 TB/s**
- **HBM4 BW: 22 TB/s**

### Why MoE stresses GPU

Routing + cross-node sync becomes the bottleneck. Named stressors: Qwen 3, Deepseek-Coder-1, Llama 4 Maverick, Kimi K2 Thinking.

### RAG stresses everything

GPU → CPU → storage → network path. "You pay tax in latency, bandwidth, sync."

---

## Video 11: "AI Chip Supply Chain Explained" (uJTwH_IK9QE, w/ Bycloud, 2025-11-30)

### Pipeline frame

**Raw materials → chip design → foundry → AI model**

Most structurally similar to the blog's approach.

### Silicon wafer

- Needs **99.99999% (9N)** HPQ
- 70–90% from Spruce Pine, NC
- China recently found 99.996% quartz in Qinghai + Altay/Xinjiang

### Interconnect materials

Copper, aluminum, tin for packaging/bond.

### Transistor counts

- H100: 80B transistors
- B100: 200B+

### Design vs fab

- **Fabless:** NVIDIA, AMD, Apple, Amazon (Inferentia/Trainium), Google (TPU), Microsoft (Maia 100)
- **IDM:** Samsung, Intel
- **Foundries:** TSMC, Samsung, SMIC, Intel

### Standard cell libraries

ARM, Synopsys, Cadence — all US-adjacent → China dependency.

### EUV bottleneck

- ASML sole supplier; ~$300M/machine
- SMIC: 6% of NVIDIA Rubin VR200 perf with current tech
- Huawei Ascend 910C: 600k units planned for 2026; then 950/960/970 — "Good for inference, not training"

---

## Recurring mental models (cross-video)

These motifs appear in multiple videos and should inform the blog post:

### 1. "Every second counts"
Latency is the product. Inference quality is latency-bounded. This is Caleb's editorial thesis.

### 2. Model side vs infra side as a feedback loop
Architecture drives infra demand; infra capability bounds what architectures are viable. MoE only works when interconnect supports it. Long context only works when KV cache is manageable.

### 3. Compute-bound vs bandwidth-bound dichotomy
"Compute bottlenecks you solve by throwing more GPUs; **bandwidth bottlenecks define how fast inference actually is.**"

Appears in: DRAM Shortage, Graphic Cards, Why Inference, Groq.

### 4. Memory hierarchy as a physical economy
SSD → RAM → VRAM (GDDR/HBM) → SRAM. Each level an order of magnitude faster and more expensive.
- **LPU** = bet on SRAM
- **GPU** = bet on HBM
- **PCIe** is the capacity slow-lane

### 5. Model = recipe + ingredients, not executable
Weights + config.json are artifacts. The inference engine is the chef turning them into a dish. Different engines = different opinions.

### 6. Pipeline: model → loading → prefill → decoding → serving
The explicit 5-stage frame. **Cleanest scaffolding I've seen for explaining inference.**

### 7. Three-axis parallelism (tensor, pipeline, data)
- Tensor = intra-server NVLink
- Pipeline = layer splitting across servers
- Data = replicate model

### 8. SLO budget framing
Real latency = theoretical × safety factor (e.g., 5×). Under the SLO budget you have slack for batching, retries, speculative decoding.

### 9. Modern serving stack = batching + kernel fusion + PagedAttention
vLLM's PagedAttention = "OS virtual memory for KV cache."

### 10. Compression analogy for quantization
GGUF/AWQ/EXL2/FP8/NVFP4 = zip/tar/7z equivalents. Salient-weight-aware methods (AWQ, EXL2) beat naive RTN.

### 11. KV cache can equal model size
The framing behind TurboQuant's importance. Once you accept it, quantizing KV is as important as quantizing weights.

### 12. "Token factories" tiers of inference
Borrowed from Jensen/Stuart Pitts. Different tokens = different smartness levels = different price points, like a labor market. High-volume low-cost vs genius-level reasoning tokens — 10× revenue opportunity.

### 13. AI as asset class
GPUs as loan collateral; utilization % as make-or-break for neocloud ROI.

---

## Papers and external references Caleb cites

| Reference | Context |
|-----------|---------|
| AlpaServe-style paper ("opposerve") | 1.3× speedup from splitting models; 6.6× Pareto latency |
| TurboQuant (Google, 2026) | KV-cache lossy compression via random rotation |
| QJL algorithm (2024) | Johnson-Lindenstrauss-based inner-product preservation |
| Derek Jones / Epoch AI | 20B–70B "underserved band" analysis |
| NVIDIA parallelism paper | 8-way = 77% efficient, 512 GPUs = 74% |
| Max-weight algorithm | Optimal codebook under Gaussian assumption |
| SnapKV / PyramidKV | Prior-art KV pruning (contrast with TurboQuant) |
| Flash Attention | Fused attention kernel |

**Tools / engines named:** llama.cpp, vLLM, SGLang, TGI, TensorRT-LLM, NVIDIA Dynamo, Hugging Face, safetensors, GGUF, AWQ, EXL2/EXL3, FP8, NVFP4, bitsandbytes, MXFP4.

**Hardware named:** H100, H200, A100, B100, B200, GB200, RTX 3060/3090/4090/5090, AMD RX 7900 XTX / MI350X, Google TPU, Amazon Inferentia/Trainium, Microsoft Maia 100, Huawei Ascend 910C/950/960/970, Groq LPU, Cerebras WSE-3.

**Creators / outlets:** Bycloud (collaborator), SemiAnalysis (cited), Epoch AI (cited), Jensen Huang / NVIDIA (interview partner), Chamath Palihapitiya (Groq deal commentary).

---

## Caveats and gaps for blog-post purposes

- **Caleb has NOT yet published on:** prefill/decode depth, speculative decoding, continuous batching, disaggregated serving, PagedAttention internals. Promised as "Part 2" but unreleased as of 2026-04-21.
- For those topics, **cross-reference** `inference-serving-deep.md` which covers them from primary sources (Orca, PagedAttention, DistServe, Mooncake, EAGLE papers).
- Transcripts are auto-generated — minor misspellings ("Kaleb Bryce", "Opposerve", "Neotron") but technically accurate.
- All 30 transcripts saved locally at `/tmp/caleb_transcripts/*.en.vtt` with `.info.json` metadata.

**Most valuable single video for our inference section:** Inference Engines (Part 1) — sets up batching, SLO budget, KV-cache memory pressure, and PagedAttention in 8 minutes with the cleanest framing. Pair with Why Inference is hard for loading/quantization depth.

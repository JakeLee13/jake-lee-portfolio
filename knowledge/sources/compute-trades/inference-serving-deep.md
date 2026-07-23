# Modern LLM Inference Serving: Deep Technical Research

**Purpose:** Knowledge base for the AI compute supply chain blog post. Focus: how inference actually works as a *served system* in 2025–2026, with specific numbers and citations.

**Thesis connection:** Inference is where the compute supply chain monetizes. Every design choice — prefill/decode split, KV cache shape, batching, quantization — is a direct response to the fact that GPUs have two fundamentally different bottlenecks (FLOPs and HBM bandwidth) and serving stacks exist to keep both as close to saturation as the workload permits. When a blog post talks about "AI demand," what it usually means is tokens flowing through one of the systems described below.

---

## 1. Prefill vs Decode — The Two Phases

**Core concept.** Every LLM request executes in two distinct phases with fundamentally different hardware profiles. Prefill processes the entire prompt in parallel (one forward pass, many tokens) and is **compute-bound**. Decode generates output tokens one at a time, each requiring a full weight + KV read from HBM, and is **memory-bandwidth-bound**. This single distinction drives virtually every other design decision in modern serving.

**Key mechanisms:**
- **Arithmetic intensity** (FLOPs per byte) is the discriminator. On H100 SXM, prefill sits at ~200–400 ops/byte (comfortably above the roofline crossover point), while decode sits near ~1–2 ops/byte per weight matrix because each matmul reads a large weight tensor and multiplies it by a tiny activation (batch=1, seq=1).
- Prefill is O(S² · d) for attention and O(S · d²) for MLPs per layer; it saturates tensor cores (Hopper FP16 ~989 TFLOPS, B200 FP4 ~9 PFLOPS dense).
- Decode is O(S · d) for attention (reading the whole KV cache per step) and O(d²) for MLPs; the wall-clock floor is **model_weight_bytes / HBM_bandwidth**.

**Specific numbers (2025):**
- **H100 SXM5:** 3.35 TB/s HBM3, 989 TFLOPS FP16 dense, 1,979 TFLOPS FP8. Crossover arithmetic intensity ≈ 300 ops/byte for FP16.
- **B200:** 8 TB/s HBM3e (192 GB), 9 PFLOPS dense FP4, ~4.5 PFLOPS FP8. Bandwidth is 2.4× H100, FP4 throughput ~9× H100 FP16.
- Llama-3 70B at FP16: weights alone are 140 GB. Every decode step must move that through HBM → **~42 ms/token at theoretical H100 peak**, ~17.5 ms on a B200.
- GPU utilization characteristic: during prefill bursts tensor cores hit ~92%; milliseconds later in decode they drop to ~28%.
- GB200 NVL72 vs H100 on the same workload: ~3.8× prefill throughput, ~4.8× decode throughput (SemiAnalysis InferenceMAX).

**Why it matters for the supply chain thesis.** The prefill/decode asymmetry is the reason "one GPU fits all workloads" is a fiction. A serving stack that colocates prefill and decode on the same GPU pool wastes either FLOPs (during decode) or bandwidth (during prefill). This is the root cause of disaggregated serving, the reason FP4 inference chips exist, and the reason the chip mix for inference is shifting away from training-optimized parts. **Inference demand is not just "more H100s" — it's a qualitatively different hardware mix.**

Sources: Towards Data Science — *Prefill Is Compute-Bound, Decode Is Memory-Bound*; Fergus Finn — *How fast can an LLM go?*; Sarathi-Serve paper; NVIDIA H100/B200 datasheets.

---

## 2. KV Cache — The Heart of Inference Memory

**Core concept.** The KV cache stores the K and V projections for every past token so decode doesn't have to recompute them. Its size grows linearly with sequence length and batch size, and it is the #1 reason long-context serving is expensive. For modern 100K+ context workloads, KV cache dominates HBM — not weights.

**Formula:**
```
KV_bytes = 2 × n_layers × n_kv_heads × head_dim × seq_len × batch × dtype_bytes
```
The leading 2 is for K and V separately. `n_kv_heads` is the number of **KV** heads (GQA/MQA reduce this below the number of query heads).

**Walked examples:**
- **Llama-3 70B (GQA, 80 layers, 8 KV heads, head_dim=128, BF16):** 2 × 80 × 8 × 128 × 1 × 2 = **327,680 bytes/token ≈ 0.31 MB/token**. At 128K context for a single request: **~40 GB** of KV cache. On an 80 GB H100, one concurrent user at 128K context leaves only ~40 GB for weights — and weights are 140 GB. Long context on 70B needs multi-GPU *just for KV cache*.
- **DeepSeek-V3 with MLA (671B total, 37B active):** ~70,272 bytes/token. Relative to a hypothetical MHA variant of the same dims, MLA is ~10–14× smaller.
- **Mistral 7B (GQA, 32 layers, 8 KV heads, head_dim=128, BF16):** ~130 KB/token → 32K context ≈ 4.2 GB.

**KV cache compression techniques:**
- **MQA (Multi-Query Attention):** all query heads share one KV head. ~8× smaller vs MHA; quality hit noticeable on large models.
- **GQA (Grouped-Query):** groups of query heads share a KV head; standard on Llama 2/3, Qwen, Mistral. Quality parity with MHA for most evals.
- **MLA (Multi-head Latent Attention, DeepSeek V2/V3/R1):** compresses K and V into a shared low-rank latent vector per token; full K, V are reconstructed at attention time. Gives ~1/14th the cache of MHA at matched quality. MLA is the single biggest reason DeepSeek's inference economics work at 671B MoE scale.
- **Sliding-window / local attention** (Mistral, Gemma): bounds KV growth per layer.

**KV cache quantization:**
- INT8 or FP8 KV is standard on H100+ serving stacks (vLLM, TensorRT-LLM). Roughly 2× smaller with < 0.5% perplexity drift.
- INT4 KV and FP4 KV (B200) are emerging in 2025–2026; quality is acceptable for most workloads but requires calibration.

**Why it matters.** The KV cache is the *real* reason long context is expensive — not the FLOPs. When Anthropic charges different rates for input vs output tokens and offers prompt caching, it's fundamentally pricing KV-cache residency. When DeepSeek undercuts OpenAI on price, MLA is half the story. And when people say "the model runs on 8× H100," they usually mean "the *weights* fit on 8× H100" — the KV budget for many concurrent long-context users often demands 2× more GPUs than the weights alone.

Sources: rohan-paul.com — *How to calculate size of KV cache*; tutorialQ — *MLA breakdown*; DeepSeek-V3 technical report (arXiv 2412.19437); Aleph Alpha DeepSeek theoretical model (Sept 2025).

---

## 3. Batching Strategies

**Core concept.** Because decode is memory-bandwidth-bound, running a single request is hugely wasteful: the weights are read from HBM once per step regardless of how many concurrent requests ride along. Batching amortizes that weight read across many users. But naive request-level batching stalls short requests behind long ones. **Continuous (iteration-level) batching** removes that constraint and is the single largest serving-throughput improvement of the last few years.

**Key mechanisms:**
- **Static batching (2022-era):** group N requests, run them to completion together. GPU idles on the tail as short requests finish.
- **Continuous / in-flight batching (Orca, OSDI '22):** schedule at the granularity of a single *iteration* (one decode step), not a full request. When any request finishes, a new one slots into its batch position immediately. This effectively converts the serving loop into a token-by-token scheduler.
- **Selective batching:** attention is per-request (different KV caches), but MLP and MHA projection matmuls can still be cross-request batched — Orca's second contribution.

**Specific numbers:**
- Orca paper: **36.9× throughput at matched latency** vs FasterTransformer on GPT-3 175B.
- Anyscale's vLLM measurement: **23× throughput improvement** in realistic serving with continuous batching + PagedAttention vs HuggingFace TGI with static batching, plus lower p50 latency.
- Every major 2025 serving stack ships this: vLLM, TGI, TensorRT-LLM ("in-flight batching"), SGLang, LMDeploy, DeepSpeed-Inference.

**Why it matters.** Continuous batching is why token prices dropped ~10× from 2022 to 2024 at comparable hardware generations, independent of model improvements. It's the software half of the Jevons-paradox argument: each efficiency gain expands the usable inference market rather than reducing compute demand.

Sources: Orca (OSDI '22, Yu et al.); Anyscale blog — *Achieve 23x LLM Inference Throughput*; HuggingFace — *Continuous batching from first principles*.

---

## 4. PagedAttention / vLLM

**Core concept.** Naive KV-cache allocation reserves a contiguous block per request sized for `max_seq_len`. If a request only generates 200 tokens out of a 32K budget, 99%+ of that allocation is wasted. PagedAttention borrows from OS virtual memory: slice KV cache into fixed-size **blocks** (typically 16 tokens) and build a per-request **block table** that maps logical positions to physical blocks. Sequences can grow dynamically, share prefixes via copy-on-write, and free blocks back to a global pool.

**Key mechanisms:**
- **Block size tradeoff:** larger blocks (32, 64) → higher GPU utilization in the attention kernel, but more internal fragmentation. Smaller blocks (8) → tighter memory but more per-op overhead. **Default 16 tokens** is the experimentally chosen sweet spot; 16 tokens × 80 layers × 8 KV heads × 128 dim × 2 bytes × 2 (K+V) ≈ ~80 KB/block on Llama-70B.
- **Shared prefix / copy-on-write:** multiple requests sharing a system prompt all point at the same physical KV blocks until one diverges. Core enabler of automatic prefix caching.
- **External fragmentation: zero** (all blocks same size). Internal fragmentation bounded by block size.

**Specific numbers:**
- Pre-vLLM serving stacks wasted **60–80% of KV HBM** to fragmentation and max-length reservations. vLLM's measured waste: **< 4%**.
- That translates directly to batch size: in the original vLLM paper, PagedAttention allowed 2–4× larger batches at the same HBM, which combined with continuous batching gave the headline 14–24× throughput gains vs TGI/FasterTransformer.
- Block-table lookups are fused into CUDA attention kernels; the overhead is <5% on modern kernels (FlashAttention-3, FlashInfer).

**Why it matters.** vLLM won the open-source inference race because it combined (a) continuous batching from Orca with (b) a KV memory manager that actually made concurrent long-context batching feasible. Every subsequent stack (SGLang, TGI v3, TensorRT-LLM's paged KV, LMDeploy) implements this pattern. For the compute supply chain, PagedAttention raised the effective tokens-per-GPU-per-second ceiling by roughly an order of magnitude — meaning the same dollar of GPU capex serves ~10× the prior inference load.

Sources: Kwon et al. — *Efficient Memory Management for Large Language Model Serving with PagedAttention* (SOSP '23, arXiv 2309.06180); vLLM blog; Red Hat Developer — *How PagedAttention resolves memory waste*.

---

## 5. Speculative Decoding

**Core concept.** Because decode is bandwidth-bound, the GPU spends the vast majority of each step waiting on HBM — the FLOPs are essentially free. Speculative decoding exploits this: a small **draft model** guesses K next tokens cheaply, the full **target model** verifies all K in a single forward pass (which costs ~the same as generating one token), and accepted tokens are kept. If ~70% of drafts are accepted, you get ~3× the tokens per target forward pass for (nearly) free.

**Variants:**
- **Classic (Leviathan/Chen, 2023):** separate tiny draft model (e.g., Llama-7B drafting for Llama-70B). Acceptance rate 60–80% on typical prose; 2–3× real speedup.
- **Medusa:** adds multiple prediction "heads" to the target model that each predict tokens at offsets +1, +2, +3, etc. No separate draft model. ~2× speedup; does not preserve output distribution exactly.
- **EAGLE / EAGLE-2 / EAGLE-3:** uses the target model's own intermediate features as draft signal. EAGLE-3 reports **3.0–6.5× speedup vs vanilla decode**, **1.5–1.6× faster than Medusa**, and (crucially) preserves output distribution exactly for greedy and sampling.
- **Lookahead decoding:** training-free, parallel n-gram proposal + verification branches in the same model. Best for deployment without retraining.
- **Mirror / Variational speculative decoding (2025):** newer variants pushing acceptance length further.

**Specific numbers:**
- NVIDIA TensorRT-LLM: EAGLE-2 on Llama-3.1-8B at batch 4 → **2.3× speedup**. At batch 1 (latency-critical), closer to 3–4×.
- Acceptance rate is task-dependent: code > prose > math (math has higher entropy, lower draft acceptance).
- Speedups **degrade at high batch size** because the target model's verification step is no longer bandwidth-bound — so the "free FLOPs" argument collapses. At batch ≥ 32, speculative decoding often gives < 1.3× and can be net-negative.

**Why it matters.** Speculative decoding is the primary technique for bringing TPOT (time per output token) low enough to hit interactive reasoning-model SLAs. It's also a compute-mix story: it trades *even more* FLOPs for *less* wall-clock. Chips with abundant FLOPs relative to bandwidth (B200 FP4, Groq LPU, Cerebras) benefit disproportionately.

Sources: NVIDIA dev blog — *An Introduction to Speculative Decoding*; EAGLE-1/2/3 papers (arXiv 2401.15077, 2503.01840); Leviathan et al. 2022; SafeAILab EAGLE repo.

---

## 6. Disaggregated Serving (Prefill/Decode Separation)

**Core concept.** Since prefill and decode have opposite bottlenecks, running them on the same GPU creates interference: a big prefill blocks many in-flight decodes, spiking TPOT for other users. Disaggregated serving splits the two phases across physically separate GPU pools, transfers the KV cache over RDMA, and sizes each pool independently. The result: both TTFT and TPOT SLAs met at higher overall goodput (= tokens served that actually hit SLA).

**Key systems:**
- **DistServe (Zhong et al., OSDI '24):** first paper to quantify the phase-interference cost. Reports up to **2× goodput improvement** from disaggregation alone vs a colocated baseline at the same SLAs.
- **Splitwise (Microsoft, ISCA '24):** adds heterogeneous hardware — compute-optimized GPUs (H100) for prefill, memory-bandwidth-optimized GPUs (H200, MI300X) for decode. Also proposes a "mixed pool" for bursts.
- **Mooncake (Moonshot AI, 2024):** the Kimi production serving platform. KVCache-centric architecture that also uses DRAM and SSD for cold KV cache. Transfer Engine open-sourced Nov 2024 and merged into vLLM v1 as a KV Connector (Dec 2024–Dec 2025). Mooncake-backed vLLM reports **mean TTFT up to 25% lower** than TCP-based transports.
- Follow-ups: FlowKV, BanaServe, TraCT (CXL-based rack-scale KV pool).

**Real-world adoption:**
- **DeepSeek** publicly documented (via LMSYS, May 2025) a **96× H100 deployment** (12 nodes × 8 GPUs) with prefill-decode disaggregation + large-scale expert parallelism serving DeepSeek-V3/R1 at **52.3k input tokens/s and 22.3k output tokens/s per node** for 2K-token prompts.
- Together AI, Fireworks, and SGLang-based deployments have rolled out PD-disaggregation in production. Perplexity, Baseten public blogs document its use.

**KV cache transfer mechanics:** RDMA (ibverbs / NIXL) over 400 Gbps+ NICs. A typical 2K-token prefill on Llama-70B produces ~620 MB of KV cache — transferable in ~12 ms on 400 Gbps ConnectX-7, low enough to hide behind the first decode step.

**Why it matters.** Disaggregation is the "unbundling the inference GPU" moment. It formally acknowledges that prefill and decode are different workloads deserving different chips. It creates the demand for (a) high-bandwidth, low-latency networking dedicated to KV transfer, and (b) a coherent story for why inference clusters need different topologies from training clusters.

Sources: Zhong et al. — *DistServe* (arXiv 2401.09670, OSDI '24); Patel et al. — *Splitwise* (ISCA '24); *Mooncake* (arXiv 2407.00079, ACM TOS); LMSYS blog — *Deploying DeepSeek with PD Disaggregation and Large-Scale Expert Parallelism on 96 H100 GPUs* (May 2025); Hao AI Lab — *Disaggregated Inference: 18 Months Later*.

---

## 7. Tensor / Pipeline / Expert Parallelism for Inference

**Core concept.** A single GPU can't hold the weights of a 70B-parameter model at FP16 (140 GB > 80 GB HBM). Even when it can, you want to split work across GPUs for throughput/latency. The three main axes interact with batching and KV-cache layout in non-trivial ways.

**Mechanisms:**
- **Tensor Parallelism (TP, Megatron-style):** shard each matmul's weight matrix across GPUs. Attention: shard by head; MLP: shard by hidden dim. Requires an **AllReduce after each layer** (column-parallel → row-parallel pattern). Needs high-bandwidth intra-node interconnect (NVLink 900 GB/s on H100). TP degrades badly across nodes (InfiniBand 400 Gbps ≈ 50 GB/s is ~18× slower than NVLink), so **TP is usually ≤ 8** (one node).
- **Pipeline Parallelism (PP):** split layers across GPUs. Memory-efficient but introduces a **bubble** (GPUs 2+ idle during first forward). For inference with continuous batching, the bubble is largely hidden by streaming many requests — PP8 on decode can achieve >90% utilization.
- **Expert Parallelism (EP):** for MoE models, each GPU holds a subset of experts. Every token must route to its top-K experts wherever they live → **all-to-all communication** twice per MoE layer (dispatch + combine). Latency-critical; this is why DeepEP (DeepSeek's custom communication library) exists.
- **Data Parallelism (DP):** replicate model, shard requests. Used *within attention* in MLA-heavy models to avoid KV duplication (DeepSeek's DP Attention).

**How they interact with batching:**
- TP multiplies the minimum viable batch size (fewer concurrent request slots per replica).
- PP *requires* large request concurrency to hide the bubble.
- EP routing is batch-dependent: with small batches, experts see uneven load → some GPUs idle, some hotspotted. DeepSeek mitigates via redundant experts and dynamic load balancing.

**Specific numbers:**
- DeepSeek-V3 on 96× H100 EP128-scale: ~52k input tok/s and ~22k output tok/s per 8-GPU node.
- Classic Megatron finding: TP4 on Llama-70B gives ~3.5× the throughput of TP1 (with ~95% scaling efficiency) on NVLink; TP8 across NVLink+InfiniBand can drop to ~5–6×.
- Perplexity multi-node DeepSeek deployment reports ~1.5× lower latency vs single-node by combining DP Attention + EP.

**Why it matters.** MoE inference is the parallelism-complexity frontier. DeepSeek-V3, Qwen3-MoE, GPT-5-class models all push into 256+ experts where EP across 32–128 GPUs is standard. This is what creates demand for NVL72-style ultra-wide NVLink domains — the all-to-all traffic of expert routing eats interconnect bandwidth that no prior workload needed at this scale.

Sources: vLLM Expert Parallel docs; BentoML LLM Inference Handbook; LMSYS — *Deploying DeepSeek* (May 2025); AMD ROCm — *vLLM MoE Playbook*; DeepEP repo.

---

## 8. Quantization for Inference

**Core concept.** Decode is bandwidth-bound, so shrinking the bits per weight gives a proportional speedup — INT4 weights are ~4× faster to stream than FP16. Modern inference quantization preserves >99% of quality on most benchmarks when done carefully.

**Weight-only quantization:**
- **GPTQ** (Frantar et al., 2022): layer-wise second-order error minimization. INT4 with <1% MMLU drop on 70B+ models.
- **AWQ** (Lin et al., 2023): activation-aware; protects "salient" weight channels tied to large activations. Slightly better than GPTQ at matched bits on small models, comparable on large.
- **SmoothQuant** (Xiao et al., 2022): migrates activation outliers into weights. Enables W8A8 (INT8 weights + INT8 activations). Breaks down on very large models (Llama-3.1-405B showed significant accuracy drops).

**Native low-precision formats:**
- **FP8** (Hopper H100 and Blackwell): E4M3 / E5M2 variants, supported in hardware tensor cores. Training + inference both feasible. Becoming the new default for frontier model serving (DeepSeek-V3 trained natively in FP8).
- **FP4 / NVFP4** (Blackwell B200/B300 only): 4-bit float with microscaling. B200 delivers **~9 PFLOPS dense FP4** (2× FP8). NVFP4 preserves accuracy within <1% on key evals.
- **MR-GPTQ** (Micro-Rotated GPTQ, 2025 ICLR '26 paper): variant tailored to FP4 structure. Up to **3.6× layer-wise and 2.2× end-to-end speedup vs FP16 on B200**.

**Realistic quality numbers:**
- DeepSeek-R1 from FP8 → FP4: MMLU drops **only 0.1%** (90.8% → 90.7%).
- Llama-3.1-70B Q4 (AWQ): typical MMLU drop ~0.3–0.6 points vs FP16.
- Kaitchup and NVIDIA blog evaluations consistently find weight-only INT4/FP4 is "free" for most user-visible tasks; activation quantization is where sensitivity appears.

**Why it matters.** Quantization is the second multiplier (after continuous batching + paging) on GPU dollar efficiency. FP4 on Blackwell raises per-GPU token throughput ~3×+ over H100 FP8 on the same model. This is why NVIDIA markets Blackwell as an *inference* chip: the training TFLOPS gain is modest; the inference gain compounds with the format change. It's also why "one B200 replaces 3–4 H100s" is the hand-wavy but directionally correct claim.

Sources: NVIDIA blog — *Introducing NVFP4 for Efficient and Accurate Low-Precision Inference*; Spheron blog — *FP4 Quantization on Blackwell*; GPTQ (arXiv 2210.17323); AWQ (arXiv 2306.00978); SmoothQuant (arXiv 2211.10438); *Bridging the Gap for Microscaling FP4* (arXiv 2509.23202).

---

## 9. Speculative Architectures and Alternatives

**Core concept.** Transformers' decode cost scales with sequence length because every new token must attend to all past tokens (read the full KV cache). Alternative architectures — state-space models, linear attention, hybrids — promise O(1) memory per token and linear-time decode. So far they haven't displaced transformers for frontier models, but they're increasingly used where long context or device inference matters.

**Key architectures:**
- **Mamba / S4 / S6 (selective SSMs):** recurrent-style hidden state of fixed size. Each token updates the state in O(d²), no KV cache. Mamba-2 matches transformers on perplexity at <7B scale, ~5× throughput at long sequences.
- **Jamba (AI21, 2024):** interleaves Mamba and transformer blocks + MoE. **Jamba-1.5 Large: 94B active params, 256K context with only ~9 GB KV cache** vs tens of GB for pure-transformer equivalents. Deployable on 8× 80 GB GPUs.
- **Linear attention variants** (RWKV, RetNet, Gated Linear Attention): attention reformulated as a recurrent operation. Mixed empirical results; strong on efficiency, less strong on recall / needle-in-haystack.
- **Hybrid models in 2025:** IBM Granite 4, Tencent Hunyuan-TurboS, various hybrid-SSM variants. PyTorch/SGLang now ship hybrid-friendly KV management (MambaRadixCache).

**Specific numbers:**
- Jamba-1.5 Large KV footprint at 256K: **~9 GB** vs ~80 GB+ for a naive transformer at matching layer/head count.
- Mamba-2 throughput at 64K sequence length: **~5× a transformer baseline** (original paper).
- Quality gap vs transformer: closed on most closed-book tasks; still a gap on precise-retrieval / long-context recall.

**Why they haven't replaced transformers:** (1) Frontier pretraining investment is locked into transformer tooling. (2) In-context learning and long-range retrieval are empirically weaker in pure SSMs. (3) Transformer optimizations (FlashAttention, paged KV, MLA, FP4) keep closing the efficiency gap. Hybrids are the pragmatic compromise and appear to be winning.

**Why it matters.** If hybrids or SSMs dominated, KV-cache HBM pressure collapses — and with it the justification for 8 TB/s HBM3e, disaggregated KV-over-RDMA, and the entire KV-centric serving stack. Track record so far says transformer + KV-compression wins on quality; SSM-style wins on cost-per-long-context-token. The compute supply chain thesis shifts modestly if hybrids generalize.

Sources: Mamba (arXiv 2312.00752); Mamba-2 (arXiv 2405.21060); *Jamba* (arXiv 2403.19887); AI21 Jamba-1.5 technical report; PyTorch blog — *Hybrid Models Meet SGLang*.

---

## 10. Serving Frameworks Landscape (2025–2026)

**Open source, head-to-head.**
- **vLLM** (UC Berkeley, then an independent project). Reference implementation of PagedAttention + continuous batching. Widest model coverage, fastest time-to-support for new models. Default choice for most production deployments.
- **SGLang** (LMSYS). Best-in-class prefix caching via **RadixAttention** (radix-tree of cached KV keyed by token prefix). Dominant for agentic / multi-turn / shared-prompt workloads. Reported **~29% higher throughput than vLLM on H100 for Llama-8B (16.2k vs 12.5k tok/s)**. Day-one DeepSeek-V3/R1 support.
- **NVIDIA TensorRT-LLM.** Compiled (AOT) engine; best per-GPU throughput and latency when your model config is stable. Typically **15–30% higher throughput than vLLM on H100** once compiled. Downside: long compilation (~28 min), less model flexibility.
- **Hugging Face TGI.** Production-hardened, Rust-based; less raw performance but excellent operational story.
- **LMDeploy** (Shanghai AI Lab). Strong on Chinese-origin model coverage.
- **DeepSpeed-Inference.** Microsoft; historically strong on large-model parallelism, increasingly overlapped with vLLM features.

**Orchestration layer:**
- **NVIDIA Dynamo** (2025): an orchestration/multi-engine layer above TensorRT-LLM, vLLM, SGLang for multi-node disaggregated inference. Ships with a benchmarking tool that fairly compares engines and hardware. Positioned as the "reference production stack" for B200/GB200 clusters.

**Closed-source (what's publicly known):**
- **OpenAI's stack:** believed to be a heavily customized Triton/CUDA serving layer with proprietary speculative decoding, KV compression, and routing. Automatic prompt caching enabled for 1024+ token prefixes, cache hits in 128-token increments. Cache pricing ~50% of full input cost.
- **Anthropic's stack:** custom inference infrastructure on a mix of H100/H200 and AWS Trainium2 / TPU v5p. Claude's **prompt caching** is explicit (user marks cache_control blocks) with ~10× cheaper cached reads; as of Feb 2026 system instructions are cached automatically. Cache TTL options 5 min / 1 hour.
- **Google:** Pathways + XLA serving on TPU; details sparse but known to use aggressive KV compression and Pathways multi-model colocation.

**Specific benchmark numbers:**
- Clarifai/Northflank H100 benchmarks: TensorRT-LLM > SGLang > vLLM at high concurrency (gap ~15–30%), SGLang wins on shared-prefix workloads by 2–5× over non-radix engines.
- vLLM at 100 concurrent reqs: **~4,741 tok/s** on Llama-3 8B / H100.

**Why it matters.** The framework choice is a 20–40% throughput swing at the same GPU dollar — comparable in magnitude to a generation of hardware. The closed-source stacks are believed to extract another 20–40% on top via proprietary spec decode + caching. For a token-selling business, framework maturity is a first-order cost driver.

Sources: Spheron — *vLLM vs TensorRT-LLM vs SGLang H100 Benchmarks*; Northflank; LMSYS blog; NVIDIA Dynamo docs; Anthropic prompt caching docs; OpenAI pricing docs.

---

## 11. Economics of Inference Serving

**Core math.** Cost per million tokens = (GPU $/hr × N_GPUs × hours) / (tokens served). The denominator is where all the engineering goes.

**The iron triangle:** TTFT ↓ ↔ TPOT ↓ ↔ throughput (tokens/s/GPU) ↑ are in tension. Batching increases throughput and decreases $/token but increases both TTFT (queueing) and TPOT (decode contention). The **goodput** metric — tokens served within SLA — is the resolution.

**SLA metrics (2025 industry defaults):**
- **TTFT (Time To First Token):** target 200–500 ms for chat; 1–2 s acceptable for async/batch.
- **TPOT (Time Per Output Token):** target 10–30 ms for interactive chat (≈ 33–100 tok/s perceived), 5–10 ms for "reading-speed-plus" UX.
- **E2E:** typically 2–5 s for short responses, bounded by output length × TPOT.
- **P99** matters more than mean for SaaS SLAs.

**Cost numbers (late 2025):**
- H100 SXM cloud on-demand: **~$2–3/GPU-hr** (down from $8+ in 2023). 1-year reserved ~$1.99/hr.
- B200: **~$4.5–6/GPU-hr** on-demand; p6-b200 AWS spot reportedly hit ~$14/hr in constrained periods.
- B200 vs H100 power efficiency: **2.8M tok/s per MW vs 900k tok/s per MW** — ~3× better (SemiAnalysis).
- NVIDIA claim (InferenceMAX, Oct 2025): Blackwell lowers cost per million tokens **~15× vs Hopper** on gpt-oss-class workloads. At 60k tok/s per B200 on the latest TensorRT-LLM stack, blended cost approaches **sub-$0.10 per million output tokens** at scale.

**Market pricing (Llama-3.1 70B, per million tokens, late 2025):**
- Groq: $0.27 (leader on raw price; SRAM economics)
- Together / Fireworks / DeepInfra: $0.80–0.90
- Frontier closed (for comparison, GPT-4o-mini, Claude 3.5 Haiku): $0.15–1.25 depending on input/output mix

**Gross margins (inference-only businesses):**
- **Fireworks AI:** ~50% gross margin; $315M ARR Feb 2026 (+416% YoY).
- **Together AI:** ~45% gross margin; $300M ARR Sept 2025, up from $130M Dec 2024.
- These are well below the 70%+ typical of SaaS because GPU depreciation/rental dominates COGS. The bet is that vertical integration (owned GPU fleets, custom kernels, proprietary caching) widens margin over time.

**Why it matters.** The token-selling business is a commodity margin business *today*. Differentiation comes from either (a) serving frontier closed models (OpenAI, Anthropic) where pricing power exists, (b) proprietary hardware (Groq, Cerebras), or (c) systems-level optimization that compounds (SGLang radix cache, TensorRT-LLM spec decode). The economics argue that inference capex will continue to compound — not because any single provider is getting rich per token, but because the *volume* is growing faster than the per-token price is falling.

Sources: SemiAnalysis — *InferenceMAX*, *Blackwell Perf/TCO*, *The Great GPU Shortage*; Sacra — Together/Fireworks revenue; Tomasz Tunguz — *Gross Profit per Token*; NVIDIA Blackwell InferenceMAX blog.

---

## 12. Inference-Specific Hardware

**Core concept.** Training demands maximum FLOPs and HBM (for gradients, optimizer states). Inference demands *bandwidth* (for decode), *FLOPs density at low precision* (for prefill and speculative verify), and *fast SRAM / cache* (for long sequences). This has spawned a zoo of inference-specialized silicon where GPUs are no longer the default answer for every workload.

**Players:**
- **Groq LPU (v1/v2, "Groq 3" announced 2025):** SRAM-only, no HBM. 230 MB on-chip SRAM at ~80 TB/s bandwidth per chip. Deterministic execution, no batching required. **Llama-2 70B at ~300 tok/s single-user** — roughly 10× H100. The tradeoff: no HBM means the model is sharded across many chips (racks of 500+ LPUs for a 70B model), making capex very high relative to throughput but making *latency* exceptional.
- **Cerebras WSE-3 / CS-3:** wafer-scale. **4 trillion transistors on 46,225 mm²**, 900,000 cores, **44 GB on-chip SRAM at 21 PB/s** bandwidth. The whole model fits on-die for up to ~24B parameters; larger models span multiple wafers. OpenAI signed a **$10B+ multi-year deal** (Jan 2026) for 750 MW of Cerebras compute through 2028.
- **AWS Trainium2 / Trainium3:** Trainium3 ~2.52 PFLOPS FP8/chip, 144 GB HBM3e. Used by Anthropic for Claude serving (Project Rainier cluster). Roughly 30–40% cheaper per token than H100 when software/stack aligns.
- **AWS Inferentia2/3:** inference-only; strong economics for smaller open models.
- **Google TPU v5p / v6 (Trillium):** inference-tuned SKUs with high HBM / FLOPS ratios; serves Gemini internally.
- **NVIDIA Blackwell B200 / B300 / GB200 NVL72:** still the dominant scale-out answer. NVL72 gives a 72-GPU NVLink domain with 130 TB/s aggregate — critical for MoE all-to-all traffic.
- **NVIDIA Dynamo + Rubin (2026+):** next-gen purpose-built inference rack.

**Why SRAM-only is interesting.** HBM is the ~$10k-per-chip cost line item on a GPU. Eliminating HBM (Groq, Cerebras) trades capex scalability for bandwidth (SRAM is ~10–100× faster than HBM). For latency-critical reasoning workloads (see §13) where TPOT dominates value, SRAM architectures can win on quality-adjusted cost even at higher $/chip.

**Why inference demand ≠ training demand in chip mix:**
- Training wants: HBM capacity (gradients), NVLink (tensor parallelism), FP8 FLOPS.
- Inference wants: HBM bandwidth (decode), FP4 FLOPS (prefill + verify), SRAM for attention, and for the reasoning workload, sheer decode speed (which favors exotic architectures).
- Result: a growing share of 2025–2026 chip revenue is going to inference-tuned SKUs (H200 over H100, B200 over B100, TPU v5e/v6, custom ASICs). NVIDIA explicitly positioned Blackwell as "the inference chip."

Sources: SemiAnalysis — *Groq Inference Tokenomics*; Cerebras WSE-3 datasheet; SDxCentral — *Cerebras OpenAI deal*; IEEE Spectrum — *Nvidia Groq 3 LPU*; Introl — *AI Accelerators Beyond GPUs*.

---

## 13. The Reasoning-Model Shift

**Core concept.** o1 (Sept 2024), o3 (Dec 2024), DeepSeek-R1 (Jan 2025), Claude 3.7/4 extended thinking, Gemini 2.0 Thinking — these models generate long internal chains of thought before answering. A single user-facing response can consume **10,000–100,000+ decode tokens** of hidden reasoning. This fundamentally changes inference economics: the unit of cost shifts from *tokens* to *tasks*, and the bottleneck shifts hard toward decode throughput per GPU.

**Scaling laws:**
- Test-time compute (reasoning tokens) follows approximately a log-linear accuracy curve on AIME, MATH, ARC-AGI, Codeforces. More thinking → more accurate, with diminishing returns.
- o3 achieved **ARC-AGI-1: 87.5%** (tuned) / 75.7% (low-compute mode) — the first model above human baseline, by burning ~$20 of compute per task on hard problems (OpenAI-reported).
- DeepSeek-R1 matched o1 on most benchmarks at ~3–5% of o1's API price. On AIME 2024: **R1 79.8% vs o3 83.3%** — at ~1/18 the price.
- Microsoft / Kumar et al. (2025) analyses show that beyond a per-problem compute budget, additional tokens *can hurt* (the model second-guesses correct answers).

**Per-task cost (late 2025):**
- Low complexity (simple chat): ~$0.10 / M tokens (Gemini 3 Flash, DeepSeek-R1 distilled)
- Medium: ~$1.25–2.00 / M tokens (o4-mini, Gemini 3 Pro)
- High complexity reasoning: **~$10+ / M tokens** (OpenAI o3, Claude Opus extended thinking). At 50k reasoning tokens per hard problem, that's **~$0.50 per task** — **10×–1000×** a chat-style query.

**Infrastructure implications:**
- Analyst consensus (multiple SemiAnalysis pieces, NVIDIA investor days): **inference compute will reach ~75% of AI compute by 2030**, driven almost entirely by reasoning and agents. Some project inference demand growing ~100× over training demand by 2026.
- Reasoning is **decode-dominant by token volume** — a 50k-token CoT is 50k decode steps. This puts maximum pressure on HBM bandwidth and favors FP4/FP8, speculative decoding, and EP-scaled MoE.

**Why it matters.** This is the single biggest shift in the compute supply chain thesis. Pre-reasoning (2022–2024), inference was a modest tail of training. Post-reasoning, inference is the bulk of the demand curve, and reasoning tasks consume ~10–1000× the tokens of chat queries. Every B200 shipped in 2025–2026 is implicitly being sized against a world where half or more of its lifetime FLOPs will be consumed by chains of thought, not user-visible outputs.

Sources: OpenAI o1/o3 system cards; DeepSeek-R1 paper (arXiv 2501.12948); Microsoft Research — *Inference-Time Scaling for Complex Tasks* (March 2025); Meta-Intelligence — *DeepSeek R1 vs o3 vs Gemini 3 benchmarks*; Introl — *Inference-Time Scaling*.

---

## 14. Agentic Inference Patterns

**Core concept.** An agent is a sequence of model calls with tool use, memory, and iteration. From the serving stack's POV, an agent is N separate requests that share a mostly-static context (system prompt + tool definitions + conversation history) plus a small dynamic suffix. This flips the optimization target: agents don't need more tokens-per-request, they need aggressive **prefix caching** because 70–95% of every agent turn is the same bytes as the previous turn.

**Mechanisms:**
- **Automatic prefix caching (vLLM, TensorRT-LLM):** detect shared prefixes across requests, reuse KV blocks. Typically captures the "system prompt" layer.
- **RadixAttention (SGLang):** full radix-tree of cached KV. Multiple branching conversations from a shared prefix all share physical KV until divergence. Reported **75–95% cache hit rates** on agent workloads.
- **Anthropic prompt caching:** explicit `cache_control` blocks in the API. **~10× cheaper for cached reads**, 25% premium on initial cache write. TTLs: 5 min (default) or 1 hour. As of Feb 2026, system-instruction caching is automatic. Hit rates reported near 100% when properly configured.
- **OpenAI automatic caching:** enabled for prompts ≥1024 tokens; hits in 128-token increments. Cached input ~50% of full input price; measured hit rates ~50% on naive retry workloads.
- **AWS Bedrock prompt caching:** cache point markers, similar 5-min TTL.

**Why cost-per-agent ≠ cost-per-request-scaled.** A 10-turn agent with a 10k-token static prefix:
- Without caching: 10 × 10k = 100k input tokens billed + decode.
- With caching: 10k (first turn) + 9 × (10k × 0.1) = **19k equivalent input tokens** — an 80% reduction on input cost alone. For agent-heavy products, prompt caching is typically the single largest lever on inference bill.

**Sub-agents and context engineering:** splitting a long-running agent into sub-agents with compact handoffs means each sub-agent ingests only its immediate context, not the full conversation. This *decreases* prompt caching leverage per sub-agent but *decreases* total tokens more — a net win in most documented cases (Anthropic engineering blog on multi-agent systems, Claude Code architecture).

**Empirical findings:**
- Arxiv *Don't Break the Cache* (2601.06007, late 2025) evaluates cache stability across long-horizon agentic tasks; key finding is that minor variations (timestamps, tool output ordering) silently break caching and inflate costs 2–5× in naive agent implementations.

**Why it matters.** Agents increase **request volume** (many small calls) without necessarily increasing tokens-per-request. This shifts the serving bottleneck from raw throughput to (a) scheduler efficiency under high-concurrency and (b) prefix-cache hit rate. It's the reason SGLang is winning agentic workloads and why Anthropic spent engineering effort on automatic caching. On the supply chain side, agentic inference is "sticky" — once a user's agent has a warm 50k-token context cached in your stack, switching providers means paying to re-prefill. This creates modest lock-in that closed-model providers are actively exploiting.

Sources: Anthropic prompt caching docs; SGLang / LMSYS — *Fast and Expressive LLM Inference with RadixAttention*; OpenRouter docs; AWS Bedrock prompt caching docs; arXiv 2601.06007 — *Don't Break the Cache*; KVFlow (arXiv 2507.07400).

---

## Cross-Cutting Observations for the Blog Post

1. **Every optimization is a response to the prefill/decode asymmetry.** Once you internalize that one phase is compute-bound and the other is bandwidth-bound, the rest (PagedAttention, disaggregation, spec decoding, FP4, hybrid architectures) is a logical cascade.

2. **The 10× / decade / layer pattern.** Each serving layer has roughly delivered a 10× improvement: continuous batching (~10× throughput vs static), PagedAttention (~2–4× effective capacity), quantization (~2–4× throughput), speculative decoding (~2–3× on decode), disaggregation (~2× goodput), FP4 + Blackwell (~3–4× vs Hopper FP16). Compounded, that's **~1000× "tokens per dollar" improvement** from 2022 to 2026 — most of which has been absorbed by the reasoning-model shift's token explosion.

3. **Hardware is bifurcating.** Training silicon (HBM capacity, NVLink density, FP8 FLOPs) and inference silicon (HBM bandwidth, SRAM, FP4 FLOPs, specialized ASICs) are pulling apart. "The chip mix" is no longer one question.

4. **KV cache is the unit of inference memory, not parameters.** For any serious long-context or multi-user workload, KV dominates. MLA-class compression is a 10–14× capex multiplier; mainstream adoption (beyond DeepSeek) is the open question of 2026.

5. **Reasoning is the demand-side accelerant.** The token count per "useful answer" went up 10–100×. Even with 1000× cost reductions in serving, aggregate inference compute demand is still growing — which is the actual basis for the bull case on 2025–2030 compute capex.

---

## Key Sources (high-signal)

- SemiAnalysis — *InferenceMAX*, *Groq Inference Tokenomics*, *Blackwell Perf/TCO Analysis*, *The Great GPU Shortage*
- Kwon et al. — *Efficient Memory Management for LLM Serving with PagedAttention* (SOSP '23, arXiv 2309.06180)
- Yu et al. — *Orca: A Distributed Serving System for Transformer-Based Generative Models* (OSDI '22)
- Zhong et al. — *DistServe* (OSDI '24, arXiv 2401.09670)
- Patel et al. — *Splitwise* (ISCA '24)
- Qin et al. — *Mooncake: A KVCache-centric Disaggregated Architecture for LLM Serving* (arXiv 2407.00079)
- Li et al. — *EAGLE-3* (arXiv 2503.01840, NeurIPS '25)
- DeepSeek-V3 technical report (arXiv 2412.19437); DeepSeek-R1 (arXiv 2501.12948)
- LMSYS — *Deploying DeepSeek with PD Disaggregation and Large-Scale Expert Parallelism on 96 H100 GPUs* (May 2025)
- Hao AI Lab (UCSD) — *Disaggregated Inference: 18 Months Later*; *Throughput is Not All You Need*
- Anyscale — *Achieve 23x LLM Inference Throughput*
- NVIDIA — *Introducing NVFP4*; *Blackwell InferenceMAX* blog; TensorRT-LLM docs; Dynamo docs
- Jamba (arXiv 2403.19887); Mamba-2 (arXiv 2405.21060)
- Anthropic prompt caching docs; OpenAI automatic caching docs
- Microsoft Research — *Inference-Time Scaling for Complex Tasks* (March 2025)

# Robotics & Voice Inference — Source Extractions

**Created:** 2026-04-26
**Trigger:** User read the Sony AI ACE table tennis paper (Nature, April 2026) and Tesla Optimus material; asked whether embodied AI and voice assistants will drive the same kind of LLM datacenter inference demand that powers the existing compute-thesis (HBM/GPU/foundry plays), or whether their inference is carved off into edge silicon in ways that change the demand picture.

**Method:** Four parallel research agents (April 2026) — VLA/ACE, Tesla Optimus, voice assistants, edge-vs-cloud economics — synthesized into raw extractions here. Perspective essay in `perspectives/compute-trades/embodied-inference-thesis.md`.

**Provenance tiers** (same convention as compute-supply-chain branch):
- **[P]** Primary — paper, model card, datasheet, vendor spec, official disclosure
- **[A]** Analyst — SemiAnalysis / TrendForce / Counterpoint / Goldman tracker
- **[S]** Speaker / journalist claim — podcast, interview, news article without independent corroboration
- **[D]** Derived — my own calculation built on the above

---

## 1. ACE — Sony AI table tennis robot (Nature, April 2026)

**Critical correction:** ACE is **Sony AI**, not Google DeepMind. Published in *Nature*, "Outplaying elite table tennis players with an autonomous robot," April 2026.

### Architecture [P]
- **Deep reinforcement learning policy** — *not* a VLA, *not* LLM-class. Trained model-free in physics-accurate simulator, sim-to-real transfer.
- **Hierarchical**: high-level skill selector (chooses shot type per ball) + low-level RL motor policy.
- **Inputs**: 9 frame cameras + 3 event-based vision systems tracking ball at 200 Hz with millimeter precision.
- **No transformer / no LLM decode step.** Policy network described as MLP/CNN class. Parameter count not publicly disclosed.

### Inference loop [P]
- **Policy queried every 32 ms (~31 Hz).** Outputs feed a **1 kHz trajectory optimizer** with safety fallbacks.
- Inference runs **onboard / edge** — sub-frame latency budget on a 200 Hz vision pipeline makes cloud round-trips infeasible.
- Custom 8-DOF robot arm. Specific compute chip not disclosed in published materials.

### Training [P]
- ~3,000 hours of self-play in simulation before any real-world play. GPU-hours not disclosed.

### Token / compute footprint [D]
- **Effectively zero LLM-style tokens.** Closer to AlphaGo policy networks than GPT decode.
- **NOT a demand vector for HBM / datacenter inference.**
- Training compute is small relative to LLM frontier runs.

### Sources
- https://www.nature.com/articles/s41586-026-10338-5
- https://ace.ai.sony/
- https://ai.sony/blog/inside-project-ace-discover-the-robot-athlete-that-competes-with-professional-table-tennis-players
- https://fortune.com/2026/04/22/meet-ace-the-paddle-wielding-robot-who-just-beat-humans-at-ping-pong-in-ai-breakthrough/
- https://www.implicator.ai/sonys-ace-robot-beat-elite-table-tennis-players-the-harder-match-starts-now/

---

## 2. VLA Model Landscape — Per-Model Specs (April 2026)

### RT-2 (Google DeepMind, 2023) [P]
- **5B and 55B parameter variants** (PaLI-X backbone). Largest VLA actually deployed for real-time control.
- **Inference: cloud, multi-TPU pods** (TPU v4) with quantization, KV-caching, model parallelism.
- **Control freq: 1–3 Hz at 55B; ~5 Hz at 5B.**
- Multi-robot serving: cloud service batches requests across robots; JPEG2000 image upload.
- **The only major published VLA that explicitly used cloud inference** for control. Research artifact, never a product.
- Sources: https://robotics-transformer2.github.io/ , https://blog.google/innovation-and-ai/products/google-deepmind-rt2-robotics-vla-model/

### OpenVLA (Stanford / TRI, 2024) [P]
- **7B params** (Llama 2 backbone + visual encoders).
- **Training: 64× A100 × 15 days = ~23,040 A100-GPU-hours.**
- **Vanilla inference: ~5 Hz** on RTX 4090 / A100 — bottlenecked by 7-token autoregressive action decode.
- **OpenVLA-OFT variant: ~71–130 Hz** via parallel decoding (predicts all 7 dims simultaneously) and continuous action representations — 26× speedup, raises LIBERO from 76.5% → 97.1%.
- Quantization: 4-bit helps (memory-bound); 8-bit *slows* due to dequant overhead.
- Designed to run on a **single consumer/server GPU**, including onboard.
- Sources: https://arxiv.org/html/2406.09246v3 , https://github.com/openvla/openvla , https://openvla-oft.github.io/

### π0 / π0-FAST (Physical Intelligence, 2024–2025) [P]
- **~3.3B params total**: PaliGemma 3B VLM + ~300M action expert.
- **Architecture: flow matching** (not autoregressive token decode, not diffusion). 1 forward pass through PaliGemma (cached) + 10 flow-matching steps in action expert.
- **Control: 50 Hz** action chunks, smooth trajectories.
- Pretrained on 10,000+ hours / ~903M timesteps from 7 robot configs + 68 tasks + OXE/DROID.
- Open-sourced (openpi). **Physical Intelligence named as evaluating Jetson Thor** for production.
- Sources: https://www.pi.website/blog/pi0 , https://arxiv.org/html/2410.24164v1 , https://github.com/Physical-Intelligence/openpi

### Helix (Figure AI, Feb 2025; Helix 02 in 2026) [P]
- **Explicit dual-system VLA, fully onboard.**
- **System 2: internet-pretrained VLM**, runs onboard at **7–9 Hz**. Param count not officially disclosed (community estimate ~7B, unconfirmed).
- **System 1: fast visuomotor policy, 200 Hz, 35-DoF whole-upper-body action space** (~80M params per community estimates).
- Figure's explicit claim: **"first VLA that runs entirely onboard embedded low-power-consumption GPUs"** — no cloud inference in the loop.
- Specific Jetson SKU not disclosed; Figure named as Jetson Thor early adopter.
- Sources: https://www.figure.ai/news/helix , https://www.figure.ai/news/helix-02 , https://www.figure.ai/news/helix-logistics

### Gemini Robotics + Gemini Robotics-ER (Google DeepMind, 2025–2026) [P]
- **Two-product split:**
  1. **Gemini Robotics On-Device** (June 2025): VLA optimized to run **locally on the robot**. ~60% task success. Adapts in 50–100 demos.
  2. **Gemini Robotics (cloud)**: ~80% task success. Requires connectivity.
- **Gemini Robotics-ER 1.5 / 1.6** (Embodied Reasoning, 2025–2026): explicit **cloud reasoning model with flexible thinking budget** — latency-vs-accuracy slider, served via Gemini API.
- **The closest thing to "cloud LLM doing high-level robot planning at scale" being commercialized.**
- Tech report: arXiv 2510.03342 (Oct 2025).
- Sources: https://deepmind.google/models/gemini-robotics/ , https://deepmind.google/blog/gemini-robotics-er-1-6/ , https://arxiv.org/abs/2510.03342

### NVIDIA GR00T N1 / N1.5 / N1.7 (2025–2026) [P]
- **N1: 2.2B total params** (1.34B in VLM). **N1.5/N1.6/N1.7: 3B**. Open weights on HuggingFace.
- **Dual-system: S2 VLM at 10 Hz on L40 GPU; S1 32-layer DiT (flow-matching action transformer) at 120 Hz.**
- N1.7 uses Cosmos-Reason2-2B as S2 backbone with explicit reasoning capability.
- **Pretraining: ~50,000 H100-hours for the 2B model**; up to 1,024 GPUs in single run.
- Reference target: **Jetson AGX Thor** (Blackwell, 128 GB, 2070 FP4 TFLOPS, 40–130 W).
- Sources: https://arxiv.org/abs/2503.14734 , https://huggingface.co/nvidia/GR00T-N1-2B , https://developer.nvidia.com/isaac/gr00t

### Other VLAs of note [P]
- **RT-1** (2022): 35M-class transformer, ~3 Hz, EfficientNet+Transformer.
- **Octo** (2024): transformer-based diffusion policy, pretrained on 800K OXE episodes. Sub-1B params.
- **RDT-1B** (Tsinghua, 2024): **1.2B params**, 28 layers, pretrained on 46 datasets / 1M+ episodes. ~25 Hz default.
- **ALOHA ACT** (Stanford): small action-chunking transformer, 50 Hz, single workstation GPU.
- **FLOWER** (CoRL 2025): 950M-param VLA pretrained in just **200 H100-GPU-hours**. Illustrative of how cheap robotics pretraining is vs. LLM frontier.

---

## 3. Tesla Optimus — Architecture & Compute (April 2026)

### Compute brain: AI5 (custom Tesla SoC) [P/S mix]
- **AI5 taped out April 15, 2026** [P]. Musk: AI5 will go to **Optimus and Tesla data centers first**, not cars.
- **AI5 spec (Musk + analyst aggregation):** ~2,000–2,500 TOPS, 8× AI4 compute, 9× memory, 5× bandwidth. Single AI5 ≈ NVIDIA H100 for Tesla workloads; dual-AI5 ≈ Blackwell-class. Power "closer to 250 W." [S — Musk PRIMARY claim, not third-party benchmarked]
- **Manufactured by TSMC and Samsung** — Tesla split-foundry strategy.
- **Memory: up to 192 GB LPDDR5X** — Samsung supplying LPDDR5X, SK Hynix supplying additional capacity. **NOT HBM** [A — TrendForce].
- **Optimus inferencing module: ~25 PFLOPs disclosed.** [P]
- Production Gen 3 currently still ships on **AI4-derived hardware** until AI5 ramps.
- Sources: https://eletric-vehicles.com/tesla/tesla-tapes-out-ai5-chip-for-next-generation-self-driving-and-robotics/ , https://www.notateslaapp.com/news/3979/musk-tesla-ai5-has-5x-the-compute-power-of-2-ai4-chips , https://www.trendforce.com/news/2026/04/16/news-tesla-ai5-reportedly-uses-sk-hynix-memory-samsung-lpddr5x-samsung-sf2t-process-applied-ahead-of-ai6/

### Sensors / mechanics [P]
- **8 Autopilot-grade cameras**, no LiDAR, stereo depth — same camera stack as FSD.
- DOF: Gen 2 = 50 (28 body + 11/hand). Gen 3 = 72+ (28 body + 22/hand × 2), 25 actuators per forearm/hand, tendon-driven.
- **Battery: 2.3 kWh, 52V Li-ion. Power: 100W idle / 500W walking**, higher under load.
- **The power envelope is the hard constraint that forces edge inference.**

### AI architecture [P/S]
- **End-to-end VLA neural network**, same family as FSD v12+ (camera frames → motor torques).
- VP of AI / Optimus lead **Ashok Elluswamy**: unified "neural world simulator" architecture that "seamlessly transfers" between FSD and Optimus.
- **No Optimus parameter count officially disclosed.** Closest proxy: Musk teased a **10× parameter upgrade** for FSD v15, moving from ~1B to ~10B. Architectures shared, so this is the best public proxy for Optimus model scale.
- For comparison, Figure Helix (~7B + 80M dual-system) is the closest published competitor architecture.

### Generations / timeline [P]
- Gen 1 (2022) → Gen 2 (Dec 2023) → Gen 3 hand upgrade (late 2025).
- **Mass production officially commenced Jan 21, 2026 at Fremont** [P]. Electrek reports V3 *full reveal* slipped again Q1 2026.
- "Gen 3" practically = Gen 2 body + new 22-DOF tendon-driven hands.

### Training methodology [S]
- **Pivoted from teleoperation to "video-first" June 2025**: workers wear helmet+backpack rigs with 5 cameras recording task demos.
- Heavy use of simulation ("neural physics engines" / video-gen world models) plus imitation learning.
- Jim Fan (NVIDIA) characterizes Optimus hand work as primarily behavior cloning from teleoperated demos.

### Cloud vs onboard inference (the investment-critical question) [P/S]
- **Tesla philosophy: edge-first, cloud-light.** Musk explicitly framed AI5's Optimus role as enabling "useful work even if it loses WiFi or cellular connection."
- AI5 marketed for "real-time edge inference … without relying on cloud connectivity."
- This mirrors FSD philosophy — Tesla cars do **all** driving inference onboard. Optimus follows the same template.
- **Per-Optimus real-time inference: 0 datacenter HBM bytes, 0 NVIDIA dollars.**

### "Digital Optimus" Grok carve-out (March 11, 2026) [P]
- Joint Tesla–xAI **"Digital Optimus"** announced 2026-03-11.
- **Architecture: Grok = System 2 (cloud LLM, conscious reasoning)** for voice/language/high-level planning; **Optimus FSD-derived networks = System 1 (onboard, ~50ms control loop).**
- Grok's role is **language-and-reasoning, not motor control.** Bandwidth/latency profile is voice-assistant-class, not real-time control class.
- Targeted rollout ~September 2026 across Optimus and AI4 vehicle fleets.
- **This is the only meaningful HBM-datacenter exposure on the Optimus inference side, and it is bandwidth-light by design.**
- Sources: https://www.notateslaapp.com/news/3777/tesla-announces-joint-digital-optimus-project-with-xai , https://www.teslarati.com/tesla-xai-digital-optimus-explained/

### Training compute — the real HBM/GPU demand vector [P]
- **Cortex (1.0):** ~50,000 H100s + 16,000 H200s ≈ 67K H100-equivalents. Live since Q4 2024 at Giga Texas. Dual-purpose FSD + Optimus.
- **Cortex 2.0:** First **250 MW phase activates April 2026**, ramping to **500 MW by mid-2026.** Hyperscaler-tier (smaller than xAI Colossus 2).
- **Dojo dead.** Shut down August 2025; Musk called it "an evolutionary dead end." D2 chip shelved. **Tesla pivoted to NVIDIA + AMD + Samsung.** "Dojo3" announced Jan 2026 for "space-based AI compute" (sci-fi framing) — no production roadmap.
- **Optimus training scale (Musk on Q4 2024 earnings):** *"the training needs for Optimus humanoid robot are probably at least ultimately 10× of what is needed for the car"* because Optimus has "~1,000 times" more functions than a car.
- Sources: https://www.datacenterdynamics.com/en/news/teslas-50000-gpu-cortex-supercomputer-went-live-in-q4-2024/ , https://www.datacenterdynamics.com/en/news/elon-musk-claims-tesla-is-buying-more-training-compute-for-humanoid-robot-optimus/ , https://techcrunch.com/2025/08/11/elon-musk-confirms-shutdown-of-tesla-dojo-an-evolutionary-dead-end/

### Production / deployment [P]
| Item | Claim |
|---|---|
| Mass production start | Jan 21, 2026 — Fremont |
| Pilot line capacity | Targeting 1M robots/yr at Fremont |
| Giga Texas Optimus expansion | 5.2M sq ft, target 10M robots/yr |
| Texas factory production start | Summer 2027 |
| 2026 specific units guidance | None given — Musk declined ("simple skills first") |
| Initial deployment | Internal Fremont factory use |
| External price target | $30K |
| 2026 capex | Raised to ~$25B |
| "We Robot" Oct 10, 2024 | Optimus units were **teleoperated** during demos |

The 1M and 10M targets are aspirational; **real 2026 volumes are sub-10K and most likely sub-1K shipped externally.**

---

## 4. Other Humanoid Robot Programs (April 2026)

| Robot | Compute approach | Notes |
|---|---|---|
| **Figure 03 / Helix** | Fully onboard — embedded low-power GPUs, 7B VLM + 80M control transformer | Public arch disclosure. Feb 2026 monthly run rate ramping 60→120→240 units. |
| **Boston Dynamics Atlas** (electric) | Toyota Research **LBM** + Google DeepMind **Gemini Robotics**; NVIDIA partnership for compute | Cloud-trained, edge-deployed |
| **1X Neo** | NVIDIA Thor onboard; NVIDIA Argus vision; 1X World Model | $20K. Still uses **human teleoperators** for hard tasks. |
| **Apptronik Apollo** | Google **Gemini Robotics + Gemini Robotics Extended Reasoning**; Mercedes pilot | $935M+ raised |
| **Unitree H1 / G1** | $90K / $16K. Onboard NVIDIA Jetson-class, classical control + perception | Chinese, low cost |
| **Sanctuary Phoenix** | Proprietary "Carbon" AI control system; 21-DOF hydraulic hands | Enterprise contact-sales pricing |

**Pattern:** Every credible humanoid program runs the *control loop* onboard. The differentiation is *which* edge silicon (NVIDIA Jetson/Thor for everyone except Tesla and Xpeng; Tesla AI5 custom; Xpeng Turing).

**Disclosed Jetson Thor early adopters:** Agility Robotics (Digit Gen 6), Amazon Robotics, Boston Dynamics, Caterpillar, Figure, Hexagon, Medtronic, Meta. **Evaluating:** 1X, John Deere, OpenAI, Physical Intelligence.

**Goldman 2026 humanoid units shipped forecast:** 50K–100K.

---

## 5. Voice Assistants — Apple Intelligence + Siri (April 2026)

### Architecture (disclosed) [P]
- **On-device model: ~3B parameters**, ~3.7 bits-per-weight via mixed 2-bit/4-bit palletization, 49K vocab. ~30 tokens/sec generation, 0.6ms time-to-first-token-per-prompt-token on iPhone 15 Pro.
- **Server model: Parallel-Track Mixture-of-Experts (PT-MoE) transformer**, 100K vocab, "scalable" — Apple has **not disclosed parameter count or expert sizes**.
- **Private Cloud Compute (PCC) hardware:** custom Apple silicon servers; original deployment on **M2 Ultra**, transitioning to **M5/M5 Ultra** with new architecture. Houston facility (250K sq ft, Foxconn-built) entered production ahead of schedule Oct 2025.
- **ChatGPT fallback**: Siri prompts user before sending complex queries to ChatGPT.
- Sources: https://machinelearning.apple.com/research/introducing-apple-foundation-models , https://machinelearning.apple.com/research/apple-foundation-models-tech-report-2025 , https://arxiv.org/pdf/2507.13575 , https://9to5mac.com/2026/02/17/apple-plans-m5-based-private-cloud-compute-architecture-for-apple-intelligence/

### "Real" Siri status (April 2026) [P]
- LLM-backed personalized Siri originally targeted iOS 18, delayed to spring 2026 (iOS 26.4), then partially delayed again.
- **Conversational, multi-app agentic Siri now expected for iOS 27 in September 2026 at the earliest.**
- Apple restructured AI leadership in 2025 (Giannandrea out of Siri, Mike Rockwell in).
- Sources: https://www.bloomberg.com/news/articles/2025-06-12/apple-targets-spring-2026-for-release-of-delayed-siri-ai-upgrade , https://techcrunch.com/2026/02/11/apples-siri-revamp-reportedly-delayed-again/

### Compute scale [P]
- **iPhone active base: ~1.52B**; total Apple active devices: **2.5B (Jan 2026 disclosure).**
- Per-query token economics for PCC: not disclosed.
- **Investment-relevant:** Apple PCC is a **non-NVIDIA, non-HBM** datacenter buildout. Leverages unified LPDDR memory on Apple Silicon. Marginal demand from Siri does **not** flow to SK Hynix/Micron HBM or NVIDIA GPUs. Does flow to **TSMC N3P/N2 capacity** (M5 Ultra). ChatGPT fallback path *does* hit OpenAI's Azure/Oracle GPU footprint.

---

## 6. Voice Assistants — Amazon Alexa+ / Alexa Plus

### Architecture (mostly disclosed) [P]
- **Launched Feb 2025**, GA US Feb 2026, free for Prime members; **$19.99/mo standalone.**
- **Multi-model orchestration via Amazon Bedrock** — Amazon Nova for routing/simple tasks, **Anthropic Claude for the "majority of complex tasks"** ("intellectual heft").
- **Compute: Anthropic uses >1M Trainium2 chips at AWS via Project Rainier** (live late 2025, ~500K initially, expanded to >1M).
- Anthropic committed **>$100B over 10 years for up to 5 GW of AWS Trainium capacity** (Trainium2 → Trainium4).
- Sources: https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence , https://www.cnbc.com/2025/02/28/amazon-most-powerful-new-alexa-features-being-powered-by-anthropic-ai.html , https://www.anthropic.com/news/anthropic-amazon-compute , https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster

### Installed base & adoption [P]
- **600M Alexa devices shipped lifetime**; **97% are Alexa+-compatible** (CES 2026 disclosure).
- **Tens of millions** of users on Alexa+ as of Jan 2026.
- **Routing:** wake-word detection on-device (sub-watt KWS on Echo's small DSP). All post-wake-word inference happens in cloud — Echo Dots have ARM-class CPUs with no meaningful NPU.

### Investment-relevant takeaway [D]
- **Alexa+ is the cleanest pure-play LLM datacenter demand in voice.** Unlike Apple, Amazon has **zero edge LLM offload** on its 600M-device fleet — every Alexa+ interaction is cloud inference, most flowing to **Anthropic Claude on Trainium2.**
- This is concrete, disclosed Trainium silicon demand; benefits Marvell (Trainium ASIC partner), TSMC, but **not NVIDIA or HBM-DRAM directly** (Trainium memory is HBM, but the Trainium business is competitive with NVIDIA, not additive).

---

## 7. Voice Assistants — ChatGPT Advanced Voice Mode / Realtime API

### Compute economics [P]
- **GPT-Realtime pricing (current GA):** audio input **$32/M tokens**, cached input $0.40/M, audio output **$64/M tokens.** (Earlier preview was $100/$200 per M; GA gpt-realtime is ~60-70% cheaper.)
- **Audio token rate:** **1 token / 100ms user audio** (10 tokens/sec input) and **1 token / 50ms assistant audio** (20 tokens/sec output).
- **Per-minute cost** at GA: input ≈ $0.019/min, output ≈ $0.077/min. Older preview: ~$0.06/min in, $0.24/min out.
- **Architecture:** native multimodal (audio-in → audio-out, single model) — replaced older ASR→LLM→TTS pipeline. PCM16 24kHz mono.
- Sources: https://openai.com/api/pricing/ , https://openai.com/index/introducing-gpt-realtime/

### Usage scale [P]
- **ChatGPT 900M weekly active users** as of Feb 2026 (up from 400M Feb 2025).
- Free users: 2 hours/day Advanced Voice; Plus/Pro effectively unlimited.
- ChatGPT mobile revenue: $174M (2024) → **$1.35B (2025)** — voice is a major retention driver.

### Compute math: voice vs text [D]
- Typical text chat exchange: ~500 input + ~300 output tokens, then idle. Bursty.
- 5-minute voice session: 5×60×10 = **3,000 input audio tokens** + 5×60×20×~0.5 (talk-listen ratio) = **~3,000 output audio tokens**, plus internal text tokens for reasoning.
- **Voice consumes roughly 5–10× more billable tokens per minute of human attention** than text chat. Audio output is **2× the price** of audio input — voice users are **disproportionate margin/cost contributors.**

---

## 8. Voice Assistants — Google Gemini Live

- **Gemini 3.1 Flash Live** (released March 24, 2026): native audio-to-audio, **128K context**, ~320ms median response latency, 90.8% on ComplexFuncBench Audio.
- Same architectural shift as OpenAI: collapses transcribe → reason → synthesize into a single model.
- **Edge: Gemini Nano** on Pixel: Nano-1 1.8B / Nano-2 3.25B / Nano-4 distilled to 2B/4B effective footprints, running on Tensor G5's TPU (~60% improvement over G4).
- Google routes voice queries between **on-device Nano (Pixel) and Gemini Live cloud (TPU v5p / Trillium).**
- Google Home/Nest is cloud-only, similar to Echo.
- Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-live/ , https://ai.google.dev/gemini-api/docs/live-api , https://www.androidauthority.com/gemini-nano-4-benchmarks-3655763/

---

## 9. Edge Silicon — What Actually Ships in Robots and Smart Devices

| Chip | TOPS / TFLOPS | Memory | Power | Position |
|------|---|---|---|---|
| **NVIDIA Jetson AGX Thor** | 2,070 FP4 sparse / 1,035 FP8 dense TFLOPS | **128 GB LPDDR5X @ 273 GB/s** | 40–130W | Humanoid robotics flagship |
| **Tesla AI4 (HW4)** | ~100–150 TOPS | 16 GB GDDR6 @ 224 GB/s | ~50–75W | FSD, current Optimus |
| **Tesla AI5 (taped out 2026)** | 2,000–2,500 TOPS (claimed) | up to **192 GB LPDDR5X** | low-voltage | FSD + Optimus + internal |
| **Apple M4 Neural Engine** | 38 INT8 TOPS (≈19 FP16 TFLOPS peak) | **LPDDR5X unified** | <30W | Apple Intelligence on-device |
| **Qualcomm Robotics RB6** | 70–200 TOPS INT8 | LPDDR5 | low-power | Industrial/mobile robotics |
| **Qualcomm Cloud AI 100 Ultra** | 870 INT8 TOPS | **128 GB LPDDR4x @ 548 GB/s** | datacenter card | Inference accelerator (still LPDDR, not HBM!) |
| **AMD Strix Halo (Ryzen AI Max+)** | 50 NPU + 126 GPU TOPS | 128 GB LPDDR5X | <120W | Local LLM workstation |
| **Intel Lunar Lake / Panther Lake** | 48 / 50 NPU TOPS | LPDDR5X-8533 on-package | <30W | Copilot+ PCs |
| **Hailo-10H** | 40 INT4 TOPS | on-package | <5W | LLM/VLM at edge |
| **Axelera Metis / Europa** | 214 / 629 TOPS | — | edge-card | Dense vision/edge GenAI |

### The dominant pattern — load-bearing for the thesis

**Every edge AI part on this list uses LPDDR (or GDDR on Tesla AI4) — not HBM.**

Even Qualcomm's *datacenter* card (Cloud AI 100 Ultra) opted for LPDDR4x to chase TCO. **HBM stays exclusively in Hopper/Blackwell/MTIA-class hyperscaler accelerators.**

### Memory bandwidth comparison
- HBM3E stack: ~1,200 GB/s per stack
- Jetson Thor 128 GB LPDDR5X: 273 GB/s aggregate (~4× LPDDR channel)
- **Thor's bandwidth ≈ a single LPDDR channel × wide bus, NOT a HBM stack.**
- This is a deliberate cost/power/packaging choice — HBM requires CoWoS, liquid cooling, sold-out through 2025.

---

## 10. Memory Market Structure — HBM vs LPDDR vs DDR5

### Suppliers (same big 3 across all)
- **HBM market 2025–26:** SK Hynix 57–62%, Samsung 17–22%, Micron 21%
- **LPDDR market:** also Samsung / SK Hynix / Micron (with Samsung leading mobile)
- The wafer/packaging-allocation tradeoff is deliberate; right now manufacturers rationally allocate to higher-margin HBM
- Sources: https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share , https://www.astutegroup.com/news/general/sk-hynix-holds-62-of-hbm-micron-overtakes-samsung-2026-battle-pivots-to-hbm4/

### The wafer-area squeeze [A — SemiAnalysis]
- HBM consumes **~3–4× the wafer capacity per GB of DDR5/LPDDR5X**
- Fabs can only add ~20–30% capacity/year through 2028
- "Memory Mania" framing: a multi-year DRAM crunch in which all categories tighten simultaneously
- Sources: https://semianalysis.com/2024/09/03/the-memory-wall/ , https://newsletter.semianalysis.com/p/memory-mania-how-a-once-in-four-decades

### The implication for robotics demand [D]
- A humanoid wave at scale (1X, Figure, Optimus, Unitree) carrying 64–192 GB LPDDR5X each is **non-trivially additive to LPDDR demand on top of mobile/auto** — *without* relieving HBM.
- The same big 3 supply both, but the LPDDR/HBM allocation is a wafer-allocation choice.
- **Robotics edge demand is a competing claim on the same wafer pool — pushes LPDDR pricing up rather than helping HBM directly.**
- Bullish for memory complex broadly. Does not specifically deepen the HBM trade.

---

## 11. Robotics Training Compute — The Real Datacenter Story

| Program | Training compute |
|---|---|
| **OpenVLA** | 23,040 A100-hours (one 7B model) |
| **NVIDIA GR00T-N1-2B** | ~50K H100-hours pretraining; up to 1,024 GPUs single run |
| **FLOWER (CoRL 2025)** | 200 H100-hours (950M-param VLA) |
| **π0 / GR00T** | Not fully disclosed; pretraining 10K+ trajectory hours at frame-rate is GPU-intensive |
| **Tesla Cortex 1.0** | 67K H100-equivalents, dual-purpose FSD+Optimus |
| **Tesla Cortex 2.0** | 250 MW Apr 2026 → 500 MW mid-2026 |
| **NVIDIA Cosmos** (world models) | 2B/14B diffusion video-augmentation models — comparable to frontier video-gen training |

### The pattern [D]
- **Training scales with task diversity × robot fleet × simulation fidelity.**
- Plausibly multi-100K-GPU clusters in 2027–2028 for largest humanoid programs.
- **Demand grows with R&D intensity and fleet-learning iteration cadence, not 1:1 with deployed robot count.**
- A fleet of 1M humanoids running the same shipped checkpoint adds ~zero training compute per unit.
- Only fleet-learning policy iterations and frontier R&D consume datacenter HBM.

---

## 12. The Cost-Crossover Math (Edge vs Cloud)

### Per-robot annual cloud-inference cost — sensitivity table [D]
- If Optimus runs ~1–10B-param VLA at ~30 Hz, 12 hours/day:
  - **Onboard (current)**: ~5–20 PFLOPS-hours/day per robot (INT8). Annualized: ~2–7 EFLOP-hours/robot/year on Tesla AI5. **Zero NVIDIA HBM.**
  - **Cloud (Grok via Digital Optimus)**: <1M tokens/robot/day in realistic voice usage. Trivial HBM utilization per robot, non-trivial in aggregate.

### Voice agent OPEX sensitivity [D from P pricing]
- Always-on voice agent at GPT-4o Realtime pricing: $0.05–0.10/hour of full-duplex conversation
- 8h/day × 365 days × $0.075/hr = ~$220/user/year
- A robot doing 8h/day of cloud-routed System 2 reasoning = $1–5/day per unit = ~$365–$1,800/year per unit
- **Amortized over a $30K humanoid, this dwarfs the marginal NPU cost.**

### Edge silicon BoM per humanoid [A]
- $2–5K (Jetson Thor module + memory)
- 100K humanoid units × ~$3K = ~$300M edge compute BoM in 2026
- Small relative to NVIDIA datacenter revenue (>$100B annualized) but **not** small for Jetson business line

---

## 13. Wake-Word and Always-On Background Agents

### Wake-word stack [P]
- **KWS (keyword spotting):** ARM Cortex-M / DSP, sub-watt, no LLM
- Echo's two-stage system: on-device WW + cloud verification
- Once awake, Echo / Google Home / HomePod all route to cloud LLMs
- ~600M Alexa + ~200M Google Home/Nest + ~250M HomePod-class = **~1B IoT endpoints with zero edge LLM capability — pure cloud-inference demand once next-gen voice rolls out broadly**

### The 10× wildcard: persistent background agents [D]
- If Siri/Alexa+/Gemini run **persistent background agents** (calendar monitoring, email triage, proactive notifications) rather than responding only when invoked, voice assistant inference demand could **10–50× within 24 months.**
- Apple's "Personal Context" Siri vision (still delayed) is exactly this pattern.
- Anthropic's Computer Use / Claude agentic patterns (powering Alexa+ complex tasks) is the most credible near-term path.
- **No assistant ships always-on background agents at scale yet, but it's the architectural endpoint.**

---

## 14. Summary Tables

### Per-vector impact on the existing compute thesis

| Vector | 2-3 year datacenter HBM impact | Edge silicon impact | Beneficiaries |
|---|---|---|---|
| **Robotics System 1 (control)** | Zero | High (Jetson Thor, Tesla AI5, Qualcomm RB6) | NVIDIA Jetson, TSMC, LPDDR vendors |
| **Robotics System 2 onboard (Helix, GR00T, Optimus)** | Zero | High | Same as above |
| **Robotics System 2 cloud (Gemini-ER, future scaled VLAs)** | Real but bounded | Lower | NVIDIA HBM if it scales |
| **Robotics training & sim (Cortex, GR00T pretrain, Cosmos)** | High but amortized | None | NVIDIA H100/B200, SK Hynix HBM, TSMC CoWoS |
| **Apple Intelligence on-device** | Zero | Very high | Apple Silicon, TSMC N3P/N2 |
| **Apple Intelligence PCC** | Zero (M5 Ultra, not NVIDIA) | None | Apple Silicon, TSMC, Foxconn |
| **Apple → ChatGPT fallback** | Real | None | OpenAI / Azure / Oracle / NVIDIA |
| **Alexa+** | Real (Trainium2) | None | Anthropic, AWS, Marvell, TSMC; not NVIDIA |
| **ChatGPT Voice / Realtime** | Real and growing | None | NVIDIA, MSFT Azure, Oracle, CoreWeave, SK Hynix HBM |
| **Gemini Live** | Real (TPU) | Some (Pixel Nano) | Broadcom (TPU), TSMC |
| **Always-on background agents (hypothetical 2027+)** | 10–50× | None | NVIDIA + HBM complex |

### Net thesis impact

**The "1000× in 24 months" agentic-inference thesis transfers cleanly to voice (especially always-on agentic) but does NOT transfer 1:1 onto deployed robots today.**

- **Robotics inference is overwhelmingly onboard** as of 2026, on edge silicon using LPDDR not HBM
- **Robotics training compute IS HBM-relevant** but amortized — scales with R&D intensity, not deployed-robot count
- **Voice assistants ARE additive to LLM datacenter demand**, but bifurcated:
  - Alexa+ / ChatGPT Voice / Gemini Live: real cloud inference (NVIDIA/Trainium/TPU + HBM)
  - Apple Intelligence: routes most to edge silicon + Apple's own non-HBM datacenter
- **The 10× catalyst is "always-on background voice agents"** — if this UX ships at scale 2027–2028, voice becomes the dominant inference workload
- **The 10× catalyst for robotics is "100B+ param VLAs that don't fit onboard"** — would force System 2 to cloud — 2027–2028 watch item, not 2026 thesis

---

## 15. Source Index (de-duplicated, primary-first)

### Robotics — papers / model cards (P)
- ACE (Sony AI, Nature 2026): https://www.nature.com/articles/s41586-026-10338-5 , https://ace.ai.sony/
- RT-2 (Google DeepMind): https://robotics-transformer2.github.io/
- OpenVLA: https://arxiv.org/html/2406.09246v3 , https://openvla-oft.github.io/
- π0 (Physical Intelligence): https://www.pi.website/blog/pi0 , https://arxiv.org/html/2410.24164v1
- Helix (Figure): https://www.figure.ai/news/helix , https://www.figure.ai/news/helix-02
- Gemini Robotics: https://deepmind.google/models/gemini-robotics/ , https://arxiv.org/abs/2510.03342
- GR00T (NVIDIA): https://arxiv.org/abs/2503.14734 , https://huggingface.co/nvidia/GR00T-N1-2B

### Tesla Optimus (P/S)
- AI5 tape-out: https://eletric-vehicles.com/tesla/tesla-tapes-out-ai5-chip-for-next-generation-self-driving-and-robotics/
- AI5 memory disclosures: https://www.trendforce.com/news/2026/04/16/news-tesla-ai5-reportedly-uses-sk-hynix-memory-samsung-lpddr5x-samsung-sf2t-process-applied-ahead-of-ai6/
- Cortex 1.0: https://www.datacenterdynamics.com/en/news/teslas-50000-gpu-cortex-supercomputer-went-live-in-q4-2024/
- Cortex 2.0: https://www.basenor.com/blogs/news/tesla-cortex-2-0-powers-up-in-april-what-it-means-for-optimus
- Dojo shutdown: https://techcrunch.com/2025/08/11/elon-musk-confirms-shutdown-of-tesla-dojo-an-evolutionary-dead-end/
- Digital Optimus / Grok: https://www.notateslaapp.com/news/3777/tesla-announces-joint-digital-optimus-project-with-xai

### Voice (P)
- Apple Foundation Models: https://machinelearning.apple.com/research/introducing-apple-foundation-models , https://machinelearning.apple.com/research/apple-foundation-models-tech-report-2025
- Apple PCC architecture: https://security.apple.com/blog/private-cloud-compute/ , https://9to5mac.com/2026/02/17/apple-plans-m5-based-private-cloud-compute-architecture-for-apple-intelligence/
- Apple Houston M5 servers: https://www.tomshardware.com/desktops/servers/apples-houston-built-ai-servers-now-shipping
- Siri delay: https://techcrunch.com/2026/02/11/apples-siri-revamp-reportedly-delayed-again/
- Alexa+ launch: https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence
- Alexa+ powered by Anthropic: https://www.anthropic.com/news/claude-and-alexa-plus
- Anthropic-Amazon $100B / 5 GW: https://www.anthropic.com/news/anthropic-amazon-compute
- Project Rainier: https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster
- GPT-Realtime pricing: https://openai.com/api/pricing/ , https://openai.com/index/introducing-gpt-realtime/
- ChatGPT 900M WAU: https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users/
- Gemini 3.1 Flash Live: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-live/

### Edge silicon (P)
- Jetson Thor: https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/ , https://nvidianews.nvidia.com/news/nvidia-blackwell-powered-jetson-thor-now-available-accelerating-the-age-of-general-robotics
- Apple M4: https://www.apple.com/newsroom/2024/05/apple-introduces-m4-chip/
- Qualcomm Cloud AI 100 Ultra: https://www.qualcomm.com/products/technology/processors/cloud-artificial-intelligence/cloud-ai-100
- Intel Lunar Lake NPU: https://www.tomshardware.com/pc-components/cpus/intel-launches-lunar-lake-claims-arm-beating-battery-life-worlds-fastest-mobile-cpu-cores

### Memory market (A)
- HBM market shares: https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share
- SemiAnalysis Memory Wall: https://semianalysis.com/2024/09/03/the-memory-wall/
- Memory Mania: https://newsletter.semianalysis.com/p/memory-mania-how-a-once-in-four-decades

### General edge-vs-cloud framing
- Edge vs Cloud robotics decision: https://www.aiworldtoday.net/p/edge-vs-cloud-for-robotics-ai-a-decision
- Hybrid cloud-edge AI inference: https://www.spheron.network/blog/hybrid-cloud-edge-ai-inference-guide/
- McKinsey hyperscaler workloads: https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-next-big-shifts-in-ai-workloads-and-hyperscaler-strategies

---

## 16. Open Questions and Unknowns

1. **Apple PCC capacity, query routing fractions, per-query cost.** Apple has not disclosed.
2. **Alexa+ per-minute compute cost, Claude vs Nova split percentages.** Amazon has not disclosed.
3. **ChatGPT Voice DAU/WAU broken out from text.** OpenAI has not disclosed.
4. **Apple server PT-MoE total parameters / active parameters per token.** Not disclosed.
5. **ACE policy network parameter count.** Sony/Nature blog materials don't disclose.
6. **ACE specific compute chip** (GPU/SoC onboard).
7. **Helix System 2 exact parameter count.** Figure has not officially disclosed (community estimate ~7B).
8. **Per-robot inference cost in $/hour for any production humanoid.** No public disclosure from Figure, 1X, Apptronik, Tesla.
9. **Tesla AI5 detailed power-per-TOPS, memory bandwidth, process node.** Partial.
10. **Optimus specific neural net architecture** — Tesla discloses ~25 PFLOPs of inference module but not model class (autoregressive VLA vs RL policy vs hybrid).
11. **Optimus parameter count.** No official disclosure. 10× FSD parameter claim is the only proxy (~10B implied).
12. **Optimus-specific training FLOP disclosure.** Only Musk's verbal "10× of FSD" claim.

These gaps would each be high-value to resolve before sizing any specific position adjustment. Primary disclosures from Apple, Tesla, and Anthropic on per-query economics would be the highest-value upgrades.

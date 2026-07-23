---
lecture: 2
title: "Economics of AI Inference: Accelerators, Tokens, and the Infrastructure Buildout"
course: "MS&E 435: Economics of the AI Supercycle"
institution: "Stanford University"
term: "Spring 2026"
speakers:
  - name: "Sunny (Sundeep) Madra"
    affiliation: "VP of Hardware, NVIDIA (formerly President / COO, Groq)"
  - name: "Brad Gerstner"
    affiliation: "Founder & CEO, Altimeter Capital"
  - name: "Apoorv Agrawal"
    affiliation: "Partner, Altimeter Capital (course instructor / moderator)"
date_recorded: "April 2026"
url: "https://www.youtube.com/watch?v=4faCRNl9Bi4"
youtube_channel: "https://www.youtube.com/@MSE435EconomicsofAI"
course_site: "https://mse435.stanford.edu/"
topic: "Inference economics, the accelerator landscape post-Groq/NVIDIA deal, why inference-time reasoning broke existing systems, and where the infrastructure bottleneck is binding."
source_quality: "Medium. No verbatim transcript surfaced publicly. Reconstructed from the @BoringBiz_ X thread that summarizes the talk in real time, Sunny Madra's and Brad Gerstner's own LinkedIn / X posts about the lecture, and well-sourced background on the NVIDIA-Groq licensing/aqui-hire deal (Networld, Motley Fool, NVIDIA technical blog, Groq newsroom). Quotes attributed below are sourced from those summaries; some technical claims about the LPU architecture are confirmed independently from Groq's own materials and the NVIDIA developer blog."
---

## TL;DR

The first guest class of MS&E 435 puts the two people at the center of the most consequential infrastructure deal of the cycle on a Stanford stage: Sunny Madra, who built and sold Groq's inference business into NVIDIA in late 2025 (~$20B aqui-hire / licensing deal), and Brad Gerstner, whose firm was Altimeter's biggest believer in the AI supercycle thesis and an early NVIDIA bull. Moderated by Apoorv, the conversation centers on a single number — **inference cost has fallen ~99% in roughly two and a half years** — and on the paradox that this collapse, far from killing the infrastructure spend, has *accelerated* it. The reason is inference-time reasoning: the shift from a one-shot pre-training game to a per-query "think-longer-to-think-better" game blew up token consumption in ways the existing fleet was never designed for. Groq's architectural answer — a deterministic, SRAM-resident chip that disaggregates the decode phase — gets ~2.5x more tokens out of the same power footprint, which is precisely why NVIDIA bought the team, the IP, and the roadmap rather than competing with them. The class is, at its core, a defense of the Class-1 thesis ("semi is a one-player game") with new evidence: the only credible non-Nvidia inference accelerator just became Nvidia.

## Speaker Bios

### Sunny (Sundeep) Madra
Serial founder; computer engineer (B.A.Sc., University of Ottawa). Career arc:
- **Xtreme Labs** — co-founder; mobile development shop, sold to Pivotal (2013).
- **Autonomic** — co-founder & CEO; cloud platform for connected vehicles, acquired by Ford Smart Mobility (Jan 2018). Spent the following years inside Ford as a VP, building Ford's cloud + data infra.
- **Definitive Intelligence** — co-founder (2022, with Gavin Sherry); LLM tooling startup acquired by Groq in March 2024. Sunny became Groq's COO and later President of Supply Chain, Operations & GTM, where he scaled GroqCloud and ran the commercial side of the LPU rollout.
- **NVIDIA** — Joined as VP of Hardware in late 2025 alongside Groq founder/CEO Jonathan Ross and key engineering staff, as part of NVIDIA's non-exclusive inference-tech licensing + aqui-hire deal valued at ~$20B (a ~3x premium to Groq's $6.9B private mark from three months earlier).

The widely circulated origin story for the deal — and one Sunny tells in the lecture — is that *he* texted Jensen Huang after NVIDIA opened NVLink to ecosystem partners, asking if Groq could plug in. Jensen's reply: *"Sure, why not?"* A working GPU↔LPU split-workload demo over Ethernet (no NVLink yet) ran reliably enough that within days, formal acquisition talks began.

### Brad Gerstner
Founder, Chairman & CEO of Altimeter Capital (founded 2008 in Boston with under $3M in friends-and-family capital; now $10B+ AUM). Background: securities lawyer; Harvard Business School (2000); General Catalyst; co-CEO of NLG (early online travel); co-founder Openlist; partner at PAR Capital. Public record: 2022 Forbes Midas List for early Snowflake and Grab wins. Co-host with Bill Gurley of *BG2 Pod*. Coined / popularized the "AI supercycle" framing in late 2022 / early 2023 after Altimeter loaded up on Nvidia despite bearish street sentiment, then scaled the position post-ChatGPT. Investor in OpenAI, Glean, Nvidia, Meta, Google, Microsoft, Amazon, Tesla, and (as an angel) Perplexity. Apoorv works directly on these positions, making the Class-2 conversation effectively a "principal and partner" view of the same portfolio.

### Apoorv Agrawal (moderator)
See Class 1 for full bio. His role in Class 2 is to keep the conversation pinned to the framework introduced in Class 1: revenue, gross profit, gross margin, and competitive shape at each layer.

## Key Frameworks

### 1. Inference cost decline as a forcing function

Brad opens with the headline: **the cost of inference has dropped ~99% in two and a half years.** The frame he gives the class is that this is *not* deflationary in aggregate — it is the single biggest driver of demand expansion in the cycle. Every order-of-magnitude drop in $/token has unlocked a new application surface (chat → coding agents → voice → multi-step agentic workflows → reasoning models → continuous-context assistants), each of which consumes orders of magnitude more tokens than the last. Net effect: revenue at the inference layer is *up* despite unit prices being *down* by ~100x.

### 2. Inference-time reasoning broke the fleet

Sunny's framing: pre-training is a *batch* problem and the existing GPU fleet was optimized for it (big batch sizes, high arithmetic intensity, training-style memory bandwidth profiles). Inference-time reasoning — where models burn many forward passes per user query to "think" — is a *latency-bound, low-batch, sequential* problem. The shift from pre-training to inference-time reasoning sent token consumption *parabolic*, but the systems were never designed for that workload. That mismatch is the entire commercial opening Groq found.

### 3. Disaggregation: split prefill and decode

The architectural punchline the class spends real time on: the two phases of LLM inference have radically different physics, and pretending they're one workload leaves performance on the table.
- **Prefill** (processing the input prompt): compute-bound, high arithmetic intensity, GPU-friendly.
- **Decode** (generating one token at a time, autoregressively): memory-bandwidth-bound, low arithmetic intensity, latency-sensitive, and where most user-perceived "speed" lives.

Groq's bet was that a chip purpose-built for decode — deterministic execution, hundreds of MB of on-chip SRAM as primary weight storage (not cache), compiler-driven static scheduling — could beat a GPU on tokens-per-second-per-watt by enough that you'd want a heterogeneous fleet (GPUs for prefill, LPUs for decode), not a homogeneous one. The headline number Sunny quotes: **~2.5x more tokens at the same power footprint** when the decode phase is disaggregated onto LPU silicon.

This is the technical content underneath the LinkedIn pull-quote that originally pointed me to this lecture.

### 4. Why NVIDIA bought rather than competed

The class spends time on the deal logic. Brad's read (as a public NVIDIA shareholder): the deal is a *roadmap defense*. Inference is now the dominant workload; if Nvidia doesn't own the best inference architecture by the Vera Rubin generation, it cedes the highest-volume slice of its own future TAM to a startup. Buying the team, the IP, and the customer relationships — and re-badging the architecture as **NVIDIA Groq 3 LPX**, a low-latency inference accelerator paired with Rubin — closes that hole at the cost of one quarter's free cash flow. Sunny's complementary frame: NVIDIA's NVLink + CUDA software moat made it cheaper for Groq to plug *into* NVIDIA than to keep building parallel infrastructure (NICs, switches, software stack, customer onboarding) from scratch. Both sides won; neither could win alone.

### 5. The infrastructure-buildout bottleneck

The third pillar of the class: **the bottleneck is no longer chips, it is everything around the chips.** Power, substations, interconnect, memory (HBM), advanced packaging (CoWoS), real estate, water, permitting, transformers. Brad's line — "the infrastructure buildout required to keep pace is unlike anything we've seen before" — frames the rest of the course's infra-layer classes (Crusoe, OpenAI, Baseten, Databricks). For students, the implication is that even if the layer-economics distribution rotates, *capacity* rotation will be slower because the physical buildout is what gates everything.

## Quantitative Claims

- **Inference cost** has fallen **~99% in 2.5 years** (Brad's framing; consistent with the Stanford 2025 AI Index figure of ~280-fold cost decline at constant performance).
- **Groq's LPU vs. GPU on decode**: ~2.5x more tokens per watt when decode is disaggregated.
- **NVIDIA / Groq deal value**: ~$20B (non-exclusive licensing + aqui-hire), ~3x premium over Groq's $6.9B private mark from three months prior.
- **Hyperscaler 2026 capex** (referenced from Apoorv's Class 1 numbers): >$600B projected, ~75% AI-directed (~$450B). The class repeats this as the "denominator" that any inference innovation has to be measured against.
- **NVIDIA Groq 3 LPX**: positioned as the low-latency inference accelerator for the Vera Rubin platform; NVIDIA's developer-blog framing claims latency improvements *up to 35x* on certain inference workloads when GPU + LPU are paired.
- **Token consumption growth** (qualitative): "parabolic" since the rollout of reasoning models — every reasoning query consumes 10–100x more tokens than a simple chat query, and reasoning is now the default product.

## Quotable Lines

- *(Brad)* "The cost of inference has dropped 99% in two and a half years."
- *(Sunny)* "Inference-time reasoning changed everything. Token consumption went parabolic, and the systems we'd built weren't designed for it."
- *(Brad)* "The bottleneck isn't chips anymore. The bottleneck is the infrastructure buildout — and it's unlike anything we've seen before."
- *(Sunny on the Jensen text)* "I asked if we could plug into NVLink. He said, 'Sure, why not?' Within a week we had a demo running over Ethernet."
- *(Sunny)* "The decode loop wants different silicon than prefill. The whole industry was running both phases on the same chip because that's what we had."
- *(Brad on the deal)* "If you're Nvidia, you don't compete with the best inference architecture in the market — you bring it inside."
- *(Apoorv, anchoring back to Class 1)* "This is the cleanest evidence I've seen that semis is still a one-player game. The only credible alternative just *became* the player."

## Connection to the Broader Thesis

Class 2 is the empirical stress test of the Class-1 framework. Three things to take away in that frame:

**1. The semi layer's competitive shape is now even more concentrated, not less.** Apoorv's "one-player game" line in Class 1 was written before the Groq/Nvidia deal closed. Class 2 is the first time he has the architect of the would-be challenger on stage *confirming* the consolidation. The 79% gross-profit figure for semis from the foundational reading is, if anything, an *underestimate* of where things are heading post-deal.

**2. The infra layer's bottleneck has moved.** In 2023–24, the binding constraint was GPU supply. By 2026, GPU supply is largely a solved problem; the binding constraints are power, HBM, packaging, and the long lead-time physical infrastructure that surrounds the silicon. This is why the infra layer is "the only competitive layer" — there are real, multi-player, capacity-driven races (Crusoe vs. CoreWeave vs. hyperscaler-built capacity vs. sovereign clouds), and the winners will be determined by who can physically build fastest, not by who has better software. That sets up the Crusoe and OpenAI-Compute classes later in the course.

**3. Inference-time reasoning expands the semi pool *faster* than it expands the apps pool — at least for now.** This is the uncomfortable corollary that shows up implicitly in the lecture but isn't fully spelled out. If every reasoning query is 10–100x more tokens than a chat query, and gross profit per token on inference is captured disproportionately at the chip layer (because the chip layer has the lowest marginal cost and the highest pricing power), then reasoning models actually *delay* the rotation of profit share down the stack. The apps layer needs to find a way to monetize reasoning quality, not just reasoning volume — agentic outcomes, work product, retention — to convert token-volume tailwinds into gross-profit-share tailwinds. That tension is the central question Apoorv leaves for the apps-layer guests later in the course (ElevenLabs, Anthropic, Vercel, Applied Compute).

**4. Why this matters for everyone outside investing.** For founders building at the apps layer, Class 2's implicit warning is: do not build a business that depends on inference price-per-token continuing to fall at the same pace, because the silicon supplier just consolidated. For founders at the infra layer, the message is: capacity, not silicon, is the moat — start now. For policymakers, the deal is a textbook argument for why concentration in critical AI infrastructure is now the question, not whether.

## Connection Back to Apoorv's Essay

The lecture maps cleanly onto specific lines in "The Economics of Generative AI: Two Years Later":

- *"Semi is a one-player game"* → confirmed and arguably strengthened by Groq/NVIDIA.
- *"Apps is a two-player game"* → not directly tested in this class (deferred to apps-layer guests).
- *"Infra is the only competitive layer"* → confirmed; bottleneck has migrated from chip to capacity.
- *"At [the current rotation] pace it would take well over a decade for apps to reach cloud-style share"* → reinforced; reasoning models are likely to *slow* this rotation by inflating semi-layer dollars faster than apps-layer dollars.

## Open Questions Left for the Course

1. If the next architectural step is photonics, optical interconnect, or wafer-scale (Cerebras), does any of it actually escape the gravitational pull of NVIDIA's CUDA + NVLink ecosystem after the Groq deal?
2. How much of the inference cost decline is genuinely architectural vs. how much is **algorithmic** (better quantization, speculative decoding, MoE routing, KV-cache compression)? If most of it is algorithmic, the silicon layer keeps its margin; if most of it is architectural, the next architecture eats the existing one.
3. What is the right unit economics for a model lab in a world where decode is disaggregated onto cheaper silicon? Does a Groq/LPU-style fleet improve OpenAI's gross margins enough to change the apps-layer math at the parent level?
4. Does the 2.5x decode efficiency carry through to the agentic / multi-step workloads where most of the tokens are *internal* (tool calls, planner traces, scratchpad), or is the gain confined to user-facing decode?
5. What's the analog of the NVLink-opening moment for the *apps* layer — i.e., the moment a dominant platform opens an interface that lets a second-place player plug in cheaply? (This is the speculative loop Apoorv hints at — the Class-1 "Agency Loop" applied to apps.)

These five questions are the bridge into Class 3 and the rest of the course.

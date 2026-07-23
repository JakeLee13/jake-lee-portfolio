---
title: "The Economics of Generative AI"
author: Apoorv Agrawal (Altimeter Capital)
date: 2024-04-25
url: https://apoorv03.com/p/the-economics-of-generative-ai
source: "MS&E 435 foundational reading (companion to 2026 update)"
subtitle: "The Semi layer makes ~90% of all Gen AI profits today! Where does future value accrue and how do we get there?"
companion_reading: apoorv-economics-genai-two-years-later.md
---

# The Economics of Generative AI (April 2024)

> "The Semi layer makes ~90% of all Gen AI profits today! Where does future value accrue and how do we get there?"

This is the original April 2024 essay by Apoorv Agrawal (Altimeter Capital) that established the now-canonical "inverted pyramid" / "A-shaped vs. V-shaped" framework for thinking about value capture in the Gen AI stack. It is paired with the April 2026 update ("Two Years Later") as MS&E 435 foundational reading. This file documents the 2024 baseline so we have a clean longitudinal comparison.

## TL;DR — The Most Important Quantitative Claims (2024 Baseline)

- **Total Gen AI annualized revenue: ~$90B** in April 2024, 18 months after the "iPhone moment of AI."
- **The Gen AI stack is "A-shaped" (inverted) vs. "V-shaped" for cloud.** Value accrues at the bottom (semis), not at the top (apps), the opposite of how the cloud stack matured.
- **Semi layer captures ~83% of revenue and ~88% of gross profits.** In the cloud stack semis capture ~10% of revenue and ~5% of gross profits.
- **NVIDIA data center revenue: ~$18B in the quarter ending Jan 2024 → ~$75B annualized.** NVIDIA has 95%+ market share.
- **Infra layer: ~$10B annualized** (hyperscalers' AI cut + CoreWeave + Lambda).
- **App layer: ~$5B annualized** (OpenAI, Anthropic, xAI, Midjourney, et al — generously estimated).
- **Gross margin profile:** Semis ~85%+, Infra ~65% (ex-depreciation) / 25–30% (post-depreciation), Apps ~50–55% (Anthropic est., applied to layer).
- **Total gross profit pool: ~$73B**, with semis extracting ~$64B of it.
- **Inning framework:** "We are in Inning #1 (Semis) and I expect we'll get to Inning 3 (Applications) by the end of the decade." (This is the prediction Agrawal partially walked back in 2026.)

## Stack Layer Breakdown (April 2024)

| Layer | Revenue (annualized) | Gross Margin | Implied Gross Profit | Share of Total Revenue | Share of Total GP |
|-------|---------------------|--------------|----------------------|------------------------|-------------------|
| Semi | ~$75B | ~85%+ | ~$64B | ~83% | ~88% |
| Infra | ~$10B | ~65% (pre-depr) / 25–30% (post) | ~$6.5B (pre-depr) | ~11% | ~9% |
| Apps | ~$5B | ~50–55% (Anthropic) | ~$2.75B | ~6% | ~3–4% |
| **Total** | **~$90B** | — | **~$73B** | 100% | 100% |

> Agrawal headlines the share split as **~83% revenue / ~88% gross profits to semis** (essay subtitle says "~90%"). Implied dollars above are computed from his stated layer revenues × gross margins.

### Semi (~$75B)
- Source: NVIDIA Q4'24 (quarter ending Jan 2024) data center revenue of **$18B → annualized ~$75B**.
- 95%+ market share to NVIDIA.

### Infra (~$10B)
- Hyperscalers (AWS, GCP, Azure) AI-attributable revenue + prominent inference clouds (CoreWeave, Lambda, etc.).
- "Generously estimate this layer at ~$10B."

### Apps (~$5B)
- Large language model labs (OpenAI, Anthropic, xAI, et al.), image models (Midjourney et al.), pure-play Gen AI applications.
- "Some Gen AI use-cases might earn revenue disguised as 'software' revenues, so for now I estimate this layer generously at ~$5B."

## Comparison to Cloud Stack (Agrawal's framing)

| | Gen AI (2024) | Cloud (mature) |
|---|---|---|
| Semis revenue share | ~83% | ~10% |
| Semis gross profit share | ~88% | ~5% |
| Stack shape | A-shaped (inverted) | V-shaped |

Agrawal frames the Gen AI stack as *the inverse* of the cloud stack — value at the bottom in 2024, value at the top in mature cloud.

## Frameworks Introduced in This Essay

### 1. A-shaped vs. V-shaped stack
- **A-shaped (Gen AI today):** widest at semis, narrowest at apps.
- **V-shaped (cloud today):** narrowest at semis, widest at apps.
- The thesis: every platform shift starts A-shaped and inverts to V-shaped over time.

### 2. The three-layer stack: Semis / Infra / Apps
- **Semis:** NVIDIA, AMD, custom ASICs.
- **Infra:** hyperscalers + neoclouds (CoreWeave, Lambda).
- **Apps:** foundation model labs + Gen AI applications.

### 3. The "Innings" framework
- **Inning 1: Semis** (where we were in 2024).
- **Inning 2: Infra** (datacenter buildout / cloud service providers).
- **Inning 3: Applications** (where Agrawal predicted we'd be by end of decade).
- Cited precedents: mobile (semis → infra → software over a decade); cloud (AWS launched 2004, first material customers 2010–12).

### 4. Revenue × gross margin = gross profit visualization
Agrawal multiplies layer revenue by layer gross margin to compute layer gross profit, then shows the bar chart (semis dominate). This is the methodological backbone he carries forward into 2026.

## Key Arguments

### 1. Value capture in Gen AI is inverted vs. cloud.
- $75B of $90B revenue at semis. ~$64B of ~$73B gross profit at semis.
- Cloud is the opposite. Apps closest to the customer earn the most.

### 2. The current shape is temporary; expect the stack to flip.
- "I don't expect the current structure of Gen AI revenues (inverted pyramid) to stay this way forever."
- "I expect Gen AI to follow suit. We are in Inning #1 (Semis) and I expect we'll get to Inning 3 (Applications) by the end of the decade."
- Mobile and cloud both took ~a decade for value to migrate from hardware to software.

### 3. The biggest open opportunity is the application layer.
- "Given we are starting from a low base, I see the biggest open opportunity to be in the application stack!"

### 4. NVIDIA's 85%+ gross margins have peaked.
- Cites SemiAnalysis: "We believe NVIDIA's margins have peaked. We expect B100 and future families to have slightly lower margins, but furthermore, over the next few quarters H100 margins will also come down due to the H200 and H20."
- Leading indicators tracked: GPU lead times (currently ~6 weeks in 2024) and GPU rental prices.

### 5. AI app gross margins (0–50%) will improve over time via four levers.
- **Better pricing / value alignment** (some apps not profitable for power users due to usage-linked COGS).
- **Custom silicon → lower TCO** (Google, Microsoft, Amazon, Meta all building chips; removes margin stacking; enables workload specialization).
- **Improvements in model architecture** (state-space models for long context / coding; JEPA for video).
- **Reduction in model costs** via batching, distillation, quantization, mixture of experts (cites Bill Gurley).

### 6. Consumer Gen AI will follow the same hardware-first path.
- AI PCs, AI smartphones, novel form factors (Meta glasses, Humane Pin, Rabbit R1).
- Three consumer app segments: information (search → LLM-based search), entertainment (gaming/media; value shifts from creators/producers to tech enablers), transaction (travel, e-com).

## Predictions (with 2026 hindsight tags)

1. **"I expect the application layer to capture a similarly high proportion of the value chain in due time."**
   - 2026 reality: app layer grew 12x but only to ~14% of revenue / ~7% of gross profit. Shape barely moved.
2. **"By the end of the decade we'll get to Inning 3 (Applications)."**
   - 2026 reality: Agrawal explicitly walks this back — "I'm just less sure about when… well over a decade."
3. **NVIDIA margins have peaked and are declining.**
   - 2026 reality: confirmed. Semi GM compressed from ~85% to ~73% (12 pts).
4. **Custom silicon will lower TCO and shift margin up the stack.**
   - 2026 reality: partially confirmed — TPU is mature, Trainium scaling, Maia/MTIA in production. But "outside Google's TPUs, no custom silicon program has proven it can compete with NVIDIA at scale for training workloads."
5. **App margins will improve via batching/distillation/quantization/MoE/custom silicon.**
   - 2026 reality: false (so far). App-layer GM *compressed* from ~50–55% to ~33%. Cost levers exist but usage growth is outrunning them.

## Quotable Lines

1. > "The Semi layer makes ~90% of all Gen AI profits today!" (subtitle / thesis)

2. > "Today, the Gen AI stack seems to be A-shaped vs V-shaped for cloud."

3. > "The semis layer has captured ~83% ($75B of $90B revenues) of the Gen AI stack today. This is much higher than the ~10% that semis capture in the cloud stack today!"

4. > "Semis layer has captured ~88% of all gross profits in the Gen AI ecosystem (vs 5% for semis in the cloud stack)."

5. > "We are in early phases of a platform shift where semis capture most of the value. I don't expect the current structure of Gen AI revenues (inverted pyramid) to stay this way forever."

6. > "We are in Inning #1 (Semis) and I expect we'll get to Inning 3 (Applications) by the end of the decade."

7. > "Given we are starting from a low base, I see the biggest open opportunity to be in the application stack!"

8. > "We believe NVIDIA's margins have peaked. We expect B100 and future families to have slightly lower margins, but furthermore, over the next few quarters H100 margins will also come down due to the H200 and H20." — SemiAnalysis (quoted)

9. > "Cloud apps earn 75-80% GMs but AI apps earn 0-50% margins."

10. > "All the hyperscalers and Meta are working on their own versions of semiconductors (Google, Microsoft, Amazon, and Meta). In due time, this should reduce total cost of ownership (TCO) not only because it will remove the margin stacking but also because allow them to specialize on workloads."

11. > "Models are getting cheaper at a rapid pace." (citing Bill Gurley)

12. > "Search queries are increasingly moving from informational to LLM-based searches."

13. > "Between gaming and media both we expect value to shift from creators/producers to tech enablers."

## Implications (for the longitudinal comparison)

### What the 2024 essay got right
- **The shape diagnosis was correct and durable.** Two years later the stack is still inverted, semis still dominate, apps still small.
- **NVIDIA margin peak call.** Gross margin compressed ~12 points from 2024 to 2026 (85% → 73%), exactly as predicted.
- **Custom silicon as the most important variable.** All five hyperscaler ASIC programs from 2024 are now real (TPU Ironwood, Trainium2/3, Maia 200, MTIA v3, OpenAI–Broadcom). TPU success has already forced ~30% NVIDIA price cuts.
- **The application-layer opportunity framing.** OpenAI + Anthropic at ~$45B combined is a 10x+ realization — but concentrated in two companies, not distributed.

### What the 2024 essay got wrong (or was too optimistic about)
- **Timeline.** "End of decade" became "well over a decade." Cloud-stack analogy actually argues for ~15 years.
- **App-layer margin recovery.** Predicted improvement; actual outcome was 17–22 points of *compression*. Inference COGS scaled faster than COGS-reduction levers.
- **Diversity of app-layer winners.** 2024 essay implied a broad app-layer flowering; 2026 reality is a duopoly (~75% of layer in two companies) with a long tail.

### For the MS&E 435 thesis
- This 2024 essay is the **anchor framework** for the entire course. The three-layer stack, the A-shape vs. V-shape framing, and the "Innings" framework are all introduced here.
- The 2026 update is essentially a **falsification test of the optimistic timeline** — the diagnosis held, the prognosis slipped.
- Together the two essays form a near-perfect case study of how durable a structural framework can be (the shape) versus how fragile timeline predictions are in fast-growing platform shifts.

## Source Notes

- Author: Apoorv Agrawal, partner at Altimeter Capital Management.
- Acknowledgements: Brad Gerstner, Sud Bhatija, Sanjiv Kalevar, Cobi B-Gantz, Omar Shaya, Jamin Ball, Vivek Goyal, Shreya Bhargava.
- Primary sources cited: NVIDIA Q4'24 data center revenue ($18.4B annualized); Coatue (cloud stack revenue); Intel + AMD CY2023 results (cloud semi GM); Meritech analysis (cloud apps GM); SemiAnalysis (NVIDIA margin commentary); internal Altimeter estimates for AI infra and app layers.
- Standard Altimeter / SEC-registered investment-adviser disclaimer applies.

---
title: "The Economics of Generative AI: Two Years Later"
author: Apoorv Agrawal (Altimeter Capital)
date: 2026-04-01
url: https://apoorv03.com/p/the-economics-of-generative-ai-two
source: "MS&E 435 foundational reading"
subtitle: "Semi is a one-player game. Apps is a two-player game. Infra is the only competitive layer."
companion_reading: apoorv-economics-genai-2024.md
---

# The Economics of Generative AI: Two Years Later

> "Semi is a one-player game. Apps is a two-player game. Infra is the only competitive layer."

This is Apoorv Agrawal's April 2026 update to his April 2024 essay "The Economics of Generative AI." It is the foundational reading for Stanford MS&E 435 (Economics of the AI Supercycle, Spring 2026). Agrawal is a partner at Altimeter Capital, and this analysis is the one he says he "comes back to more than anything else I've written because it's a reminder of the 'physics' of the AI industry."

## TL;DR — The Most Important Quantitative Claims

- **The AI ecosystem grew ~5x in two years**, from ~$90B in annualized revenue (Apr 2024) to ~$435B (Apr 2026). The top-line scaled massively; the *shape* barely moved.
- **Semi layer still captures ~70% of all AI revenues** ($300B of $435B) and **~79% of all gross profit dollars**. In the cloud stack, semis capture ~8% of revenue and ~6% of gross profit — "almost exactly the mirror image."
- **NVIDIA alone added $175B of incremental revenue over two years** — roughly 3x the size of the entire app layer today ($60B). Their data center segment is annualizing to ~$250B (last quarter: $62B).
- **Hyperscaler capex hit ~$443B in 2025, up 73% from $256B in 2024**, projected to exceed **$600B in 2026 with ~$450B (~75%) directed at AI infrastructure**.
- **Gross margin profile by layer:** Semis ~73%, Infra ~55%, Apps ~33%. Two years ago: Semis ~85%, Infra ~65% (ex-depreciation) / 25–30% (post-depreciation), Apps ~50–55%. **App-layer gross margins compressed by ~17–22 points** even as the layer 12x'd.
- **Apps grew 12x** (fastest in % terms) but added only ~$55B in absolute dollars vs. ~$225B for semis. **OpenAI + Anthropic combined ~$45B annualized = ~75% of the entire app layer.**
- **Profit-share migration is glacial:** Semis fell from 87% → 79% of gross profit (8 pts in 2 years). At that pace, "it would take well over a decade for the app layer to reach the kind of share that apps enjoy in cloud."
- **Custom silicon is the key swing variable.** Anthropic ordered up to **1 million Google TPU chips** (worth tens of billions). Amazon has **1.4M Trainium2 chips deployed** with a custom-chips business that "crossed $10B annual run rate, growing triple digits." TPU competition has reportedly **forced NVIDIA to cut pricing ~30% for some customers**.

## Stack Layer Breakdown (April 2026)

| Layer | Revenue (annualized) | Gross Margin | Gross Profit | Share of Total Revenue | Share of Total GP |
|-------|---------------------|--------------|--------------|------------------------|-------------------|
| Semi | ~$300B | ~73% | ~$225B (rounded; implied ~$219B) | ~69% | ~79% |
| Infra | ~$75B | ~55% | ~$40B | ~17% | ~14% |
| Apps | ~$60B | ~33% | ~$20B | ~14% | ~7% |
| **Total** | **~$435B** | — | **~$285B** | 100% | 100% |

> Note: Agrawal cites semis at "70% of all AI revenues" and "79% of all gross profit dollars." The percentages above are computed from his stated dollar figures and may differ slightly due to rounding in the source.

### Semi (~$300B) — "overwhelmingly NVIDIA"
- **NVIDIA data center: $62B last quarter → ~$250B annualized.** ~80% of the layer.
- **Broadcom AI semi business: ~$34B** (custom accelerators for Google, Meta, ByteDance).
- **HBM purchased directly by hyperscalers for custom chip programs: ~$25B.**
- Concentration is "extreme."

### Infra (~$75B) — the only competitive layer
- **Azure, AWS, GCP, Oracle each contribute $10–20B in AI-attributable revenue.**
- **CoreWeave: ~$6B.**
- **Baseten, Together, Modal** and other inference providers make up the rest.
- "Unlike the other layers, this one is relatively evenly distributed across the major clouds."

### Apps (~$60B) — concentrated in two companies
- **OpenAI + Anthropic ≈ $45B annualized combined ≈ ~75% of the layer.**
- Distant third: **coding AI (Cursor)**, then **agent companies: ElevenLabs, Glean, Sierra, Perplexity, Replit, Lovable, Harvey, Abridge, etc.**

## 2024 vs. 2026 Longitudinal Comparison

| Metric | Apr 2024 | Apr 2026 | Δ (2yr) |
|---|---|---|---|
| Total AI ecosystem revenue (annualized) | ~$90B | ~$435B | ~5x |
| Semi layer revenue | ~$75B | ~$300B | 4x; +$225B abs |
| Infra layer revenue | ~$10B | ~$75B | 7.5x |
| App layer revenue | ~$5B | ~$60B | 12x; +$55B abs |
| NVIDIA DC quarter run-rate | ~$18B/qtr (Jan-24) | ~$62B/qtr | ~3.4x |
| Semi share of revenue | ~83% | ~70% | -13 pts |
| Semi share of gross profit | ~88% (essay says "~90%" in subtitle) | ~79% | -8 to -11 pts |
| Semi gross margin | ~85% | ~73% | -12 pts |
| Infra gross margin | ~65% (pre-depr) / 25–30% (post) | ~55% | converging |
| App gross margin | ~50–55% (Anthropic est.) | ~33% | -17 to -22 pts |
| Top-5 hyperscaler capex | (not stated) | $443B (2025) → $600B+ (2026) | from $256B (2024) |
| Inning-style framing | Inning 1 (Semis) → expects Inning 3 by EOD | Stack flip "may take longer than 10 years" | thesis intact, timeline extended |

### The headline shift in framing

In 2024 Agrawal predicted the inverted pyramid would "flip over time, following the pattern of every prior platform shift" and that we'd reach "Inning 3 (Applications) by the end of the decade." By 2026 he writes:

> "I still believe the stack flips eventually. I'm just less sure about when… Over two years, infra and apps each gained about 4 points of profit share. Semis went from 87% to 79%. At that pace, it would take well over a decade for the app layer to reach the kind of share that apps enjoy in cloud."

He explicitly anchors to the cloud-stack analogy: **"The cloud stack took roughly 15 years to evolve from hardware-dominated to software-dominated. The AI stack may follow a similar timeline."**

## Key Arguments

### 1. The value chain is still inverted, and the AI vs. cloud comparison is a mirror image.
- **AI stack:** Semis 79% of gross profit, Apps ~7%.
- **Cloud stack:** Semis 6% of gross profit, Apps ~70%.
- "That gap is the core distortion between this supercycle and the prior one."

### 2. Growth dollars overwhelmingly accrued to the semi layer despite apps growing fastest in percentage terms.
- App layer grew 12x but on absolute dollars added only ~$55B.
- Semi layer added ~$225B; **NVIDIA alone added $175B** — "roughly 3x the size of the entire app layer today."
- Lesson: percentage growth at a small base ≠ value capture.

### 3. Capex is enormous but CEOs claim it's monetizing.
Agrawal stages three CEO defenses verbatim:
- **Andy Jassy (Amazon, Q4 2025 earnings, Feb 2026):** "As fast as we're adding capacity right now, we're monetizing it."
- **Sundar Pichai (Alphabet, Q4 2025 earnings, Feb 2026):** "We are seeing our AI investments and infrastructure drive revenue and growth across the board." But also acknowledged "elements of irrationality" in the current scale of AI investing.
- **Mark Zuckerberg (Meta, Q4 2025 earnings, Jan 2026):** "I think it's the right strategy to aggressively front load building capacity. In the worst case, we would just slow building new infrastructure for some period while we grow into what we build."

### 4. Custom silicon is the only credible threat to NVIDIA — and only Google's TPU has earned scale credibility.
Sorted by maturity in the essay:
- **Google TPU (most mature):** 7th-gen Ironwood now GA. **Anthropic ordered up to 1 million TPU chips, worth tens of billions.** Google now selling TPUs as merchant hardware. **TPU competitive pressure has reportedly forced NVIDIA to cut pricing ~30% for some customers.**
- **Amazon Trainium (scaling fast):** **1.4M Trainium2 chips deployed**, powering majority of Bedrock inference. Custom chips business **crossed $10B annual run rate, growing triple digits.** Trainium3 (3nm) in production, **nearly all supply committed through mid-2026.**
- **OpenAI custom ASICs + AMD:** Multiyear deal with **Broadcom for 10GW of custom accelerators starting 2026**. Separately, **6GW deal with AMD for Instinct MI450 GPUs.**
- **Microsoft Maia + AMD:** **Maia 200 deployed in Azure (Jan 2026)**, claims **3x performance of Trainium3 on inference**, now powering portion of ChatGPT workloads. Nadella says they will continue buying NVIDIA + AMD alongside Maia.
- **Meta MTIA (internal only):** MTIA v3 deployed for internal inference. **Acquired chip startup Rivos (Sept 2025) for RISC-V designs targeting 2026.**
- **Jensen's response:** dismissed custom ASICs as "noncompetitive," noting "a lot of ASICs get canceled" — and Agrawal concedes "He's not wrong historically :)"

### 5. The stack will eventually flip — but slower than 2024 Apoorv predicted.
- **For inversion:** either app layer keeps exploding OR semi layer gets cheaper.
- Both happening, but **"neither fast enough to change the shape within this decade."**
- Custom silicon is the swing variable. **Outside Google's TPUs, "no custom silicon program has proven it can compete with NVIDIA at scale for training workloads."**

## Predictions

1. **Stack flip timeline now extends past 2030**, possibly to a 15-year cloud-style arc.
2. **NVIDIA pricing will continue to compress** as ASICs mature (already ~30% cuts noted).
3. **Custom silicon will compress NVIDIA margins and shift profits up the stack** — *if* it scales beyond TPUs.
4. **The biggest open opportunity is still the application layer** — "That's where I spend most of my time."
5. **Semi gross margins will continue trending down** from ~73% (already down from peak ~85% in 2024).

## Quotable Lines

1. > "Semi is a one-player game. Apps is a two-player game. Infra is the only competitive layer." (subtitle / thesis)

2. > "The most profitable strategy in AI is still selling the shovels. :)"

3. > "Two years since, the AI ecosystem has grown roughly 5x, from ~$90B to ~$435B in annualized revenue. But what's remarkable is how little the shape of economics has changed."

4. > "Semis capture 79% of all gross profit dollars in the AI ecosystem. For comparison, in the cloud stack apps capture 70% and semis capture 6%. The AI stack is almost exactly the mirror image."

5. > "NVIDIA alone added $175B of incremental revenue. That's roughly 3x the size of the entire app layer today."

6. > "Over two years, infra and apps each gained about 4 points of profit share. Semis went from 87% to 79%. At that pace, it would take well over a decade for the app layer to reach the kind of share that apps enjoy in cloud."

7. > "I still believe the stack flips eventually. I'm just less sure about when."

8. > "The cloud stack took roughly 15 years to evolve from hardware-dominated to software-dominated. The AI stack may follow a similar timeline."

9. > "Outside Google's TPUs, no custom silicon program has proven it can compete with NVIDIA at scale for training workloads."

10. > "Competitive pressure from TPUs has reportedly forced NVIDIA to cut pricing ~30% for some customers."

11. > "As fast as we're adding capacity right now, we're monetizing it." — Andy Jassy, Amazon Q4 2025

12. > "We are seeing our AI investments and infrastructure drive revenue and growth across the board." — Sundar Pichai, Alphabet Q4 2025 (also citing "elements of irrationality" in current scale of AI investing)

13. > "I think it's the right strategy to aggressively front load building capacity. In the worst case, we would just slow building new infrastructure for some period while we grow into what we build." — Mark Zuckerberg, Meta Q4 2025

14. > "A lot of ASICs get canceled." — Jensen Huang (paraphrased by Agrawal as "not wrong historically")

15. > "The biggest open opportunity remains in the application layer. That's where I spend most of my time. But investors and builders should be clear-eyed about where the economics sit today. The most profitable company in AI is still the one selling the shovels."

## Implications

### For investors
- **Semi exposure (NVIDIA + Broadcom + HBM beneficiaries) remains the highest-quality way to capture AI dollars.** The "mirror-image" framing means betting on a fast app-layer flip is fighting the gradient of the data — 8 points of GP migration in 2 years is the empirical pace.
- **Infra is the only competitive layer.** Azure / AWS / GCP / Oracle / CoreWeave splits AI revenue 4–6 ways, so margins compress through competition rather than concentration. Pricing power lives in semis (one player) and in the apps duopoly (OpenAI + Anthropic).
- **App-layer concentration risk is severe.** $45B of $60B in two companies. The "long tail" (Cursor, ElevenLabs, Glean, Sierra, Perplexity, Replit, Lovable, Harvey, Abridge) is where venture-style differentiation lives but each is a small slice.
- **Custom silicon is the most important multi-year watchlist item.** TPU success → margin compression up-stack → app-layer GMs improve → flip accelerates. Failure → 15-year cloud-style timeline.
- **Capex sustainability:** $600B+ projected for 2026 with ~$450B AI-directed. If revenue per capex dollar disappoints, the semi-layer revenue line is at risk first.

### For the inference economics thesis
- **App-layer gross margin compressed from ~50–55% (2024) to ~33% (2026).** Even as apps 12x'd, COGS scaled faster. This is *the* inference economics story — token economics (compute COGS) eat margin even with scale, batching, distillation, and quantization.
- **The infra layer at ~55% GM is the canary.** Hyperscaler AI margins are below their software-layer cloud margins (~63%+) — proof that GPU depreciation and energy load on inference workloads are structurally heavier than CPU-era cloud.
- **Custom silicon's first-order effect is on inference TCO**, not training. Trainium2 powers "majority of Bedrock inference"; Maia 200 claims "3x performance of Trainium3 on inference." Inference is where the cost curve actually moves and where app-layer margin recovery has to come from.
- **The stack flip is gated on inference cost curves.** Until inference COGS / token falls fast enough to outpace usage growth, app-layer margins stay compressed. The 2024 essay listed levers (batching, distillation, quantization, MoE, non-transformer architectures, custom silicon) — by 2026 these are happening but not fast enough to invert the shape.
- **Two-player apps duopoly + concentrated inference demand = pricing power asymmetry.** OpenAI / Anthropic can sign 10GW Broadcom + 1M TPU + 6GW AMD deals because they have the volume; smaller app companies pay rack rates. This is a structural feature, not a transient one.

### For the "Compute Trades" / hyperscaler bottleneck thesis
- **Capex doubling YoY (2024 → 2025 → 2026) is real and CEO-defended on Q4 2025 calls.** Jassy + Pichai + Zuckerberg all on record.
- **Pichai's "elements of irrationality" line is the most important single phrase in the essay** for anyone tracking a possible capex correction.
- **Concentration of compute capacity is overwhelmingly NVIDIA today**, but the ASIC roadmap is funded and aggressive across all five hyperscalers. The "one-player game" in semi may not be one-player by 2028.

## Source Notes

- Author: Apoorv Agrawal, partner at Altimeter Capital Management.
- Original (2024) essay: companion file `apoorv-economics-genai-2024.md`.
- Quoted CEO comments are from Q4 2025 earnings calls (Jan/Feb 2026).
- Compute capacity chart sourced to Epoch AI (cumulative compute capacity in H100-equivalents).
- Standard Altimeter / SEC-registered investment-adviser disclaimer applies; this is informational only, not investment advice.

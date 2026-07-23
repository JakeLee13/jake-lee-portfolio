---
lecture: 1
title: "Intro to the Economics of Generative AI / Economics of the AI Supercycle"
course: "MS&E 435: Economics of the AI Supercycle"
institution: "Stanford University"
term: "Spring 2026"
speakers:
  - name: "Apoorv Agrawal"
    affiliation: "Partner, Altimeter Capital"
date_recorded: "April 2026 (course runs through May 28, 2026)"
url: "https://www.youtube.com/watch?v=-ubIUNA-zRA"
youtube_channel: "https://www.youtube.com/@MSE435EconomicsofAI"
course_site: "https://mse435.stanford.edu/"
foundational_reading: "https://apoorv03.com/p/the-economics-of-generative-ai-two"
topic: "Stack-layer economics of the AI supercycle; introduction to the value-distribution framework"
source_quality: "Medium-high. No verbatim transcript available; reconstructed from Apoorv's own April 2026 essay (the foundational reading), the course site, his LinkedIn / X posts, and several secondary write-ups (Threads, VentureCurator) that quote specific figures from the lecture."
---

## TL;DR

Apoorv Agrawal opens MS&E 435 by arguing that AI is the largest technology supercycle since the PC, internet, and mobile, and that the most striking thing about it is how *inverted* the value chain still looks two years in. Using updated numbers from his April 2026 essay "The Economics of Generative AI: Two Years Later," he shows the Gen AI ecosystem has grown roughly 5x — from ~$90B to ~$435B in annualized revenue — yet the shape of profit distribution has barely budged. Semis still capture ~79% of gross profit dollars (down only from ~87% two years prior); applications capture ~7%; infrastructure sits in the middle. That is the near-mirror image of the prior cloud cycle, where apps captured ~70% of revenue and semis only ~6–8%. The lecture sets up the rest of the course as a tour of each layer of the stack with one practitioner per week, with the central question being: when (if ever) does this cycle's profit pool rotate down the stack toward apps, and what would force it?

## Speaker Bio

**Apoorv Agrawal** is a Partner at Altimeter Capital, the Silicon Valley tech investment firm founded by Brad Gerstner in 2008 (now ~$10B+ AUM). At Altimeter, Apoorv works on the firm's core AI investments — including OpenAI and Glean — and has become one of the more public voices articulating Altimeter's "AI supercycle" thesis. He writes the Substack *Tailwinds* (apoorv03.com), where his April 2024 essay "The Economics of Generative AI" first laid out the layer-by-layer value chain analysis that has since been widely cited. The April 2026 follow-up — "The Economics of Generative AI: Two Years Later" — is the foundational reading for MS&E 435 and the centerpiece of Class 1. He has appeared on CNBC arguing that "OpenAI is the indisputable leader in the AI supercycle." MS&E 435 is the seminar version of that body of work, taught alongside guest practitioners from each layer: Sunny Madra (Groq → NVIDIA), Brad Gerstner (Altimeter), Ali Ghodsi (Databricks), Guillermo Rauch (Vercel), Sachin Katti (OpenAI infra), Tuhin Srivastava (Baseten), Eric Kauderer-Abrams (Anthropic), Chase Lochmiller (Crusoe), Yash Patil (Applied Compute), and Mati Staniszewski (ElevenLabs).

## Key Frameworks

### 1. The three-layer stack

Apoorv breaks the AI value chain into three layers and tracks revenue, gross profit, and gross margin at each:

- **Semis** — Nvidia, AMD, Broadcom, TSMC, HBM suppliers, custom ASIC vendors. The "shovels" of the cycle.
- **Infra** — hyperscaler clouds (AWS, Azure, GCP, Oracle), neoclouds (CoreWeave, Crusoe, Nebius, Lambda), inference platforms (Baseten, Together, Fireworks), the model labs themselves when sold via API.
- **Apps** — ChatGPT, Claude, Gemini consumer; Copilot, Glean, Cursor, ElevenLabs, Harvey, Perplexity, vertical agents.

He treats foundation-model labs as a hybrid that lives partially in infra (when they sell tokens) and partially in apps (when they own the surface, e.g., ChatGPT subscriptions). That choice matters for the math.

### 2. The "physics" of the supercycle

Apoorv's signature line — repeated across his essay and the lecture — is that this analysis is a reminder of *the physics of the AI industry*. Physics, because the distribution of value across layers behaves more like a slow-moving constant than a market that arbitrages quickly toward equilibrium. Two years of furious growth changed the shape of the pie only marginally.

### 3. The mirror-image cycle

The lecture's most quoted slide compares the AI stack to the cloud stack:

| Layer | Cloud cycle (rev share) | AI cycle (rev share) |
|---|---|---|
| Apps | ~70% | ~14% |
| Infra | ~22% | ~16% |
| Semis | ~6–8% | ~70% |

Apps and semis have effectively swapped places. Apoorv calls this the "core distortion" between this supercycle and the prior one — and it is the single best explanation for why Nvidia's market cap dwarfs every application company combined.

### 4. Competition geometry: "Semi is a one-player game. Apps is a two-player game. Infra is the only competitive layer."

This is the lecture's most memorable framing. Each layer has a different *shape of competition*:

- **Semis**: one-player game. Nvidia owns the merchant accelerator market with overwhelming share; everyone else (AMD, Trainium, TPU, MTIA, custom ASICs) is fighting for a single-digit slice. This is what produces the ~73% gross margins at the semi layer.
- **Apps**: two-player game *per category*. ChatGPT vs. Gemini in consumer chat; Cursor vs. Copilot in code; ElevenLabs vs. OpenAI voice in audio; Glean vs. Microsoft in enterprise search. App categories converge fast on duopolies because distribution and data flywheels compound, but you usually need exactly two for a market to exist.
- **Infra**: the only layer with real, live, multi-player competition. Three hyperscalers, a half-dozen credible neoclouds, several inference platforms, model labs themselves all renting capacity. That competition is what compresses margins (~55% gross margin range) — and is also why infra is the hardest layer to predict.

### 5. The Agency Loop (beyond layer-thinking)

In the second half of the lecture Apoorv pivots from the static layer view to a dynamic one. The real opportunity, he argues, isn't picking a layer — it's the **feedback loop between the layers**. A new app surface (e.g., agentic browsers, voice agents) creates a new shape of demand for inference, which forces a new shape of silicon, which enables a new kind of intelligence, which unlocks new app surfaces. He calls this *The Agency Loop*. The framing is meant to push students past the obvious "buy semis" conclusion of the static analysis and toward identifying which loops are starting to spin up.

## Quantitative Claims

These are the numbers Apoorv puts on the board (drawn from the April 2026 essay that anchors the lecture):

- AI ecosystem annualized revenue: **~$90B → ~$435B** in two years (~5x).
- Semis: **~70% of revenue, ~79% of gross profit, ~73% gross margins**.
- Infra: ~16% of revenue, ~14% of gross profit, ~55% gross margins.
- Apps: ~14% of revenue, ~7% of gross profit, ~33% gross margins.
- Two-year drift: semi gross-profit share went from **~87% → ~79%** (-8 points). Infra and apps each gained ~4 points.
- Absolute dollar gain over two years: semis **+~$225B**, apps **+~$55B**. The semi layer added more in absolute dollars than every other layer combined.
- App-layer growth rate: **~10–12x** in two years (fastest in % terms, smallest in $ terms).
- Hyperscaler capex: top five hyperscalers spent **~$443B** in 2025 (up 73% from $256B in 2024) and capex is projected to **exceed $600B in 2026**, with ~75% (~$450B) directed at AI infrastructure.
- Pace of profit-share rotation: at the current ~4 points / 2 years pace, it would take **well over a decade** for apps to reach the share they enjoy in cloud.

## Quotable Lines

- "AI is the biggest technology supercycle since the PC, internet, and mobile."
- "Semi is a one-player game. Apps is a two-player game. Infra is the only competitive layer."
- "The most profitable strategy in AI today is still selling the shovels."
- "I come back to this analysis more than anything else I've written because it's a reminder of the *physics* of the AI industry."
- "The shape of economics has barely changed. The pie got 5x bigger; the slices look almost identical."
- "The real opportunity isn't a layer. It's the loop between the layers — what I call the Agency Loop."
- "AI is the mirror image of cloud."

## Connection to the Broader Thesis

Class 1 is the lens through which every subsequent class is read. The course schedule maps neatly onto Apoorv's three layers, with each guest providing a "ground truth check" against the static framework:

- **Semis layer** — Sunny Madra (Class 2) brings the inference-silicon view from inside the merchant-accelerator monopoly.
- **Infra layer** — Chase Lochmiller (Crusoe) for neoclouds; Sachin Katti (OpenAI) for hyperscale-adjacent compute infra; Tuhin Srivastava (Baseten) for inference platforms; Ali Ghodsi (Databricks) for the data/AI platform layer.
- **Apps layer** — Guillermo Rauch (Vercel) on the developer surface, Eric Kauderer-Abrams (Anthropic) on vertical AI, Mati Staniszewski (ElevenLabs) on consumer voice, Yash Patil (Applied Compute) on agentic apps.
- **Capital allocator view** — Brad Gerstner (Altimeter), who appears alongside Sunny Madra in Class 2 and who Apoorv's framework is in many ways a formalization of.

The thesis the rest of the course interrogates: **Will the value pool rotate down the stack — toward infra and apps — fast enough to justify the current valuations at those layers?** Apoorv's prior is that rotation is happening but slowly, and that the right mental model isn't "when do apps win" but "which feedback loops compress the rotation timeline from a decade to a few years." Inference-time reasoning (the topic of Class 2) is one such candidate accelerant, because it explodes token volume and forces a rebuild of the bottom of the stack — which in turn changes the unit economics for everything above it.

For investors, the take-home is uncomfortable: the most defensible profit pool is still concentrated in one company, and the layers students are most excited about (apps, agents) are also the layers with the worst absolute dollar capture so far. For founders, the reframe is more hopeful: the apps layer is growing 10–12x while the semi layer is "only" growing 5x, so the *delta* is closing — just from a tiny base.

## Open Questions Left for the Course

1. Is the rotation logarithmic (slow forever) or sigmoidal (suddenly fast once apps cross some adoption threshold)?
2. Does inference-time reasoning expand the semis pool *more* than it expands the apps pool, paradoxically *worsening* the inversion before it improves it?
3. What's the "loop" that breaks the one-player game in semis — custom silicon at hyperscalers, ASIC startups, or something architectural (Groq-style disaggregation, photonics, wafer-scale)?
4. How much of "app" gross profit is really "model lab" gross profit hiding in a consumer wrapper (e.g., ChatGPT subscription revenue rolling up to OpenAI)?
5. If hyperscaler capex hits $600B+ in 2026, what is the implied revenue ramp at the apps layer required to ever justify the depreciation? (Apoorv hints this is the most important — and underdiscussed — question of the cycle.)

These are the questions the rest of MS&E 435 is built to test.

# MS&E 435 — Economics of the AI Supercycle

Knowledge base ingested from Stanford MS&E 435 (Spring 2026), taught by **Apoorv Agrawal** (Partner, Altimeter Capital). Course site: [mse435.stanford.edu](https://mse435.stanford.edu/) (note: SSL cert chain blocks direct fetch from this env, so the materials list was provided by the user). YouTube channel: [@MSE435EconomicsofAI](https://www.youtube.com/@MSE435EconomicsofAI). New lecture every Thursday through May 28.

## Folder map

```
mse435-stanford/
├── README.md                                     ← this file
├── lectures/
│   ├── class-01-intro-economics-genai.md         (Apoorv solo — stack-economics framework)
│   ├── class-02-madra-gerstner-inference.md      (Sunny Madra + Brad Gerstner)
│   └── class-03-crusoe-lochmiller.md             (Chase Lochmiller, Crusoe CEO)
├── readings/
│   ├── apoorv-economics-genai-2024.md            (foundational, 2024 baseline)
│   ├── apoorv-economics-genai-two-years-later.md (foundational, April 2026 update)
│   ├── apoorv-consumer-ai-part-1-usage.md        (consumer AI usage / market share)
│   ├── apoorv-consumer-ai-part-2-engagement.md   (engagement, retention, smile curve)
│   ├── apoorv-consumer-ai-part-3-time.md         (time spent, ad revenue thesis)
│   ├── generative-value-ai-datacenter-primer.md  (Eric Flaningam DC primer)
│   └── mckinsey-ai-infrastructure-future.md      (McKinsey institutional forecast)
└── synthesis/
    └── (synthesis docs added separately)
```

## Source-quality disclosure

The agents that ingested these materials hit two recurring blockers in this environment:

1. **Substack and Stanford domains return self-signed cert errors** — direct WebFetch fails. Working agents fell back to `curl -k` + an HTML parser.
2. **YouTube transcripts cannot be scraped via WebFetch.** The lecture files are reconstructed from secondary sources (Apoorv's foundational essay for Class 1; X/Threads/LinkedIn write-ups for Classes 2 and 3; Lochmiller's near-contemporaneous Sequoia/Acquired podcasts for Class 3). Each lecture file flags its source provenance at the top.

After ingestion, I audited the four Consumer-AI / foundational-essay files against verified raw HTML pulled via curl. The Part 1 and Part 3 files were rewritten from the verified source because the original drafts had reconstructed specifics from search snippets that did not all appear in the actual essays. Part 2, the 2024 foundational, and the 2026 "Two Years Later" foundational checked out as written.

## Reading order suggestion

For someone coming to the material cold, the most efficient path:

1. **[apoorv-economics-genai-2024.md](readings/apoorv-economics-genai-2024.md)** — establish the A-shape vs V-shape framework, the three-layer stack (Semis / Infra / Apps), and the "Innings" prediction (10 min)
2. **[apoorv-economics-genai-two-years-later.md](readings/apoorv-economics-genai-two-years-later.md)** — the load-bearing read: 5x ecosystem growth but the shape barely moved, semis still 79% of gross profit, "mirror image" of cloud (15 min)
3. **[class-01-intro-economics-genai.md](lectures/class-01-intro-economics-genai.md)** — Apoorv walks through the framework on stage; introduces "Agency Loop" and "one/two-player game" framing
4. **[class-02-madra-gerstner-inference.md](lectures/class-02-madra-gerstner-inference.md)** — Madra (ex-Groq, now NVIDIA) + Gerstner on inference economics; the Groq → NVIDIA $20B deal is empirical confirmation of "one-player game"
5. **[class-03-crusoe-lochmiller.md](lectures/class-03-crusoe-lochmiller.md)** — Crusoe as the "data center is the new unit of compute" archetype; speed-to-power as the binding moat
6. **[generative-value-ai-datacenter-primer.md](readings/generative-value-ai-datacenter-primer.md)** — value-chain map of the data-center stack (power → cooling → compute)
7. **[mckinsey-ai-infrastructure-future.md](readings/mckinsey-ai-infrastructure-future.md)** — institutional forecast: $6.7T total / $5.2T AI capex by 2030, 82 → 219 GW capacity
8. **Consumer AI series (1 → 2 → 3)** — usage, then engagement, then monetization. Read in order; Part 3 is the strongest standalone read if you only have time for one.

## The three load-bearing facts

1. **The mirror image (foundational essay).** AI stack: Semis 79% of gross profit, Apps 7%. Cloud stack: Semis 6%, Apps 70%. In two years of 5x growth, semi GP share fell only 8 points. App-layer parity with cloud is "well over a decade" away.

2. **App-layer GM compressed under usage growth.** Apps 12x'd ($5B → $60B) but gross margin fell from ~50–55% to ~33%. Apoorv's 2024 cost-reduction levers (batching, distillation, quantization, MoE, custom silicon) exist — but inference-COGS scaled faster.

3. **Speed-to-power is now the binding moat in infra.** Crusoe's Abilene phase: ~13 months vertical-construction-to-live vs. 3–5 year industry baseline, by collapsing the grid-interconnect bottleneck via co-developed gas generation. Hyperscaler capex hit $443B in 2025 (+73% YoY), projected $600B+ in 2026 with ~$450B AI-directed.

## Connection to existing knowledge base

These readings reinforce or update three existing perspectives:

- **[knowledge/perspectives/compute-trades/inference-demand-thesis.md](../perspectives/compute-trades/inference-demand-thesis.md)** — Apoorv's "two-player apps duopoly + concentrated inference demand" frame strengthens the demand-pricing-power asymmetry argument; the smile-curve evidence in Part 2 supports the durability case.
- **[knowledge/perspectives/compute-trades/inference-serving.md](../perspectives/compute-trades/inference-serving.md)** — Update: Groq → NVIDIA deal closed (~$20B technology licensing + leadership transfer). The "only credible non-NVIDIA inference accelerator" became NVIDIA. Reframe accordingly.
- **[knowledge/perspectives/compute-trades/investment-thesis.md](../perspectives/compute-trades/investment-thesis.md)** — Apoorv's quantitative pyramid (semis $300B/79% GP, infra $75B/14% GP, apps $60B/7% GP) is the cleanest single decomposition I've seen of where dollars actually sit today.

See [synthesis/](synthesis/) for the full mapping back to [content/blog/compute-trades.mdx](../../content/blog/compute-trades.mdx).

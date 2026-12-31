# Fact-check: compute-trades.mdx and its figures (checked 2026-12-30)

## Summary

1. The arithmetic breaks in places that carry the thesis: the neocloud margin is about 42%, not 70%; the two labs sum to 20 GW by end-2027, not "30+"; OpenAI's throughput is 100M tokens/sec, not 100K.
2. The portfolio weights sum to 95%, and memory is 10% in the table but "~15%" in the text.
3. The walk-through runs a Claude Opus 4.7 request on Llama-3 70B weights and GPT-4 token IDs. The dark-mode sentence is 8 tokens (not 7 or 4), and the RoPE explanation is backwards.
4. Several facts were wrong on publication day: Opus 4 price, Gemini 2.5 Flash pricing, EUV tool price ($380M is High-NA), Tesla-Samsung deal year, Mythos status, the Altman attack, Micron's HBM rank.
5. Much is now stale: capex is about $720-740B (not $600B), Anthropic is public, Nvidia supply commitments are $390B (not $90B), ASML guides 65 low-NA tools.
6. The April allocation fell about 13.5% from April 23 to December 29 (price only, weights rescaled to 100%), against SPY +3.9% and SMH -7.8%.
7. The path was +37% at the June 22 peak, then down 23% from April at the November 20 low. Only Micron rose (+48%).
8. Situational Awareness, the post's benchmark fund, lost 67% in July on leverage and sold its public book to Citadel.
9. Memory was tight as predicted (HBM sold out into 2027 or later), but the stocks peaked in June and the post had no view on financing, price peaks or politics.
10. The biggest unsupported claims: "~200 GW ceiling", "~100,000x spending", "~35% bear / ~30% return", the 40-50% blended lab margin.

## How to read this

- **Opened** = I fetched or computed it. **Search** = I saw only a search-result summary of the linked page; open it before quoting it. Many late-2026 sources are aggregators.
- **Own** = my arithmetic. **Background** = my own knowledge, not checked online.
- Line numbers are in `content/blog/compute-trades.mdx` unless a component file is named (all in `components/blog/`). Source dates are publication dates where known; everything was accessed 2026-12-30.

## Claims, ordered by severity

### A. Wrong, and it carries the thesis or the money

| Line | Claim as written | Verdict | Correct value | Source and date |
|---|---|---|---|---|
| 677 (also 361 of the source note) | $1.40/hr cost, $2.40/hr rent, "~70% gross margin" | wrong | (2.40 - 1.40) / 2.40 = 42%. 70% is roughly the markup (71%). The error is inherited from `knowledge/sources/compute-trades/dwarkesh-dylan-patel.md:361` | Own |
| 562-566 | Two labs at ~10 GW each by EOY 2027, so "30+ GW" against 20 GW global | wrong | 10 + 10 = 20 GW | Own |
| AllocationTable.tsx:14-78; mdx 967 | Weights; "~15% in memory"; 45+15+21+16+3 | wrong | Table sums to 95%. Memory is 10% (MU/SNDK). The other four groups match the text | Own |
| 671 | "Lumentum and Coherent as top-10 positions" | wrong | Coherent ($89M) is 12th of 29 in the filing and 11th in the post's own table. Lumentum is top-10 | [r40 Q4 2025 13F](https://r40.io/funds/situational-awareness/2025-q4/), Opened |
| 995 | Nvidia's "$90B+ long-term contracts ring-fence near-term margin" (also MarginStack.tsx:46) | wrong | These are supply commitments Nvidia owes its suppliers. They are a risk if demand falls, not protection. Now $390B (Oct 25, 2026), from $119B two quarters earlier | [Nvidia 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm), Search |
| 547, 550 | "tokens got 280x cheaper between 2023 and 2026 while aggregate spending rose ~100,000x"; elasticity near 3 | wrong / unsupported | The 280x is Nov 2022 to Oct 2024. No source for 100,000x, and it is implausible against lab revenue (hundreds of times, not 100,000). The elasticity of 3 falls with it | [Stanford AI Index 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report), 2025-04; Own |
| 530, 540 | 6B tokens/min is "~100K tokens/sec"; "~2,000 simultaneous users" | wrong | 100 million tokens/sec; about 2 million streams at 50 tok/s | Own |
| 910; EUVSupplyChain.tsx:21,30; frontmatter description | NXE:3800E "~$380M"; "$350-400M" per tool; "$380M machines that gate it all" | wrong | ~$380M is the High-NA EXE. Low-NA 3800E is estimated at ~$180-200M (ASML publishes no list price) | [search of trade press](https://www.tomshardware.com/tech-industry/semiconductors/asml-lithograpy-roadmap-examined-from-duv-to-hyper-na), Search |
| 460 | Opus "$5/$25 (Opus 4 through 4.7)" | wrong | Opus 4 and 4.1 were $15/$75. $5/$25 starts at Opus 4.5 | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), Opened |
| 493, 517; FiveMultipliers.tsx:7 | Gemini 2.5 Flash bills $0.60 thinking off, $3.50 on, "in real time" | wrong (ended June 2025) | One price since GA on 2025-06-17: $0.30 in, $2.50 out | [Google Developers Blog](https://developers.googleblog.com/gemini-2-5-thinking-model-updates/), 2025-06-17, Search |
| 866 vs AllocationTable.tsx:32 | SF2 yield "~40%" vs "55-60%" | wrong (inconsistent) | Pick one. Outside estimates were ~55%, near 60% by late Sept 2026; Samsung publishes none | [TechTimes](https://www.techtimes.com/articles/328228/20260930/samsung-foundry-2nm-yield-hits-60-chips-still-drain-more-power-snapdragon.htm), 2026-09-30, Search |
| 866 | Tesla $16.5B Samsung contract "(2024)" | wrong | Signed July 2025, runs to 2033 | [Tom's Hardware](https://www.tomshardware.com/tech-industry/samsungs-fab-roadmap-examined), Search |
| 575 | Mythos is unconfirmed: "Anthropic has neither confirmed nor denied publicly" | wrong | Announced 2026-04-07 (Project Glasswing), gated preview at $25/$125, which is 5x Opus 4.7 | [Anthropic Glasswing](https://www.anthropic.com/project/glasswing), 2026-04-07, Search |
| 580, 1027 | Altman home attack is unverified hearsay | wrong | Molotov cocktail on 2026-04-10, a 20-year-old arrested, Altman wrote about it. I did not check the second incident | [Al Jazeera](https://www.aljazeera.com/amp/news/2026/4/10/openai-ceo-sam-altmans-home-targeted-in-molotov-cocktail-attack), 2026-04-10, Search |
| 731 | TPU 3.5 GW with Broadcom is "trade-press estimates rather than primary disclosures" | wrong | Broadcom filed it on 2026-04-06: ~3.5 GW for Anthropic from 2027 | [The Register](https://www.theregister.com/2026/04/07/broadcom_google_chip_deal_anthropic_customer/), 2026-04-07, Search |
| 737 | Five "named" XPU customers: Google, Meta, OpenAI, Arm/SoftBank, ByteDance; "$10B TPU rack order" | wrong | The $10B and $11B orders were Anthropic (named on the Dec 2025 call), and Anthropic is missing from the list. Broadcom does not publish a named five | [TrendForce](https://www.trendforce.com/news/2025/12/12/news-anthropic-emerges-as-broadcoms-mega-client-margin-challenges-ahead/), 2025-12-12, Search |
| 822 | "Micron is #3 at ~21%" (mid-2025 data, TrendForce ~62% for SK Hynix) | wrong for that period | The 62/21/17 split (I believe Counterpoint Q2 2025) puts Micron #2. It is #3 again now: SK 44, Samsung 35, Micron 21 (Q3 2026) | Ranking: Own. Now: [JoongAng](https://www.koreajoongangdaily.com/business/samsung-narrows-gap-with-sk-hynix-in-hbm-market-in-q3-data/13020139), 2026-12, Search. Attribution: Background |
| ComputeIndexTracker.tsx:43 | Live tracker prices Samsung as `SSNLF` | wrong | SSNLF showed a flat $65.21 on every day since April 20. 10% of the index is frozen. Use 005930.KS or drop it | [Yahoo SSNLF](https://finance.yahoo.com/quote/SSNLF/history/), Opened |

### B. Wrong: the technical walk-through and arithmetic

| Line | Claim as written | Verdict | Correct value | Source and date |
|---|---|---|---|---|
| 29 vs 109, 163, 183; RequestPath.tsx | Sentence is "7 tokens" (49,993 others); elsewhere "4 dark-mode tokens" | wrong | "Add dark mode functionality to my blog." is 8 tokens in cl100k and o200k. 4 is only the lowercase fragment "add dark mode functionality" | tiktoken run, Opened |
| 265 | "our four-word dark-mode prompt" | wrong | 8 words | Own |
| 33 | "functionality" is one token | wrong | 2 without the leading space (line 109 says so) | tiktoken, Opened |
| 115, 135, 163, 199, 217, 237; RequestPath.tsx:82 and stations 05-09 | A `claude-opus-4-7` request is shown using Llama-3 70B layers, matrices, logits and KV sizes | wrong (conflation) | Anthropic does not publish Claude's architecture. Say "a stand-in open model" once, up front, or trace a Llama request | Own |
| 93, 109, 115; RequestPath station 04-05 | cl100k (GPT-4) IDs 723, 6453, 3941, 15293 index Llama-3's embedding rows | wrong | The IDs are right for cl100k only. They are not Llama-3's IDs (in cl100k they also are not Claude's) | tiktoken, Opened; Background for Llama |
| 87, 71 vs RequestPath.tsx:82 | "$3/M to $0.50/M" for a request to Opus 4.7 | wrong | $3 is Sonnet 4.6. Opus 4.7 is $5 in, so ~$0.79 amortized. Also "next twenty stations": there are 11 | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), Opened; Own |
| 145, 157; RequestPath.tsx:349 area | Low-frequency RoPE pairs spin fast; high-frequency barely move and carry long-range signal | wrong (reversed) | High-frequency pairs spin fast and encode local order. Low-frequency pairs spin slowly and carry long-range position | Own, from θ = pos · base^(-2i/128) |
| RequestPath.tsx:325-340 | Angle table: pair (32,33) 0.0145 and 1859; pair (64,65) 2.1e-4 and 26.9 | wrong | Pair (32,33): 0.0376 at pos 1, 4,814 at 128,000. Pair (64,65): 0.00141 and 181. Pos 3 rows change too | Own |
| RequestPath.tsx:300 | Llama-3 base 500,000 "raised from 10K to extend context to 128K" | wrong | 500,000 was already used by 8K Llama 3; 128K came from the 3.1 frequency rescaling (line 299 of the mdx) | Background |
| 157, 305 vs 298, 302 | RoPE extension costs "under 1%" vs "under 0.1%" | wrong (inconsistent) | YaRN paper figure is under 0.1% | [YaRN](https://arxiv.org/abs/2309.00071), 2023; Background |
| RequestPath.tsx:480, 493; mdx 229, 237 | Claude Code samples at T ≈ 0 with top-k/top-p on Opus 4.7 | wrong | Opus 4.7 rejects non-default temperature, top_p and top_k | [search](https://platform.claude.com/docs/en/release-notes/api), 2026-04, Search (developer write-ups; one says ignored, not rejected) |
| 211 | 16 GB of KV is "comparable to the weights themselves" | wrong | Weights are ~140 GB at BF16 (line 309). 16 GB is about 1/9 | Own |
| 207, 412 vs RequestPath.tsx:463 | 16-token block is "~80 KB" vs "5 MB" | wrong (inconsistent) | 5.2 MB across 80 layers (16 x 327,680 B), or 64 KB per layer | Own |
| 41, 261, 524; FiveMultipliers.tsx | 280-320 tokens per tool, so 50 tools = 30-60K | wrong | 50 x 300 = 15K | Own |
| 102 of RequestPath, 37, 29; FiveMultipliers.tsx:17 | Base payload is "5-8K", "~50,000 before you typed", "45K before the user types" | wrong (inconsistent) | Separate system prompt plus tools from conversation history, and use one number | Own |
| 183, 441; InferencePhases.tsx:7,20; RequestPath station 07 | Prefill MFU "50-70%" vs "~92%"; decode "~90% idle", "~28%", "5-15%", "under 1%" | wrong (inconsistent) | Pick one basis. Line 441's split (under 1% at batch 1, ~28% at batch 64) is the coherent one | Own |
| InferencePhases.tsx:24 | "~42 ms/token for Llama-3 70B at FP16 on H100" | wrong framing | 140 GB / 3.35 TB/s = 42 ms, but 140 GB does not fit one 80 GB H100 (8 GPUs: ~5 ms floor) | Own |
| 377, 389, 393 | NVLink vs InfiniBand: "~50x" and "20x" | wrong (inconsistent) | 1.8 TB/s vs 400 Gbps is 36x; vs 800 Gbps is 18x | Own |
| 313 vs 1021 | MLA is "~4x, not 14x" then "compresses KV ~14x per the DeepSeek-V2 paper" | wrong (inconsistent) | The paper's abstract says 93.3% less KV than dense DeepSeek 67B. I found no "14x" | [DeepSeek-V2](https://arxiv.org/abs/2405.04434), 2024-05, Search |
| 333 | vLLM `kv_cache_dtype="fp8_e4m3"` listed as INT8 KV | wrong | fp8_e4m3 is FP8. Check whether vLLM ships INT8 KV at all | Background |
| 413 | k=5, α=0.7 gives "~2.4x" | wrong | (1 - 0.7^6) / 0.3 = 2.94x | Own |
| 449 | "vLLM's 23x is against TGI v0.9 with continuous batching" | wrong | 23x is Anyscale's continuous batching vs naive serving (OPT-13B, one A100) | [Anyscale](https://anyscale.com/blog/continuous-batching-llm-inference), 2023-06, Search |
| 453 | 280x "in 18 months" | wrong by its own dates | Nov 2022 to Oct 2024 is 23 months | Own |
| 657 | "700W per Blackwell", 100K GPUs = 70 MW | wrong | 700 W is H100. B200 is ~1,000-1,200 W, so ~100-120 MW from GPUs | Background |
| 681 | Burry's "summer 2024 semiconductor short" on GPU depreciation | wrong | The depreciation argument is Nov 2025, with Nvidia and Palantir puts | [Fortune](https://fortune.com/2025/11/13/the-big-short-investor-closing-scion-ai-bubble-depreciation-explained/), 2025-11-13, Search |
| 784 vs HBMStackDiagram.tsx:50-52 | HBM4 "~2.5 TB/s" vs "1.6+ TB/s", 16-high, 48 GB | wrong (inconsistent) | JEDEC 8 Gb/s gives ~2 TB/s; shipping parts exceed 2.5. Launch stacks are 12-high | [heise](https://heise.de/-10643852), 2025-09, Search; 12-high is Background |
| 788 | Listed bandwidths are "sustained, not theoretical peaks"; refresh blocks a bank "several milliseconds" | wrong | They are peak (pins x rate). A refresh blocks for hundreds of nanoseconds | Background |
| 794-802 | Wafer-area penalty multiplies in the separate logic die; same bit density yet 1.7x larger die | wrong reasoning | The logic die is not on a DRAM wafer. Without it ~3.0x. The two density statements conflict | Own |
| 898 vs EUVSupplyChain.tsx:33 | Optics throughput "~2%" vs "6% total reflectivity" | wrong (inconsistent) | 0.7^11 = 2% | Own |
| 900 | Mo ~4 nm, Si ~2.8 nm | wrong (swapped) | Mo ~2.8 nm, Si ~4.1 nm | Background |
| 902 | 1 MW gives "a few watts" at 5e-5; 1000 W milestone is the CO2 drive laser | wrong | 5e-5 x 1 MW = 50 W. ASML's 1,000 W (Feb 2026) is EUV source power | Own; [TrendForce](https://trendforce.com/news/2026/02/24/news-asml-reportedly-demonstrates-euv-light-source-that-could-lift-chip-output-50-by-2030), 2026-02-24, Search |
| 908 | First production: NXE:3400B shipped 2019 | wrong | The 3400B shipped in 2017; 2019 is first volume production | Background |
| 924 | 1-2M passes per GW / 560K per tool = "2.5-4.5 tools/GW", midpoint 3.5 | wrong | That gives 1.8-3.6. Also uses 100 wph, then lists 200 wph as the input | Own |
| 613 | Alexa+ runs Claude on ">1M Trainium2 chips via Project Rainier" | wrong (conflation) | Rainier is Anthropic's cluster (500K, >1M target for all Claude training and inference). Nothing ties that count to Alexa+ | [AWS](https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster), 2025-10, Search |
| 826 | HDD head flies ~15 nm | wrong | Modern heads fly at a few nm. The source note repeats 15 nm (`hollick-how-data-is-stored.md:80`) | Background |

### C. Stale since April

| Line | Claim as written | Verdict | Now | Source and date |
|---|---|---|---|---|
| 529, 572 | Anthropic ARR ~$35-40B, +$10B/month | stale (April official figure was $30B on 04-06) | $47B May, $65B July, $81B Oct 31. Q3 revenue ~$17B, growth slowed to ~47% QoQ | [24/7 Wall St](https://247wallst.com/investing/2026/12/16/anthropic-just-hit-an-81-billion-run-rate-why-wall-streets-post-ipo-jitters-are-a-gift-2/), 2026-12-16, Search |
| MarginStack.tsx:95 (frontier labs "Private") | Anthropic is private | stale | IPO 2026-11-19 at $83, closed first day $97.17 | [Yahoo](https://finance.yahoo.com/technology/ai/articles/anthropic-begin-trading-110-per-164129490.html), 2026-11-19, Search |
| 573, 936-938; MarginStack.tsx:95 | ~35% leaked GM; 40-50% blended; 72% "upper bound" | stale, and the S-1 points the other way | H1 2026 revenue $16.29B, cost of revenue $2.38B, ~85% (functional cost lines, not a clean GM). Q3 operating loss ~$567M (Search) | [CNBC on the S-1](https://www.cnbc.com/2026/10/30/anthropic-ipo-s1-revenue-compute.html), 2026-10-30, Opened |
| 808; ComputeInsightCards.tsx:4-5 | Big-4 2026 capex "~$600B"; $180B to memory | stale | ~$720-740B guided (Amazon ~220, Alphabet 195-205, Microsoft ~170 CY, Meta ~135-145) | [deepfeed](https://www.thedeepfeed.ai/posts/2026-10-29-hyperscaler-capex-hits-supply/), 2026-10-29, Search |
| 578; AllocationTable.tsx:22 | TSMC 2026 capex "~$57B" / "$52-56B" | stale (57 was never the guide) | $60-64B, raised July 2026, held in Oct | [TSMC Q3 6-K](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000726/a3q26presentatione.htm), 2026-10-15, Search |
| 862; AllocationTable.tsx:22 | TSMC ~67% foundry share | stale | 74.0% in Q3 2026 | [TrendForce](https://www.trendforce.com/presscenter/news/20261210-13349.html), 2026-12-10, Search |
| 814 | CoWoS 40K wpm 2025, 90-110K target 2026 | stale | ~75-80K end-2025; 120-140K seen for 2026 | [TrendForce](https://www.trendforce.com/news/2026/06/15/news-tsmc-cowos-supply-demand-gap-reportedly-seen-narrowing-from-20-to-10-by-end-2026), 2026-06-15, Search |
| 810; MarginStack.tsx:46 | Nvidia "$90B+" commitments | stale | $390B | 10-Q above, Search |
| 723; GPUEvolution | Rubin is upcoming | stale | Shipping. Q3 FY27 revenue $115.8B, data center $107.6B, GM 74.8%, Q4 guide $130B at 71-72% | [Nvidia](https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027), 2026-11-17, Opened |
| 922; ComputeInsightCards.tsx:20; EUVSupplyChain.tsx:29; Scorecard.tsx:34; AllocationTable.tsx:16 | ~70 EUV tools in 2026; 80 in 2027; "~70 is a hard physics ceiling" | stale / wrong | 65 low-NA guided for 2026 (44 in 2025), capacity +30% in 2027 (~85), 2027 nearly covered. The rate is rising, so it is not a physics ceiling. NXE:3800F (260 wph) from 2027 | [ASML Q3 6-K](https://www.sec.gov/Archives/edgar/data/0000937966/000162828026048235/pressreleasefinancialresul.htm), [call](https://www.fool.com/earnings/call-transcripts/2026/10/14/asml-asml-q3-2026-earnings-call-transcript/), 2026-10-14, Search |
| MarginStack.tsx:5 | ASML GM ~50% | stale | 57.5% in Q3, ~56% for FY2026 (52.8% in 2025) | Same, Search |
| 926 | ASML ~30x forward | stale / unconfirmed | Latest dated reading found: 27x (Sep 4). Recheck on a live source | [GuruFocus](https://www.gurufocus.com/term/forward-pe-ratio/ASML), 2026-09-04, Search |
| 977-999; SAPortfolioTable | "Most recent 13F" | stale | Three filings later. Q1 (May): $13.7B, ~62% puts, including SMH, NVDA, TSM, ASML. Q2: $20.24B, 26 positions. Q3 (Nov 16): $1.58B, 9 positions (SHAZ, BE, NBIS, SNDK and DRAM calls) | [Q1](https://hedgefundalpha.com/news/leopold-aschenbrenner-situational-awareness-13f/), 2026-05, Search; [Q3](https://aistockwire.com/blog/aschenbrenner-situational-awareness-q3-13f-calls-bloom-nebius-sandisk-november-2026), 2026-11, Opened |
| 532; ComputeInsightCards.tsx:10; Scorecard.tsx:15 | H100 1-yr $2.35 | stale | No public SemiAnalysis contract value found after spring. Other indexes (different method): Silicon Data $3.06 on Nov 10. Crusoe on-demand raised to $4.50 on Dec 8 | [Rillor](https://rillor.com/insights/h100-rental-price-history-2023-to-2026), [Yahoo](https://finance.yahoo.com/markets/stocks/articles/crusoe-raises-h100-rents-15-213540884.html), Search |
| 531; CatalystWatch.tsx | Claude Code ~9.7% of commits, targeting 20% | stale / unsupported | SemiAnalysis published 4% (Feb 2026) with a 20% projection. 9.7% is an undated third-party tracker, not SemiAnalysis | [SemiAnalysis](https://newsletter.semianalysis.com/p/claude-code-is-the-inflection-point), 2026-02, Search |
| 505-508 | METR doubling ~4 months | stale | Mythos Preview at 16h+ (May), at the limit of the task suite. Estimates ~3.5-4.3 months. No newer official fit found | [search](https://officechai.com/ai/claude-mythos-shows-50-time-horizon-of-16-hours-on-metr-benchmark/), 2026-05, Search |
| 459, 467, 511 | Sonnet flat at $3/$15; Opus $5/$25 | stale | Sonnet 5.6 $2/$10, Opus 5.6 $4/$20, cache reads 5% of input. The "list prices held" argument needs redoing. Newer tokenizers emit ~30% more tokens | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), Opened |
| 329, 1021 | TurboQuant "Feb 2026", "2-3x"; stock move to be checked | wrong date / figure | Published 2026-03-24, claims at least 6x KV reduction. First day: SNDK about -6%, MU -3% | [TNW](https://thenextweb.com/news/google-turboquant-ai-compression-memory-stocks), 2026-03-25, Search |
| 613, 615 | iOS 27 is a coming catalyst; ChatGPT fallback is Siri's only tie to the thesis | stale / wrong | Siri AI announced June 2026 on Gemini, with heavy requests on Google Cloud Nvidia GPUs. Apple is not "HBM-neutral". The background-agent catalyst needs a fresh verdict | [TNW](https://thenextweb.com/news/apple-wwdc-2026-siri-ai-gemini-ios-27), 2026-06-08, Search |
| 743, 755 | Groq deal described; no Nvidia product from it | stale (also true in April) | Nvidia announced the Groq 3 LPU/LPX rack at GTC, 2026-03-16. So Nvidia now sells decode SRAM, which changes "specialists threaten Nvidia" | [The Register](https://www.theregister.com/2026/03/16/nvidia_lpx_groq_3/), 2026-03-16, Search |
| 745 | Cerebras S-1, IPO pending | stale | IPO at $185 on 05-13, closed first day $311; ~$98-119 in Oct-Nov | [iposcoop](https://www.iposcoop.com/the-ipo-buzz-cerebras-cbrs-prices-ipo-at-185-25-above-range/), 2026-05, Search |
| 751 | AMD hyperscaler adoption "remains thin" | stale / unsupported | Omits AMD's multi-gigawatt OpenAI and Meta deals | Background; verify |
| 818-822 | SK Hynix ~62% HBM | stale | 44% (Samsung 35, Micron 21), Q3 2026 | JoongAng above, Search |
| 868; Scorecard.tsx (18A "watch mid-2026") | Intel 18A yields unproven | stale | Yields reported rising (CEO ~70%); Q3 beat; Tesla named as a 14A customer; foundry still lost $1.9B in the quarter | [call](https://www.investing.com/news/transcripts/earnings-call-transcript-intel-beats-q3-2026-estimates-but-stock-sinks-93CH-4985498), 2026-10, Search |
| Scorecard.tsx:45 | HBM4 "production samples H2 2026" at SK Hynix | wrong | Mass-production ready 2025-09-12; HBM4 revenue from all three in Q3 2026 | [The Register](https://www.theregister.com/2025/09/12/sk_hynix_hbm4_mass_production/), 2025-09-12, Search |
| 914 | High-NA HVM 2026-2027 | open | Not verified either way | - |

### D. Unsupported claims that carry the thesis

| Line | Claim as written | Verdict | What is needed | Source |
|---|---|---|---|---|
| 627, 637, 924; ComputeInsightCards.tsx:19-20 | "~200 GW" ceiling; 700-tool fleet; 100 tools/yr | unsupported | One analyst's model. The post says "several hundred tools" (637) and "700" (924). Derivation is off (section B) | Own |
| 639 | Consumer-to-AI wafer shift is "tapped out" | unsupported | No source beyond Patel | - |
| 995 vs AllocationTable.tsx:40 | "Multiple compresses before revenue does"; "prices doubling" | unsupported | No source | - |
| 1019, 1029 | 10-15% demand-collapse odds; ~35% bear; ~30% expected return; "real alpha" | unsupported | No model. Remove or show the working | - |
| 970, 1029 | 0.6-0.7 correlation | unsupported as written | Realized mean pairwise daily correlation Apr 23-Dec 29 was 0.55 (range 0.20-0.87) | Own from Yahoo prices |
| 926, 971 | ASML hard ceiling "with no substitute"; AVGO, ORCL rationale | partly unsupported | Monopoly is fair; the ceiling number is not | - |
| AllocationTable.tsx:64 | CoreWeave "98% on 3+yr contracts"; "assets appreciate" | partly unsupported | Secondary source says >98% of 2025 revenue was committed contracts, ~5-yr average. Not "3+yr", and contracted revenue is not asset appreciation. Microsoft was ~67% of revenue | [Kalkine](https://kalkine.com/news/artificial-intelligence/coreweaves-668-billion-revenue-backlog-explained-what-take-or-pay-contracts-mean-for-investors), Search |
| Scorecard.tsx:29; CatalystWatch.tsx:5 | HBM prices "doubling YoY" | unsupported | Micron (Dec) says HBM annual pricing resets Jan 1 and HBM is still less profitable than standard DRAM. No doubling found | [Micron call](https://www.fool.com/earnings/call-transcripts/2026/12/18/micron-mu-q1-2027-earnings-call-transcript/), 2026-12-17, Search |
| Scorecard.tsx:55 | China "separated peaceful from reunification" in the 2026-30 plan | wrong on the evidence found | The plan keeps a chapter titled "Peaceful Development of Cross-Strait Relations and Advancement of National Reunification" | [SSE/Xinhua](https://english.sse.com.cn/news/newsrelease/voice/c/c_20260319_10812336.shtml), 2026-03-19, Search |
| 999 | "~$5B gross on ~$380M AUM" | wrong / unsupported | Fund reported ~$1.5B AUM in late 2025. $380M matches no source found (copied from `investment-thesis.md:391`) | Search summary citing Fortune; article URL not captured |
| 989 vs SAPortfolioTable.tsx:27 | Intel "common-equity and long-dated call options" vs "Calls only" | wrong (inconsistent) | Calls $746.8M; common is one share ($37) | r40 above, Opened |
| 1011 | "Adapted from Thiel's four monopoly sources" | unsupported | Thiel's four are technology, network effects, scale, brand. The ten questions do not map | Background |
| 87 | Latency would rise "~150 ms to ~3 seconds" | unsupported | No source | - |
| 79, 328 | Claude Code cache hit rate "84-92%" | unsupported | No primary source in the post | - |
| 361 | "Every frontier model released since mid-2024 is MoE" | unsupported | Line 361 itself says Opus is unconfirmed | Own |
| 532-533, 610-613 | Tesla AI5 memory; Realtime "16 audio tokens/sec", "5-10x" | unsupported | Not checked to a primary source | - |

### E. Confirmed

| Line | Claim | Source |
|---|---|---|
| 115, 275 | 128,256 x 8,192 x 2 = 2.10 GB; TP=8 rows 16,032 | Own |
| 199, 309 | 327,680 B/token; ~40 GB at 128K; MHA ~2.5 MB/token | Own |
| 377 | SGLang 52.3K in / 22.3K out per node, 96 H100 | [LMSYS](https://lmsys.org/blog/2025-05-05-large-scale-ep/), 2025-05-05, Search |
| 499 | o3 ARC-AGI cost revised to ~$30K/task, 172x compute | [TechCrunch](https://techcrunch.com/2025/04/02/openais-o3-model-might-be-costlier-to-run-than-originally-estimated), 2025-04-02, Search (the post's "~$3,000" at 518 is the old figure; say which) |
| 532, 683 | H100 $1.70 to $2.35 (+38%) | [SemiAnalysis index, via Spheron](https://www.spheron.network/blog/gpu-price-index-december-2026-h100-h200-b200-and-b300-rates/), Search |
| 745 | Cerebras pre-IPO details | Search, as above |
| 990-997; SAPortfolioTable | Q4 2025 position values and ~$5.5B total; SNDK +816% in shares (115,000 to 1,054,200) | r40, Opened; [Trendlyne via search](https://us.trendlyne.com/us/equity/holding-owner-lookup/2986604/0C0000FEE3/sandisk-corp/) |
| 993, 995 | SA's Q4 book had no ASML, TSMC or Nvidia | r40, Opened |
| AllocationTable.tsx:32 | Samsung $73B (110T won, facilities plus R&D, not capex alone) | [Bloomberg](https://www.bloomberg.com/news/articles/2026-03-19/samsung-to-spend-73-billion-on-chip-expansion-research-in-2026), 2026-03-19, Search |

## What happened since April

Raw material for a letter to readers. Prices: Yahoo Finance daily closes, April 23 to December 29, 2026, price only, no dividends, split-adjusted. Samsung is 005930.KS converted to USD with KRW=X. History pages: `https://finance.yahoo.com/quote/<TICKER>/history/`.

### What I said vs what the prices did

| Name | April weight | Apr 23 | Dec 29 | Return (USD) | Points of portfolio |
|---|---|---|---|---|---|
| ASML | 20% | $1,417.80 | $1,375.28 | -3.0% | -0.60 |
| TSM | 15% | $382.66 | $342.59 | -10.5% | -1.57 |
| Samsung | 10% | 224,500 won | 181,100 won | -10.7% (-19% in won) | -1.07 |
| MU | 5% | $481.72 | $712.35 | +47.9% | +2.39 |
| SNDK | 5% | $116.55 | $86.52 | -25.8% | -1.29 |
| NVDA | 14% | $199.64 | $140.11 | -29.8% | -4.17 |
| AVGO | 7% | $419.94 | $397.98 | -5.2% | -0.37 |
| CRWV | 4.5% | $117.42 | $56.46 | -51.9% | -2.34 |
| ORCL | 4.5% | $176.28 | $115.26 | -34.6% | -1.56 |
| COHR | 3.5% | $337.68 | $248.20 | -26.5% | -0.93 |
| LITE | 3.5% | $846.89 | $626.93 | -26.0% | -0.91 |
| INTC (stock, not calls) | 3% | $66.78 | $57.50 | -13.9% | -0.42 |

- Portfolio: **-12.8%** with the missing 5% held as cash, **-13.5%** rescaled to 100%.
- Same dates: SPY +3.9%, QQQ +3.6%, SMH -7.8%, SOX -4.4%.
- Peak +36.6% on June 22. Low -23% (versus April) on November 20.
- Intel calls: no strikes or expiry were stated, so their result cannot be computed. The stock hit $140.94 on June 22 and is below the April price now.

### What happened, in order

- **April to June:** run-up. Intel, Micron, SanDisk and SK Hynix more than doubled from April by the June peaks.
- **Late June to July:** memory-led chip sell-off; SOX had its worst month since 2008 by one count ([CNBC](https://www.cnbc.com/2026/07/29/chip-selloff-sk-hynix-samsung-softbank.html), 2026-07-29, Search).
- **July:** Situational Awareness fell 67%, hit margin calls and sold most of its public book to Citadel ([Bloomberg](https://www.bloomberg.com/news/articles/2026-07-30/situational-awareness-assets-fall-to-10-billion-after-losses), 2026-07-30, Search). Q3 -65%, still +88.5% for the year to September ([Euronext/WSJ](https://live.euronext.com/en/financial-news/situational-awareness-lost-65-after-fees-third-quarter-wsj-reports), 2026-11-26, Search). The post called the book "structurally fragile to timing errors". That call was right.
- **October-November:** Anthropic filed and listed. Nvidia's CEO stepped down (Nov 12) and was reinstated (Nov 23), with government investigations continuing ([8-K exhibit](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm), 2026-11-23, Opened). Key-person and government risk were not in the post.
- **US midterms:** data-center backlash became a campaign issue ([TrendForce](https://www.trendforce.com/presscenter/news/20261204-13338.html), 2026-12-04, Search). The post flagged this mechanism; that call was right. Verify individual race results before naming any.
- **December:** OpenAI reported to have missed internal user and revenue targets, which it disputes ([DCD](https://www.datacenterdynamics.com/en/news/openai-missed-revenue-and-user-targets-faces-internal-concern-over-meeting-data-center-spend-commitments-report/), Search). Memory price outlooks softened and the Pentagon took CXMT off its military-company list ([Yahoo](https://uk.finance.yahoo.com/news/memory-stocks-slide-pentagon-removes-144214517.html), 2026-12, Search). Congress passed a chip export-control bill; I could not confirm it was signed ([Legal500](https://legal500.com/intelligence/united-states/international-law/us-congress-passes-sweeping-export-controls-modernization-act-of-2026-targeting-ai-chips-and-compute-but-impacting-all-exporters), Search).

### Did the bottleneck rotate as predicted?

- **Memory, 2026-27: yes on supply.** Micron: HBM sold out for calendar 2027, price and volume fixed. SK Hynix: DRAM and HBM effectively sold out through 2029, Q3 operating margin ~80% ([SK Hynix 6-K](https://www.sec.gov/Archives/edgar/data/0002120882/000119312526461909/d166755d6k.htm), 2026-10-28, Search). Nvidia's $390B of commitments is mainly memory and manufacturing.
- **But the price of the constraint may be peaking.** NAND contract prices fell 8% in November and TrendForce sees DRAM rises slowing to 3-8% next quarter ([The Inference](https://theinference.org/article/nand-contract-prices-fell-8-in-november-the-first-drop-in-23-months-and-bnp-paribas-cuts-micron-s-target), Search). Stocks turned six months before any supply relief.
- **Foundry and packaging:** still tight. TSMC raised capex to $60-64B. CoWoS is expanding fast and the gap was reported narrowing.
- **ASML, 2028-30: too early to test.** 2027 capacity is nearly covered, and ASML is raising capacity, which argues against a fixed ceiling. Intel, TSMC and Samsung were not checked for High-NA adoption.
- **Power, marked "played": contradicted or at least reopened.** Several late-2026 analyses have power becoming the top constraint around 2028 ([vlsi.kr](https://www.vlsi.kr/en/ai-compute-bottleneck-shift-2028-en/), Search, low-quality source). The allocation has no power names, and SA still holds Bloom calls.
- **A layer the post missed: money.** Negative free cash flow (Oracle -$24B per [vestedfinance](https://vestedfinance.com/blog/us-stocks/oracle-q2-fy2027-results-cloud-revenue-jumps-80-free-cash-flow-falls/), Search; CoreWeave $46.9B debt per [sec-api](https://sec-api.io/insights/coreweave-crwv-q3-2026-earnings-132-5bn-backlog-4-6-gw-contracted-power-and-46-9bn-of-debt-sec-filing-analysis), Search) and backlog concentration now set the stock prices more than physical lead times do.

### Catalyst checklist, scored

| Signal | Status |
|---|---|
| CoWoS 90K+ wpm in 2026 | Met (analyst estimates) |
| ASML order book to 2028+ | Largely met for 2027; 2028 unclear |
| Anthropic adds >$4B ARR/month | Met on May to Oct averages ($6-9B/month) |
| H100 1-yr above $2.35 | Likely, but no like-for-like index found |
| METR doubling under 6 months | Met as of May; nothing newer |
| Claude Code >15% of commits | Not verifiable |
| SK Hynix/Micron HBM price doubles | No evidence |
| Anthropic 5+ GW by end-2026 | Not verifiable |
| **Bear: ARR growth under 10% MoM for 3 months** | **Possibly triggered:** $65B (July) to $81B (Oct) averages ~7.6% a month. Secondary figures; "July" date is approximate |
| Bear: H100 falls two quarters | Not triggered on what was found |
| Bear: 2027 capex guide under $600B | Not triggered; all four signal more than 2026 |
| Bear: TurboQuant-scale gain in production | Not verified |

The post's bear threshold (10% a month compounds to 3x a year) is so high that it can trigger on healthy growth. Reset it.

### What I got wrong, for the letter

- Nvidia was the biggest drag (-4.2 points) and CoreWeave the worst name (-52%).
- "Neoclouds are 2026 duration" had no exit date or rule, so nothing was sold.
- The four infrastructure and networking names (16% of the weight) lost 26-52% each.
- ASML, the "longest hold", held up best among the large weights.

## Could not verify

- Jensen's GTC 2026 "10,000x workload x 100x usage = 1,000,000x" (keynote not opened).
- Every Patel-only figure: $10B per GW per year, fleet GW per lab, 20 GW global, Gemini ~$5B ARR, iPhone DRAM $50 to $150, smartphone volumes, 30% of capex to memory, TSMC 2028 capex $100B (some analysts now say up to $105B), "3.5 tools per GW", Nvidia majority of N3 by 2027, A16 first customer. Check against `knowledge/sources/compute-trades/`.
- The 30% partner revenue share, 4-10x subscription cost and The Information's 40-50% blended margin.
- SemiAnalysis numbers behind paywalls: TCO, Ironwood cost advantage, ROCm CI coverage, InferenceMAX ratios; also whether InferenceMAX has been renamed.
- TPU Ironwood, Trainium3, Cerebras and SambaNova speeds, Groq 276 tok/s, Etched shipments, Tenstorrent $3.2B valuation and core-count change, MTIA roadmap, GR00T, Cortex 2.0, AI5.
- Ramp Inspect ~30%, OpenAI 900M weekly users (reports say the 1B year-end goal was missed), Sam Altman "10x a year" quote, a16z and Epoch figures, DeepSeek off-peak dates.
- ASML customer investments, Cymer price, SMIC 45K wpm, CHIPS $52.7B, Micron Crucial exit timing, CoWoS Nvidia share >50% for 2026-27.
- Samsung Q3 capex and final segment results; Lumentum and Coherent results; Oracle's OpenAI exposure today.
- Technical exposition not listed above was read but not all of it was checked externally. Rows marked Background need a source before publishing.

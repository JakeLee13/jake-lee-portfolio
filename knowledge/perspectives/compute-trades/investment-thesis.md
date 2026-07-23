# The AI Compute Investment Thesis — A Hedge-Fund-Grade Framework

**Objective:** Translate the demand-side (inference compute crunch) and supply-side (supply-chain bottleneck rotation) analyses into a concrete, investable portfolio framework. Written to the standard a serious multi-strat fund would apply: bottom-up bottleneck analysis, margin structure per layer, asymmetric sizing, correlation-adjusted risk, explicit bull/bear/base cases, entry signals, and exit logic.

**Source base for every claim:**
- `inference-demand-thesis.md` — the demand model (same folder)
- `inference-serving.md` — the serving-layer mechanics (same folder)
- `sources/compute-trades/dwarkesh-dylan-patel.md` — Dylan's primary framework (March 2026)
- `sources/compute-trades/semianalysis-scaling.md` — SemiAnalysis public corpus
- `sources/compute-trades/agentic-compute-demand.md` — demand-compounding math
- `sources/compute-trades/inference-serving-deep.md` / `sources/compute-trades/inference-economics.md` — serving + market

**This is research synthesis, not investment advice.** Size to what you can afford to lose.

---

## 1. The thesis in one paragraph

Inference demand is compounding ~1,000× per-task over 24 months through five stacked multipliers (reasoning, tool loops, multi-agent fan-out, MCP context, long-horizon runtime). Efficiency gains are real (~10×/year tokens-per-dollar) but lose the race. The supply chain builds X−1 while labs want X, and the binding constraint rotates up the stack each year (CoWoS 2023–24 → power 2024–25 → HBM + logic 2026–27 → ASML 2028–30). Each subsequent bottleneck has a longer lead time, so the gap *widens* over time. **Margin flows to whoever owns the layer that cannot be scaled on demand-signal timelines.** The portfolio is therefore a basket of bottleneck owners, weighted by asymmetry × time-horizon-to-constraint × pricing power, with explicit rotation logic as the bottleneck moves.

---

## 2. The margin stack — who captures what

The most important framework a serious investor needs for this space. At every layer, someone takes a cut.

| Layer | Example companies | Gross margin | Pricing power | Scalability | SA verdict |
|-------|-------------------|--------------|---------------|-------------|------------|
| **EUV tools** | **ASML** (monopoly) | 50%+ | "Won't raise price even when they should" | **Hard-capped: 70→100 tools/yr** | *The terminal bottleneck 2028–30* |
| **Metrology / etch** | Applied Materials, Lam Research, KLA, Tokyo Electron | 45–50% | Oligopoly | Constrained by ASML throughput | Understudied; indirect ASML beta |
| **Leading-edge foundry** | TSMC (67% share) | 50%+ | Rising ("doesn't fully price-take") | **Wafer-constrained at N3/N2** | *Structurally bullish* |
| **Advanced packaging (CoWoS)** | TSMC (primary), Amkor, SPIL, ASE | 40%+ (TSMC segment) | Nvidia reserved >50% of 2026–27 | **Capacity bottleneck** | 15K → 90K wpm trajectory |
| **HBM memory** | SK Hynix (62%), Micron (21%), Samsung (17%) | 50%+ and rising | "Double or triple price again" | **4× wafer area consumes DRAM supply** | *Structurally bullish* |
| **GPU / accelerator silicon** | NVIDIA (70%+ Blackwell share) | 75%+ | $90B LT contracts locked | Capped by TSMC CoWoS | *Bullish with caveats* |
| **Custom silicon** | Broadcom (Google TPU, MTIA), Marvell | 60%+ on custom | Rising as TPU/Trainium scale | Same TSMC constraint | *Bullish; TPU the biggest NVIDIA-bear call* |
| **CPU (Grace, Graviton, Axion)** | ARM IP; chipmakers | Varies | TSMC prefers CPU allocation over GPU | Less constrained | Overlooked indirect AI play |
| **Networking (scale-up)** | NVIDIA NVLink (integrated) | Part of NVDA | Bundled | — | — |
| **Networking (scale-out)** | Arista, Marvell, Cisco (SONIC) | 40%+ | Contested (Spectrum-X vs Arista) | Solvable | Selective |
| **Optical transceivers** | Coherent, Lumentum, Fabrinet | 30–35% | "More unreliable than GPUs" = consumables | Growing faster than GPU count | *Underpriced secular tailwind* |
| **Datacenter power / cooling** | Vertiv, Schneider, Eaton | 30–35% | Liquid cooling = mandatory on Blackwell+ | Constrained mid-term | *Best gains behind us but still bullish* |
| **Neoclouds** | CoreWeave, Nebius, Lambda, Together, Crusoe, Nscale | 45–55% at platinum tier | Rising 40% in 6 mo | Utilization-dependent | *Selective: ClusterMAX Platinum/Gold only* |
| **Hyperscalers (cloud)** | AWS, GCP, Azure, Oracle | 50%+ blended | Mixed | Massive capex commitment | — |
| **Inference serving layer** | vLLM, TRT-LLM, SGLang | N/A (OSS + closed-source) | Indirect | — | — |
| **Frontier labs** | OpenAI, Anthropic, Google DeepMind | **40–46% GM currently**, revised down from 70% target | Rising on Opus tier (Alchian-Allen) | Spending 2–3× revenue on capex | *Private; access via partners* |
| **Token resellers / wrappers** | Together, Fireworks, DeepInfra, Bedrock, Vertex | 10–20% open-source; 15–40% markup on closed | Commoditizing | Easy to enter | *Commodity* |
| **AI app layer** | Cursor, Perplexity, Glean, Cognition | Varies | Gross negative on power users | Brand + distribution | *Out of scope for this thesis* |

### The margin-flow observation

The framework cuts through a common misconception: **SV pitch-deck estimates overstate lab-level margins**. OpenAI/Anthropic actual 2025 blended GM is 40–46%, not 70%+. The "70% compute-only margin" circulates but is misleading — free tier and ChatGPT subscription economics drag fully-loaded margins down. **This reinforces the bottleneck-ownership thesis:** if labs aren't printing money yet, the margin is flowing further down the stack to where the supply is most constrained. Which is exactly where the capex is going.

### The pricing power test

For each layer, ask: *Can they raise price without losing volume?*

- **ASML:** yes, but culturally won't ("net benefit to customers" philosophy) — still, every tool ships at ~$380M and the order book is full through 2028.
- **TSMC:** rising price-taker behavior — 2nm wafers at $30K+, N3 capacity allocated years out.
- **HBM vendors:** *double or triple price again* (Dylan's word).
- **NVIDIA:** $90B LT contracts, Jensen's "X−1" margin discipline.
- **Neoclouds (top tier only):** H100 rates up 40% in 6 months.
- **Everyone else:** limited.

**Pricing power × scarcity × time-to-loosen = the conviction score for each position.**

---

## 3. The bottleneck rotation framework

The single most important investment concept in the thesis is that the binding constraint *moves over time*, and capital allocation should move with it.

### The rotation timeline (Dylan Patel's model)

| Year | Primary bottleneck | Secondary bottleneck | Peak investable window |
|------|---------------------|----------------------|------------------------|
| 2023 | CoWoS packaging | GPU allocation | TSMC (passed) |
| 2024 | GPU allocation | Power | Neoclouds early (passed) |
| 2025 | Power + data centers | HBM | VRT, CRWV (partially priced) |
| **2026** | **HBM + N3 logic wafers** | Scaling power | **SK Hynix, MU, TSMC, NVDA** |
| **2027** | **HBM4 + N2 wafers** | Advanced packaging | **SK Hynix, TSMC, NVDA** |
| **2028** | **ASML EUV throughput** | High-NA EUV introduction | **ASML (peak entry window)** |
| 2029 | ASML High-NA capacity | Alternative lithography R&D | ASML |
| 2030 | ASML (terminal) | Physical limits | ASML |

### Position-rotation logic

1. **Own the bottleneck you're in.** Today that's HBM (SK Hynix, Micron) and advanced packaging (via NVDA/TSMC exposure).
2. **Pre-position the bottleneck you're moving to.** The ASML window is 2028–30 but the *entry window* is now — positions at 30× forward are buying terminal-bottleneck rights.
3. **Underweight the bottleneck you just passed.** Power infrastructure (VRT, ETN) is already appreciating. Still bullish but asymmetry compressed.
4. **Size by time horizon matching conviction.** Neocloud positions can be shorter-duration (2026 plays). Foundry and memory are 2026–28 plays. ASML is the longest-hold.

---

## 4. The portfolio construction

Revised from the blog's existing allocation using the updated research.

### Core positions (80% of allocated capital)

| Weight | Ticker | Thesis | Time horizon | Catalyst |
|--------|--------|--------|--------------|----------|
| **15%** | **ASML** | Terminal bottleneck 2028–30; 700-tool fleet ceiling; High-NA ramp | 5+ yrs | Each tool order is a load-bearing data point |
| **12%** | **TSMC** | Sole leading-edge foundry; N2 ramp; CoWoS capacity; doesn't fully price-take | 3–5 yrs | N2 yield updates; CoWoS capacity guidance |
| **12%** | **NVIDIA** | 70%+ of Blackwell share; $90B LT contracts; Rubin roadmap; Groq acquisition | 2–4 yrs | Dynamo / InferenceMAX results; Rubin ramp |
| **10%** | **SK Hynix** (000660.KS) | 62% HBM share; HBM4 leader; Nvidia's primary memory supplier | 3–5 yrs | HBM4 qualification; price negotiation quarterly |
| **6%** | **Broadcom (AVGO)** | TPU/MTIA custom silicon; networking dominance; "the Google beneficiary" | 3–5 yrs | TPU v7/v8 revenue disclosure |
| **5%** | **Micron (MU)** | #2 HBM; CHIPS Act; TSV power-delivery innovation; Samsung's struggles = MU's tailwind | 2–4 yrs | HBM3E/HBM4 qualification wins |
| **5%** | **Samsung Electronics** (005930.KS) | Foundry turnaround option (Tesla $16.5B anchor); HBM supply tailwind regardless | 4–6 yrs | SF2 yields >60%; HBM3E re-qualification |
| **5%** | **ARM Holdings (ARM)** | Grace CPU, Graviton, Axion, Trainium all use ARM IP; AI-CPU thesis | 3–5 yrs | TSMC CPU allocation > GPU allocation |
| **4%** | **Coherent (COHR)** | Optical transceivers as consumables ("more unreliable than GPUs"); superlinear cluster scaling | 3–5 yrs | Scale-out cluster growth |
| **3%** | **Lumentum (LITE)** | Same as COHR; Situational Awareness LP's 4th-largest position | 3–5 yrs | Same |
| **3%** | **Applied Materials (AMAT)** | Etch/deposition; indirect ASML beta; less saturated than ASML | 3–5 yrs | Wafer-start guidance |

### Satellite positions (15% of allocated capital)

| Weight | Ticker | Thesis | Time horizon | Catalyst |
|--------|--------|--------|--------------|----------|
| **3%** | **Lam Research (LRCX)** | Etch partner to AMAT; same indirect beta | 3–5 yrs | Same as AMAT |
| **3%** | **CoreWeave (CRWV)** | Only Platinum-tier non-hyperscaler; 3-yr avg term; Jane Street-grade customers | 2–3 yrs | Utilization trends; customer wins |
| **2%** | **Vertiv (VRT)** | Liquid cooling mandatory on Blackwell+ | 2–4 yrs | Already partially priced |
| **2%** | **TeraWulf (WULF) / Cipher (CIFR)** | Crypto-miner AI pivots; Anthropic/Fluidstack pathway | 2–3 yrs | Capacity-build announcements |
| **2%** | **Oracle (ORCL)** | Stargate partner; aggressive GPU deployment; OpenAI backbone | 2–4 yrs | Stargate site progress |
| **3%** | **Fabrinet (FN)** | Optical contract manufacturer; LITE/COHR backbone | 3–5 yrs | Optical transceiver volume |

### Optionality / binary bets (5% of allocated capital)

| Weight | Instrument | Thesis | Time horizon | Catalyst |
|--------|-----------|--------|--------------|----------|
| **2%** | **Intel 18A call options** (long-dated) | Make-or-break foundry resurrection; PowerVia + GAA; Leopold's structural precedent | 2–3 yrs | 18A yield updates; customer wins |
| **2%** | **Cerebras IPO** (when available) | $10B OpenAI contract through 2028; inference-specific silicon thesis | 3–5 yrs | IPO filing |
| **1%** | **AMD (AMD) call options** | MI355X composability catch-up; asymmetric upside if ROCm closes gap | 2–3 yrs | ROCm CI coverage; FP4 wideEP disagg updates |

### Watchlist (not sized yet)

- **Arista Networks (ANET)** — scale-out networking ex-NVIDIA; battle with Spectrum-X
- **Marvell (MRVL)** — custom silicon for hyperscalers ex-Broadcom
- **Groq (private)** — NVIDIA's acquired LPX business; embedded in NVDA exposure
- **Together AI (private)** — Tier-2 ClusterMAX Gold; IPO candidate
- **Nebius (NBIS)** — Tier-2 Gold neocloud; already public
- **Nscale (private)** — sovereign AI neocloud
- **Fluidstack (private)** — Google TPU operator
- **Rapidus (private, Japanese)** — 2nm foundry bet; hard to access
- **Tenstorrent (private)** — RISC-V inference play

### Deliberately not owned (and why)

- **Meta MTIA exposure** — captured indirectly via TSMC. Meta's silicon strategy is internal; no clean public proxy.
- **OpenAI / Anthropic** — private, and the margin framework argues the value flows *to* the bottleneck suppliers, not the labs. Exposure via partners (Oracle for OpenAI; Amazon/Google via Bedrock-Vertex-Foundry for Anthropic).
- **Arm inference startups broadly** — thesis is silicon-layer; app layer is out of scope.
- **Pure-play power utilities** — bottleneck has moved past power per Dylan; VRT captures the remaining delta.

### Sizing philosophy

- **Max single-position size: 15%.** Even ASML, the highest-conviction terminal bottleneck, respects concentration limits.
- **Max sector concentration: 85%.** The 15%+ residual must be in uncorrelated assets (cash / treasuries / non-AI hedges).
- **Correlation is the hidden risk.** This entire portfolio is one macro bet. If AI demand curves flatten, everything moves against you simultaneously. **This must be the first risk a risk committee would flag.**

---

## 5. Bull / Base / Bear case framework per position

### ASML (15%)

**Bull case (40%):** EUV becomes the binding constraint by 2028. High-NA ramps cleanly. Every $380M tool ships with 50%+ margin. Order book visibility 5+ years. P/E stays at 30–35× as terminal-bottleneck premium holds. **+100% over 5 years.**

**Base case (50%):** EUV demand robust but not the 2028 floor. High-NA meets spec but ramp is slow. ASML trades at 25–30× forward. **+40% over 5 years.**

**Bear case (10%):** Chinese DUV multi-patterning advances materially (Huawei Ascend 920/930 generation); alternative lithography (nanoimprint? DSA?) meaningfully enters by 2030. **−20% over 5 years.**

**Expected value:** ~+55% over 5 years. Sharpe > 1.2. Conviction: **very high**.

### TSMC (12%)

**Bull case (45%):** N2 yields hit 70% by mid-2027; customers (Apple, NVIDIA, AMD, Broadcom) sign pricing escalators; CoWoS capacity fills 100% of demand through 2028. Dividend growth accelerates. **+70% over 3 years.**

**Base case (45%):** N2 ramps normally; pricing disciplined; Taiwan risk keeps multiple compressed. **+30% over 3 years.**

**Bear case (10%):** Taiwan geopolitical crisis (blockade, cyber, direct military); TSMC Arizona doesn't scale in time. **−40% to catastrophic.**

**Hedge:** Pair with TSMC's Arizona customers (Nvidia, Apple) and monitor US-China policy vectors closely.

### NVIDIA (12%)

**Bull case (40%):** Rubin ramp is smooth; InferenceMAX continues to show GB200/300 dominance; Dynamo platform locks in the software stack further. $90B LT contracts ring-fence margin. Maintains 75%+ GM. **+80% over 3 years.**

**Base case (50%):** Custom silicon (TPU, Trainium, MTIA) takes 15–20% share by 2028; Nvidia still grows absolute revenue but multiple compresses from 25× to 20× forward. **+35% over 3 years.**

**Bear case (10%):** Algorithmic efficiency breakthrough cuts HBM demand; or Chinese hardware (Huawei 920/930) gains material traction outside China; or trade-war cuts China revenue permanently. **−30% over 3 years.**

**Key monitor:** TPU v8/v9 performance; Dynamo vs SGLang / vLLM in real deployments; Chinese chip benchmarks.

### SK Hynix (10%)

**Bull case (45%):** HBM4 qualifies first at Nvidia; pricing doubles on next contract cycle; market share holds at 62%+. **+90% over 3 years.**

**Base case (45%):** Samsung and Micron catch up on HBM4; pricing rises but share erodes to ~55%. **+40% over 3 years.**

**Bear case (10%):** Algorithmic KV compression (TurboQuant scale) cuts HBM demand; memory cycle turns; 4–5 year shortage proves shorter. **−25% over 3 years.**

**Key monitor:** HBM4 qualification timing; Samsung's SF2 HBM integration; CXMT / China HBM progress.

### Broadcom (6%)

**Bull case (40%):** Google TPU revenue compounds (Anthropic 1M TPU deal, others); MTIA ramps; custom silicon breaks out of "behind the scenes." AI revenue >$40B by 2027. **+80% over 3 years.**

**Base case (50%):** Custom silicon grows but at measured pace; Google tries to disintermediate (partial success by 2027). **+30% over 3 years.**

**Bear case (10%):** NVIDIA locks up every hyperscaler via pricing concessions; custom silicon loses steam. **−15% over 3 years.**

### Micron (5%)

**Bull case (45%):** Samsung's HBM3E failures persist; Micron becomes the structural #2 (instead of #3); CHIPS Act plants provide US supply premium. **+120% over 3 years.**

**Base case (45%):** Samsung rebounds; Micron holds #2 position in HBM but not dominant. **+50% over 3 years.**

**Bear case (10%):** Commodity DRAM cycle turns hard; HBM share gains don't compensate. **−25% over 3 years.**

### Samsung Electronics (5%)

**Bull case (35%):** SF2 yields hit 60%+ in 2026; Tesla, Meta, AMD sign volume deals; Samsung foundry becomes viable TSMC alternative by 2028. HBM qualification turns around. **+70% over 5 years.**

**Base case (50%):** Foundry stumbles through; HBM supply tailwind (regardless of own qual) benefits. Conglomerate discount persists. **+20% over 5 years.**

**Bear case (15%):** SF2 stays stuck below 50% yield; loses generation; HBM qualification permanently damaged. **−25% over 5 years.**

### ARM (5%)

**Bull case (40%):** AI-CPU thesis plays out (Grace, Graviton, Axion, Trainium all using ARM IP); royalty rate rises as AI customers pay premium. **+80% over 3 years.**

**Base case (50%):** Steady royalty growth; AI capture works but slowly. **+25% over 3 years.**

**Bear case (10%):** RISC-V matures faster than expected; or Qualcomm-Apple-type disputes impact revenue. **−20% over 3 years.**

### Optical networking (COHR 4% + LITE 3% = 7%)

**Bull case (45%):** Cluster scaling becomes more superlinear as N_GPU hits 1M+ per cluster; optical volumes grow 2× GPU volumes; consumables nature of transceivers (cited by Dylan) drives replacement demand. **+100% over 3 years.**

**Base case (45%):** Steady growth in line with GPU fleet. **+40% over 3 years.**

**Bear case (10%):** Co-packaged optics disrupts the pluggable transceiver market faster than expected (2027+). **−20% over 3 years.**

**Key monitor:** co-packaged optics timing; InfiniBand vs Ethernet share; Arista-NVIDIA relationship evolution.

### AMAT + LRCX (3% + 3% = 6%)

**Bull case (40%):** Fab expansion drives WFE revenue growth through 2028; indirect ASML beta without the terminal-bottleneck premium. **+60% over 3 years.**

**Base case (55%):** Steady growth. **+25% over 3 years.**

**Bear case (5%):** WFE cycle turns hard. **−30% over 3 years.**

### CoreWeave (3%)

**Bull case (35%):** Enterprise adoption (Jane Street-type customers) scales; utilization stays >85%; debt-financed model compounds capital. Acquisition target. **+100% over 2 years.**

**Base case (45%):** Growth continues but competition from Oracle, AWS, Azure intensifies. **+30% over 2 years.**

**Bear case (20%):** GPU rental pricing finally inverts; utilization drops below 55% breakeven. **−50% over 2 years.**

**Why it's satellite not core:** debt structure is fragile; binary-ish.

### Intel 18A calls (2%, optionality)

**Bull case (30%):** 18A yields hit 70% by 2026; Intel wins a major hyperscaler customer (Microsoft leading candidate); stock triples. Calls 10–20×. **+1000–2000% on the option.**

**Base case (50%):** 18A works but doesn't win major external customers; Intel foundry stays sub-scale. Calls expire worthless. **−100%.**

**Bear case (20%):** 18A yields stay sub-50%; Intel foundry exits leading-edge. Calls expire worthless. **−100%.**

**Expected value:** ~+200% weighted. Binary structure is correct — maximum asymmetry, defined loss.

### Portfolio-level expected return

Weighted bull/base/bear across positions: **~+45–55% over 3 years in the base case, +100%+ in the bull case, −15–25% in the bear case.** Sharpe depends heavily on correlation assumption. **In this portfolio, correlation is ~0.6–0.7 across positions** — this is the most important risk number on the page.

---

## 6. Entry signals — what to watch quarterly

### ASML signals
- Every quarterly High-NA tool ship count
- Order book extension / booking visibility
- China export control updates
- Cymer source output milestones (500W → 1000W)

### TSMC signals
- N2 yield guidance at quarterly calls
- CoWoS capacity guidance (target: 90K+ wpm 2026, 110K+ 2027)
- Apple vs Nvidia N2 allocation split
- Arizona fab progress
- A16 test chip updates

### NVIDIA signals
- Dynamo platform adoption metrics (vLLM/SGLang vs Dynamo)
- Rubin tape-out to volume timing
- GB200 NVL72 reliability reports (15% RMA rate needs to come down)
- CoWoS allocation from TSMC (50%+ current)
- Custom silicon erosion: what share of hyperscaler capex is custom vs Nvidia quarter-over-quarter

### HBM signals (SK Hynix, Micron, Samsung)
- HBM3E 12-Hi qualification by Nvidia (each vendor tracked separately)
- HBM4 spec execution (2048-bit, 2.5 TB/s targets)
- Contract pricing direction (Dylan: "double or triple again")
- Samsung SF2 yield updates (60% threshold)
- CXMT capacity additions

### Neocloud signals
- H100 rental pricing direction (currently $2.35/hr, rising)
- B200 rental pricing (currently up to $14/hr spot)
- ClusterMAX tier updates quarterly
- CoreWeave customer concentration (Microsoft, Meta)
- Debt structure changes

### Custom silicon signals
- TPU v8 launch timing and specs
- Trainium 3 launch (Q4 2026 target)
- MTIA generation-3 details
- Anthropic / OpenAI / Meta custom silicon announcements

### Demand-side signals (the leading indicator)
- **Anthropic monthly ARR additions** (Dylan: $4B Jan, $6B Feb — if this slows, reassess)
- **OpenAI token volumes** (currently 8.64T/day — watch trajectory)
- **Claude Code commit share** (4% → 9.7% → target 20% by EOY 2026)
- **METR task horizon doubling time** (currently 4 months, was 7)
- **ARC-AGI compute-per-accuracy curve** (any plateau = bear signal)

### Macro signals
- Hyperscaler capex (Big-4 2026 capex = $600B; any downward revision = sentiment shift)
- China-Taiwan tension escalation
- Export control updates (especially HBM and EUV subsystems like VAT Group)
- Power availability constraints (Dylan says "solved" — watch for reversion)

---

## 7. Exit logic

You exit a bottleneck position when one of four things happens:

1. **The bottleneck visibly loosens.** Capacity catches up; pricing power erodes; utilization falls. Rotate capital down the list.
2. **The demand thesis breaks.** METR doubling stalls; Anthropic ARR growth decelerates meaningfully; labs publish compelling algorithmic-efficiency breakthroughs that actually dent HBM demand (not just spike a news cycle). **This is the bear case.**
3. **Your position becomes the top-heavy concentration.** If ASML runs to 45× forward, trim. Let winners run but don't let them dominate.
4. **A better bottleneck emerges.** If a *new* constraint rotates into view that wasn't on the 2023–2030 timeline, that's an opportunity to rotate rather than add.

### What's NOT an exit signal

- **Quarter-to-quarter volatility.** These are 3–5 year theses.
- **One bear research report.** Michael Burry shorted GPUs on depreciation. Dylan showed GPUs are *appreciating*. Don't sell conviction to noise.
- **Consensus agreeing with you.** Counter-intuitive but important — when everyone is bullish on NVDA, you don't sell (conviction holds), but you *don't add* (asymmetry compressed).

---

## 8. Risk framework

### Position-level risks (priced in)

- Single-company execution risk (NVDA Blackwell reliability, Samsung SF2 yields, etc.)
- Cyclicality (memory, WFE historically cyclical)
- Customer concentration (CoreWeave → Microsoft; TSMC → Apple+Nvidia; SK Hynix → Nvidia)

### Portfolio-level risks (most dangerous)

1. **Correlation risk (the #1 risk).** This entire portfolio is one macro bet on AI compute demand. ~0.6–0.7 correlation across positions means they all move together. **Size accordingly.** Adding "more names" in AI doesn't diversify.

2. **Demand-collapse scenario.** The "dot-com 2.0" case. Anthropic and OpenAI revenue flatlines; capex cycle gets called overbuild; multiple compression hits every name simultaneously. Base-rate probability: ~10–15%. Hedge: OTM puts on high-beta names (NVDA, CRWV, TSMC calls as hedge fund do, not retail).

3. **Algorithmic-efficiency shock.** TurboQuant-scale breakthrough that actually reduces HBM demand (not just spikes a news cycle). Base-rate probability: ~10%. Hedge: don't oversize memory single-name.

4. **Geopolitical shock.** Taiwan incident. Base-rate probability: ~5–10% over 5 years per broad geopolitical consensus. Hedge: Samsung + Intel + ASML Arizona-TSMC exposure is the partial hedge, but no clean hedge exists. Size TSMC to what you can afford to lose.

5. **Regulatory shock.** Antitrust on NVIDIA (low probability but possible); export controls expanding to allies (moderate probability); CHIPS Act reversal (low probability, bipartisan support). Hedge: diversified geographic exposure.

6. **Tech-stack obsolescence.** Transformer architecture gets replaced by something fundamentally different that doesn't need HBM (Mamba / SSM at scale). Base-rate probability: ~5% over 5 years. Hedge: no clean hedge; this is tail risk.

### The risk-matrix pricing check

Cumulative bear probability (sum of these independent-ish risks):
- Demand collapse: 12%
- Algo shock: 10%
- Geopolitical: 8%
- Regulatory: 5%
- Stack obsolescence: 5%
- **Stacked bear probability: ~35%**

The portfolio should return ≥+80% in the base+bull scenarios to clear a 35% chance of -30% drawdown. Our base case is +45% and bull is +100%. **Weighted expected return ≈ +30% over 3 years after risk-adjustment. Acceptable but not spectacular — reflects fair pricing of a well-understood thesis.**

This is why the real alpha is **timing the rotation** and **sizing the asymmetric bets** (Intel calls, Cerebras IPO, early neocloud entry), not just the core positions.

---

## 9. Comparison to Situational Awareness LP

Aschenbrenner's fund (~$383M AUM, $5.5B gross exposure, ~14× leverage) is the clearest public comp. Our framework differs in the following ways:

**Where we agree:**
- Physical infrastructure over algorithms — SA holds zero model company equity
- Memory as accelerating bottleneck (SA's 816% increase in SanDisk)
- Optical networking underappreciated (Lumentum is SA's 4th largest)
- Intel structure: common equity + long-dated calls for binary payoff

**Where we diverge:**
- SA has **no ASML, no TSMC, no Samsung Foundry.** Our framework allocates ~30% to these. SA likely thinks foundry is correctly priced; we disagree — the 2028–30 ASML window and the 2026–27 TSMC N2 window are the clearest margin-capture opportunities.
- SA has **no Nvidia** — zero direct exposure. We have 12%. SA may be betting margin migrates from chip designers to infrastructure providers; we think NVDA's $90B LT contracts and CoWoS reservation make near-term margin durable.
- SA is heavily weighted to neoclouds and Bitcoin miners (CRWV $1.2B, Core Scientific $419M, IREN $329M, Applied Digital $278M, Cipher $155M). We have lighter neocloud exposure (3% CRWV + 2% WULF/CIFR).
- SA's ~14× leverage means structural fragility to timing errors. **Our framework is unlevered.** This halves upside but removes a critical failure mode.

**The SA signals we incorporated:**
- SK Hynix + Micron + Samsung (memory)
- Lumentum + Coherent (optical)
- Intel calls (not common) — correct asymmetric structure
- Neocloud *selectivity* (only Platinum/Gold tier)

---

## 10. The hedge-fund pitch (one page)

**Thesis:** AI inference demand is compounding ~1,000×/2 years through stacked multipliers (reasoning, agents, multi-agent, MCP, long-horizon) while efficiency compounds 10×/year. The gap opens faster every quarter. The AI compute supply chain builds X−1 while labs want X, and the binding constraint rotates up the stack with increasingly long lead times. By 2028–30, the binding constraint is ASML — whose production ceiling is physics. Margin flows to bottleneck owners.

**Structure:** Long-biased 100% equity portfolio, unlevered, core-satellite. ~80% in 11 core positions spanning the margin stack (EUV tools, leading-edge foundry, advanced packaging, HBM, GPU, custom silicon, ARM IP, optical networking, WFE). ~15% in satellites (neoclouds, crypto-miner-AI pivots, hyperscaler partners, optical backbone). ~5% in asymmetric options (Intel 18A, Cerebras pending IPO, AMD turnaround optionality).

**Edge:** The rotation is the edge. Passive AI ETFs (IGPT, BOTZ) capture the theme but don't weight by bottleneck tightness or rotate as the constraint moves. SemiAnalysis research + transcript extraction from primary sources (Dylan on Dwarkesh, InferenceMAX benchmarks, Anthropic engineering blog) provides informational edge that public equity research does not.

**Expected return:** +30–55% over 3 years base case (risk-adjusted), +100%+ bull case, −15–25% bear case. Sharpe 0.8–1.2 depending on correlation assumption.

**Key risk:** Correlation. This is one macro bet on AI compute demand. Size accordingly. Do not confuse 11 names for 11 independent theses.

**Trigger to scale up:** Confirmation of 2026 bottleneck (HBM pricing doubling per Dylan); Anthropic hitting 5+ GW EOY 2026; Nvidia CoWoS reservation >50% 2027; ASML High-NA tool bookings through 2028 extending.

**Trigger to scale down:** METR horizon doubling stalls past 12 months; H100 rental prices fall (not rise) for two consecutive quarters; Anthropic monthly ARR growth decelerates to <10% month-over-month for 3 consecutive months; material algorithmic-efficiency breakthrough (TurboQuant-scale but with real deployment).

**Benchmarks to beat:** S&P 500 IT sector; SOXX; IGPT. Absolute: 15% net annualized over 3 years.

---

## 11. What this means for the blog post

Three concrete additions to `content/blog/compute-trades.mdx`:

1. **Bottleneck rotation frame.** The post currently presents the bottlenecks as a timeline but not as a *rotation with investment implications*. Add explicit "where does capital move as the constraint moves" framing. The rotation timeline table above should appear in the post.

2. **Margin stack table.** The post has an allocation table but no *why* — the margin stack table (section 2 of this document) is the "why" that makes the allocation defensible. Include a simplified version in the post.

3. **Demand math, not demand narrative.** The post has a "demand accelerant" section that's prose. Replace with the specific five-multiplier framework from `inference-demand-thesis.md` + the compounding table. This makes the demand thesis *observable* rather than speculative.

Details in the updated `blog-revision-proposal.md`.

---

## 12. Structural premises (from the 2024 Asianometry × Dylan interview)

The October 2024 Dwarkesh episode with Jon Y (Asianometry) + Dylan Patel is the structural foundation this entire thesis rests on. While the March 2026 Dylan-solo interview provides the numerical updates (bottleneck rotation, lab capacity, H100 appreciation, transaction data), the 2024 episode explains *why the industry has its current shape* — premises the 2026 episode presupposes. Every investable position in this framework is built on one of these structural claims.

### Premise 1: The 70/25/5 stratification is the moat

Dylan on Dwarkesh (Oct 2024): *"Every industry [layer] has anywhere from 1 to 3 competitors and pretty much the most competitive it gets is like 70% share, 25% share, 5% share … in any layer of manufacturing chips, anything — chemicals, different types of chips. But it used to be vertically integrated."*

**Investment implication.** The 70/25/5 pattern is observable at every layer:
- Foundry: TSMC 67% / Samsung 7% / Intel + SMIC residual
- HBM: SK Hynix 62% / Micron 21% / Samsung 17%
- EUV: ASML 100% (the extreme case)
- GPU: NVIDIA 70%+ / AMD + custom residual
- Advanced packaging: TSMC CoWoS dominant / Amkor + SPIL + ASE catching up

**The #1 in each layer captures durable margin because the stratification is structural, not cyclical.** Aggregated demand across all players funds each next node at the #1, which widens the gap. The #2s are viable businesses but margin-compressed. The #3+ usually lose money on leading-edge and make it back on trailing-edge.

**Portfolio implication.** Core long positions concentrate in the #1s per layer (ASML, TSMC, NVIDIA, SK Hynix). Satellite positions in the #2s when structural change is possible (Micron in memory; Samsung as foundry option).

### Premise 2: "N2 is a monstrosity that shouldn't exist"

Dylan: *"You had to aggregate more demand from all the customers to fund the next node… there's no room in the market for an N2… economically you could make an argument that N2 is a monstrosity that doesn't make sense economically and should not exist in some ways without the immense single concentrated spend of like five players in the market."*

**Why it matters.** Only five players globally can afford leading-edge N2 silicon: Apple, Nvidia, AMD, Qualcomm, Broadcom (with MediaTek stretching for mobile). Any broader industry pulling back — Apple slowing iPhone refresh; Qualcomm/MediaTek settling for N3-plus — and TSMC's N2 economics break.

**The critical dependency:** Nvidia's growth is the load-bearing reason N2 works. If Nvidia underperforms, TSMC can't fund N2 → A16 → A14. If Nvidia overperforms, TSMC's pricing power expands (which is what's happening, per the 2026 episode: "doesn't fully price-take").

**Portfolio implication.** TSMC long is partially a NVIDIA-demand bet in disguise. Hedge accordingly — the TSMC + NVDA correlation is higher than the raw return correlation would suggest.

### Premise 3: Apple's share is draining to Nvidia

Dylan (2024): *"Right now I think 5% of TSMC's N5 is Nvidia. [By 2028] could be 60–70–80%, yeah no problem."*

The 2024 episode's most investable prediction has already partially materialized in the 2026 numbers (Dylan confirmed in March 2026 that Nvidia is "getting majority of N3 wafers, not Apple"). This is the single cleanest signal of margin migration.

**Portfolio implication.** Apple-growth indicators lose correlation with TSMC. Nvidia-growth indicators become the dominant TSMC signal. Watch quarterly node-allocation disclosures.

### Premise 4: Nobody understands the whole stack

Jon: *"It's an unholy concoction … no one knows what's going on because there's an abstraction layer between every single layer."*
Dylan: *"They all have Gell-Mann amnesia. They're all in this single well, right? They're digging deep … but they don't know the other stuff well enough. Nobody knows the whole stack."*

**Why it matters for investors.** This is the single biggest edge a stack-aware investor has over sector-specific analysts. Most semiconductor analysts cover *one layer* (foundry, memory, equipment, GPU, networking). Most AI-application analysts cover *one abstraction up*. The investor who can *map demand signals at the application layer to supply constraints at the fab/tool layer* has asymmetric information.

**Portfolio implication.** The edge in this thesis comes from vertical synthesis, not depth in any one name. SemiAnalysis as an information source is valuable because Dylan's team crosses layers. The paid SA products (ClusterMAX, InferenceX, Accelerator Model, Tokenomics Model, Memory Deep Dive) are the institutional-grade stack-crossing intelligence.

### Premise 5: Taiwan concentration — quantified

The 2024 episode's Taiwan-invasion thought experiment (46:40):
- 28nm: 80% made in Taiwan
- 130nm: 100% made in Taiwan
- 6-month consequence: "No cars. No fridges. No automobiles." Every Tesla door handle has 4 chips; ICE vehicles have 2,000+ chips.
- Macro: Big Six tech = 60–75% of S&P 500; all rely on Taiwan chips.

**Portfolio implication.** This isn't just a tail risk — it's a *correlation risk* that dwarfs everything else in the book. A Taiwan incident simultaneously destroys the TSMC long *and* spikes the value of Samsung + Intel + TSMC Arizona. The only partial hedges are:
1. Samsung Foundry exposure (~5% position scaled appropriately)
2. Intel 18A optionality (~2% defined-loss)
3. TSMC Arizona's customers (Nvidia, Apple) — indirect

Even these partial hedges miss ~70–80% of the Taiwan-tail downside. **Accept that Taiwan is an un-hedgeable correlated risk and size TSMC to what you can afford to lose.**

### Premise 6: The AI capex program is Pascal's wager

Dylan (2024): *"There's no fucking way you can pay for the scale of clusters that are being planned to be built next year for OpenAI unless they raise like 50 to $100 billion. Um, which I think they will raise that end of this year, early next year."*

Satya, Sundar, Zuck, Sam, Dario all believe **underinvesting is worse than overinvesting**. The 2026 numbers ratify this: Big-4 hyperscaler 2026 capex = $600B; Anthropic scaled from ~2.5 GW to 5+ GW; OpenAI scaled to match; Stargate commitments stacked.

**Portfolio implication.** As long as the Pascal's wager logic holds at the CEO level, capex will continue regardless of short-term ROI pressure. This is the single most important *sentiment* signal to watch:
- If any Mag 7 CEO publicly shifts to "we're overspending" language, size down aggressively
- If capex guidance comes in below $600B for 2027, the wager is breaking
- As long as capex guides up + rental prices rise, stay long

### Premise 7: The Liang Mong Song lesson — talent flow is leading

The 2024 episode's flagship historical narrative: TSMC's leading edge has been repeatedly jeopardized by named individuals (Richard Chang → SMIC, Liang Mong Song → Samsung → SMIC) defecting with "conga lines" of talent.

**Investment implication.** Watch talent flows quarterly:
- Net hires at SMIC from TSMC (China threat signal)
- Net hires at Intel Foundry from TSMC (18A threat signal)
- Net hires at Samsung Foundry from TSMC (SF2 viability signal)
- Engineering leadership changes at any leading-edge foundry

This is not a quantitative metric — it's an intelligence signal that often *precedes* yield changes by 2–3 years.

### Premise 8: Export controls as jigsaw-piece-removal

Dylan (2024): The US has been *"taking one jigsaw puzzle piece out, walking away, oh shit, taking two more out."*

The 2026 confirmation (from the newer Dylan interview): Samsung "directly provided 11.4 million stacks of HBM to China, including a staggering 7M stacks in the 1-month gap between controls announcement and enforcement dates." CXMT is not entity-listed despite being China's HBM supplier.

**Investment implication.** Export controls are a *lagging* and *porous* check on Chinese capability growth. The timeline estimates in SemiAnalysis ("China's HBM bottleneck binds through late 2026") are firmer than the tool-level restrictions imply. But the policy could tighten abruptly. Size Chinese-tailwind-sensitive positions (SK Hynix, ASML) expecting continued export-control volatility.

### Summary: how the 2024 premises feed the 2026 investment framework

| 2024 structural claim | 2026 investable position |
|---|---|
| 70/25/5 stratification moat | Core positions in each layer's #1 |
| N2 is a monstrosity without 5 funders | TSMC long is partially Nvidia-bet-in-disguise |
| Apple → Nvidia share migration | Monitor quarterly node allocation |
| Nobody knows the whole stack | SA information edge is structural |
| Taiwan concentration is extreme | TSMC size = what you can afford to lose |
| Pascal's wager at CEO level | Sentiment signal = hyperscaler capex guidance |
| Talent flow is leading indicator | Track TSMC/SMIC/Intel/Samsung quarterly hiring |
| Export controls are porous | HBM thesis holds but expect policy volatility |

**The investor's job is to hold the 2024 structural premises steady while continuously updating on the 2026+ numerical reality.**

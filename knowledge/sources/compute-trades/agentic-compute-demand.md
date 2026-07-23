# Agentic Compute Demand: The Compounding Mechanism

*Research compiled April 2026. Focus: how multi-agent, reasoning, and tool-use workflows compound inference token demand, and whether the compounding will outrun efficiency gains and GPU supply.*

---

## 1. Executive summary — the compounding mechanism in 200 words

A 2023 ChatGPT turn consumed roughly 500–2,000 tokens. A 2026 Claude Code session averages **~100,000 tokens per 30 minutes** of work, with base payloads alone at 45,000 tokens before the user types. A 2026 Anthropic multi-agent research run consumes **~15× more tokens than a chat turn** (Anthropic's own number, with token usage explaining 80% of performance variance on BrowseComp). A single ARC-AGI-1 task on o3-high burned **billions of tokens** and, in revised estimates, **~$30,000** in compute.

Five effects compound multiplicatively: (1) reasoning/thinking tokens (3–50×), (2) tool-use loops (4–10×), (3) multi-agent fan-out (3–15×), (4) MCP/skill/tool-zoo context bloat (30,000–60,000 tokens of baseline overhead), (5) long-horizon runtime (1-minute chat → **30-hour** Sonnet 4.5 coding runs). Stack the multipliers and a single "user-facing task" can be **100× to 10,000× more inference tokens** than a 2023 chat turn.

This is why, per Jensen Huang at GTC 2026, *compute demand per workload rose ~10,000× in two years while usage rose ~100×, for a ~1,000,000× total demand increase* — even as per-token pricing fell ~10× per year. Jevons is winning; the compute crunch is on the demand side, not the efficiency side.

---

## 2. The reasoning token explosion

### 2.1 Hidden thinking tokens: the base multiplier
- **OpenAI o-series** ("o1", "o3", "o4-mini"): thinking tokens are hidden but billed. Simple queries burn "a few hundred reasoning tokens"; complex planning tasks consume **10,000+** reasoning tokens (EG3 / Clarifai analyses).
- **Reasoning models consume ~3–20× the tokens of their non-reasoning base counterparts** for the same ostensible output (Silicon Data, "Understanding LLM Cost Per Token" 2026).
- **Gemini 2.5 Flash thinking budget** ranges 0 → 24,576 tokens per turn. Toggling thinking on raises output pricing from $0.60/Mtok → $3.50/Mtok — a **~6× unit-economic jump** just from the thinking-token flag (Google Developers Blog; VentureBeat).
- **Gemini 2.5 Deep Think** runs a parallel-thinking orchestration layer — multiple specialized reasoning "engines" executed concurrently on each problem. Model card confirms dynamic allocation across engines (DeepMind Model Card, Aug 2025).
- **DeepSeek R1** exposes the chain-of-thought ("thinking tokens") explicitly. Reports of "tens of thousands" of reasoning tokens on math problems are typical (Mem0 analysis; MattStockton; DeepSeek API docs).

### 2.2 ARC-AGI — the cleanest benchmark for compute-per-intelligence
- **o3-low** on ARC-AGI-1: ~**33 million tokens** and **$17–20** per puzzle at initial estimate (ARC Prize blog, Dec 2024). Revised April 2025: **$200 per task**.
- **o3-high**: ~**172× more compute** than o3-low; "billions of tokens per problem"; **$3,000 → revised ~$30,000 per task** (Toby Ord thread; TechCrunch April 2025). ARC Prize now excludes o3-high because it breaks the $10K/task cap.
- Chollet's framing: *"Any search-based approach can always score higher if given more compute; you can no longer assign a score to an approach, only to the combination of an approach plus a compute budget."* ARC-AGI 85% can be reached with **~100,000,000 programs per task** — multi-million-dollar compute budgets for 100 tasks (ARC-AGI-2 paper, arxiv 2505.11831).
- The **test-time compute curve is log-linear**: every accuracy point costs exponentially more compute. This is the most important single chart in the thesis.

### 2.3 METR task-horizon — compute scales with horizon
- Original METR paper (March 2025): **50% task-completion time horizon doubles every ~7 months** (2019–2025 regime).
- **2024–2025 regime**: doubling every **~4 months**. Claude 3.7 Sonnet had a 50% time horizon of ~50 minutes.
- **METR Time Horizon 1.1** (January 2026 update): "steady exponential increase consistent with historical trends" — frontier models are now at multi-hour horizons.
- Extrapolation: "agents might reach month-long tasks in 2027" if the 4-month doubling holds.
- The critical implication: **horizon is roughly proportional to tokens per task** in agent workflows. A 7-month doubling of horizon implies a ~2× doubling of inference tokens per user-facing task every 7 months, independent of usage growth.

---

## 3. Agentic loop multipliers

### 3.1 Claude Code
- **Base payload**: ~**45,000 tokens** (system prompt, tool definitions, agent descriptions, memory files, skill descriptions, MCP schemas) before the user types anything (aiengineering.report).
- Every turn **rebuilds the entire history from scratch**: system prompt + tool schemas + every previous message + new message. This is why effective caching is existential.
- **Typical 30-minute session**: >**100,000 tokens** from command outputs alone.
- **Cache hit rates**: Claude Code runs at **~84–92% cache hit rate**, **81% cost reduction** (Walturn, BSWEN analyses). 84.2M of 100.3M input tokens served from cache in one published profile.
- Advanced tool use (orchestrating 20+ tool calls in one block) reduced average usage from **43,588 → 27,297 tokens, a 37% reduction** (Anthropic engineering blog).
- Pro tier gets ~**44K tokens per window**; Max20 gets ~**220K** — 5-hour rolling windows. At Anthropic list prices, a Max20 user is running a budget equivalent to several dollars per hour of continuous coding.

### 3.2 Devin (Cognition)
- Pricing unit is the **ACU (Agent Compute Unit)** ≈ **15 minutes** of Devin active work. **1 hour ≈ $8–9** at enterprise rates.
- On SWE-Bench: Devin resolves **13.86%** of issues end-to-end (vs prior 1.96% SOTA) — the compute-per-solved-issue ratio is still staggering.
- Cognition's SWE-1.6 (Cerebras-hosted) runs at **950 tokens/second**, which they claim is **13× Claude Sonnet 4.5 speed**. Raw throughput hints at massive token volumes per job.

### 3.3 Ramp Inspect
- Internal background coding agent. **30% of merged PRs** at Ramp are now written by Inspect (InfoQ, Jan 2026; ZenML LLMOps DB).
- Implication for token demand: a single engineering org with ~500 engineers running at 30% AI-written PRs is generating tens of millions of Claude/OpenAI tokens daily in just code generation.

### 3.4 Cursor / Windsurf / Cline
- **Cursor "practical context"**: 10K–50K tokens in manual mode; **Max Mode** up to **1 million tokens**, API + 20% markup.
- **Windsurf**: ~**200K tokens** via RAG-auto-selection.
- **Cline**: fully transparent, per-interaction token accounting — users routinely burn **millions of tokens per day** on multi-file refactors.

### 3.5 Customer-support agents (Sierra, Decagon)
- **Decagon per-resolution pricing**: ~**$1.50 per resolved conversation**, "~10% the cost of human support" (Sacra). Enterprise contracts $95K–$590K/yr.
- Each resolution is a mini-agentic loop: retrieval, tool use, verification, escalation logic. Token usage per resolution is conservatively 10,000–50,000 tokens, i.e. 10–100× a single FAQ answer.

### 3.6 Operator / Computer Use agents
- OpenAI's Computer-Using Agent takes screenshots and returns interface actions. Each "mouse click" cycle requires a vision-model pass on the screenshot (~1,500–3,000 vision tokens per frame) plus reasoning. A **10-minute computer-use task easily crosses 500K tokens**.
- Anthropic's Computer Use (in Claude) exhibits the same profile.

---

## 4. Multi-agent orchestration

### 4.1 Anthropic's multi-agent research system (Claude Research)
Direct quotes from Anthropic's engineering blog, June 2025:

> *"Agents typically use about 4× more tokens than chat interactions, and multi-agent systems use about 15× more tokens than chats."*

> *"Token usage by itself explains 80% of the variance [in BrowseComp performance]… the three factors [token usage, tool calls, model choice] together accounted for 95%."*

- Architecture: **Opus 4 lead agent**, **3–5 Sonnet 4 subagents in parallel**, up to **10+ for complex research**.
- Each subagent runs in its own **200K-token context window**; the lead retains plans in Memory because "if context exceeds 200,000 tokens it will be truncated."
- **Economic viability:** multi-agent only makes sense for tasks "where the value of the task is high enough to pay for the increased performance."

### 4.2 Generalized multi-agent fan-out math
If lead agent context = C_L, each of N subagents runs at C_S, and each subagent returns a summary S:
- Total tokens ≈ C_L + N·(C_S + tool calls) + N·S + compression overhead.
- For Anthropic's system with C_L ~ 100K, N=5, C_S ~ 50K: **total ≈ 100K + 250K + 50K = 400K tokens** for a single research query. That matches the "15× chat" multiplier against a ~25K chat turn.

### 4.3 Agent Teams / background subagents
- Anthropic's "Agent Teams" (announced Feb 2026): **~15× standard usage**.
- Plan-heavy coordination workflows: **~7× token overhead just in coordination** (Claude Code sub-agents docs).
- Background agents hold their own context state continuously, dramatically expanding long-tail compute demand.

### 4.4 Other frameworks
- **OpenAI Swarm** — lightweight handoffs; token overhead dominated by message summarization between agents.
- **AutoGen / LangGraph** — graph-based orchestration; each node in the graph is a full inference call. A 10-node graph with self-loops easily hits 20–50 inference calls per user task.

---

## 5. Skill pulling and MCP

### 5.1 The "tool zoo" problem — concrete token figures
From Mr. Phil Games, MCP Playground, demiliani.com, lunar.dev:
- **Single tool definition ≈ 280–320 tokens.**
- **GitHub MCP server ≈ 40 tools ≈ ~12,000 tokens** of baseline overhead.
- **Five MCP servers, 50 tools total ≈ 30,000–60,000 tokens** — up to **30% of the context window** before any user prompt.
- **Cursor's hard cap: 40 MCP tools total.**
- **GitHub Copilot: 128 MCP tools max** concurrently.

### 5.2 Anthropic's Agent Skills — the progressive-disclosure workaround
- Skill YAML descriptions only: **"dozens of tokens per skill"** in the index.
- Full skill content injected only on activation; re-attached post-compaction with **first 5,000 tokens** kept; combined budget **25,000 tokens** for re-attached skills.
- GitHub issue #39686 documents claude.ai Skills being silently injected: "**~6K tokens wasted per session, no opt-out**" — even optimized skill systems leak tokens.

### 5.3 MCP pattern takeaway
MCP is the dominant standard enabling agentic fan-out, and it has a **load-bearing compounding cost**: every new tool surface area your agent knows about consumes context. This is why Anthropic pushed the "code execution with MCP" pattern — have the model write and run code against MCP, rather than loading every schema.

---

## 6. Tool use + RAG + memory compounding

### 6.1 RAG token profile
- Typical retrieval: **30 chunks × 500 tokens = 15,000 tokens** of context per query (abhs.in, 2026 production RAG analysis).
- Chunking at 512 tokens is the prevailing default.
- Re-ranking adds 50–200ms latency per batch but reduces downstream LLM tokens 18–42%.
- Embedding costs: $0.02–$0.18 per M tokens. **Poorly tuned retrieval inflates inputs 3–4×.**

### 6.2 Memory systems — compounding over sessions
From Mem0's own research and the comparative benchmarks (dev.to, Letta forum):
- **Mem0**: ~**<7,000 tokens per retrieval call** (token-efficient algorithm).
- **Full-context approaches**: **25,000+ tokens** per retrieval.
- **Letta** agents call memory functions *during reasoning* — every memory operation burns inference tokens.
- **Zep** stores temporal knowledge graphs; scores **63.8% on LongMemEval vs Mem0's 49%** — but at the cost of richer graph queries that inflate token usage.

### 6.3 Why memory matters for the demand thesis
Memory is load-bearing for long-horizon agents. As agents shift from 30-minute to 30-hour to multi-day runtimes, memory systems are the compounding mechanism — **every session's memory becomes next session's context cost**.

---

## 7. Verification and safety loops

- **Reasoning models consume 3–20× base-model tokens** for the same output.
- **LLM-as-judge evaluation**: adding CoT reasoning to the judge raises accuracy but inflates judge tokens 2–5×. "Adding a logging layer that stores full prompts and completions can double token consumption" (Silicon Data).
- **Constitutional AI / self-critique**: each critique-revise cycle re-runs the full draft through a critic model. 3 rounds ≈ 3× token cost before final output.
- **Ensembling / best-of-N**: sampling N candidates and judging adds a flat N× multiplier plus the judge pass.

Gartner (March 2026): **"Agentic models require between 5 and 30 times more tokens per task than a standard generative AI chatbot."** This number likely prices in verification loops conservatively.

---

## 8. Long-horizon agents — the scariest multiplier

### 8.1 The autonomy trajectory
- Claude Opus 4: **~7-hour** autonomous runs.
- **Claude Sonnet 4.5 (Sept 2025): 30+ hours of continuous autonomous coding, 11,000 lines of production code in a single run** (Anthropic, Axios, Datamation).
- **AWS Bedrock AgentCore**: supports 8-hour long-running agents with session isolation, enterprise observability.
- Claude Opus 4.7 (April 2026): targeted explicitly at long-horizon autonomy.

### 8.2 Compute per autonomous-hour — rough math
Assume a continuously-running Sonnet 4.5 agent averages:
- **25 inference calls per minute** (tool loop, thinking, tool response),
- **~4,000 tokens per call** (mix of cached + fresh context + output + thinking),
- = **100K tokens/minute** = **6M tokens/hour** = **180M tokens / 30-hour run**.

At Sonnet 4.5 list pricing (~$3/M input, $15/M output, ~80% cached), effective rate ≈ $1–2 per hour of agent runtime, i.e. **$30–60 per 30-hour run** — consistent with Devin's $8–9/hour ACU pricing.

### 8.3 Deep Research agents
- **OpenAI Deep Research** (o3-deep-research): $1.50–$8.00 per query. A single research query runs 10–30 minutes, browsing hundreds of pages.
- **Perplexity Sonar Deep Research**: $2/M input, $8/M output, 128K context. Multi-step retrieval → synthesis → reasoning pipeline.
- These workloads consume **millions of tokens per user question**.

### 8.4 Continuously running monitoring agents
The emerging category: background agents that watch dashboards, logs, PR queues, Slack, email, news feeds, market data, and wake up on trigger. A single such agent at 1 inference/second at ~2,000 tokens/call = **172.8M tokens/day/agent**. Multiply by N_agents × N_employees × N_companies.

---

## 9. Token demand — aggregate forecasts

### 9.1 Published current state
- **OpenAI** (Altman, Oct 2025): *"over **6 billion tokens per minute** on the API"* — **8.64 trillion tokens/day**, up 20× from ~300M tokens/minute prior. Altman earlier (Feb 2025): "OpenAI now generates about 100 billion words per day; all people on earth generate about 100 trillion words per day."
- **ChatGPT**: **800M weekly active users** (Altman, Oct 2025 DevDay).
- **Anthropic API**: **>15 billion tokens/minute** reported early 2026, implied by $14B → $30B ARR April 2026 (Sacra, SaaStr, The-AI-Corner April 2026). Growth rate: ~**1,400% YoY** into April 2026.
- **Combined OpenAI + Anthropic + Google Gemini**: conservatively **>50 trillion tokens/day** inference as of early 2026.

### 9.2 NVIDIA compute forecasts
Jensen Huang, **GTC 2026** (March 16, 2026):
> *"I see through 2027, at least $1 trillion [in AI infrastructure demand]."*
> *"In the last two years, compute demand of individual AI workloads increased roughly 10,000× as reasoning models replaced retrieval-based systems. Usage simultaneously grew about 100×. Total AI computing demand has increased approximately 1 million times in two years."*
- **Nvidia's $1T AI chip revenue opportunity through 2027** (up from prior $500B through 2026).
- **$660–690B combined hyperscaler capex 2026**.
- SemiAnalysis/Dylan Patel: *"Memory bandwidth and capacity are two of the key limiters for scaling AI inference workloads"* — the constraint is increasingly memory, not FLOPs, because KV cache scales with context × concurrency × length.

### 9.3 Epoch AI
- Total AI-relevant compute stock: **10M H100e today → 100M H100e by end 2027** (**2.25×/year**).
- Inference cost per unit performance: **~50× lower/year** median across models (Epoch analysis).
- US AI power demand: **>50 GW by 2030** (~5% of US generation capacity).

### 9.4 AI 2027 scenario
- "OpenBrain" in 2027: ~**10M H100e**.
- Allocating **5% to inference for AI R&D** → 200K automated-researcher copies at ~400 tokens/sec each.
- "Agent-3": **~10T parameter transformer**; 200K copies at **30× human thinking speed**.
- This is an upper-bound scenario; it shows where the envelope goes if autonomous-researcher agents become economically viable.

---

## 10. Demand compounding model — the key back-of-envelope

### 10.1 Tokens per "useful task" across time

| Era | Task Profile | Tokens per task | Notes |
|---|---|---|---|
| **2023** | Single ChatGPT turn | ~**500–2,000** | 1 input + 1 output, no thinking |
| **Mid-2024** | GPT-4 chat + light tool use | ~**5,000–15,000** | 2–5 tool calls, some RAG |
| **2025 (chat-reasoning)** | o1/R1 answering a hard question | ~**20,000–100,000** | Hidden thinking tokens dominate |
| **2026 (agent)** | Claude Code 30-min session | ~**100,000** (effective ~20K after cache) | 84% cache hit rate |
| **2026 (multi-agent research)** | Claude Research 10-min run | ~**300,000–500,000** | Lead + 5 subagents × 50K + memory |
| **2026 (Devin/Sonnet long-horizon)** | 30-hour autonomous coding | ~**180M** | Continuous loop, memory, verification |
| **2026 (ARC-AGI-1 o3-high)** | Single puzzle | ~**1–5B** | $30K/task revised estimate |
| **2028 (projected multi-agent + long-horizon)** | 8-hour multi-agent engineering swarm | ~**1–5B tokens** | 10 agents × 8h × reasoning × verification |

### 10.2 The compounding chain
- 2023 → 2026 user-facing task tokens: **~100–1,000× increase** (chat → agent).
- 2023 → 2028 (projected): **~10,000–100,000×** if long-horizon multi-agent deploys broadly.
- Per-token price fall over same window: **~100–1,000×** (10×/year × 3 years).
- **Net token demand growth per task: roughly neutral to 10× on a cost basis, but 100–1,000× on a physical-compute basis** — and that's *before* accounting for user-count growth.

### 10.3 Implied GPU-hours per useful task
Rough calculation using published inference economics (see `inference-economics.md` in the same knowledge base):
- Sonnet 4.5 class model on an H100: ~**3,000 tokens/sec** single-stream, ~**50K tokens/sec** batched.
- **30-hour coding run @ 180M tokens / 50K tokens/sec ≈ 1 GPU-hour at full batched efficiency**, but real-world batching inefficiency + memory constraints push this to **5–20 GPU-hours** per 30-hour run.
- **ARC-AGI-1 o3-high task: ~1B tokens ≈ 20,000 GPU-seconds ≈ 5–10 GPU-hours per task.**

If 1M engineers each run **1 full long-horizon coding session per week** in 2028, that's **~1B GPU-hours/year of inference demand** just for coding — roughly equivalent to continuously saturating **114,000 GPUs**. That's ~1% of the projected 2027 10M H100e fleet dedicated to a single use case.

### 10.4 Where the crunch opens
- Per-token pricing falls ~10×/year.
- Tokens per task rise ~100–1,000× across the 2023–2028 window.
- User count grows ~10×/year.
- **Compute demand per user grows ~3×/year net of efficiency** — and that's with aggressive efficiency assumptions. Multiplied by user growth, aggregate inference demand grows **~30×/year**.
- Compute supply (Epoch): **~2.25×/year**.
- **Gap: ~10× per year between demand growth and supply growth.** The crunch is structural.

---

## 11. Sovereign AI and enterprise deployment

- **2026 sovereign AI wave**: regulated industries (pharma, finance, defense, healthcare) pushing to run inference in-house or in sovereign clouds (Spectrocloud, McKinsey, Computer Weekly).
- UK Sovereign AI Fund: **£500M / €573M** for first cohort of startups in drug safety, defense, industrial materials, AI-agent security, financial automation.
- **Migration windows: 3–4 years** — so the demand is back-loaded to 2027–2029.
- Enterprise-specific inference fleets compound the public cloud demand; they do not substitute for it. Private-plus-public consumption is strictly additive.

The long-tail-of-orgs story matters: tens of thousands of enterprises globally will want their own inference stack. Even if each consumes 0.001% of hyperscaler-equivalent compute, aggregate tail demand matches a single hyperscaler.

---

## 12. The compute-demand-vs-supply math

### 12.1 Fleet 2026 → 2030
- **Today (~early 2026)**: ~10M H100e in the field (Epoch).
- **By EOY 2025**: Blackwell installed base overtook Hopper (~60/40 split) on compute terms.
- **2026 deliveries**: NVIDIA expects ~1.5–2M Blackwell GPUs shipped; ~4.3M GPUs across all tiers; backlog of **3.6M units** sold out through mid-2026.
- **EOY 2027**: ~**100M H100e** (Epoch trend, 2.25×/year).
- **2030**: >**100 GW** AI-dedicated power globally, >50 GW in US.

### 12.2 Implicit token supply
At 100M H100e and ~50K tokens/sec batched: global capacity ceiling ~**5 × 10¹² tokens/sec** if 100% utilized for inference (~5 * 10^17 tokens/day — 500 quadrillion). At realistic 30–40% inference utilization, call it ~**150 quadrillion tokens/day** by EOY 2027.

Current (early 2026) aggregate: **~50 trillion tokens/day** across public frontier APIs. Gap to capacity ceiling: **~3,000× headroom**.

But the demand side is growing **~30×/year**. At 30×/year, 50 trillion tokens/day becomes:
- 2027: **1.5 quadrillion tokens/day** → saturates 1% of supply.
- 2028: **45 quadrillion tokens/day** → saturates 30% of supply.
- 2029: **1,350 quadrillion tokens/day** → *demand exceeds supply by 10×*.

**The crunch opens somewhere in 2028–2029 unless either (a) demand growth decelerates sharply or (b) efficiency gains reaccelerate above their current trajectory.**

---

## 13. Jevons steel-man AND counter-argument

### 13.1 The Jevons case (bull)
- a16z "LLMflation": inference cost down ~10×/year; usage up 100–1,000× in parallel.
- Direct quote from the space: *"In AI, where demand elasticity approaches infinity, every efficiency gain is a demand multiplier."*
- OpenAI API calls grew 100× when prices dropped 10×.
- Historical analogies: coal (Jevons original), electricity, cloud compute. In each case, cheaper supply *grew* total consumption.

### 13.2 The bear case (where the thesis breaks)
1. **Task-complexity ceiling**: if frontier agents can already do 30-hour autonomous coding, the marginal value of *more* tokens may flatten. At some point you cannot spend 10× more compute on "write this React component."
2. **Human review bottleneck**: agentic output that humans must review caps out at human-review throughput. Compute scales; human eyes don't.
3. **Agent economic rationality**: enterprise buyers care about ROI-per-token. If Decagon at $1.50/resolution is already 10% of human cost, demand could saturate well before the extreme scenarios.
4. **Efficiency reacceleration**: MoE, speculative decoding, diffusion LMs, better context compaction could break the token-scaling curve. Gemini 2.5 Flash "thinking budget" already commoditizes the reasoning dial.
5. **Model-side compression**: Anthropic's Agent Skills and MCP "code execution" pattern show that tool/skill compounding can be attacked at the protocol level.
6. **Concentration risk**: if 80% of tokens go to 5% of users, the "broad base compounding" narrative falls apart; demand becomes elite and bounded.
7. **Anthropic's realism** (CNBC April 17 2026: *"AI demand is inflated, and only Anthropic is being realistic"*): Dario has signaled aggregate capacity utilization may be lower than bull case. Worth calibrating against.

### 13.3 Most plausible synthesis
The crunch is real *per task* — reasoning, multi-agent, long-horizon, and verification compound to 100–10,000× per task. But *aggregate* demand depends on human adoption rates and economic ROI. The next 12–24 months will be the natural experiment: does agentic adoption grow fast enough to consume all the Blackwell + Rubin capacity coming online? At current hyperscaler capex ($660–690B in 2026) and Anthropic revenue growth (+1,400% YoY), the probability-weighted answer is **yes**, but the variance is wide.

---

## 14. Key sources

**Primary corporate sources**
- [Anthropic: How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) — *the* 15× number, BrowseComp variance data
- [Anthropic: Claude Sonnet 4.5 launch](https://www.anthropic.com/news/claude-sonnet-4-5) — 30-hour autonomy
- [Anthropic: Equipping agents with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — progressive disclosure
- [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) — token-efficient tool use
- [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use) — 43,588 → 27,297 tokens, 37% reduction
- [OpenAI: Introducing Operator](https://openai.com/index/introducing-operator/) — computer-use agents

**Benchmarks and evals**
- [ARC Prize: o3 breakthrough (Dec 2024)](https://arcprize.org/blog/oai-o3-pub-breakthrough) — $20/$3K per task initial
- [Toby Ord: revised o3 cost estimates](https://x.com/tobyordoxford/status/1907379921825014094) — $200/$30K revised
- [TechCrunch: o3 may be costlier than estimated (Apr 2025)](https://techcrunch.com/2025/04/02/openais-o3-model-might-be-costlier-to-run-than-originally-estimated/)
- [ARC-AGI-2 paper (arxiv 2505.11831)](https://arxiv.org/pdf/2505.11831) — Chollet on compute-vs-accuracy curve
- [METR: Measuring AI ability to complete long tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/) — 7-month doubling
- [METR Time Horizon 1.1 (Jan 2026)](https://metr.org/blog/2026-1-29-time-horizon-1-1/) — updated metrics
- [Epoch AI Trends](https://epoch.ai/trends) — fleet and cost curves
- [Epoch: Can AI scaling continue through 2030?](https://epoch.ai/blog/can-ai-scaling-continue-through-2030) — 2.25×/year fleet growth
- [a16z: LLMflation](https://a16z.com/llmflation-llm-inference-cost/) — 10×/year cost decline

**Industry and market analyses**
- [Jensen Huang GTC 2026 keynote coverage (CNBC)](https://www.cnbc.com/2026/03/16/nvidia-gtc-2026-ceo-jensen-huang-keynote-blackwell-vera-rubin.html) — $1T orders, 1M× demand
- [Stratechery: Agents Over Bubbles (2026)](https://stratechery.com/2026/agents-over-bubbles/) — Ben Thompson on three inflections
- [Stratechery: AI Power, Now and in 100 Years](https://stratechery.com/2026/ai-power-now-and-in-100-years/)
- [SemiAnalysis: Nvidia — The Inference Kingdom Expands (GTC 2026)](https://newsletter.semianalysis.com/p/nvidia-the-inference-kingdom-expands)
- [SemiAnalysis: The Great AI Silicon Shortage](https://newsletter.semianalysis.com/p/the-great-ai-silicon-shortage)
- [Sacra: Anthropic revenue / Decagon vs Sierra](https://sacra.com/c/anthropic/)
- [The Information / SaaStr: Anthropic $30B ARR April 2026](https://www.saastr.com/anthropic-just-passed-openai-in-revenue-while-spending-4x-less-to-train-their-models/)
- [CNBC: Only Anthropic realistic (Apr 17 2026)](https://www.cnbc.com/2026/04/17/ai-tokens-anthropic-openai-nvidia.html) — bear-case anchor
- [AI 2027 Compute Forecast](https://ai-2027.com/research/compute-forecast) — 10M→100M H100e scenario
- [Dario Amodei: Machines of Loving Grace](https://www.darioamodei.com/essay/machines-of-loving-grace) — "country of geniuses in a datacenter"

**Technical deep-dives on token compounding**
- [aiengineering.report: Hidden costs of Claude Code tokens](https://www.aiengineering.report/p/the-hidden-costs-of-claude-code-token)
- [BSWEN: Claude Code prompt caching 84% hit rate](https://docs.bswen.com/blog/2026-03-10-prompt-caching-claude-code/)
- [Mr Phil Games: MCP is wasting your context window](https://www.mrphilgames.com/blog/mcp-is-wasting-your-context-window)
- [MCP Playground: token counter](https://mcpplaygroundonline.com/blog/mcp-token-counter-optimize-context-window)
- [lunar.dev: MCP tool overload](https://www.lunar.dev/post/why-is-there-mcp-tool-overload-and-how-to-solve-it-for-your-ai-agents)
- [abhs.in: RAG in production 2026](https://www.abhs.in/blog/rag-in-production-chunking-retrieval-cost-developers-2026)
- [Mem0 research: token-efficient memory](https://mem0.ai/research)
- [InfoQ: Ramp Inspect 30% of merged PRs (Jan 2026)](https://www.infoq.com/news/2026/01/ramp-coding-agent-platform/)
- [Ramp: $1T AI blind spot](https://ramp.com/blog/trillion-dollar-ai-blindspot)

**Direct quotes worth preserving**
- Altman (Oct 2025 DevDay): *"over 6 billion tokens per minute on the API"* — [TechCrunch](https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/).
- Altman (Feb 2024): *"openai now generates about 100 billion words per day. all people on earth generate about 100 trillion words per day."* — [X / @sama](https://x.com/sama/status/1756089361609981993).
- Huang (GTC 2026): *"I see through 2027, at least $1 trillion. … Your data center is now a token factory, and token throughput per watt is your revenue."*
- Amodei (Machines of Loving Grace): *"country of geniuses in a datacenter"* — million copies running at 10–100× human speed.
- Dylan Patel (SemiAnalysis): *"Memory bandwidth and capacity are two of the key limiters for scaling AI inference workloads for next-generation models."*

---

## 15. Risks / where this thesis breaks down

1. **Human-review ceiling.** All this compute still needs a human somewhere to accept or act on the output. If review capacity doesn't scale with agent capacity, marginal compute buys nothing.

2. **Enterprise ROI gates.** Decagon at 10% of human cost is compelling, but agentic applications must justify unit economics. If per-task token costs keep rising faster than value-per-task, adoption caps.

3. **Algorithmic breakthroughs.** MoE, diffusion LMs, state-space models, sparse attention, context compaction — any one of these could compress per-task tokens 10×, blunting the compounding.

4. **Protocol-level anti-compounding.** Agent Skills (progressive disclosure) and MCP "code execution" are explicit countermeasures. If they work, the tool-zoo problem evaporates.

5. **Saturation at task-complexity frontier.** If 30-hour coding is already enough for most useful work, longer horizons may not be economically interesting.

6. **Concentration of use.** If agentic compute demand is dominated by a few frontier labs (training + research), the "broad compounding across all users" narrative overstates aggregate demand.

7. **Bear-side sentiment from Anthropic itself** (CNBC April 17 2026). When the most compute-constrained lab says demand is inflated, the signal deserves weight. Dario may be internally modeling a softer curve than the bull case implies.

8. **Macro / rate environment.** $660B+/year hyperscaler capex depends on free-ish capital. A meaningful cost-of-capital shock slows supply faster than it slows demand — which would *tighten* the crunch short-term but risk a demand crash if enterprise spend softens.

9. **Power / grid constraints.** The 50+ GW US AI demand by 2030 (Epoch) is an assumption about *successful* buildout. If power interconnects stall (already happening in Virginia, Ohio, Texas), supply cannot grow even if demand does — crunch-by-constraint rather than crunch-by-demand.

10. **The "compute doesn't equal revenue" problem.** OpenAI's token volume is growing faster than its revenue per token. If the industry cannot monetize the token explosion, the compute-build-out thesis fails even while the compounding mechanism is real.

**Bottom line for the investment thesis:** the compounding mechanism itself is overwhelmingly documented and quantified. The uncertainty is not whether agentic workloads use 100–10,000× more tokens per task — Anthropic, Nvidia, Gartner, and every agent framework's own docs confirm this. The uncertainty is whether economic adoption scales fast enough to convert that per-task compounding into aggregate GPU-hour consumption before efficiency gains and protocol-level compression catch up. The demand-side argument is strong but not bulletproof; the right posture is long the compute builders (Nvidia, Broadcom, memory) with tight watch on enterprise ROI data and agent-adoption curves.

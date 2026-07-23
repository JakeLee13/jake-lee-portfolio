# Readability rebuild — handoff notes

**Status as of 2026-05-10:** First pass shipped — "What actually happened" section of `content/blog/compute-trades.mdx` rebuilt around the dark-mode walkthrough plus a new `<SideNote>` glossary system. Sidenotes added to the four deep-dive subsections that follow (Embeddings, KV cache, MoE, Serving stack). The remaining sections of the post (demand side → thesis → all the supply-chain sections) still need the same treatment.

This document captures **why** the rebuild happened, **what was built**, **the patterns to reuse**, and **what's left**, so the next session can pick it up without re-discovering everything.

---

## Why this rebuild

Reader feedback on `compute-trades.mdx`: the inference walkthrough was hard to follow without prior LLM knowledge, and key terms (BPE, GQA, RoPE, lm_head, MoE, NVL72, FLOPs/byte, etc.) appeared as if every reader already knew them. The post had two parallel passes — a single dropped `<RequestPath />` diagram at the top, then ~70 lines of dense prose subsections below — that never sewed together.

Root cause: the *content* was excellent, but the *structure* was wrong. `<RequestPath />` at [components/blog/RequestPath.tsx](../../../components/blog/RequestPath.tsx) was an 11-station Hollick-style trace of `"add dark mode functionality"` from keystroke through to tool-use loop (token IDs `723, 6453, 3941, 15293`, real BF16 row values, real SSE frames) — but it rendered as a single wall, and the prose below never referenced it. No term was ever glossed. The user-facing design system at [style/principles.md §8](../../../style/principles.md#L93) called for Tufte/Shu-Ding sidenotes at ≥1220px — designed for, not built.

The user-stated intent: a reader with **zero prior LLM knowledge** should walk through the section and finish understanding what the four minutes of "add dark mode" actually were, with a "show diagram → explain → show next diagram → explain" rhythm.

---

## What shipped in this pass

### Infrastructure (one-time, reusable across all future passes)

**New component:** [components/blog/SideNote.tsx](../../../components/blog/SideNote.tsx) — Tufte/Shu-Ding right-rail glossary.

- API: `<SideNote label="BPE">Byte-pair encoding. ...</SideNote>`
- ≥1220px (`min-[1220px]:`): floats into a 16rem-wide right rail with a hairline left border, mono small-caps label, off-default body size (12.5px). Vertical rhythm aligns with the paragraph it appears next to (`my-1`).
- Below 1220px: collapses to a small bordered card inline between paragraphs (same idiom as `<VerdictBox />` at [components/blog/VerdictBox.tsx](../../../components/blog/VerdictBox.tsx), without the amber accent — sidenotes are calm gray).
- Light mode is canonical per [style/principles.md §10](../../../style/principles.md#L115); dark tokens authored explicitly, not derived.

**Layout change:** [app/blog/\[slug\]/page.tsx](../../../app/blog/[slug]/page.tsx) — outer article container grows from `max-w-2xl` (672px) to `max-w-[60rem]` (960px) with `pr-[18rem]` at ≥1220px to reserve the right rail. The inner `.prose` column stays the same width as before. Mobile/tablet layout is identical to before.

**Component refactor:** [components/blog/RequestPath.tsx](../../../components/blog/RequestPath.tsx) — extracted the per-station rendering into a `StationCard` helper. The exported `RequestPath` now accepts an optional `station` prop:

- `<RequestPath />` (no prop) — renders the full 11-station block exactly as before.
- `<RequestPath station="04" />` — renders just station 04 (tokenization) inside a clean `not-prose my-6 clear-both` wrapper. The `clear-both` keeps floated sidenotes from the previous block from bleeding into the station card.

**Registration:** `SideNote` added to the `mdxComponents` map at [app/blog/\[slug\]/page.tsx:39-69](../../../app/blog/[slug]/page.tsx#L39).

### The compute-trades.mdx rewrite

Section: `## What actually happened` (lines 21–249).

- **Replaced** the single `<RequestPath />` at the top with an 11-station walkthrough. Each station follows the rhythm: `### N. Station name → short H3 framing sentence → <RequestPath station="NN" /> → 1–4 paragraphs of plain-English prose anchored to the literal dark-mode tokens → <SideNote> blocks for every unfamiliar term used in that paragraph.`
- **Moved** `<InferencePhases />` from the top (where it sat without context) **down to station 7**, where the prefill/decode asymmetry it visualizes is actually introduced in prose.
- **Added** a bridge paragraph after station 11 framing the existing dense subsections (Embeddings, KV cache, MoE, Serving stack) as **"deeper math behind stations 5, 7, 8 and the serving techniques that make it all economic"** — read-on-or-skip, not a wall.

Section: the four deep-dive subsections that follow (`### Embeddings`, `### The KV cache`, `### Mixture of Experts`, `### The serving stack`).

- **Did NOT rewrite the prose** — kept the existing dense investor-grade content intact.
- **Sprinkled in sidenotes** for the remaining unfamiliar terms (tensor parallelism, all-reduce/all-gather, tied embeddings, YaRN, MLA, MHA-vs-GQA-vs-MLA, FlashAttention, NVFP4, sliding-window attention, attention sinks, MoE itself, active vs total params, expert parallelism, all-to-all, NVL72, InfiniBand, continuous batching, speculative decoding, disaggregated serving, TTFT/TPOT, goodput, FP4/FP8/BF16, MFU, FLOPs/byte).

### Verification

- `npx tsc --noEmit` — clean
- `npm run build` — green, all three blog pages prerendered
- Dev server (`/blog/compute-trades`) — 200 with all 11 station headings, 74 rendered sidenote labels, responsive container + float classes verified in the HTML
- Other two blog routes (`/blog/layers-not-loops`, `/blog/simple-surface-deep-engine`) — still 200 after the layout change

### One MDX gotcha to remember

Bare `<1%` outside backticks parses as the start of a JSX tag and breaks MDX compilation with:
> Unexpected character `1` (U+0031) before name, expected a character that can start a name

Always write `under 1%` or `\<1%` or wrap in backticks (`` `<1%` ``) in MDX prose. Same applies to `<2`, `<3`, anywhere a digit follows a literal `<`. The build catches it; the dev server's clearer in pinpointing the line.

---

## Patterns to reuse — the rhythm

### Walkthrough rhythm (per station / per section)

```mdx
### N. Reader-friendly station name — short evocative subtitle

<DiagramComponent />   {/* or <RequestPath station="NN" />, or BlogImage */}

[1-paragraph framing: what this station is in one sentence, anchored to
the literal example the post is tracing — e.g. the dark-mode tokens, or
whatever concrete unit of work the section is about.]

<SideNote label="TermA">
[1–3 sentence definition. Lead with what it IS, then what it DOES, then
why it MATTERS in this context. Aim for prose under 50 words.]
</SideNote>

<SideNote label="TermB">
...
</SideNote>

[1–2 paragraphs of plain-English explanation, again anchored to the
concrete example. Use the terms the sidenotes just defined. End with
a one-sentence "why this matters" or transition to the next station.]
```

### What goes IN a sidenote (and what doesn't)

**In:**
- Acronym expansions (BPE → byte-pair encoding) with one-sentence "what it does."
- Distinction between terms reader might confuse (MHA vs GQA vs MLA; active vs total params; TTFT vs TPOT; FP4/FP8/BF16).
- Numbers that anchor scale (NVL72 = 72 GPUs at 1.8 TB/s NVLink).
- Quick "why does this exist" framings (FlashAttention exists because materializing the N×N score matrix is intractable at long context).

**Not in:**
- Citations or dates — those stay in `<SourceNote>` blocks in the prose where the claim is made.
- Multi-paragraph deep dives — that's what the deep-dive subsections are for.
- Anything that's already explained well in the prose paragraph it sits next to. Redundancy with the prose is fine; redundancy with another sidenote 200 lines up is fine; redundancy with the sentence three words away is noise.

### When to add a new diagram component vs reuse existing

The user's preference (confirmed for this pass): **lean on existing diagram components first.** Only build a new diagram if the prose rewrite + sidenotes don't carry the explanation. The existing component set in [components/blog/](../../../components/blog/) is large; check what's already there before reaching for SVG.

For the supply-chain sections that follow (the data center, the GPU, the memory, the foundry, EUV), there are already excellent components: `<DataCenterDiagram />`, `<GPUEvolution />`, `<HBMStackDiagram />`, `<TransistorEvolution />`, `<EUVSupplyChain />`. The pattern below assumes those exist and only adds prose + sidenotes around them, same as how the walkthrough used `<RequestPath />` and `<InferencePhases />` without building anything new.

---

## What's left — section-by-section roadmap

The remaining sections of `compute-trades.mdx` listed in order, with the line ranges as of this pass and a recommended scope for the next session. Same pattern throughout: **don't rewrite the prose; add sidenotes; restructure only if a section is obviously a wall.**

### `## The demand side — five multipliers, one compounding curve` (L437–478)

- Diagram: `<FiveMultipliers />` already at L441.
- Sub-section: `### Reasoning tokens — the multiplier that justifies everything else` (L443) — this one is already a good prose walkthrough (the user even calls it a "walk-through" in the prose).
- **Scope for next pass:** sidenotes only. Terms to gloss: *reasoning tokens / chain-of-thought*, *test-time compute*, *thinking budget*, *ARC-AGI*, *METR 50% time horizon*, *Jevons' paradox*, *log-log elasticity*, *MCP*, *agentic loop*, *prompt caching* (already glossed in walkthrough — link back rather than re-define).
- Estimated work: ~10 sidenotes, no prose restructuring. ~30 min.

### `## The lab math — this isn't projection, it's arithmetic` (L482–510)

- No diagram. Pure prose with a Patel-rule-of-thumb anchor ($10B/GW/year).
- Sub-section: `### Six-week update — Patel on Invest Like The Best (April 23, 2026)` (L494) — list of analyst claims with provenance.
- **Scope for next pass:** sidenotes only. Terms to gloss: *gigawatt-equivalent compute*, *X − 1 problem*, *gross margin floor*, *ARR*, *phantom GDP*, *hyperscaler capex*, *capex-to-ARR ratio*.
- The Patel-attribution framing is already careful — leave it alone.
- Estimated work: ~6 sidenotes. ~20 min.

### `## Not everyone uses it this way` (L511–528)

- Diagram: `<ConsumptionModes />` at L515.
- Four consumption modes (consumer / agentic dev / enterprise API / internal agent) already named in bold paragraphs.
- **Scope for next pass:** mostly fine. Sidenotes for *AWS Bedrock*, *Vertex AI*, *VPC*, *sandboxed dev environment*, *Modal*. Maybe one for *agent* itself for readers new to the term.
- Estimated work: ~4 sidenotes. ~15 min.

### `## What about robots and voice?` (L529–541)

- No diagram. Two-paragraph anchor on robotics-onboard vs cloud-LLM-voice.
- **Scope for next pass:** sidenotes for *VLA* (vision-language-action), *System 1 / System 2* (Kahneman framing), *LPDDR* (already mentioned but not glossed — important because the whole section's argument hinges on LPDDR ≠ HBM), *Cortex 2.0*, *Private Cloud Compute*, *Trainium2*, *Project Rainier*. The LPDDR-vs-HBM gloss is the load-bearing one.
- Estimated work: ~6 sidenotes. ~20 min.

### `## The thesis` (L543–571) + `### The bottleneck keeps moving` (L553)

- Diagrams: `<ComputeInsightCards />`, `<BottleneckTimeline />`, `<RotationTable />` already present.
- This section is the post's argumentative spine — keep prose intact.
- **Scope for next pass:** sidenotes for *bottleneck rotation*, *position duration*, *fleet ceiling*, *200-GW-per-year* (this is a derived number with analyst-tier provenance — gloss the derivation, not just the number), *Patel's X − 1*.
- Estimated work: ~5 sidenotes. ~15 min.

### `## The data center — racks, optics, and the neocloud model` (L573–615)

- Diagram: `<DataCenterDiagram />` likely already at top.
- Sub-sections: 5 of them (data center anatomy, networking hierarchy, neocloud model, GPUs that appreciate, why the crunch favors frontier models).
- **Scope for next pass:** this is a section where the walkthrough rhythm might genuinely help — readers new to AI infrastructure don't know what a "rack" or "NVLink domain" or "optical interconnect" looks like physically. Consider lightly applying the show-diagram-then-explain pattern within `### What an AI data center actually looks like` and `### The networking hierarchy` (the spatial-physical material). Sidenotes everywhere else.
- Terms to gloss: *NVLink*, *InfiniBand* (already glossed in walkthrough sidenotes — link back), *NVSwitch*, *RDMA*, *optical interconnect*, *PoP*, *neocloud*, *bare-metal vs managed*, *CoLo*, *power-shell deal*, *PUE*, *liquid cooling*.
- Estimated work: ~12 sidenotes + possibly 1–2 minor prose restructures inside the networking subsection. ~60 min.

### `## The GPU — from triangles to tensors` (L617–681)

- Diagram: `<GPUEvolution />` already at top of `### The architecture generations`.
- Sub-sections: 6 of them (pixel pushers → AlexNet moment → architecture generations → CUDA moat → custom silicon → inference-specialist silicon).
- **Scope for next pass:** sidenotes throughout. Terms to gloss: *fragment shader*, *CUDA*, *tensor core*, *SM (streaming multiprocessor)*, *NVENC*, *AlexNet*, *Pascal/Volta/Ampere/Hopper/Blackwell/Rubin* (timeline gloss), *Trainium*, *TPU*, *Groq/Cerebras/Tenstorrent* (the challenger silicon), *ASIC vs GPU*, *systolic array*.
- Estimated work: ~12 sidenotes. ~45 min.

### `## The memory — where my KV cache lives` (L683–752)

- Diagram: `<HBMStackDiagram />` already inside.
- Sub-sections: 8 of them.
- **Scope for next pass:** this is where the dark-mode-walkthrough payoff really lands — the reader was promised at station 5 and station 8 that "HBM bandwidth is the binding constraint" and now this section explains why. Add a forward-reference sidenote at station 8 of the walkthrough (or in the bridge paragraph) saying "→ deep dive in The memory below," then in this section's intro paragraph add a backward-reference: "If you came here from station 8, this is the deep dive on the HBM you saw there." That cross-link is worth the 30 seconds.
- Sidenotes throughout. Terms to gloss: *HBM* (already glossed — link), *DDR vs HBM*, *interposer*, *CoWoS*, *TSV (through-silicon via)*, *die stacking*, *SK Hynix / Micron / Samsung*, *HBM3 vs HBM3E vs HBM4* (generation gloss with bandwidth numbers), *wafer-area constraint*, *yield*, *capacity allocation*.
- Estimated work: ~15 sidenotes + 1 cross-link to walkthrough. ~60 min.

### `## The foundry — from sand to silicon` (L754–802)

- No big diagram, just `<TransistorEvolution />` likely.
- Sub-sections: 5.
- **Scope for next pass:** the "how a chip is actually made" subsection might warrant a walkthrough rhythm (it's a sequential process: wafer → photoresist → expose → etch → deposit → repeat). But that's a judgment call after re-reading the prose. Sidenotes elsewhere. Terms: *wafer*, *photoresist*, *etch*, *deposition*, *FinFET vs GAA vs CFET*, *process node naming*, *3nm/2nm/1.6nm*, *yield curve*, *EUV vs DUV*, *Intel 18A*, *Samsung Foundry*, *TSMC AZ vs Hsinchu*, *geopolitics paragraph terms* (export controls, entity list, CHIPS Act).
- Estimated work: ~12 sidenotes, possibly small restructure of chip-making subsection. ~50 min.

### `## EUV lithography — the machine that made the machine` (L804–852)

- Diagram: `<EUVSupplyChain />` likely inside.
- Sub-sections: 5.
- **Scope for next pass:** this section is the post's climax (ASML as the longest-hold position). The "60-year journey to print with light" and "40-year EUV saga" subsections are inherently sequential / narrative — they could benefit from a light walkthrough rhythm. Sidenotes throughout. Terms: *EUV* (13.5 nm wavelength), *DUV* (193 nm), *photolithography*, *NA (numerical aperture)*, *High-NA*, *tin droplet*, *plasma source*, *Zeiss optics*, *Trumpf laser*, *Cymer*, *ASML monopoly*, *node shrink cadence*, *Moore's Law decoupling*.
- Estimated work: ~12 sidenotes + light restructure of the historical subsections. ~60 min.

### `## The margin stack` (L854) + `## Catalysts to watch` (L866) + `## Live tracker` (L876) + `## The allocation` (L884)

- Diagrams: `<MarginStack />`, `<CatalystWatch />`, `<ComputeIndexTracker />`, `<AllocationTable />` likely all present.
- These are mostly tables and tracker components.
- **Scope for next pass:** light sidenote pass for any unexplained acronyms. Probably the lightest sections.
- Terms: *gross margin vs net margin*, *catalyst* (in the investing sense), *position sizing*, *duration matching*, *long/short pair trade*.
- Estimated work: ~6 sidenotes total. ~20 min.

### `## Benchmarking against Situational Awareness LP` (L899) + `## Questions I keep asking` (L933) + `## What breaks the thesis` (L941)

- Pure prose, argumentative.
- **Scope for next pass:** sidenotes only where a term might be opaque to a generalist reader (SA LP, prior probability, base rate, falsification criterion). Otherwise leave alone — these sections are written for a reader who has just been walked through everything above and should land cleanly.
- Estimated work: ~3 sidenotes. ~10 min.

---

## Total remaining work estimate

Roughly **~5–7 focused hours** across all sections, distributed as:
- Demand side + lab math + consumption modes + robots/voice + thesis: ~1.5 hours, sidenotes only
- Data center: ~1 hour, sidenotes + light restructure
- GPU: ~45 min, sidenotes only
- Memory + foundry + EUV: ~3 hours, sidenotes + selective walkthrough restructure where the section is inherently sequential
- Margin stack + tracker + allocation + closing argument: ~30 min, light sidenotes

The remaining work is NOT 11 more dark-mode-style walkthroughs. The walkthrough rhythm was specifically right for the inference path because it's a literal sequential trace of one request. Most of the remaining sections are argumentative or comparative — sidenotes are the load-bearing improvement, not restructure.

---

## What to do first in the next session

1. Pick **one section** at a time. Don't try to do all of them in one pass.
2. Read the prose front-to-back as if you knew nothing. List every term that's used without definition. That's the sidenote backlog.
3. For each term, write a sidenote of **1–3 sentences max.** Lead with what it IS, then what it DOES, then (if relevant) why it MATTERS in this section's context. Follow the existing sidenote idiom — same style, same length, same calm tone.
4. Place sidenotes **immediately after the paragraph that first uses the term**, not at the top of the section.
5. If a section has cross-references back to the walkthrough (likely for the memory section and the data center section), add an italicized one-line cross-link: *"If you came here from station N, this is the deep dive."*
6. Only restructure prose into a walkthrough rhythm if the section is **inherently sequential** (chip fabrication, EUV history) AND the existing prose buries the sequence in long paragraphs. Otherwise leave prose alone.
7. Run `npm run build` before declaring done — the bare-`<digit>` MDX gotcha can sneak in via new sidenotes.

---

## Files and conventions

**Reusable infrastructure (don't change):**
- [components/blog/SideNote.tsx](../../../components/blog/SideNote.tsx) — the glossary component
- [components/blog/RequestPath.tsx](../../../components/blog/RequestPath.tsx) — has `station?` prop, default behavior unchanged
- [app/blog/\[slug\]/page.tsx](../../../app/blog/[slug]/page.tsx) — container is `max-w-2xl min-[1220px]:max-w-[60rem] min-[1220px]:pr-[18rem]`. `SideNote` is registered in `mdxComponents`.

**Style reference:**
- [style/principles.md §8](../../../style/principles.md#L93) (density / sidenotes)
- [style/principles.md §10](../../../style/principles.md#L115) (light is canonical, dark authored not derived)

**Existing component idiom to match** (when authoring new diagrams or callouts):
- Hairline border 1px with alpha
- Mono small-caps label, tracking-widest, text-gray-500
- Body one step smaller than prose
- No shadow, no rounded-xl, no fill beyond hairline
- Reference patterns: [components/blog/InferencePhases.tsx](../../../components/blog/InferencePhases.tsx), [components/blog/VerdictBox.tsx](../../../components/blog/VerdictBox.tsx), [components/blog/SideNote.tsx](../../../components/blog/SideNote.tsx)

**MDX gotcha:** never write bare `<N%` or `<N` in MDX prose outside backticks. Use "under N%" or wrap in backticks.

---

## Original plan file

The original plan that drove this pass is at `/Users/jake.lee/.claude/plans/lets-focus-on-the-glittery-pine.md` for reference. The plan was scoped to the walkthrough only; everything in "What's left" above is downstream of approved-plan scope and was deferred.

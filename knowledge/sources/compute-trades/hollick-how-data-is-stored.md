# Hollick — How is data stored? (makingsoftware.com)

*Source: Dan Hollick, "How is data stored?", Making Software (https://www.makingsoftware.com/chapters/how-is-data-stored), Data and Compression chapter. ~4,856 words. Ingested 2026-05-03 via user-pasted text (the site sits behind a Vercel anti-bot checkpoint that blocks WebFetch and curl — HTTP 429 with the JS challenge page; do not retry from a script).*

*Audience and purpose: Hollick writes for the technically curious general reader. The piece is a "how does this physically work" tour from CPU register down to spinning disk, with diagrams. It is not investment-oriented and does not touch HBM, AI accelerators, or the memory wall as a market constraint. Its value to compute-trades is as a **didactic primary source** for the underlying physics — the layer underneath all the dollar-flow framing in our piece.*

---

## 1. The chapter at a glance

Hollick's structural argument: **memory is a hierarchy of tradeoffs between speed, capacity, persistence, and cost, and each tier uses a fundamentally different physical mechanism to encode a bit.** Four tiers covered in detail:

1. **SRAM (caches)** — cross-coupled inverter, 6 transistors per cell, ~1 ns access, ~64 KB to a few MB scale, retains while powered, costly per bit.
2. **DRAM (system RAM)** — 1T1C cell (one transistor + one capacitor), ~60 ns access, GB scale, leaks → must be refreshed every ~64 ms, cheap per bit.
3. **NAND flash (SSD)** — charge trap with quantum tunneling to load/unload electrons, microseconds-to-milliseconds, TB scale, persistent without power, has a write-endurance limit because the tunneling barrier degrades.
4. **HDD (spinning disk)** — magnetic grains on a platter spinning at 7,200 rpm with a read/write head floating ~15 nm above the surface, milliseconds, TB scale, persistent for decades, mechanical wear is the limit.

The piece's dominant rhetorical move — useful for compute-trades — is that **each tier's cost/performance profile falls directly out of how it physically stores a bit.** SRAM is fast because logic gates settle in a clock cycle; DRAM is dense because one capacitor + one transistor is the minimum cell; SSD is persistent because trapped electrons don't leak quickly through a properly thick dielectric; HDD is cheap and durable because magnetic grains stay flipped.

Hollick's closing line is the cleanest one-sentence statement of the constraint that drives the entire compute-trades thesis:

> *"The holy grail of memory is something that is as fast as SRAM with the density of an SSD and the lifespan of an HDD. Unfortunately for us, we keep running into the pesky laws of physics and so the next best thing is this orchestrated dance of data moving between different levels in the hierarchy as we need it."*

That is the same argument compute-trades makes about HBM specifically — that the memory wall is a physics problem disguised as a supply problem — but Hollick states the *general* form. Worth borrowing or paraphrasing as an opening for the [memory section in compute-trades.mdx#L444](../../content/blog/compute-trades.mdx#L444).

---

## 2. What Hollick gives us that compute-trades doesn't currently have

Compute-trades [`§The memory — where my KV cache lives`](../../content/blog/compute-trades.mdx#L444) has solid investment framing but skips the physics. Reader confusion shows up here: the post says "DRAM uses capacitors, refresh required, pin count is the physical limit" in two terse sentences ([L454](../../content/blog/compute-trades.mdx#L454)) and then jumps to HBM die area math. A reader who doesn't already know what a 1T1C cell *is* loses purchase on the wafer-area argument.

Hollick fills four specific gaps that, if integrated cleanly, would meaningfully sharpen the reader's grip on the thesis:

### Gap 1 — Why the SRAM/DRAM/HBM tradeoff is *physical*, not just "engineering choices"

Compute-trades currently asserts that "decode is so bandwidth-bound that eliminating HBM entirely in favor of on-die SRAM buys a step-change" ([L426](../../content/blog/compute-trades.mdx#L426)) and lists Groq/Cerebras as silicon that bets on this. But it never explains *why* SRAM is fast and *why* you can't have a lot of it. Hollick gives the answer in three sentences:

- SRAM uses 6 transistors per bit and a cross-coupled-inverter feedback loop that holds state purely from logic settling — no capacitors to charge, no refresh, no analog sensing.
- The bottleneck on SRAM speed is "the length of the bit and word lines, which increases as the capacity increases."
- Therefore: *L1 cache stays small specifically to stay fast; higher-level caches grow as they relax the speed constraint.*

This 6T-per-bit fact is the **direct physical reason Groq's LPU has only 230 MB of SRAM on a chip the size of an H100**. If a bit costs 6 transistors of die area at full logic density, and HBM3E gets you ~24 Gb on ~110 mm², you can do the back-of-the-envelope: SRAM is ~25–50× less bit-dense per mm² than DRAM at the same node, before stacking. That is the *quantitative* version of "Groq trades capacity for bandwidth," and it makes the Groq/Cerebras bet legible — *the entire 70B model can't fit on-die* (Cerebras WSE-3 is 44 GB of SRAM at wafer scale; Llama-3 70B is 140 GB at BF16). They serve the model by streaming weights from off-wafer in Cerebras's case, or by shrinking the model in Groq's.

**Recommended edit:** add a one-paragraph "why SRAM is fast and why you can't have much of it" to [§The memory](../../content/blog/compute-trades.mdx#L444) before the DRAM section, and use it to explicitly justify the on-die-SRAM specialist-silicon thesis at [L426](../../content/blog/compute-trades.mdx#L426).

### Gap 2 — The 1T1C cell, refresh tax, and why DRAM is "leaky"

Compute-trades' DRAM section is two sentences ([L452-454](../../content/blog/compute-trades.mdx#L452)). Hollick's coverage of the 1T1C cell physics is the missing background that makes the wafer-area argument and the refresh-period numbers concrete:

- A DRAM cell is *one capacitor and one transistor* — the minimum possible cell. The capacitor holds the charge; the transistor gates access.
- The capacitor leaks across the closed transistor over time. **Refresh every ~64 ms** is the standard, otherwise the charge in each cell drops below the sense threshold.
- DDR5 specifically: a charge of 1.1 V reads as 1, 0 V reads as 0, with the cell pre-charged to 1.4 V to give headroom for the leak.
- A bank read requires *pre-charging all bit lines to 0.5 V*, then opening one row, and the sense amplifier detects whether the bit line drifts up to 0.55 V (cell held 1) or down to 0.45 V (cell held 0). **The sensing is differential and tiny.**

Three downstream uses for compute-trades:

(a) **The "memory wall" framing in [L450](../../content/blog/compute-trades.mdx#L450) becomes much more concrete.** When the post says compute units "sit idle unless memory feeds them," part of why they idle is that a bank in refresh is *unreadable for several milliseconds*. Hollick: *"If the CPU needs some data on a bank that is being refreshed, it has to wait for it which is a bit of a disaster. To mitigate this the memory controller will look for gaps to opportunistically refresh a bank when the CPU isn't currently requesting anything from it."* This is a real source of HBM bandwidth efficiency loss that current compute-trades elides entirely.

(b) **Why HBM has 32 banks per stack** ([implicit at L460 HBMStackDiagram](../../content/blog/compute-trades.mdx#L460)). Hollick: *"There are typically 32 banks each with their own column multiplexers, drivers and sense amplifiers so that the banks can be used in parallel."* The 32-bank parallelism is *what makes the 1024-bit-bus-going-to-2048-bit step (HBM3E → HBM4) actually deliver bandwidth* — you can have 32 rows open simultaneously across banks, hide refresh in idle banks, and get sustained bandwidth that the raw bus speed implies. Worth adding to the HBM generation table at [L463-469](../../content/blog/compute-trades.mdx#L463).

(c) **Sequential memory access is faster than random.** Hollick: *"It's much quicker if the data we need is on a row that's already open, so arranging the memory so that related pieces are on the same row is important."* This is *exactly* why KV caches are stored contiguously per sequence in PagedAttention — to keep attention reads on already-open DRAM rows. Compute-trades mentions PagedAttention at [L102](../../content/blog/compute-trades.mdx#L102) but doesn't explain that the *physical reason* it works is open-row reuse at the DRAM level. Adding that one-line explanation tightens the connection between the algorithm and the hardware.

### Gap 3 — NAND flash physics and the cache-tier mapping

This is the highest-leverage triangulation against the recently-ingested **Reiner Pope** material. Hollick describes NAND flash physics in more detail than compute-trades currently does, and Pope/Reiner uses memory-tier *drain time* (capacity/bandwidth) as the *cost-of-storage* argument that lets us read API price sheets. Hollick gives us the physical mechanism behind the persistence side of Pope's argument:

- **A charge trap stores 3 bits per cell (TLC)** by holding 8 distinct electron levels. The level is read by measuring the threshold voltage on the gate.
- **Quantum tunneling** is how electrons cross the dielectric into the trap. The barrier is *deliberately ~8 nm thick* — thin enough that high-voltage tunneling moves electrons across it, thick enough that they don't drift back at room temperature.
- **Wear-out is real and physical.** *"These very thin barriers degrade a little bit every time we force electrons across them."* This is the underlying reason for SSD endurance limits (P/E cycles), and it's why **TLC NAND has ~3,000–10,000 P/E cycles vs SLC's ~100,000** — more electron levels → smaller margins → wear-out comes faster.
- **3D NAND vertical stacking** uses the same channel for an entire string of cells; the per-cell control gate runs horizontally; cells sharing a horizontal plane form a "page" (~16 KB ≈ 50,000 cells in one read).

The investment-relevant thread: this is the underlying reason **flash density gains have come from vertical stacking rather than feature-shrink for the last decade** (3D NAND is now 200+ layers shipping). Compute-trades touches HBM stacking at [L458](../../content/blog/compute-trades.mdx#L458) but doesn't note the parallel — the entire memory industry, both HBM (DRAM stacked) and SSD (NAND stacked), has solved Moore's-law slowdown by going vertical. **HBM4's 12-high stack and 3D NAND's 200+ layers are the same trick at different scales**, and that framing is currently missing.

The Reiner Pope triangulation is the cleanest payoff. Pope reads API cache durations as memory-tier drain times: 5-min cache ≈ DDR/flash; 1-hr cache ≈ flash/HDD ([reiner-pope-blackboard.md §5.3](./reiner-pope-blackboard.md#L162)). Hollick's flash physics tells us *why these tiers have those drain times*: the 16 KB page-read granularity, the SSD-onboard DRAM buffer that masks small reads, and the block-level erase-before-write requirement together set the access-time floor. **A frontier-lab inference pipeline that parks a 50K-token KV at the 1-hour tier is doing it on cells that physically encode 3 bits per electron-charge level via 8 nm of quantum-tunneled dielectric.** Stating this out loud once in compute-trades makes the "spinning-disk-in-a-frontier-lab-inference-stack" claim land properly rather than sounding hyperbolic.

### Gap 4 — HDD physics and the "spinning disk in 2026" claim

Pope on Dwarkesh expressed surprise that frontier labs use spinning disk for the longest cache tier ([reiner-pope-blackboard.md §5.3](./reiner-pope-blackboard.md#L162)). Compute-trades currently doesn't substantiate this except by relaying the inference. Hollick's HDD section gives the structural reason HDDs survive in 2026:

- **15 nm flying height** of the read/write head above a 7,200 rpm platter. The tolerance is "absolutely microscopic — the width of a human hair is 50,000–100,000 nm." The whole drive is sealed.
- **120 nm magnetic layer** divided into hundreds of thousands of concentric tracks; each track in sectors of ~4 KB; 48-bit addresses (281 trillion unique).
- **Polarity flips encode bits as transitions** — a 1 is "polarity changed since the last grain," a 0 is "no change." The preamble synchronizes the read clock with the disk speed.
- **Mechanical wear is the only limit** — actuator and spindle bearings, not the magnetic layer. A written bit can hold polarity *for decades*.

Two payoffs:

(a) The **decade-class persistence with no electron-tunneling wear** is exactly why HDDs are still the cheapest cold-storage tier. Pope's "I'm shocked spinning disk is still used" reaction is correct *to first order* (rotational latency is awful), but Hollick's framing explains the survival: when your cache is parked for ≥1 hour, the access-time penalty (~10 ms seek + half a rotation) amortizes against the cost-per-GB advantage that flash can't match. **Capacity per dollar > bandwidth when the tier's drain time is hours.** Worth adding to the [§KV cache](../../content/blog/compute-trades.mdx#L60) section and to the [Pope-derived memory-tier mapping](./reiner-pope-blackboard.md#L162) — frame it as "the spinning disk is doing exactly the job it's well-suited for."

(b) **Defragmentation is conceptually identical to the open-row-locality argument for DRAM.** Hollick: *"Defragmenting moves the data around so there are as few gaps as possible."* Same idea, different layer: spatial locality reduces seek/refresh tax. This is a unifying observation that connects four seemingly different optimizations across the stack: DRAM open-row reuse, PagedAttention KV blocks, SSD super-pages, and HDD defragmentation. **They are all the same argument: data layout matters because access cost is dominated by the move, not the read.** Compute-trades has the components but not the unifying claim.

---

## 3. Where Hollick directly corroborates compute-trades

Useful confirmations I can lift as primary citations rather than analyst:

| compute-trades claim | Hollick corroboration |
|---|---|
| Memory hierarchy is a tradeoff: closer to CPU → faster but smaller ([L446](../../content/blog/compute-trades.mdx#L446) implicit) | Explicit: "The fastest memory outside of the CPU registers is the L1 Cache, ~64 KB, ~1 ns access… caches are fed in turn by slightly larger and slower caches that keep them full." |
| HBM exists because DRAM bandwidth is bottlenecked by pin count ([L454](../../content/blog/compute-trades.mdx#L454)) | Hollick describes the bit-line/word-line geometry in DRAM but does *not* discuss HBM specifically; the pin-count framing remains compute-trades' own. |
| SSDs have a finite write endurance ([L426 implicit](../../content/blog/compute-trades.mdx#L426)) | Explicit: "These very thin barriers degrade a little bit every time we force electrons across them, so over time their ability to store electrons in the charge trap degrades. Luckily this is a super high number of operations but it's also why SSDs aren't great for extremely long term storage." |
| The compute-to-bandwidth ratio ("memory wall") has been worsening for years ([L450](../../content/blog/compute-trades.mdx#L450)) | Hollick's general framing: "the worst thing that could happen is a clock cycle wasted waiting for data due to latency." Same observation, more accessible language. |
| HDDs remain in service for cold storage despite SSDs ([implicit at L60-66](../../content/blog/compute-trades.mdx#L60)) | Explicit: "in reality they are still one of the cheapest and most reliable forms of long term memory storage… [HDDs] can hold that data in the magnetic layer for decades making them one of the best choices for critical data backups." |

These are now upgrade-from-derived-to-primary-derived opportunities: cite Hollick where compute-trades currently leans on textbook (Hennessy & Patterson) or analyst (SemiAnalysis) framing.

---

## 4. Where Hollick is silent (limits of this source)

For epistemic hygiene: do not extrapolate from Hollick into territory he doesn't cover.

- **No HBM at all.** Hollick stops at DRAM and does not discuss stacked DRAM, TSVs, or AI-accelerator memory. Anything about HBM3E/HBM4 specifically still rests on JEDEC + SK Hynix + SemiAnalysis.
- **No GPU memory architecture.** The piece is CPU-centric. The L1/L2/L3 hierarchy he describes is a desktop CPU; GPU SMs have their own register file + L1/shared-memory + L2 hierarchy that's structured differently.
- **No HBM wafer area math.** Compute-trades' five-factor 3.5× HBM-vs-DDR5 wafer-area argument ([L477-484](../../content/blog/compute-trades.mdx#L477)) has no analog in Hollick.
- **No CXL, no DDR-attached pooled memory, no LPDDR.** Ramifications for embodied/Apple-Intelligence framing at [L294](../../content/blog/compute-trades.mdx#L294) are beyond the chapter's scope. (The piece predates the 2026 LPDDR-vs-HBM market squeeze entirely.)
- **No persistent memory tiers besides flash and HDD.** Optane/3D XPoint, MRAM, ReRAM all uncovered. For investment-thesis purposes this is fine — those are footnotes, not the load-bearing tiers.
- **No bank-level parallelism arithmetic for HBM.** Hollick's 32-banks framing is for DDR; HBM stacks have 16 channels × 2 pseudo-channels each with their own banks, which is structurally similar but not identical.

The honest framing: **Hollick is the right source for the physics of CPU-tier memory; he is not a source on AI-accelerator memory.** The cite pattern in compute-trades should be "Hollick for the underlying mechanism, JEDEC/SemiAnalysis for the AI-specific extension."

---

## 5. Concrete edits to compute-trades.mdx (ranked by ROI)

### Highest-ROI: a 1-paragraph "physics primer" before the HBM section

Currently [L444-460](../../content/blog/compute-trades.mdx#L444) goes from "those tens of GB of cached attention state live in HBM" → "DRAM fundamentals (one paragraph)" → "HBM exists, here's the gen table." A reader who doesn't know what a capacitor cell looks like never gets purchase on the wafer-area argument that follows.

Suggested insertion right after [L450](../../content/blog/compute-trades.mdx#L450) ("…the 'memory wall'"):

> *Three different physical mechanisms span the GPU's memory tiers. **SRAM** (caches and on-die scratchpad) stores each bit in a 6-transistor flip-flop — fast (~1 ns) and refresh-free, but ~25–50× less bit-dense per mm² than DRAM at the same node. **DRAM** (system memory and HBM) stores each bit as charge on a single tiny capacitor next to a single access transistor; the capacitor leaks, so every cell has to be refreshed every ~64 ms or it loses its bit. **NAND flash** (SSDs) traps electrons inside an 8-nm-thick dielectric well, written in by quantum-tunneling them across the barrier under high voltage; the cell holds 3 bits as one of 8 distinct charge levels, and the tunneling barrier degrades each time you write. The progression from SRAM → DRAM → flash is a progression along the same tradeoff axis: trade speed for density and persistence by adopting a less-direct way of holding the bit. HBM is DRAM stacked vertically; on-die SRAM in Groq/Cerebras is the same flip-flop SRAM as in your CPU's L2 cache, scaled up by a couple orders of magnitude. The physics doesn't change, just the geometry. <SourceNote tier="primary">Dan Hollick, "How is data stored?", makingsoftware.com (Data and Compression chapter, 2026). Standard solid-state memory references corroborate the per-bit transistor counts and refresh intervals.</SourceNote>*

Why this paragraph: it lets the next ~80 lines of compute-trades (HBM gen table, wafer-area math, CoWoS bottleneck) land on a foundation the reader actually has. Currently each of those numbers floats free.

### Second-highest ROI: a one-line bridge from Hollick's "32 banks" to HBM throughput

After the [HBM gen table at L469](../../content/blog/compute-trades.mdx#L469), add:

> *The bandwidth numbers in that table are sustained, not peak — and they only deliver because every HBM stack is internally divided into many banks (16 channels × multiple banks per channel on HBM3E) running their refresh cycles independently. A DRAM bank in refresh is unreadable for several milliseconds; without bank-level parallelism, an aggregate-bandwidth number is fiction.*

This explains why the "2.5 TB/s per stack" on HBM4 is a real number rather than a marketing peak, and it's the bridge between Hollick's general DRAM coverage and the AI-accelerator-specific numbers the post needs.

### Third-highest ROI: the unifying "data layout matters because the move is the cost" claim

This is a thesis-level addition, not a number. After the [PagedAttention bullet at L102](../../content/blog/compute-trades.mdx#L102) or in a small synthesis paragraph:

> *PagedAttention works for the same reason DRAM controllers prefer reads from already-open rows, the same reason SSDs use super-pages striped across chips, and the same reason hard drives need defragmenting: at every layer of the memory hierarchy, the cost of an access is dominated by the cost of getting to the data, not the cost of reading it. Software that arranges related data spatially — same DRAM row, same flash page, same disk track — pays the move cost once and amortizes it across many reads. This single principle drives a lot of what looks like architectural diversity below the application layer.*

This is the kind of paragraph that takes a "you mentioned all of these things" reader and gives them a single concept that ties them together. It's worth real editorial weight because it's the abstraction layer compute-trades currently lacks between its physics-of-HBM and its software-stack sections.

### Fourth-highest ROI: the "spinning-disk-is-doing-its-job" framing in the KV-cache tier mapping

Where compute-trades inherits Pope's surprise that frontier labs use spinning disk for the 1-hour cache tier ([Reiner Pope dossier §5.3](./reiner-pope-blackboard.md#L162) → potential edit at [§KV cache compute-trades.mdx#L60](../../content/blog/compute-trades.mdx#L60)):

> *Pope frames spinning disk's presence in the inference stack as anachronistic, but the physics says it isn't. A magnetic platter holds its written bits for decades with zero refresh tax; the only failure mode is mechanical wear in the spindle bearings. When your cache tier's drain time is an hour, the seek-time penalty (~10 ms) is rounding error against the per-GB cost advantage that flash and DDR can't match. The hierarchy isn't "old technology hanging around" — it's each tier being deployed exactly where its physics suits it.*

This rehabilitates a claim in compute-trades that currently lands as "Pope said this surprising thing" and turns it into a thesis-coherent observation about why the hierarchy looks the way it does.

### Lower-ROI but worth mentioning: vertical stacking as a cross-tier theme

A throwaway line in [§The invention of HBM at L458](../../content/blog/compute-trades.mdx#L458):

> *The trick — go vertical when you can't shrink horizontally — is the dominant idea in modern memory across both HBM (DRAM stacked 12-high with TSVs) and 3D NAND (200+ layers in 2026 production). The memory industry's response to feature-shrink slowdowns has been the same shape at every tier.*

Connects the HBM-stacking and 3D-NAND-stacking facts into a single theme. Cheap to add, increases the post's coherence.

---

## 6. What this does for the thesis

The compute-trades post argues four things about memory:

1. HBM bandwidth is the binding decode constraint.
2. Wafer-area cost makes HBM expensive to expand and crowds out consumer DRAM.
3. The memory tier mapping in inference (HBM ↔ DDR ↔ flash ↔ HDD) extends well past the chip.
4. SK Hynix / Micron / Samsung are the structural beneficiaries.

Hollick doesn't directly support any of those investment claims — he's not in that genre. What he *does* do is **make the physics underneath those claims legible to a non-specialist**, which is exactly the audience compute-trades is written for. Right now, [§The memory](../../content/blog/compute-trades.mdx#L444) reads as a sequence of numbers and supplier facts; with the Hollick-derived primer, it reads as a *causal* argument that runs from electron physics to SK Hynix's gross margin. That's the difference between a reader being persuaded of the thesis and being able to *check* the thesis.

The single highest-leverage takeaway from this triangulation is the one in §5.1 — adding a short physics primer at the top of [§The memory](../../content/blog/compute-trades.mdx#L444) is a small edit that does disproportionate work. Everything else here is incremental polish on top of that.

---

*Cross-references: [reiner-pope-blackboard.md](./reiner-pope-blackboard.md) (memory-tier drain-time framing); [compute-trades.mdx](../../content/blog/compute-trades.mdx) (target post); raw chapter text not reproduced separately because Hollick's site sits behind a Vercel anti-bot wall — this dossier is the canonical version in the corpus.*

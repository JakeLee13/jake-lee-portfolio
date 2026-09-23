# Plan: "The robot's body — actuators and magnets" — Extending `compute-trades.mdx`

**Created:** 2026-09-13
**Owner question:** Does the humanoid-robotics buildout justify adding a materials/magnets section (and an MP Materials position) to the blog — following on from the existing "What about robots and voice?" section?
**Source basis:** `knowledge/sources/compute-trades/mp-materials-magnet-stack.md`, `knowledge/sources/compute-trades/humanoid-actuator-stack.md`, `knowledge/perspectives/compute-trades/humanoid-materials-thesis.md`.
**Goal:** Decide whether this earns a place in an already-long post, and if so, draft the tightest version that resolves the reader's next obvious question without repeating the scope-creep mistake the first embodied/voice plan explicitly worried about.

---

## 1. Why add it

1. **It's the natural next question after the existing "robots and voice" section.** That section resolves "where does the robot's *brain* compute run" (onboard, LPDDR, not HBM). The obvious follow-up from any reader who's heard the China/rare-earth-magnets headlines is "okay, but what about the robot's *body* — doesn't China control the motors?" Leaving that question unanswered after specifically raising robots is a bigger gap than never mentioning robots at all.
2. **The BOM finding is a clean, on-brand callback to the post's own pattern.** The post already has a "the intuitive answer is wrong" beat for memory (spinning disks aren't anachronistic, HDD physics still wins for the right tier) and for robot compute (HBM demand doesn't scale with unit count, training does). The actuator-BOM finding — **the battery is a rounding error (~0.5% of unit cost); actuators are 50–56%** — is the same rhetorical move applied to the robot's hardware instead of its brain, and it's genuinely surprising to most readers who assume battery = the expensive/scarce part (carried over from EV intuition).
3. **It lets the post correct itself in public, which is consistent with its existing epistemic norm.** The post already has a "Six-week update" pattern for Patel's numbers. This section can do the same for the robots-and-voice section: the industry's actual 2026 humanoid volume is ~97% Chinese-vendor-built, not Tesla-built — a genuine update to the implicit picture, not a new topic.

## 2. Why NOT add it (the honest counter — read this before drafting)

- **This would be the *second* adjacent-topic layer stacked onto an already-long post.** The first embodied/voice plan explicitly flagged this exact risk ("adding a third major thread before finishing the second muddies execution"). A materials/mining/geopolitics detour is a bigger tonal departure from chip physics than robots-and-voice was — that section stayed inside "compute," this one leaves it entirely (crack-and-leach chemistry, DoD contract structuring, magnet metallurgy).
- **The investment conclusion is "don't add a position."** Unlike every other section in the post, this one doesn't resolve into "here's where the dollars flow in the existing portfolio" — it resolves into "this is a different trade with a different demand driver; the AI-compute portfolio is unaffected." That's a valid and honest conclusion, but it means the section can't lean on the post's usual payoff structure (new data point → new allocation logic). It has to earn its place purely as "resolves the reader's question," which is a weaker hook.
- **No blog correction is actually required for the Tesla/Digital-Optimus staleness** — good news, but it removes one of the stronger reasons to touch this section at all. Checked the live text (lines 605–616): the post never names "Digital Optimus," Grok, or a specific 2026 unit-volume claim for Tesla. It only uses "a million Optimus units" as a round hypothetical to make an architecture point (HBM vs. LPDDR), which stays valid regardless of when/whether Tesla hits that number. **The staleness lives entirely in `embodied-inference-thesis.md` (already corrected) — the blog itself doesn't need a factual fix, only optionally a volume-reality footnote.**
- **Risk of infinite regress.** If the post now answers "what about the robot's brain" and "what about the robot's body," the next reader question is "what about the robot's sensors / the humanoid labor-market impact / the safety incidents." Each one, per the original plan's own logic, would need "the same treatment." At some point the post has to stop pre-empting and trust the reader.

**Decision rule (same one the original plan used):** add it only if it's short, resolves a real question in the reader's head at exactly this point in the post, and doesn't require restructuring the Allocation table or Margin Stack to accommodate a name that the research itself concludes doesn't belong there. If it can't hit that bar, skip to a single-sentence footnote inside the existing robots-and-voice section instead of a new section.

## 3. Where it slots in — placement options

### Option 1 (recommended): As a continuation *inside* the existing "What about robots and voice?" section, not a new H2

**Why:** This isn't really a third topic — it's the same section's unfinished second half. The existing section resolves "where does the compute run"; this adds "where does the actuator hardware and its materials come from." Keeping it as a sub-block under the same H2 (rather than a new `## What about the robot's body?` heading) signals to the reader that it's the same question, continued — not a new tangent demanding fresh attention.

**Placement:** append after the existing section's final paragraph (currently ending "...treat embodied AI as a TSMC + LPDDR + training-amortized HBM story, not a per-unit datacenter inference story."), before the `---` divider that precedes "## The thesis."

### Option 2: A separate `## The robot's body — actuators and magnets` H2, mirroring the existing section's weight

**Why not, primarily:** This is what the "why not" section above argues against — full H2 weight implies full payoff (a new position, a new allocation line), and this section's honest conclusion is the opposite. A full H2 heading also invites comparison-by-symmetry with the robots-and-voice section, and this one is deliberately not as "the thesis extends here" — it's "the thesis explicitly does NOT extend here, but here's the adjacent thing anyway."

### Option 3: Footnote-only, no new prose block

**Why not:** Loses the BOM finding (battery-isn't-the-bottleneck), which is the single most quotable, on-brand insight in the new research and deserves more than a footnote.

**Recommendation: Option 1.**

## 4. The content — what it needs to do, in order

1. **State the BOM finding** (1–2 sentences). Actuators, not the battery, dominate a humanoid's cost — the mechanical-hardware analogue of the post's own "check what the physics/economics actually says, not what intuition assumes" pattern.
2. **Name the obvious follow-up and resolve it directly** (2–3 sentences). Yes, those actuators are overwhelmingly permanent-magnet motors, and yes, China dominates that supply chain even harder downstream (~91–94%) than it does mining. This is the bridge to MP Materials.
3. **Answer "should this change the portfolio" with the arithmetic, not a vibe** (3–4 sentences). MP Materials' re-rating is a DoD/Apple/GM/China-decoupling story with zero disclosed dollars tied to robots. Do the unit-economics: at an analyst-estimated ~3 kg/unit, even Goldman's bullish 2030 volume is ~30% of MP's planned capacity — additive, not first-order, until deep into the 2030s.
4. **Close with the same "not yet, and here's the watch item" collapse the rest of the post uses** (1–2 sentences), explicitly declining to add a position, and naming what would change that.

Target: 280–320 words. Shorter than the original 440-word robots-and-voice section — this is a continuation, not a co-equal new beat.

## 5. Proposed prose — full draft

Drop-in ready, appended inside the existing section (no new H2):

```markdown
That resolves where the robot's *brain* runs. The robot's *body* raises a different question, and the answer cuts against the obvious headline read.

**The battery is not the expensive part of a humanoid — actuators are.** Morgan Stanley's teardown of a Tesla Optimus puts actuators (motors, harmonic reducers, planetary roller screws) at roughly **50–56% of the bill of materials**; the battery pack is **~0.5%**, a rounding error next to a single hand assembly. <SourceNote tier="analyst">Morgan Stanley Optimus Gen 2 teardown; BofA humanoid-BOM framing, March 2026.</SourceNote> Nearly all of those actuators are **permanent-magnet motors** — Tesla names them explicitly for Optimus's body joints, as do Unitree (G1) and Boston Dynamics/Hyundai Mobis (electric Atlas) — and nearly all rare-earth permanent magnets run through a supply chain China controls even more tightly downstream (**~91% separation, ~94% finished-magnet manufacturing**) than it does mining (~60%). <SourceNote tier="primary">IEA Rare Earth Elements report (2026); company actuator-architecture disclosures.</SourceNote>

That's the setup for the real question: does the humanoid wave make **MP Materials** — the only US company running mine-to-magnet, and the counterparty in a 2025 Department of Defense deal (a $110/kg NdPr price floor, a ~15% government equity stake) plus a $500M Apple recycling deal — an AI-compute-adjacent trade? **Not yet, and maybe not ever on its own.** Every dollar behind MP's 2025 re-rating is tied to defense reshoring, EV motors (General Motors), and consumer-electronics recycling (Apple) — zero to humanoid robots. Run the arithmetic: at an analyst-estimated ~3 kg of magnet material per unit, even Goldman Sachs's bullish 2030 volume forecast (~1M humanoids/year) implies robot demand around **30% of MP's planned 2028 capacity** — real, but still secondary to the existing EV/defense base, and it only plausibly becomes a first-order driver deep into the 2030s. <SourceNote tier="derived">Unit-economics synthesis from `knowledge/perspectives/compute-trades/humanoid-materials-thesis.md`; magnet-content and volume figures are analyst estimates, not OEM-disclosed specs.</SourceNote>

**The rare-earth-magnet trade is real and already priced — the humanoid-robot leg is a free option riding on top of it, not the reason to own it.** Watch for the event that would flip that: an actual MP-humanoid-OEM supply contract, or an independent teardown confirming magnet content per robot. Until then, this stays outside the allocation below, not inside it.
```

**Word count:** ~330 words including source notes — within the tighter budget from §4.

## 6. Visual component — keep it text or add one?

**Recommendation: no new component.** The existing `<DemandRoutingTable />`-style option was already considered and declined for the original robots-and-voice section for being too much visual weight for a pre-emptive aside; that logic applies with more force here, where the whole point of the section is "this does NOT belong in the allocation machinery." Adding a table or chart risks visually implying "here's a new row for your portfolio," which contradicts the text's own conclusion.

If a visual anchor is wanted despite that, the only option consistent with the content is a single `<VerdictBox label="Actuators and magnets">` wrapping the closing paragraph's two sentences — reusing the existing component, zero new code, and visually distinct from "this is a tradeable position" framing used elsewhere (e.g., `<AllocationTable />`, `<RotationTable />`).

## 7. Source-note citations needed

In order of appearance, matching the draft in §5:

1. **BOM paragraph:** analyst tier. Cite the Morgan Stanley Optimus Gen 2 teardown and BofA's March 2026 humanoid-BOM framing (both as aggregated/cited in `sources/compute-trades/humanoid-actuator-stack.md` §2 — verify original MS/BofA report titles before publishing if a direct link is wanted; the current source doc cites secondary aggregation sites, not the primary bank notes themselves).
2. **China-magnet-supply paragraph:** primary tier. Cite the IEA *Rare Earth Elements* 2026 report and the specific company disclosures naming PM motors (Tesla actuator architecture page, Unitree G1 spec sheet, Boston Dynamics/Hyundai Mobis Atlas release) — all already cited with URLs in `sources/compute-trades/humanoid-actuator-stack.md` §1 sources list and `sources/compute-trades/mp-materials-magnet-stack.md` §4.1.
3. **MP Materials / unit-economics paragraph:** derived tier. Reference `knowledge/perspectives/compute-trades/humanoid-materials-thesis.md` directly (Parts 4–5 have the full arithmetic and the DoD/Apple/GM deal citations, sourced to MP's own 8-Ks and joint press releases in `sources/compute-trades/mp-materials-magnet-stack.md` §2–3).

## 8. Tone match — checking against the existing post's voice

The draft in §5 checks against the same four voice markers the original plan used:

- **Long sentences with embedded numbers:** "at an analyst-estimated ~3 kg of magnet material per unit, even Goldman Sachs's bullish 2030 volume forecast (~1M humanoids/year) implies robot demand around 30% of MP's planned 2028 capacity" — matches.
- **Periodic hedge clauses naming the source tier inline:** "an analyst-estimated ~3 kg...", "magnet-content and volume figures are analyst estimates, not OEM-disclosed specs" — matches, and is if anything *more* load-bearing here than elsewhere, since the whole section's credibility depends on not overstating a thinly-sourced number.
- **Investment-relevant collapse at the end:** "The rare-earth-magnet trade is real and already priced — the humanoid-robot leg is a free option riding on top of it, not the reason to own it." — matches the closer pattern used elsewhere (e.g., the existing section's "Until either ships, treat embodied AI as..." line).
- **Direct address / self-correction:** less present in this draft than in some other sections — could add one sentence acknowledging this is a genuinely different kind of conclusion for the post ("the answer for once isn't a new allocation line") if a stronger authorial voice is wanted. Optional, not required.

**Tone match: clean**, with the caveat that this section's *shape* (question → answer → explicit non-allocation) is structurally different from every other section in the post, which all end in "here's what changes in the portfolio." That's a feature of the underlying finding, not a drafting flaw — but it's worth reading in context to confirm it doesn't feel anticlimactic after 900+ lines of "and therefore here's the trade."

## 9. Forward links — do other sections need updates?

1. **The existing robots-and-voice paragraph on Tesla AI5 (line 609)** doesn't need a factual correction (confirmed in §2 above — it only uses "a million Optimus units" as a round hypothetical). No change required.
2. **`<AllocationTable />` / "The allocation" section (line 960):** no change. The whole point of this addition is that MP Materials does *not* enter the allocation. Worth resisting any temptation to add a token "materials: 1%" row purely for symmetry — that would contradict the section's own conclusion.
3. **"What breaks the thesis" (line 1017):** could optionally add one clause noting that a *positive* surprise in an adjacent sector (rare-earth reshoring) is not evidence for or against the core AI-compute thesis, to reinforce the "these are separate bets" framing. Optional, low value — skip on v0.

None of these are required. The addition is self-contained inside the existing section.

## 10. Implementation sequence (when ready to ship)

1. **Append the §5 prose** to the end of the existing "What about robots and voice?" section (after its current final paragraph, before the `---` divider preceding "## The thesis").
2. **Add the three `<SourceNote>` calls** from §7 — verify/upgrade the Morgan Stanley and BofA citations to primary report links if available before publishing; the current sourcing is secondary-aggregation-site-cited.
3. **Skip the visual component** (§6) for v0; revisit `<VerdictBox />` only if the section reads as needing a visual pause after a build/read-through.
4. **Build locally and read in context** — specifically check whether the section's non-allocation conclusion feels anticlimactic after the rest of the post's "here's the trade" rhythm (see §8 caveat). If it does, consider adding the one-sentence acknowledgment suggested in §8.
5. **No forward-reference updates required** (§9) — this is a self-contained, additive insertion.

**Total ship effort: 20–40 minutes including local read-through** — shorter than the original robots-and-voice section since there's no new component to build and no allocation-table change to make.

## 11. Tests / failure modes / what would make me kill this

- **The "no allocation change" conclusion reads as a letdown, not a payoff.** If a local read confirms this, the fix isn't to force MP Materials into the allocation table (the research doesn't support that) — it's to cut the section to a single tight paragraph (BOM finding + one-sentence MP resolution) and drop the extended unit-economics walk-through to a footnote or skip it entirely.
- **Numbers are thinly sourced and will look overconfident if not hedged carefully.** The 1.5–4 kg/unit magnet-content figure and the Goldman 2030/2035 volume forecasts are analyst estimates layered on other analyst estimates (see `humanoid-materials-thesis.md` Part 5's own caveat). If the published section reads as more confident than the underlying research — cut adjectives, keep the hedges.
- **This is genuinely the second adjacent-topic add in one post.** If a full read-through of the post with both additions in place feels like scope creep has actually arrived (not just a theoretical risk), the right move is to cut this addition back to Option 3 (footnote) rather than publish it at co-equal weight with the original robots-and-voice section.

## 12. Bottom-line recommendation

**Add it, but keep it a continuation of the existing section, not a new one.** Append the ~330-word draft from §5 inside "What about robots and voice?", after its current closing paragraph. No new component, no allocation-table change — the research's own conclusion is that this stays outside the portfolio, and the prose should say that plainly rather than dress up an adjacent trade as a new position. The single thing this addition does that nothing else does: it answers the question a reader who just absorbed "China controls the compute-relevant supply chains" will inevitably ask next — "does China also control the robot's body?" — with a real number instead of a vibe, and it's honest enough to conclude "not first-order yet" rather than reverse-engineering a reason to add a new ticker.

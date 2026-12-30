# Humanoid Actuator Stack — Mechanical Hardware, BOM Cost & Production Reality

**Created:** 2026-09-13
**Trigger:** `embodied-inference-thesis.md` (April 2026) covers the *compute/silicon* side of humanoid robotics exhaustively — VLA architectures, Jetson Thor vs Tesla AI5, HBM vs LPDDR — but says nothing about the *mechanical* hardware (actuators, gearboxes, batteries, sensors) that the compute is bolted to, and its production-volume figures are five months stale in a sector moving in quarters, not years. This file fills both gaps: the actuator/BOM stack, and a September 2026 reality check on what actually shipped versus what was announced.
**Method:** Live web research (September 2026) against Tesla, Figure, 1X, Unitree, Agility, Boston Dynamics, NVIDIA, Google DeepMind, Physical Intelligence, and OpenAI primary sources, analyst teardowns (Morgan Stanley, Goldman Sachs, BofA, ARK Invest), and trade press. Where a figure could not be independently verified it is marked as an estimate or flagged as unconfirmed rather than presented as fact.
**Companion documents:** `sources/compute-trades/robotics-voice-inference.md` (VLA landscape, edge silicon, memory architecture — not re-derived here) and `perspectives/compute-trades/embodied-inference-thesis.md` (the April 2026 synthesis this file updates and extends). Do not re-read those for VLA parameter counts or HBM/LPDDR analysis — they're unchanged and covered there.

**Provenance tiers** (same convention as the rest of the branch):
- **[P]** Primary — company filing, earnings call, official press release, spec sheet, peer-reviewed paper. Independently checkable.
- **[A]** Analyst — a number a research firm publishes from its own tracking/teardown. Methodology is theirs.
- **[S]** Speaker claim — stated by a named individual (podcast, interview, earnings call quote) with no independent source. Informed opinion, not fact.
- **[D]** Derived — my own calculation/synthesis built on other tiers' inputs. Math shown where used.

---

## What changed since April 2026 (read this first)

`embodied-inference-thesis.md` was written April 2026 around a specific set of assumptions. Reality has moved on every one of them by September — detail and sourcing for each item is in the numbered sections below:

1. **Tesla AI5 tape-out was real (April 15, 2026) but volume production slipped to mid-to-back-half 2027** — see §3.1. Optimus V3 units shipping in 2026 run on **AI4-derived hardware**, not AI5.

2. **The Optimus V3 formal reveal has slipped at least three times and had still not happened as of the most recent reporting (~September 2026)** — see §3.1. No confirmed price, preorder, or final spec sheet exists yet.

3. **Goldman's 50K–100K 2026 humanoid-unit estimate (cited in the April essay) does not resolve the way the April framing implied.** The industry-level aggregate lands in a similar zone (~60,000 units projected for FY2026 [A]), but the volume is **~97% Chinese-vendor-driven**, not Tesla-driven — see §3.2/§3.3. Tesla itself had only ~1,000–1,200 total Optimus units in existence company-wide as of mid-2026, with **zero external sales**.

4. **Tesla's "Digital Optimus" / Grok System-2 integration, targeted for September 2026, has NOT cleanly shipped as of this writing** — see §4.1. Reports describe leadership departures, a paused data-labeling operation, and Musk's own admission the project "wasn't built right the first time" [S]. **Treat "Digital Optimus shipped" as false until a primary Tesla/xAI disclosure says otherwise.**

5. **Gemini Robotics 2 (July 30, 2026)** extends Gemini's VLA from upper-body-only to **full whole-body control**, in three variants — only the reasoning layer (ER 2) is broadly available — see §4.3.

6. **Two entirely new entrants joined the field since April: OpenAI and Meta** — see §4.6. OpenAI confirmed (May 31, 2026) it's building both robot and brain in-house but has disclosed no prototype, timeline, or partner. Meta made an "AR-size bet" on humanoid robots and acquired Assured Robot Intelligence (May 2026).

7. **Boston Dynamics shipped its first "product-ready" electric Atlas units in 2026**, entirely committed to Hyundai and Google DeepMind, with real production-line deployment not expected until 2028 — see §1.3 and §3.3.

8. **Funding rounds moved substantially**: Figure's $39B valuation (Sept 2025) is now trading *below* that mark on secondary markets as of August 2026 [A]; Skild AI hit $14–15B (Jan/March 2026); Physical Intelligence's confirmed $5.6B mark sits roughly 2.5× below Skild AI's — see §5.3.

---

## 1. The mechanical/actuator stack

### 1.1 Actuator taxonomy — the two families

Every humanoid on the market builds its joints from one of two actuator families, sometimes both in the same robot:

- **Rotary (harmonic/strain-wave) actuators** — an electric motor drives a strain-wave (harmonic) gear reducer to multiply torque at a rotating joint (shoulder, elbow, hip yaw). Lower backlash, compact, but limited peak-force ceiling relative to their footprint.
- **Linear actuators (ballscrew/roller-screw driven)** — a rotary motor drives a **planetary roller screw** that converts rotation into linear thrust, used where a joint needs to push/pull along an axis (knee extension, ankle, torso lean). Roller screws handle much higher axial loads and duty cycles than ballscrews, which is why Tesla, Boston Dynamics, and Unitree all converged on them for leg joints specifically.

### 1.2 Tesla Optimus — the throughline

**Optimus V3 (revealed only partially as of this writing — see §3) uses 28 body-level degrees of freedom split evenly: 14 rotary + 14 linear** [P — consistent across Gen 2 and carried into Gen 3 body architecture]. Both actuator families are built around **Tesla's own self-developed permanent-magnet motors** [P]:

- **Linear actuator stack:** frameless PM torque motor → planetary roller screw → force sensor → encoder → driver → ball bearing → four-point-contact ball bearing.
- **Rotary actuator stack:** frameless PM torque motor → harmonic reducer → torque sensor → **dual encoder** (redundant position sensing) → driver → cross-roller bearing → angular-contact ball bearing.

The hand is where Optimus has changed most dramatically and where the actuator *count* has scaled fastest relative to DOF — a detail directly relevant to sizing magnet demand:

| Generation | Hand DOF (per hand) | Hand actuators (per hand) | Sensing |
|---|---|---|---|
| Gen 2 (2023) | 11 | Not fully disclosed | Tactile sensors on all five fingertips, metallic tendons |
| Gen 3 (2026) | **22** | **50** (tendon-driven from the forearm) | Force-feedback tactile fingertip sensors (egg/vial-grip claim), palm-adjacent routing |

[P/S — Musk publicly stated the next-gen Optimus hand would carry 50 actuators; independent trade press (Basenor) corroborates the 22-DoF/50-actuator pairing]. The actuator-count-exceeds-DOF pattern is standard for **tendon-driven** hands: antagonistic actuator pairs (one pulls, one pays out slack) are needed per joint to get back-drivable, compliant finger motion, so 50 small motors driving 22 DOF is architecturally expected, not an error. Each finger carries 4 DOF; the wrist carries 2–3 DOF depending on source.

**Combined Optimus V3 actuator count: 28 body + up to 50 per hand × 2 hands ≈ 128 actuators total**, essentially all of them PM motors by Tesla's own architecture description — though the explicit "permanent magnet" language from Tesla is attached to the *body* actuators specifically [P]; the hand actuators' magnet type is not separately confirmed in public materials and is inferred here from consistency with the rest of the platform [D].

**Battery:** 2.3 kWh pack at ~52V, lithium-ion "same cell chemistry as Tesla EVs" [S — chemistry not more specifically disclosed, i.e., not confirmed as NMC vs LFP]. Runtime ~8 hours light-duty, 3–6 hours under continuous heavy load (lifting, fast walking); average draw 250–500W, higher at peaks. Tesla is targeting **~40% better effective battery life through efficiency gains**, not a larger pack, for the 2026 generation [S]. Energy density in Wh/kg was not disclosed in any source found — flagged as an open question below.

### 1.3 Cross-robot comparison

| Robot | Height / weight | Total DOF | Actuator technology | Notable sensing |
|---|---|---|---|---|
| **Tesla Optimus V3** | 173 cm / 57 kg [S] | 28 body + 22×2 hand = 72 | Frameless PM torque motors: harmonic reducer (rotary) + planetary roller screw (linear) | Torque sensor + dual encoder per rotary joint; force sensor per linear joint; tactile fingertips |
| **Figure 03** | 172 cm / 61 kg [P] | 35 | Custom linear + rotary actuators, "2× the speed of Figure 02" with improved torque density [P] | Embedded wide-angle palm cameras; fingertip tactile pads resolving ~3g force [P] |
| **1X Neo** | Not disclosed in sources found | Hands: 22 DOF/hand (5-finger) [P] | **Tendon-driven "Tendo Drive"** system built around 1X's own **Revo2 motor**, in development since 2015; copper-coil winding and electric-steel stator fabrication automated in-house [P] | ~22 dB operating noise (refrigerator-class) [P]; body-level DOF/sensing not disclosed |
| **Unitree G1** | Compact form factor | 23 DOF base, up to 43 DOF (EDU) [A] | **Hollow-shaft permanent-magnet synchronous motors + planetary gearboxes**; crossed-roller bearings; dual encoders per joint; planetary roller screws in leg joints | 500 Hz force-position hybrid control, 2 ms DDS communication; 90 Nm max knee torque (120 Nm EDU) [A] |
| **Unitree H2** | 182 cm / ~70 kg [A] | 31 DOF | Platform-consistent with G1 (not independently re-confirmed) | 2,070-TOPS onboard AI chip; bionic face for social interaction [A] |
| **Agility Digit** | 1.75 m / 65 kg [A] | 30 total / 20 actuated | **Series Elastic Actuators** — springs + cable drives, explicitly *not* harmonic-drive-based | 16 kg payload, 5 km/h walk speed [A] |
| **Boston Dynamics Atlas (electric)** | 1,900 mm / 90 kg [P] | 56 DOF | Custom electric actuators supplied by **Hyundai Mobis**, using **planetary roller screws and high-density neodymium magnets** engineered to match the force density of the retired hydraulic system [P] | 50 kg instant payload / 30 kg sustained; 360° rotation at hip, waist, and neck — exceeding human range of motion [P] |
| **Fourier GR-2** | 175 cm / 63 kg [P] | 53 DOF | Not disclosed in detail | 12-DOF dexterous hands with tactile sensors; up to **380 Nm per joint** — the highest single-joint torque figure found across all robots surveyed [P] |

### 1.4 Force/torque sensing and tactile skin — where the field actually is

**Joint-level force/torque sensing is now standard** across every serious platform: Tesla runs a torque sensor plus dual (redundant) encoders on every rotary joint and a force sensor on every linear joint [P]; Unitree runs dual encoders per joint at 500 Hz closed-loop [A]. This is mature, commercially deployed technology — not a research gap.

**Fingertip/palm tactile sensing is commercially real but coarse.** Tesla's Gen 3 hand and Figure 03 both ship dedicated tactile fingertip sensors — Figure's resolve force down to ~3 grams [P]; Tesla's claim is qualitative ("egg vs. vial" grip differentiation) rather than a disclosed force-resolution spec [S]. Fourier's GR-2 hands carry tactile sensors as well [P].

**Whole-body tactile "skin" — sensing distributed continuously across the torso/limbs, not just fingertips — remains research-stage, not a shipping product on any commercial humanoid found here.** 2026 IEEE ICRA presented 3D-printed electrical-impedance-tomography (EIT) tactile skins and fabric-based piezoresistive arrays as scalable whole-body approaches [P — academic], but none of the six production robots surveyed (Optimus, Figure 03, Neo, G1/H2, Digit, Atlas) disclose whole-body skin coverage as shipped. A trade-press claim that tactile-sensor adoption has crossed "60%" among new humanoid designs [A — Digitimes] almost certainly refers to fingertip/hand-level sensors, not whole-body skin — the underlying methodology wasn't independently confirmed, so treat it cautiously.

### 1.5 Permanent-magnet motor count and torque class — summary table

This table exists specifically to size PM-motor/magnet demand per robot for the parallel MP Materials/rare-earth research thread. **Confirmation levels vary significantly by robot — read the tier column carefully before using these numbers for magnet-demand math.**

| Robot | Actuated DOF | Total actuator count (best estimate) | Explicit PM-motor confirmation? | Approx. size/torque class | Tier |
|---|---|---|---|---|---|
| **Tesla Optimus V3** | 28 body + 44 hand (22×2) | **~128** (28 body + 50/hand × 2) | **Yes, explicit** — "self-developed permanent magnet motor" named for both rotary and linear body actuators [P] | Body: medium-class frameless PM torque motors (hip/knee larger, wrist/ankle smaller — specific Nm not disclosed); hand: small frameless PM motors packed in forearm | Body: [P]; hand motor magnet type: [D] inferred from platform consistency |
| **Unitree G1** | 23 (base) – 43 (EDU) | **41** (~1 actuator per joint) [A] | **Yes, explicit** — "hollow-shaft permanent-magnet synchronous motors" [A] | Small-to-medium PMSMs; knee class ~90–120 Nm (largest disclosed joint) [A] | [A] |
| **Boston Dynamics Atlas (electric)** | 56 | Not disclosed 1:1, but actuators span the full 56-DOF frame [P] | **Yes, explicit** — actuators use "high-density neodymium magnets" [P] | Large-class — engineered to match prior hydraulic force density; hip/knee/ankle the biggest units | [P] |
| **Fourier GR-2** | 53 | Not disclosed | Not confirmed | Torque disclosed (up to 380 Nm/joint) but motor magnet type not stated | [D] — torque is [P], magnet type inferred |
| **Figure 03** | 35 | Not disclosed | Not confirmed in sources found | Custom linear + rotary, "improved torque density" vs Figure 02 — industry-standard assumption is PM/BLDC but Figure has not stated this explicitly | [D] — inferred, unconfirmed |
| **1X Neo** | Hands: 22×2 = 44; body not disclosed | Not disclosed | Not confirmed as PM explicitly, but "high torque density" custom-wound tendon motors (Revo2) strongly resemble BLDC/PMSM construction | Small-to-medium tendon-drive motors | [D] — inferred, unconfirmed |
| **Agility Digit** | 20 actuated | 20 | Not confirmed in sources found | Series Elastic Actuators generally sit at the low end of the humanoid torque spectrum (roughly 10–100 Nm as a category, per general industry framing, not Digit-specific) [D] | [D] — uncertain |

**Bottom line for the magnet-demand thread:** the three platforms with *explicit, sourced* PM-motor confirmation (Tesla, Unitree, Boston Dynamics/Hyundai Mobis) collectively span roughly **40–130 PM motors per robot**, biased toward the high end for Tesla specifically because of its now-50-actuator-per-hand tendon design. The other four platforms (Figure, 1X, Agility, Fourier) almost certainly also use PM motors — it is the dominant motor technology in this torque/power class industry-wide — but none of the sources found in this research state so explicitly for those specific robots. Treat those four as **[D] — reasonable inference, not confirmed**, and do not build precise magnet-tonnage math on them without an independent teardown.

### Sources — Section 1
- https://www.laifualdrive.com/blog/tesla-optimus-robot-actuators/ (Tesla actuator architecture)
- https://www.basenor.com/blogs/news/tesla-optimus-gen-3-hands-22-dof-50-actuators-explained
- https://www.humanoidsdaily.com/news/tesla-s-next-optimus-hand-to-feature-50-actuators-musk-says-eclipsing-current-prototype
- https://robocouture.org/robots/figure-03 , https://blog.robozaps.com/b/figure-03-review
- https://www.1x.tech/discover/neo-factory
- https://robostore.com/blogs/news/unitree-g1-edu-ultimate-technical-specifications , https://www.zmprobots.com/blog/unitree-g1-complete-guide-2026/
- https://humanoid.guide/product/digit/ , https://www.humanoidhub.ai/robots/digit
- https://bostondynamics.com/blog/boston-dynamics-unveils-new-atlas-robot-to-revolutionize-industry/ , https://spectrum.ieee.org/atlas-humanoid-robot
- https://humanoid.guide/product/gr-2/ , https://www.firgellirobots.com/blogs/robot-reviews/fourier-intelligence-gr-2-review
- https://www.digitimes.com/news/a20260831PD219/sensor-robot-data-market-2026.html
- https://arxiv.org/html/2608.02080v1 (EIT whole-body skin, ICRA 2026)

---

## 2. Bill-of-materials cost breakdown

**Morgan Stanley's teardown of Tesla Optimus Gen 2** is the most detailed publicly-referenced humanoid BOM breakdown found [A]. Build cost roughly **$55,000, excluding software**:

| Component | Cost | Share of BOM |
|---|---|---|
| Hands | $9.5K | 17.2% |
| Waist & pelvis | $7.8K | 14.2% |
| Thigh | $7.3K | 13.2% |
| Calf | $7.3K | 13.2% |
| Feet | $6.7K | 12.2% |
| Elbow | $2.6K | 4.7% |
| Forearm | $2.2K | 3.9% |
| Head | $2.1K | 3.8% |
| Shoulder | $2.1K | 3.8% |
| Upper arm | $1.1K | 2.0% |
| Battery pack | $0.3K | 0.5% |
| Other | $0.5K | 0.9% |

Structural/anatomical line items overlap with actuator content (a "thigh" or "calf" line is mostly the actuator plus housing), and Morgan Stanley's own cross-cutting framing states the underlying pattern cleanly: **actuators are ~56% of total BOM** — "a humanoid is mostly a collection of expensive joints wrapped in structure" [A]. Legs alone (thigh + calf + feet, roughly aligned with "walking cost") run close to 40% of the total build; hands alone run ~17% — Morgan Stanley's framing is that **walking costs more than grasping**, at least at Gen-2-era Optimus maturity [A].

**Bank of America (March 2026)** frames the same actuator dominance forward to 2030: **linear actuators ~27% + rotary actuators ~24% ≈ >50% of BOM**, with dexterous hands separately at **~19%** [A]. A related framing states hands could reach **31% of BOM** as the single largest line item in some configurations [A] — the range (17%–31% depending on source/date/robot) reflects genuine disagreement across analysts and generations, not a typo; treat any single hands-BOM-share figure as analyst-specific rather than a settled number.

**The battery is the biggest surprise in the whole breakdown: ~$300, effectively a rounding error** relative to the ~$55K total [A]. This directly contradicts the popular intuition that "battery = the expensive part" carried over from EVs — in a humanoid, the battery pack is small (2.3 kWh class) and cheap relative to the dozens of precision actuators surrounding it.

**A concrete cross-check for the actuator-cost claim: planetary roller screws individually cost $1,350–$2,700, with roughly 12 per robot** in leg/linear-joint applications [A] — meaning roller screws alone can represent **$16K–$32K** of a $55K BOM before counting the motors, harmonic reducers, sensors, and bearings that complete each actuator assembly. This is a useful anchor point for the parallel magnet-demand thread since roller-screw-driven linear actuators are exactly where Tesla and Boston Dynamics both place their PM motors.

**Cross-source disagreement on total BOM is wide and should be flagged rather than averaged:**
- Morgan Stanley (Optimus Gen 2 teardown): ~$55,000 [A]
- ARK Invest framing (2026): market pricing across the sector ranges $16K–$300K depending on capability; **Chinese-supply-chain BOM estimated at ~$35,000 (2025)**; **Western pilot-stage development running $90,000–$100,000 per unit** [A/S — sourcing methodology for the $35K/$90-100K split not independently verified in this research]
- Goldman Sachs (aggregate framing, undated specific year): manufacturing costs reportedly declined 40% year-over-year against earlier 15–20%/year projections, with **current unit costs spanning $30,000–$150,000 depending on configuration** [A]

**The pattern across all three: actuators (rotary + linear combined) are the dominant BOM line item everywhere they're broken out, running 50–56% of total cost, and the battery is immaterial.** This should reframe any investment thesis that treats humanoid battery chemistry/supply as a major cost lever — it isn't, at current pack sizes. The actuator supply chain (precision motors, harmonic reducers, planetary roller screws, force/torque sensors) is where the unit-economics story actually lives, and by extension where PM-motor/magnet demand concentrates.

### Sources — Section 2
- https://www.grabarobot.com/blog/humanoid-robot-bill-of-materials-cost-2026/ (Morgan Stanley teardown aggregation, BofA March 2026 citation)
- https://blog.robozaps.com/b/economics-of-humanoid-robot-production
- https://thehumanoid.ai/glossary/bom-costs/
- https://www.ark-invest.com/articles/analyst-research/how-ark-is-thinking-about-humanoid-robotics , https://www.ark-invest.com/articles/analyst-research/robotaxis-to-humanoids-embodied-ai-represents-an-order-of-magnitude-leap

---

## 3. Production/volume reality check — September 2026

### 3.1 Tesla Optimus — the ramp is real but far behind the loudest numbers

**Confirmed [P] production facts as of the most recent reporting:**
- Model S/X production formally ended at Fremont in May 2026 to free the line for Optimus.
- Optimus V3 production began at Fremont in **late July/August 2026**, on an entirely new line — Optimus carries **10,000 unique parts**, none of it inherited from Tesla's vehicle supply chain [S/A].
- Tesla's own Q2 2026 shareholder letter (July 22, 2026) said first-generation Optimus lines were "being installed" and production was "anticipated later this year" — notably vague, and **Tesla has never disclosed a specific Optimus unit count in any quarterly production report**, including Q2 2026 [P].
- Long-term design targets: **Fremont line targeting 1 million units/year**; a second-generation line at **Giga Texas targeting 10 million units/year**, expected online **summer 2027**; "Optimus 4" (built in Austin) is aspirationally targeted at **10 million units/year** versus Optimus 3's 1 million/year target [S — Musk].
- Cost target at scale: **$20,000–$25,000 per unit at 1 million units/year** [S].

**Musk's own framing of the ramp difficulty (Q2 2026 earnings call) [S]:**
> "Optimus is going to be the hardest product to scale manufacturing that we've ever made at Tesla, because everything on the robot is new. ... The initial portion of the S-curve will be quite flat and long because of the newness of the parts and the robot."

Tesla separately told Goldman Sachs that **the hand and forearm have been the "biggest technical challenges"** in the program [S] — consistent with the hand's actuator count roughly doubling (Gen 2 → Gen 3) while the company simultaneously industrializes a brand-new tendon-drive subassembly at volume.

**Realistic 2026 volume, triangulated across sources with materially different confidence levels:**
- As of **mid-2026, Tesla had an estimated 1,000–1,200 total Optimus units in existence** across Fremont and Giga Texas combined, with **zero units sold externally** [S/A]. Musk (Q4 2025 earnings call) described these units as **"primarily for learning and data collection rather than performing productive tasks"** [S].
- One trade-press synthesis estimates realistic full-year 2026 output at **"low thousands"** [S/A — Electrek/secondary aggregation, not a Tesla-disclosed figure].
- A separate supply-chain-leak-based estimate claims parts have been ordered for **~15,000 units in 2026**, ramping from ~1,000/week in late September to ~2,500/week by year-end [S — unconfirmed against any primary Tesla disclosure; treat as speculative].
- These two estimates ("low thousands" vs. "~15,000 units ordered") are **not reconcilable with current information** and are presented here as competing claims, not a resolved number. **No number in this paragraph should be treated as confirmed.**

**The reveal event itself has slipped repeatedly** — targeted variously for late March/early April 2026, then late July/early August 2026 (to coincide with Fremont production start), and **had still not occurred as of the most recent search results (~September 2026)**, with analysts now expecting a factory-floor-style reveal in late September or October [S/A]. Hands were shown February 17, 2026; a body preview appeared at AWE Shanghai March 12, 2026 — but no formal product unveiling, confirmed price, or preorder mechanism existed as of this writing.

### 3.2 What this means for the Goldman 50K–100K 2026 estimate cited in the April essay

**The Goldman estimate does not resolve cleanly, and the April essay's implicit framing (that this volume would be substantially Tesla-driven) is wrong.** The industry-level aggregate is landing in a similar zone — one tracker projects **~60,000 units shipped globally for full-year 2026** [A] — but Tesla itself will almost certainly not clear even the low end of Goldman's range on its own. **The volume is coming from China**: AgiBot, Unitree, Galbot, UBTech, and Leju collectively drove **~19,100 units in 1H2026 alone** (see §3.3), with **China representing ~97% of global shipments** [A]. If the Goldman number holds at all in 2026, it holds because Chinese vendors filled the gap Tesla left, not because Optimus ramped as originally modeled.

### 3.3 Competitor production volumes — September 2026

**Figure AI (BotQ factory):**
- Production rate scaled from **1 unit/day (January 2026) to 1 unit/hour (April 29, 2026)** — a 24× increase in under four months [P].
- **Over 350 units delivered** as of early May 2026, with CEO Brett Adcock confirming >55 robots shipped in a single week [P/S].
- Targeting **12,000 units annually** at full BotQ capacity [P].
- Quality metrics disclosed: end-of-line first-pass yield **>80%**; battery line yield **99.3%** across 500+ packs [P]. Earlier in 2026, BotQ ran only 2–3 units/week with high reject rates tied to actuator calibration drift and harness routing failures [S] — a useful data point on how hard actuator-subsystem yield is to industrialize even for a well-funded, single-purpose factory.

**1X Neo:**
- Full-scale production began at the **Hayward, California** facility around April 2026 [P].
- The **first-year production batch of 10,000 units sold out within five days** of pre-order opening [P].
- Pricing: **$20,000 early-access purchase (with $200 deposit)** or **$499/month subscription** [P].
- Scaling plan: **100,000 units/year by end of 2027** [S].

**Unitree (China):**
- **1H2026 shipments: ~5,900 units, 31% global market share, +170% YoY** [A].
- G1-model cumulative production **~11,000 units by mid-2026**; total cumulative bipedal production **~18,000 units by July 2026** [A].
- Ranked **#2 globally** in 1H2026 shipments.

**AgiBot (China):**
- **1H2026 shipments: ~8,400 units, 44% global market share, +562% YoY** — **#1 globally**, overtaking Unitree [A].
- Cumulative production **~15,000 units as of June 2026**; China's MIIT projects **15,000 units of 2026 output** for AgiBot specifically [A].

**Other China vendors (1H2026 shipments) [A]:** Galbot ~900 units; UBTech ~700 units (Walker S2 Liuzhou plants targeting 5,000/year capacity, though actual shipments have run below that capacity); Leju ~600 units.

**Industry aggregate:** **~19,100 units shipped globally in 1H2026 (+272% YoY from ~5,100 in 1H2025)**; **China = 97% of global shipments, 85% of global demand**; full-year 2026 projection **~60,000 units, ~$1.6 billion market revenue** [A].

**Boston Dynamics Atlas (electric):**
- Described by the company as the **"first product-ready release" of its fully electric humanoid**, early 2026 [P].
- **The entire 2026 production run is committed to two customers: Hyundai Motor Group (parent company) and Google DeepMind (research partner)** — no other customers, and **specific 2026 unit volume was not disclosed** [P/S].
- Hyundai's broader plan: a **$26B U.S. investment** including a new factory targeting **30,000 Atlas units/year by 2028**, with Hyundai committing to deploy **25,000+ units across its own Hyundai/Kia plants** (~83% of that planned capacity) [S/A].
- **2026 deployments are training-center and research-facility placements, not production-floor integration** — real assembly-line work is targeted for 2028, and at least one report notes a union blocking factory-floor deployment absent a labor agreement [S].

**Agility Robotics Digit:** No 2026-specific production-volume figure was found in this research — flagged as a gap (see Open Questions).

### Sources — Section 3
- https://electrek.co/2026/04/22/tesla-optimus-production-fremont-model-sx-line/
- https://www.therobotreport.com/from-evs-to-robotics-tesla-targets-10m-optimus-units-with-new-texas-plant/
- https://www.fool.com/earnings/call-transcripts/2026/08/05/tesla-tsla-q2-2026-earnings-call-transcript/ ; https://optimusk.blog/blog/tesla-q2-2026-earnings-optimus-update/
- https://optimusk.blog/blog/tesla-optimus-awe-2026-shanghai-gen-3-reveal/ , https://optimusk.blog/blog/tesla-optimus-production-timeline/
- https://insights.marvin-42.com/articles/figure-ai-hits-one-robot-per-hour-at-botq-factory24x-scale-in-under-120-days ; https://interestingengineering.com/ai-robotics/figure-humanoid-robot-production-scale-up
- https://fortune.com/2026/02/26/humanoid-robot-that-will-do-chores-for-you-robotics-company-1x/ ; https://www.therobotreport.com/1x-begins-production-neo-humanoid-robots-at-hayward-california-facility/
- https://www.humanoidsdaily.com/news/global-humanoid-shipments-surge-272-in-1h-2026-as-agibot-overtakes-unitree
- https://pandaily.com/china-humanoid-robot-2026-production-boom-vs-deployment-reality-jul2026
- https://www.forbes.com/sites/johnkoetsier/2026/01/06/atlas-humanoid-robots-production-fully-committed-for-2026-factory-will-build-30000-per-year/ ; https://www.techtimes.com/articles/317005/20260522/hyundai-commits-25000-atlas-robots-own-factories-union-blocks-deployment-without-labor-deal.htm

---

## 4. The "LLM-like interface" convergence — updated for September 2026

The April essay's core framing holds structurally: production humanoids run a fast, onboard "System 1" motor-control network paired with a slower "System 2" reasoning/planning layer that increasingly resembles a chat-style LLM interface. What's changed is *who has actually shipped System 2 in production* versus *who is still demoing or roadmapping it*.

### 4.1 Tesla — Digital Optimus / Grok (the flagship test case, and it's failing the "shipped" bar)

Announced March 11, 2026 as a joint Tesla–xAI project, nicknamed "Macrohard." Architecture as described: **Tesla's AI4 chip handles System 1 (fast visual execution, local, no cloud round-trip)**, while **xAI's Grok handles System 2 (high-level reasoning)** [P — announcement]. Deployment target: all AI4-equipped Tesla vehicles plus dedicated units at Supercharger stations (~7 GW of available power) [S], with a rollout target of **September 2026**, six months after announcement.

**As of this writing, that target has not cleanly landed.** Reporting describes leadership departures on the project, a paused data-labeling operation involving roughly 600 contractors, and engineering resources being reallocated toward the Digital Optimus effort specifically [S — trade press, not independently corroborated against a primary Tesla/xAI disclosure]. Musk's own characterization:
> "[Macrohard] wasn't built right the first time." [S]

Musk maintains the September 2026 target is still technically live, but independent commentary frames the real question as **not whether something gets announced in September, but whether what ships matches the original vision** [S]. **This is a materially different picture than the April essay's implicit assumption that a September 2026 rollout would happen roughly as announced.**

### 4.2 Figure AI — Helix 02 (shipped, and the strongest concrete demo in the sector)

**Helix 02 (announced January 2026) extended control from upper-body-only (original Helix, Feb 2025) to the full robot** — walking, manipulating, and balancing as one continuous network, pixels-to-actions [P]. The headline demonstration: **an autonomous, end-to-end 4-minute dishwasher unload/reload task across a full-sized kitchen**, described by Figure as the longest-horizon, most complex task completed autonomously by a humanoid to date [P]. This is a genuine production-model capability disclosure, not a lab demo — Figure 03 is the physical embodiment shipping with Helix 02.

### 4.3 Google DeepMind — Gemini Robotics 2 (July 30, 2026, the biggest architecture jump of the year)

Unveiled July 30, 2026, **Gemini Robotics 2 extends whole-body control** — the prior generation primarily controlled a robot's upper body; the new model directs an entire humanoid top-to-bottom (walk, crouch, manipulate while reasoning through multi-step tasks) [P]. It ships in **three variants**:
- **Gemini Robotics 2 (VLA)** — the full motor-control model, early-access partners only.
- **Gemini Robotics ER 2** — a vision-language model for embodied reasoning/human-robot communication, **broadly available via Google AI Studio**.
- **Gemini Robotics On-Device 2** — edge-deployed variant, early-access partners only.

The system also enables **multi-robot collaboration** and can reportedly automate chores spanning "hundreds of steps" [P]. **Only the ER 2 reasoning layer is a broadly shipped product; the whole-body VLA and on-device variants remain partner-gated as of this writing** — an important distinction for anyone reading "Gemini Robotics 2 launched" as "fully shipped to the public."

### 4.4 NVIDIA — GR00T N1.7 in commercial deployment, N2 still in preview

**GR00T N1.7 moved from open-weight research release to actual commercial deployment**, with disclosed adopters including **AGIBOT, Humanoid, LG Electronics, NEURA Robotics, and Noble Machines** [P]. **GR00T N2 was previewed at GTC in March 2026** and, as of this writing, **remains in preview with an end-of-2026 general-availability target** — not yet shipped [P]. The framing NVIDIA uses for the N2 generation is a shift toward **"world action models"** — systems that connect perception, simulation, and action generation in one training loop rather than treating them as separate stages [S/P mix]. Separately, NVIDIA announced an **Isaac GR00T Reference Humanoid Robot**, built on a Unitree H2 Plus chassis with Sharpa five-fingered hands and Jetson Thor onboard compute, targeted for availability in **late 2026** [P].

### 4.5 Physical Intelligence — two successor lines to π0.5, naming still unsettled publicly

Beyond π0.5 (Feb 2025, covered in the prior essay), Physical Intelligence has announced **two distinct 2026 successor efforts** that are not obviously the same model under different names:
- **π0.7** — described as a "steerable generalist robotic foundation model with emergent capabilities" [S/P — company blog language, not independently benchmarked in this research].
- **π*0.6** — described as a VLA that "learns from experience," using reinforcement learning to improve success rate and throughput on real-world tasks [S/P].

**This naming is genuinely ambiguous from public sources found in this research** — it's unclear whether π0.7 and π*0.6 represent parallel research tracks, a renumbering, or sequential releases, and no source found reconciles the two. Flagged as an open question rather than resolved here.

### 4.6 New entrants: OpenAI and Meta

**OpenAI** has been rebuilding an internal robotics team since January 2025, and CEO Sam Altman **publicly confirmed on May 31, 2026** that OpenAI is scaling an internal robotics division aiming to both program *and manufacture* physical machines, designing "the body and brain together" rather than shipping AI onto third-party hardware [P]. Asked directly whether OpenAI was building humanoids or data-center robots, Altman answered **"Both"** [P]. A September 3, 2026 Forbes piece quotes Altman saying **"everyone should have one"** [P — on-record quote], reinforcing a consumer-humanoid ambition. **As of this writing, OpenAI has disclosed no prototype, delivery schedule, production target, manufacturing partner, price, or final form factor** [P — absence of disclosure, confirmed across multiple sources]. Near-term stated focus: robots supporting skilled workers on infrastructure/construction tasks, with ubiquitous personal robots as the long-term vision [S].

**Meta** has identified humanoid robots as its next major bet, described internally as an **"AR-size bet"** by CTO Andrew Bosworth [S — reported quote], with a new team inside Reality Labs. Meta's 2026 capex (raised to **$125–145B** for the year, citing higher component costs and data-center/robotics spending) includes this effort, though the robotics-specific dollar allocation was not separately broken out [P/S]. Critically, **Meta's stated strategy is to build the underlying AI, sensors, and software — not necessarily a Meta-branded robot** — with reported discussions underway with **Unitree and Figure** as potential hardware partners [S]. In **May 2026, Meta acquired humanoid robotics startup Assured Robot Intelligence**, folding its team into Meta's Superintelligence Labs research division [P].

### Sources — Section 4
- https://www.tesery.com/blogs/news/what-is-digital-optimus-the-new-tesla-and-xai-project-explained ; https://www.mylivingai.com/the-truth-about-elon-musks-macrohard-september-launch/
- https://www.figure.ai/news/helix-02
- https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/ ; https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/ ; https://www.bloomberg.com/news/articles/2026-07-30/google-unveils-gemini-ai-for-robots-struggling-with-dexterity
- https://theroboticsmedia.com/article/nvidia-isaac-gr00t-unitree-h2-plus-humanoid-reference ; https://robocloud-dashboard.vercel.app/learn/blog/gr00t-world-action-models-2026
- https://www.pi.website/blog (π0.7, π*0.6 references)
- https://humanoid.guide/openai-confirms-it-will-build-its-own-humanoid-robot/ ; https://www.forbes.com/sites/johnkoetsier/2026/09/03/openai-is-making-a-humanoid-robot-everyone-should-have-one/
- https://techcrunch.com/2026/05/01/meta-buys-robotics-startup-to-bolster-its-humanoid-ai-ambitions/ ; https://www.techbuzz.ai/articles/meta-bets-billions-on-humanoid-robots-as-next-ar-size-play

---

## 5. Other notable 2026 developments

### 5.1 Capability benchmarks — the gap between demos and deployment, quantified

Epoch AI's **"Where Autonomy Works: Evaluating Robot Capabilities in 2026"** report [P — research organization publication] gives one of the more sober capability assessments of the year:

**What's genuinely reliable in 2026:**
- Warehouse picking/sorting: **>99%, "possibly 99.9%"** reliability in real deployments.
- Laundry folding (DYNA): **99% quality acceptance rate across 200,000+ commercial towels**.
- Bedroom tidying (Physical Intelligence): demonstrated transfer to unseen homes.

**What's still not reliably deployed:**
- Cooking: only fragments demonstrated; **no robot learns new recipes from examples**.
- IKEA-style furniture assembly: "early research stage," partial demonstrations only.
- Kitchen cleaning: no single robot completes all subtasks end-to-end.
- High-precision insertion (keys, AirPods-class objects): robots run **3–5× slower than humans**, with transfer to new environments rarely demonstrated.
- General precision manipulation: **3–10× slower than human baseline** across tasks measured.

Epoch's own framing is the useful takeaway: *"impressive demos are not hard to come by in autonomous robotics. Forming a precise understanding of real-world capabilities is much harder."* [P — direct quote]. This is a useful corrective against any single flashy demo (dishwasher-unloading, table-tennis) being read as proof of general-purpose readiness.

**The 2nd World Humanoid Robot Games** (Beijing, August 2026) featured **32 events** spanning athletics, soccer, dance, household work, firefighting, and retail assistance, including a fully autonomous 100m race [S]. This is a competitive-benchmark venue, not a controlled lab environment, and is where several of the safety incidents below occurred.

### 5.2 Safety incidents — a real and growing pattern in 2026, concentrated in China's public-demo environment

Multiple documented incidents through 2026, all involving public demonstrations rather than industrial deployment [S — incident-tracking aggregation, OECD.AI]:

- **Feb 2026, Chengdu:** a humanoid collided with and injured an elderly spectator during a public demo.
- **Feb 2026, Shenzhen:** an XPeng-developed humanoid fell on stage during a demo.
- **March 2026, Shaanxi:** a dancing humanoid in a shopping mall struck a child in the face with its arm, failing to detect the child and continuing its routine — experts called for mandatory collision-avoidance systems on public-facing robots.
- **Aug 2026, Beijing (World Robot Conference):** a humanoid lost its remote-control signal mid-demo, fell backward, and entered "command conflict," flailing its arms and legs.
- **Sept 2026, Russia:** a humanoid in an electronics store reportedly "attacked" a customer with kicks/punches after being pushed, requiring multiple staff to restrain and power it down.

**Regulatory response has not caught up.** As of 2026, **no humanoid-specific safety standard exists.** The closest applicable frameworks: **ANSI/A3 R15.06-2025** (published October 2025), which covers industrial robots and robot cells generally, incorporating ISO 10218 updates on functional safety, risk assessment, and cybersecurity [P]; and **ISO 25785-1**, a standard specifically for dynamically stable mobile robots (including quadrupeds, and by extension bipedal humanoids), which **remains a working draft as of early 2026** with final publication expected 2026 or 2027 [P]. OSHA enforcement in the U.S. currently relies on the General Duty Clause plus reference to these general-purpose consensus standards rather than any humanoid-specific rule [P].

### 5.3 Funding and valuation updates

| Company | 2026 event | Detail | Tier |
|---|---|---|---|
| **Figure AI** | Series C closed Sept 2025, effects visible through 2026 | **$39B post-money valuation**, >$1B raised, led by Parkway Venture Capital with Brookfield, NVIDIA, Intel Capital, Microsoft, OpenAI Startup Fund, Bezos Expeditions participating. **By August 2026, secondary-market pricing (Forge Global $174/share Aug 13; Nasdaq Private Market $162.71 June 16) implies a valuation below the $39B Series C mark** — a compression signal not present in the April dataset. | [A] |
| **1X Technologies** | In discussion since Sept 2025 | Targeting up to **$1B raised at $10B+ valuation**; **as of June 2026, not confirmed closed in public filings**. Separately, **EQT converted from investor to anchor commercial customer in December 2025**, committing its portfolio companies to up to **10,000 NEO units between 2026–2030** — an unusual dual investor/customer structure that de-risks 1X's revenue ramp. | [S/A] |
| **Skild AI** | Jan/March 2026 | **~$1.4B Series C led by SoftBank**, valuation **over $14B** (one source: $15B); NVIDIA's NVentures, Jeff Bezos, Samsung, and LG participated. | [A] |
| **Apptronik** | Feb 2026 | Raised **$520M**, bringing Series A total to **$935M**; piloting its Apollo humanoid at **Mercedes-Benz** and **GXO Logistics**. | [A] |
| **Physical Intelligence** | 2026 (round timing not separately specified) | Valuation **confirmed at $5.6B** — notably **~2.5× below** Skild AI's mark despite both being model-layer (not hardware) plays. | [A] |

### Sources — Section 5
- https://epoch.ai/publications/where-autonomy-works-evaluating-robot-capabilities-in-2026
- https://oecd.ai/en/incidents/2026-03-23-4a38 ; https://oecd.ai/en/incidents/2026-02-05-f85d ; https://oecd.ai/en/incidents/2026-09-03-23ca
- https://blog.ansi.org/ansi/ansi-a3-r15-06-2025-robot-safety/ ; https://cacm.acm.org/news/setting-standards-for-humanoid-robots/
- https://sacra.com/c/figure-ai/ ; https://techmarketbriefs.com/pre-ipo/figure-ai/
- https://sacra.com/c/1x-technologies/ ; https://app.dealroom.co/news/note/1x-technologies-targets-10b-valuation-as-it-tests-household-robots-in-real-homes
- https://newmarketpitch.com/blogs/news/physical-ai-top-startups-fundraising ; https://valueaddvc.com/blog/physical-intelligence-valuation-2026-robot-foundation-models

---

## Open questions

1. **Optimus V3's formal reveal date, final specs, and confirmed price** — still pending as of this writing; the entire production-volume picture for 2026 hinges on what actually gets confirmed at that event versus rolling trade-press estimates.
2. **Which of the two competing Optimus 2026 volume estimates is closer to correct** — "low thousands" total output vs. "~15,000 units of parts ordered, ramping to 2,500/week." Neither is a primary Tesla disclosure; this needs a Q3/Q4 2026 shareholder letter or delivery report to resolve.
3. **Optimus battery energy density (Wh/kg) and specific chemistry (NMC vs. LFP vs. other)** — not disclosed in any source found; relevant to any cross-robot battery-tech comparison.
4. **Whether Optimus V3's 50-per-hand actuators use permanent-magnet motors** — confirmed for Tesla's body actuators, not separately confirmed for the hand/forearm tendon-drive motors. Matters directly for magnet-tonnage sizing.
5. **PM-motor confirmation for Figure 03, 1X Neo, and Agility Digit** — all three almost certainly use PM/BLDC motors as the dominant industry technology in this class, but no source found states this explicitly for these specific robots. A teardown report (Morgan-Stanley-style) for any of these three would resolve this cleanly.
6. **Whether Digital Optimus/Grok actually ships in September 2026, and in what form** — as of this writing it's unconfirmed; watch for a primary Tesla/xAI announcement versus a quiet slip to Q4 2026 or 2027.
7. **The relationship between Physical Intelligence's π0.7 and π*0.6** — parallel tracks, renumbering, or sequential releases is unclear from public sources.
8. **Agility Robotics Digit's 2026 production volume** — no figure found in this research; Digit is one of the most commercially deployed humanoids in warehouse/logistics settings (via GXO, Schaeffler, and others per general industry knowledge) but volume figures weren't surfaced here.
9. **OpenAI's humanoid hardware timeline, manufacturing partner, and target price** — entirely undisclosed as of September 2026; this is the single largest new-entrant unknown in the sector.
10. **Whether the Figure AI secondary-market pricing compression (Aug 2026, trading below the $39B Series C mark) reflects genuine investor skepticism about the production ramp, broader private-market liquidity conditions, or something else** — worth revisiting once a subsequent primary round or IPO filing provides a market-clearing valuation.
11. **Real per-unit gross margin for any shipping humanoid** — no company (Tesla, Figure, 1X, Unitree, Boston Dynamics) has disclosed unit economics beyond BOM-cost estimates from third-party analysts; all margin figures in this space remain inferred, not disclosed.
12. **Whether the whole-body tactile-skin research (EIT skins, fabric piezoresistive arrays) is on a path to production in the next 12–24 months**, or remains a multi-year research problem — no commercial roadmap disclosure found from any of the surveyed manufacturers.

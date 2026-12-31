# 02 — Motion hardware: motors, actuators, reducers, screws, bearings, and the robot bill of materials

**Researched:** 2026-12-30. **Layer:** motion hardware for the "Robotics Trades" essay.
**Seed notes checked (not edited):** `sources/compute-trades/humanoid-actuator-stack.md` (2026-09-13) and `perspectives/compute-trades/humanoid-materials-thesis.md`. Corrections to them are collected in section 10.

**Tier tags.** `[primary]` company filing, results release, investor deck, prospectus data, peer-reviewed paper, or an analyst report I read in the original. `[analyst]` a research firm's number, read in the original or quoted by a named outlet. `[speaker]` a named person on record. `[derived]` either my own arithmetic (math shown) or trade press, newsletters and aggregators whose underlying source I could not open. When a number came to me second-hand I say so. Documents I opened and read in the original this session: Morgan Stanley "The Humanoid 100" (2025-02-06), Leaderdrive's reply to the Shanghai Stock Exchange inquiry on its 2025 annual report (2026-07-10), Harmonic Drive Systems' results release for the year to March 2026 (2026-05-13), Schaeffler's humanoid investor deck (September 2026), and Counterpoint's Q3 2026 shipment note (2026-12-03).

---

## Ten-line summary

1. Motion hardware is about half of a humanoid's cost on every estimate, but the "56% actuators" figure in the seed notes is not what Morgan Stanley wrote. Its own split by part type is sensors 37%, motors 20%, screws 20%, reducers 13%, encoders 4%, bearings under 1%, on a $50-60k Optimus Gen 2 built from quoted list prices.
2. The component makers are not where the profit sits today. Unitree earned a 63% gross margin on humanoids in 2025; Leaderdrive, the leading Chinese harmonic reducer maker, earned 37% and falling; Tuopu's actuator line earned 27%; Harmonic Drive Systems earned a 4% operating margin.
3. Harmonic reducers have already gone through the Chinese-entry cycle. Leaderdrive's gross margin fell from 52% (2021) to 32% (H1 2026), its average price roughly halved in seven years, and Harmonic Drive's China sales fell 28% last year to about 7% of its revenue.
4. Planetary roller screws are the scarcest part by volume arithmetic: a million Optimus-class robots need about 14 million screws against global effective capacity reported at under one million. The constraint is the internal thread grinder for the nut.
5. That grinder bottleneck is a time problem more than a money problem. Imported machines cost roughly €0.6-1.0M and take 12-24 months to arrive; a Chinese machine now sells for RMB 1.5-2.0M. Equipping a million robots a year costs single-digit billions of dollars on my arithmetic.
6. Both ends of the industry are responding to the bottleneck by integrating into machine tools. Leaderdrive buys thread grinders from a related party it helped develop; Tesla got German cartel clearance on 2026-12-23 to buy assets of EMAG, a German maker of gear and roller-screw machines.
7. Actual 2026 volume is Chinese and mostly not factory work: over 38,000 humanoids shipped in the first nine months, with AgiBot, Unitree and UBTech holding about 75% in Q3. Tesla has not shipped a unit externally and moved volume production to Q4 2027.
8. The cheap robots avoid the scarce parts. Unitree's volume models use in-house low-ratio planetary joints, with no harmonic reducers or roller screws in the base designs, and Unitree buys only about 14-18% of its cost from outside.
9. The 1980-2025 industrial-robot record says reducer incumbents keep global share for decades but lose their margins once Chinese entrants arrive: Nabtesco still claims about 60% of the world's heavy-joint reducers, yet domestic makers passed 60% of China's RV volume in 2024 and Nabtesco's group margin fell to under 5%.
10. Long-run reading: motors, encoders and ordinary reducers commoditize; fatigue-limited precision parts (flexsplines, roller-screw nuts, force sensors) stay hard but not necessarily profitable; the durable scarce asset looks like process know-how and the machines that make the parts, which is also where disclosure is thinnest.

---

## 1. First principles

**What an actuator is.** A humanoid joint is a package of five things: an electric motor (almost always a permanent-magnet brushless motor, often "frameless", meaning just a rotor and stator that the joint housing holds), a transmission that trades speed for torque (a gear reducer for rotary joints, a screw for linear ones), a position sensor (encoder, usually two: one on the motor, one on the output), a drive (the power electronics that commutate the motor), and bearings that carry the load. Many joints add a torque or force sensor. Morgan Stanley's definition is the same list: "motors, encoders, bearings, screws, and reducers." `[primary]` Morgan Stanley, The Humanoid 100, 2025-02-06, https://mebfaber.com/wp-content/uploads/2025/05/The_Humanoid_100_-_Mapping_the_Humanoid_Robot_Value_Chain-1-compressed.pdf

**Why a transmission is needed at all.** An electric motor's continuous torque is limited by heat: torque is proportional to current, and resistive heating rises with current squared. Motors are happy spinning fast with low torque; limbs need high torque at low speed. A reducer with ratio N multiplies torque by about N and divides speed by N. `[derived]` standard motor physics.

**Why torque density matters.** Every kilogram in a leg or arm has to be accelerated by the joints above it, so actuator mass compounds up the chain. Torque per kilogram is the figure of merit, and it is why humanoid makers accept expensive transmissions. The MIT Cheetah design paper frames the motor side of this: for a given mass, torque rises with the radius of the air gap between rotor and stator, so large-diameter, thin "pancake" motors are preferred. `[primary]` Wensing et al., "Proprioceptive Actuator Design in the MIT Cheetah," IEEE Transactions on Robotics, 2017, https://dspace.mit.edu/handle/1721.1/119863 and https://biomimetics.mit.edu/research/1a9ba04b-d200-4743-b8fc-bf231f3231f0

**Why backdrivability matters.** A reducer also multiplies the motor rotor's inertia as seen from the output, by N squared. At 100:1 the rotor feels 10,000 times heavier to the outside world. When a foot strikes the ground, a high-ratio joint cannot give way; the shock goes into the gear teeth. Friction in the reducer also hides external forces from the motor, so the robot cannot feel contact through motor current and needs a separate torque sensor. A low-ratio joint (roughly 5:1 to 20:1) can be pushed back by the environment, survives impacts, and lets the controller estimate force from current. The Cheetah paper calls this "proprioceptive" actuation and defines an "impact mitigation factor" to measure it; the trade name is quasi-direct drive (QDD). The cost is a bigger, heavier motor that heats up when holding a static load. `[primary]` Wensing et al. 2017 (same links). The N-squared relation is textbook mechanics and I did not re-derive it from the paper this session.

**The three reducer families.** Figures are typical catalogue ranges collected by a trade site from vendor material (HONPINE, Nabtesco), not measurements. `[derived]` https://humanoid.guide/harmonic-vs-planetary-vs-cycloidal-humanoid-joints/ (2026)

| | Strain-wave ("harmonic") | Planetary | Cycloidal / RV |
|---|---|---|---|
| How it works | An elliptical cam flexes a thin steel cup with outside teeth inside a rigid ring with two more teeth; the cup creeps backwards | Sun gear, planet gears, ring gear | Eccentric shaft rolls lobed discs around a ring of pins; "RV" adds a planetary first stage |
| Single-stage ratio | 50-160:1 | 3-10:1 per stage | 30-100+:1 |
| Backlash | 1 arc-minute or less | 3-10 arc-minutes | 1-3 arc-minutes |
| Efficiency | 80-90% | 90-97% | 85-95% |
| Shock overload | 2-3x rated | 3-5x rated | 5-10x rated |
| Rated life | 7,000-10,000 h | 20,000-30,000 h | 50,000+ h |
| Backdrivable | Poor | Good at low ratio | Moderate |
| Typical use | Wrists, arms, small precise joints | QDD legs, cheap robots | Heavy industrial-robot base joints; some humanoid hips |

**Why the harmonic reducer is hard to make.** The flexspline is a steel cup with a wall under 1 mm thick that is deliberately bent into an ellipse twice per input revolution, for millions of cycles. It fails by fatigue cracking at the tooth roots. Teeth are cut to roughly ISO class 4 with pitch tolerances of a few micrometres. A slightly wrong fillet radius or a tool mark becomes a crack a year later, so the feedback loop between a process change and its field result is about a year. The basic patents date from the 1950s and expired long ago; the barrier is metallurgy, heat treatment without distortion, and accumulated test data. `[derived]` Inside China's Machine, 2026, https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being ; patent history also at https://en.wikipedia.org/wiki/Strain_wave_gearing

**Rotary versus linear joints.** A linear actuator turns the motor's rotation into a push along a rod using a screw. It suits knees, ankles and elbows because the heavy motor can sit up the limb (near the hip or shoulder) and the screw holds a static load with little power. Tesla's Optimus Gen 2 body uses 14 rotary and 14 linear actuators. `[primary]` Morgan Stanley 2025-02-06 (link above).

**Ball screw versus planetary roller screw.** A ball screw carries load through recirculating balls, which touch the thread at points. A planetary roller screw replaces the balls with threaded rollers arranged around the screw, which touch along lines. More contact area means several times the load capacity and life in the same diameter. Reported ranges: 3-6x load and 10-15x life versus a ball screw, about one third less volume at equal load, efficiency above 90%. These are vendor-style claims repeated by trade press. `[derived]` eefocus, 2026-08-11, https://global.eefocus.com/article/planetary-roller-screws-how-far-has-domestic-substitution-progressed.html . Humanoids mostly use the "inverted" type, where the long nut carries the internal thread and rotates with the motor. Morgan Stanley noted in early 2025 that humanoids used both ball and roller screws "largely due to the limited supply and cost of planetary roller screws" and expected roller screws to become the majority. `[primary]` Morgan Stanley 2025-02-06.

**Tendon-driven hands.** A hand needs many small joints in a space too small for motors. The common answer is to put motors in the forearm and pull cables (tendons) through the wrist, as the body does. Each tendon only pulls, so joints need an opposing tendon or a spring. The motors are small coreless ("hollow cup") motors, often with miniature screws. Schaeffler's deck lists the hand's parts as coreless motor, encoder, mini screw, tactile sensor and tendon. `[primary]` Schaeffler, "Humanoids at Schaeffler," Erlangen, September 2026, https://www.schaeffler.com/remotemedien/media/_shared_media_rwd/08_investor_relations/presentations/20260922_schaeffler_humanoid_robotics.pdf

**The design split that matters for investing.** There are two camps. Camp A (Tesla Optimus, and Kepler by one unverified listing) uses high-ratio harmonic reducers plus roller screws plus torque and force sensors: high torque density, expensive, dependent on the scarce parts. Camp B (Unitree, EngineAI, LimX, Booster, and reportedly Figure 02 and AgiBot's smaller models) uses low-ratio planetary or QDD joints: cheaper, tougher, made in-house, heavier motors. The Chinese volume leaders are mostly Camp B. Which camp wins decides how much demand ever reaches Harmonic Drive, Leaderdrive and the roller-screw makers. `[derived]` my synthesis of section 3 data.

---

## 2. Bill of materials of a humanoid: four estimates that do not agree

**Estimate 1: Morgan Stanley, Optimus Gen 2, February 2025.** `[primary]` (read in the original; exhibits 53-55)
- Total ex-software bill: $50-60k per unit, built from "price quotes from various component suppliers." Morgan Stanley says a buyer at Tesla's scale "could likely be significantly lower."
- By part type: sensors about $20k (37.0%), motors about $11k (20.3%), screws about $11k (20.2%), reducers about $7k (12.6%), encoders 3.9%, compute and cameras 3.8%, bearings $434 (0.8%), battery 0.5%, other 0.9%.
- By body region: legs 26.6%, hands 17.3%, shoulder 14.3%, feet 12.2%, arm 10.7%, pelvis 9.5%, waist 4.8%, head 3.8%, other 0.8%.
- By function: 28 body actuators (14 linear, 14 rotary). Upper body, 16 actuators, about $26k (47%). Lower body, 12 actuators, about $26k (48%). "Brain" hardware about $2k (4%). Battery and structure about $419 (0.8%).
- Range across the industry: $10k to $300k per robot depending on configuration.
- China forecast in the same report: average selling price falling about 8% a year and bill of materials about 11% a year, with "short-term margin pressure to upstream manufacturers in China."

**Estimate 2: Schaeffler's investor deck, September 2026, citing Goldman Sachs (2025) and Bank of America (2025).** `[primary]` for the deck, `[analyst]` for the cited numbers.
- Linear actuators about 30%, rotary actuators about 25%, dexterous hands about 20%, compute more than 10%, battery under 5%, vision under 5%, thermal under 5%.
- Average selling price about $80,000 and bill of materials about $50,000 in 2025; bill of materials about $33,000 in 2030 ("material costs are expected to decline by 30%").
- Schaeffler's stated ambition: more than 10% share of the humanoid component market by 2030.

**Estimate 3: Bank of America, China-built humanoid.** About $35,000 in 2025 falling below $17,000 by 2030, actuators about 51% of the 2030 bill, linear about 27% and rotary about 24%, hands about 19%. `[analyst]` second-hand via https://blog.robozaps.com/b/economics-of-humanoid-robot-production and https://catalista.io/guides/humanoid-robot-bom-cost/ ; I did not open the BofA note.

**Estimate 4: Goldman Sachs.** High-spec bill about $150k per unit in 2023, down about 40% from about $250k a year earlier; manufacturing cost range $30-150k across specifications. `[analyst]` Goldman Sachs, "Humanoid Robot: The AI accelerant," https://www.goldmansachs.com/pdfs/insights/pages/gs-research/global-automation-humanoid-robot-the-ai-accelerant/report.pdf (search excerpt of the original; the PDF refused a direct fetch). A later Goldman outlook is reported as $27,700 average in 2025 falling to $13,500 by 2035, about 7% a year. `[analyst]` second-hand via https://finance.biggo.com/news/f946b229-ffdf-4471-a637-bf8798dd9aec

**Other framings.** McKinsey (April 2026): $30-150k per unit, actuators 40-60%, sensing 10-20%. `[analyst]` second-hand via https://www.vistashares.com/humanoid-robot-bill-of-materials/ . Interact Analysis: actuators above 30% in high-spec robots with dexterous hands, above 50% in simpler builds. `[analyst]` second-hand via https://www.thebotscout.com/pricing/humanoid-robot-cost-breakdown/

**A disclosed cost, not an estimate: Unitree.** Unitree's prospectus data give a humanoid average selling price of RMB 593,400 (2023), 260,400 (2024) and 166,400 (2025), and a humanoid gross margin of 87.67%, 69.26% and 63.18%. `[primary]` prospectus figures as reported by https://if.finance/embodied-ai-part-1-unitree-company/ (2026). Implied cost of goods per humanoid in 2025: 166,400 x (1 - 0.6318) = about RMB 61,300, roughly $8,500. `[derived]` A newsletter reading of the same filing gives humanoid unit cost of about $10,800 falling to about $9,200 by mid-2025. `[derived]` https://www.tanayj.com/p/unitrees-ipo-filing-the-state-of . So the real cost of the world's best-selling humanoid is under one fifth of Morgan Stanley's Optimus figure. They are different machines: Morgan Stanley itself describes the G1 as having "halved degrees-of-freedom, lack of linear actuators."

**How the bill changes with volume.** Three forces, in order of evidence:
1. List price to contract price. Morgan Stanley's $50-60k is list quotes. `[primary]`
2. Chinese component deflation, already visible. Frameless torque motor about RMB 2,000 (2023) to about RMB 500 (2026); a same-specification reducer RMB 1,280 to RMB 410; Laifual harmonic reducer average price RMB 802 (2023), 724 (2024), 573 (2025). `[derived]` vendor article citing Tonghuashun and the Laifual prospectus, 2026-09-17, https://www.nimotion.com/news/detail/humanoid-robot-bom-cost-breakdown-2026 . The same article prices a frameless motor at RMB 1,200 in its table and RMB 500 in its trend section without reconciling them.
3. Design change away from expensive parts (Camp B in section 1).

**Location matters.** Morgan Stanley is reported to estimate that the Optimus Gen 2 bill would rise from about $46,000 to about $131,000 without the Chinese supply chain. `[analyst]` second-hand via 36Kr, 2026-03-18, https://eu.36kr.com/en/p/3728136166797832

### Industrial arm, for comparison

A domestic Chinese six-axis arm (20 kg payload): reducers about 35% of cost, servo motors and drives about 20%, controller about 15%, structure about 15%, end-effector and sensors about 15%. The three core components are about 70%. `[derived]` Tianxia Gongchang Research, 2026, https://faxiangongchang.com/en/reports/china-industrial-robot-2026 . A six-axis arm has six reducers (typically RV on the three heavy base joints, harmonic on the three wrist joints). A humanoid has 20-40 reducers or equivalents, so one humanoid is worth roughly 7-13 industrial arms in reducer count. `[derived]` https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being . Prices at the bottom of the arm market: SCARA robots nearly halved in a year to about RMB 10,000, and standard 6 kg six-axis arms sold for just over RMB 20,000 in 2025. `[primary]` European Parliament study, "Industrial overcapacities, with a focus on China," 2026, https://www.europarl.europa.eu/RegData/etudes/STUD/2026/783610/EXPO_STU(2026)783610_EN.pdf (search excerpt).

---

## 3. Actuators per robot, by model

Degrees of freedom and actuator count are different numbers; tendons and linkages break the one-to-one match. Most makers do not publish reducer types.

| Robot | Body actuators | Hands | Transmission | Tier and source |
|---|---|---|---|---|
| Tesla Optimus Gen 2 | 28 (14 rotary, 14 linear) | 11 DoF per hand | Harmonic on rotary, inverted planetary roller screw on linear | `[primary]` Morgan Stanley 2025 |
| Tesla Optimus V3 | 28 body (carried over, unconfirmed) | 22 DoF and 25 actuators per hand-forearm, so about 78 in total | Same families; never formally revealed as of 2026-12-28 | `[derived]` https://en.wikipedia.org/wiki/Humanoid_hand ; Electrek scorecard 2026-12-28 https://electrek.co/2026/12/28/elon-musk-2026-scorecard-tesla-predictions |
| Unitree G1 | 23 base, up to 43 in EDU versions | Optional | In-house low-ratio planetary; no linear actuators | `[primary]` Morgan Stanley 2025 for "lack of linear actuators"; `[derived]` https://actuatorlist.com/humanoids |
| Unitree H1 / H2 | 19 / 31 | Optional | Planetary | `[derived]` actuatorlist (table-level, not per-joint) |
| AgiBot X1 | 29 | n/a | 25 rotary QDD | `[derived]` actuatorlist |
| UBTech Walker S2 | 42 | included | Undisclosed | `[derived]` actuatorlist |
| Figure 02 / 03 | 25 estimated (02); 03 listed at 35-38 DoF including hands | 16 DoF hands (03) | Undisclosed; described as QDD by one trade site | `[derived]` actuatorlist; humanoid.guide |
| 1X NEO | 73 estimated | included | Tendon-driven throughout | `[derived]` actuatorlist (estimate from maker's description) |
| Boston Dynamics Atlas (electric) | 26 estimated; 56 DoF is the marketing figure | n/a | Undisclosed | `[derived]` actuatorlist |
| Apptronik Apollo | 25 estimated | n/a | Includes 4 ball-screw linear actuators per a patent | `[derived]` actuatorlist |
| Agility Digit | 20 | none | Undisclosed | `[derived]` actuatorlist |
| Kepler Forerunner K2 | 27 | n/a | 10 roller screws | `[derived]` actuatorlist |
| XPeng IRON | 27 | n/a | Undisclosed | `[derived]` actuatorlist |
| Fourier GR-1 / GR-2 | 44 / 29 | n/a | Undisclosed | `[derived]` actuatorlist |

The site labels every transmission type as estimated, and none as confirmed. Treat the table as a count of joints, not a parts list.

---

## 4. Component by component

### 4.1 Harmonic (strain-wave) reducers

**Harmonic Drive Systems (6324.T), the incumbent.** `[primary]` results release 2026-05-13, https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20260513/20260511521357.pdf
- Year to March 2026: sales ¥59.56bn (+7.0%), operating profit ¥2.57bn (¥6m the year before), so an operating margin of 4.3%. Net profit ¥1.61bn (-53.7%). Orders ¥61.61bn (+16.2%).
- Reducers were ¥46.33bn, 77.8% of sales.
- China segment sales fell 28.0% to ¥4.05bn (about 7% of group sales) because industrial-robot demand there fell. China reducer orders fell 38.1%.
- North America sales ¥12.1bn (+4.1%) with "AI robot" orders rising. The company says it won orders tied to customers moving AI robots into mass production.
- The company withdrew its 2024-2026 medium-term plan because AI-robot adoption ran behind the assumptions it had made in May 2024, and named AI robots, aerospace and defence, and e-mobility as focus areas in a new plan.
- Year to March 2027: initial guidance sales ¥68bn and operating profit ¥6.2bn. After the April-June quarter (sales ¥16.68bn, +23.6%; orders +55.7%; operating profit ¥1.84bn) guidance rose to sales ¥74.5bn and operating profit ¥8.5bn. `[primary]` via https://finance.yahoo.co.jp/quote/6324.Q/financials and `[derived]` https://finance.biggo.jp/news/JP_6324.T_2026-08-07
- Humanoid orders were about ¥1.3bn in one quarter of 2025 with guidance of ¥2.5bn for the year to March 2026, around 5% of orders. Recent order strength came mostly from surgical robots and chip equipment. `[derived]` https://www.investing.com/news/stock-market-news/this-japanese-stock-is-surging-on-positive-outlook-for-humanoid-robot-orders-4367329 and trade summaries.

**Leaderdrive (688017.SH), the Chinese challenger.** `[primary]` reply to SSE inquiry, 2026-07-10, https://stockmc.xueqiu.com/202607/688017_20260710_D9AZ.pdf
- Revenue RMB 356m (2023), 387m (2024), 571m (2025, +47.3%). Net profit RMB 84m, 56m, 124m.
- Gross margin 41.14% (2023), 37.54% (2024), 36.91% (2025).
- Capacity 400k, 590k, 640k units; output 206k, 252k, 434k; utilization 51.6%, 42.7%, 67.8%.
- Order backlog for reducers and metal parts RMB 205m at end-2025; new orders RMB 615m in 2025 (394m in 2024).
- About 75% of 2025 reducer revenue came from industrial and embodied-AI robot parts combined. One customer of more than ten years buys humanoid joint reducers and entered "the first year of mass production" in 2025.
- The company states it is the world's second-largest harmonic reducer supplier, has passed Harmonic Drive in China sales, and that Harmonic Drive's China share "continues to decline."
- Longer margin series: 52.21% in 2021, 32.26% in H1 2026; China 30.15% versus overseas 44.60% in H1 2026; overseas is 14.59% of revenue. H1 2026 revenue RMB 349m (+38.6%), net profit RMB 70m (+31.3%). `[derived]` BigGo Finance summary of the Hong Kong listing filing, 2026-09-02, https://finance.biggo.com/news/0147ca6e-d81a-4ae9-a127-088e807400cf
- Average price about RMB 1,900 (2017) to about RMB 1,100 (2024). `[analyst]` Bernstein, second-hand via the same article. Cross-check: 2025 reducer-and-metal-parts revenue of about RMB 476m over 425,158 reducers sold gives at most about RMB 1,120 each (the revenue line includes metal parts, so the true figure is lower). `[derived]` from https://m.sohu.com/a/1013524988_250147 and the JPMorgan unit figure quoted at https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being
- Capacity ramp in 2026: about 50,000 a month in Q1, 70-80,000 mid-year, target 100-120,000 by year-end (1.44m annualized). `[analyst]` Goldman Sachs, second-hand via https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being
- Share: 80-90% of Chinese humanoids that use harmonic reducers, up from about 70%. `[analyst]` Goldman survey, second-hand. Morgan Stanley assumes about 40% of the global humanoid harmonic market in 2026, settling to about 25%, and humanoids at 35% of Leaderdrive revenue in 2026 and 50% in 2027. `[analyst]` second-hand, same link.

**Price gap.** Chinese units at 40-60% of Harmonic Drive's price. `[derived]` 36Kr via https://humanoid.guide/harmonic-vs-planetary-vs-cycloidal-humanoid-joints/ . A size-20 unit: RMB 4,000-6,000 from Harmonic Drive, RMB 1,800-2,800 from Leaderdrive or Laifual. `[derived]` https://www.robotichina.com/china-harmonic-drive-reducer-suppliers.html (2026). Gasgoo gives RMB 800-1,500 domestic against 2,000-3,000 imported. `[derived]` https://autonews.gasgoo.com/articles/news/humanoid-robots-have-prices-really-crashed-2067224018745425921

**The second-tier Chinese maker is losing money.** Laifual: 2025 revenue RMB 261m (+142%), net loss RMB 171m; H1 2026 shipments doubled to 239,500 units, revenue +80% to RMB 142.2m, still an adjusted loss; listed in Hong Kong in June 2026. `[derived]` BigGo Finance 2026-09-02 and a Substack reading. H1 2026 implies about RMB 594 per unit. `[derived]` 142.2m / 239,500.

**How big is the scale-up?** At Tesla's shareholder meeting on 2026-12-03 an attendee put it to Musk that a million Optimus robots need about 14 million harmonic drives, about six times combined world output; Musk agreed the difficulty was described correctly. `[speaker]` Scott Walter and Elon Musk, https://x.com/TheHumanoidHub/status/2128613603117076863 and https://theinference.org/article/musk-puts-80-of-tesla-s-future-revenue-on-a-robot-needing-six-times-the-world-s-gear-output . Implied world output about 2.3m units a year. `[derived]` 14m / 6. That looks low against Leaderdrive's own 434k output and 1.44m year-end run-rate target, so the "six times" figure is probably stale or counts only high-grade units.

### 4.2 RV and cycloidal reducers

- Nabtesco says it holds about 60% of the world market for precision reducers in medium and large industrial-robot joints. `[primary]` company claim, https://www.nabtesco.de/en/industries/robotics ; repeated by trade press.
- China share over time: Nabtesco above 70% of China's RV market in 2014 with domestic makers about 11% by volume; Nabtesco 54.8% in 2020; domestic makers 60.8% of volume in 2024, the first year ahead of the foreign group. `[derived]` Tianxia Gongchang Research 2026, https://faxiangongchang.com/en/reports/china-reducer-deep-dive-2026 . A second source gives Chinese suppliers 22% of new installations in 2022 and 38% in 2024, and Shuanghuan's subsidiary Huandong at 24.98% in 2024. `[derived]` https://www.robotichina.com/china-rv-reducers-vs-nabtesco.html
- Huandong shipped about 128,000 RV units in 2025 (+21.5%); Shuanghuan's robot reducer revenue RMB 1.209bn (+24.2%). Average price cut to about RMB 2,950. `[derived]` same sources; implied RMB 9,400 per unit from revenue and units does not match the RMB 2,950 price, so the revenue line must include other products or the price is for a subset.
- Nabtesco's margins: group operating margin about 4.6% in 2024 with a 10% target for 2026. `[speaker]` management on the Q2 2025 call, https://www.alphaspread.com/security/tse/6268/investor-relations/earnings-call/q2-2025 . Component segment January-June 2026: sales ¥45.5bn, operating profit ¥4.8bn (10.6%, up from 5.0%), orders ¥48.0bn. `[primary]` figures as reported by https://japanmarketnotesjp.substack.com/p/precision-reduction-gears-in-japan (2026-12-12) and https://finance.biggo.com/news/ir_6268.T_20260806_a83095b6df94
- Nabtesco's precision reducer sales were roughly flat between 2021 and 2025 while robot output rose. `[derived]` https://note.com/gijutsu_lab/n/n29fa6a9a14be
- Nabtesco bought the Slovak cycloidal maker Spinea in 2023 and now sells small wave-gear reducers. `[derived]` https://humanoid.guide/harmonic-vs-planetary-vs-cycloidal-humanoid-joints/

### 4.3 Planetary roller screws

**Count and value per robot.** 14 inverted roller screws per Optimus Gen 2 body, one per linear actuator. `[primary]` Morgan Stanley 2025. Later reports say 14-16. `[derived]` 36Kr 2026-03-18.

**Price.** Morgan Stanley's screw line is about $11k for 14, or about $790 each at quoted prices. `[derived]` from `[primary]`. J.P. Morgan (2025) is cited at $1,350-2,700 per humanoid-grade screw from incumbents. `[analyst]` second-hand via https://www.robotichina.com/china-planetary-roller-screws-vs-gsa-rollvis.html (2026-09-18). Chinese prices: about RMB 10,000 for early samples, RMB 2,000-3,000 typical in 2025, and Shuanglin advertising a C3-grade screw at RMB 499. `[derived]` same source and eefocus 2026-08-11. Caitong Securities puts roller-screw value per Optimus at RMB 7,000-28,000, so RMB 500-2,000 each. `[analyst]` second-hand via https://www.sohu.com/a/1069643504_121123901 (2026-08-30).

**Incumbents.** Rollvis (Geneva, founded 1970, bought by GSA around 2016) and GSA (Switzerland, founded 1982) together supply more than half the world; with Ewellix (now Schaeffler, bought 2022 for about €582m) they hold about 70% of China's market; China imports 80-85% of its roller screws. `[derived]` robotichina 2026-09-18. A second source names four firms (Rollvis, GSA, Bosch Rexroth, Ewellix) at nearly 80% of the world and puts China's localization rate under 20%. `[derived]` eefocus 2026-08-11. Market size about $1.27bn (2022) or about $1.8bn (Jefferies). `[analyst]` second-hand.

**Quality gap.** Incumbent thread-lead error about 3 micrometres, grades C3-C5, yield 80-90%. Chinese makers about two to three grades behind, about 30% lower dynamic load, life 20-50% shorter, yield 60-70%. `[derived]` robotichina 2026-09-18, sources unnamed. Zhejiang Xinjian's June 2026 prospectus is reported to call its gap with international leaders in mid- and high-end screws "large." `[primary]` second-hand via search summary of https://catalista.io/guides/planetary-roller-screw-china/

**Capacity claims (announced, mostly unbuilt).** Shuanglin 100,000 sets from early 2026, later 1 million. Zhejiang Xinjian 1 million a year (RMB 2.6bn project, construction from Q1 2025). Wuzhou Xinchun 980,000 roller-screw sets (RMB 1.5bn). Hengli Hydraulic about 100,000 a year now, 500,000 by 2027. Beite 2.6 million sets at Kunshan plus 800,000 in Thailand. Planned Chinese capacity approaches 10 million sets against current humanoid demand of just over 100,000 screws and global effective capacity under 1 million. `[derived]` eefocus 2026-08-11. Beite's January 2026 prospectus still described "small-batch delivery" and named no roller-screw customer. `[derived]` https://optimusk.blog/blog/beite-technology-stock/

**The real barrier: grinding the inside of the nut.** `[primary]` Leaderdrive reply to SSE, 2026-07-10 (my translation)
- Thread raceways need micrometre-level accuracy, and thread grinding "directly determines" accuracy, efficiency and life; it is "the core chokepoint for mass production."
- Grinders that meet the standard are made in volume by only "a few German and Japanese" machine-tool brands.
- Imported machines cost on the order of RMB 10 million each, with lead times "generally 12-24 months," poor customization for humanoid screw geometry (inverted long nuts), and closed control systems.
- Price evidence in the same filing: Germany's SMS Maschinenbau thread grinders €0.6-1.0m (2025); Leaderdrive's related party Jiangsu Juanji sold it thread grinders at RMB 1.5-2.0m (2024-25); Huachen Equipment's internal and external thread grinder RMB 3.2m (May 2026).
- Jiangsu Juanji claims stable grinding of G1-accuracy roller screws, surface finish Ra 0.2-0.3, batch yield of about 80%, and internal-thread grinding 1-3x faster than imported machines. Leaderdrive buys thread grinders only from Juanji. The controlling shareholder has put more than RMB 100m of dedicated R&D funding into the grinder effort since 2020.
- Other named machine makers: Mitsui Seiki (Japan) and SMS (Germany) as long-time leaders. `[derived]` eefocus. Qinchuan Machine Tool, Huachen Equipment, Zhejiang Hademann as Chinese candidates; Gewinde Ziegler linked to GSA. `[derived]` robotichina. EMAG (Germany) sells a full process chain for roller-screw shafts and nuts, including the G 375 H thread grinder. `[primary]` https://www.emag.com/industries-solutions/workpieces/planetary-roller-screws/ . Leistritz uses internal whirling for long nuts. `[analyst]` Caitong, second-hand.

**How many grinders does a million robots need?** Wuzhou Xinchun's plan (980,000 roller screws plus 2.1 million miniature ball screws) uses 326 grinders and supports about 70,000 robots. `[analyst]` Caitong Securities, second-hand via sohu 2026-08-30. Scaling linearly: 326 / 70,000 x 1,000,000 = about 4,700 grinders per million robots a year. At RMB 1.5-2.0m per Chinese machine that is RMB 7-9bn ($1.0-1.3bn); at RMB 10m per imported machine it is about RMB 47bn ($6.5bn). `[derived]` Against robot revenue of $20bn a year at Tesla's target price, the machines are affordable. What cannot be bought is time: 12-24 month lead times and the year or more it takes to learn the process.

**Process substitution is the swing factor.** Makers are trying to replace grinding with hard turning, whirling and cold forming. Claims: hard turning is 2-3x faster than grinding with equipment at one third to one tenth the cost; cold forming cuts cost by more than 50% versus turn-mill-grind (Sinolink Securities estimate); but grade C3 and better still needs a finishing grind, and heat treatment after cold forming reintroduces distortion. `[analyst]` broker reports, second-hand via search summaries of https://pdf.dfcfw.com/pdf/H3_AP202512271809475992_1.pdf and https://www.sohu.com/a/1069643504_121123901 . One article claims unit manufacturing cost fell from $1,450 (end-2024) to about $145 (Q1 2026); single unsourced claim. `[derived]` https://awtmt.com/articles/3776358

### 4.4 Motors

- Frameless torque motors: Morgan Stanley's motor line is about $11k per Optimus (20.3%). `[primary]` Chinese prices fell from about RMB 2,000 (2023) to about RMB 500 (2026), and localization rose from 23% to about 70%. `[derived]` nimotion 2026-09-17.
- Leadshine delivered more than 120,000 frameless torque motors in 2025, over 20x the prior year. `[derived]` https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being
- Western suppliers: Kollmorgen (Regal Rexnord) with the TBM2G frameless line aimed at 48 V humanoid joints; Allied Motion, Moog, Parker, Maxon. Chinese: Inovance, Step Electric, Leadshine, Moons. `[derived]` https://humanoid.guide/frameless-torque-coreless-motors-humanoid-joints/
- Coreless hand motors: Moons 8 mm about RMB 996 against Maxon's equivalent about RMB 2,198; some Chinese units near RMB 100. `[derived]` nimotion; humanoid.guide.
- Tesla designs its own motors and says no off-the-shelf actuator worked. `[speaker]` Musk, reported by https://www.teslarati.com/tesla-optimus-bot-update-production-actuators
- Reading: the motor is the part with the most suppliers, the fastest price decline and the least process secrecy. The scarce input is upstream (rare-earth magnets), which belongs to another layer.

### 4.5 Sensors and encoders

- Morgan Stanley's largest single category is sensors at about $20k, 37% of the bill, which is mainly joint torque sensors, force sensors and six-axis force/torque sensors at wrists and ankles. `[primary]`
- A torque sensor is about 30% of a rotary actuator's cost. `[derived]` HONPINE via humanoid.guide.
- Imported tactile sensors cost over RMB 100,000 five years ago; domestic versions sell from RMB 199. `[derived]` icmintelligence.
- This is the part of the bill that Camp B designs remove: a backdrivable joint estimates force from motor current and needs no torque sensor.

### 4.6 Bearings

- Bearings are $434 per Optimus, 0.8% of the bill, on Morgan Stanley's numbers. `[primary]` Each rotary actuator uses a crossed-roller bearing plus an angular-contact ball bearing; each linear one a ball bearing plus a four-point-contact bearing (seed note, consistent with trade descriptions).
- Suppliers named: THK, IKO, Schaeffler, NSK, NTN, SKF, Timken, Hiwin, and Chinese makers (Luoyang-based firms, Changsheng). `[derived]` https://corematter.substack.com/p/humanoid-robot-actuator-suppliers ; https://robotbelt.com/humanoid-robot-bearings-suppliers-guide/
- Reading: too small a share of cost to be a profit pool on its own, even if the thin-section crossed-roller bearing is hard to make. Bearing companies' humanoid stories (Schaeffler, Timken, NSK) are about selling whole actuators or screws.

### 4.7 Integrated actuator assemblers (the "tier 1" layer)

- Tuopu: robot actuator revenue RMB 13.59m in 2025 (about 0.05% of sales); RMB 14.05m in H1 2026 (+83%), gross margin 27%. `[primary]` second-hand via https://global.eefocus.com/article/low-current-robotics-revenue-vs-massive-capacity-plans-suppliers-bet-big-on-humanoid-robot-mass-production-wave.html and https://optimusk.blog/blog/tesla-optimus-suppliers/ . Tuopu delivered actuators for about 700 robots in Q2 2025. `[derived]` icmintelligence.
- Sanhua: does not break out robot revenue; lists it as a "strategic emerging business"; had not named a humanoid customer, order value or revenue line as of 2026-11-10; denied the reported RMB 5bn+ Tesla linear-actuator order. Investing at least RMB 3.8bn in a Hangzhou actuator base and THB 1.8bn in Thailand (Thai BOI approval 2026-02-23). `[derived]` https://optimusk.blog/blog/sanhua-intelligent-controls-stock/ ; 36Kr 2026-03-18; https://en.ofweek.com/ofweek-news/detail/five-chinese-firms-secure-thailand-boi-approval-for-10-billion-thb-humanoid-robot-component-manufact.html
- In September 2026 a Tesla team reportedly audited Ningbo suppliers and moved Tuopu, Sanhua and Joyson from provisional to certified mass-production partners, with a first batch of about 5,000 units. Unconfirmed by Tesla. `[derived]` https://thehumanoidstore.com/news/tesla-optimus-supplier-certification-china-mass-production-ramp
- Schaeffler: order book reported at about €400m in October 2026; supplies NEURA; formed strain-wave gears to enter mass production in 2027; two-stage planetary actuator rated 60-250 N·m shown in January 2026. `[derived]` https://optimusk.blog/blog/schaeffler-stock/ ; `[primary]` Schaeffler deck for the product list. Group EBIT margin 4.0% in 2025 on €23.5bn sales. `[primary]` Schaeffler deck.
- Leaderdrive's own filing shows what assembled joints sell for in small lots: rotary actuators about RMB 2,800-5,000 each at 31-39% gross margin, and joint modules about RMB 4,900-7,050 at 27-33%. `[primary]` SSE reply 2026-07-10 (related-party price comparison tables; small volumes).

---

## 5. Prices and production of humanoids, 2025-2026

**Unitree (688836.SH).** `[primary]` prospectus figures via https://if.finance/embodied-ai-part-1-unitree-company/ ; IPO pricing via CNBC 2026-08-06 https://www.cnbc.com/2026/08/06/chinese-humanoid-robot-maker-unitree-prices-ipo-at-9-billion-valuation.html
- Revenue RMB 159m (2023), 393m (2024), 1,699m (2025). Nine months of 2026: RMB 1,817m.
- Humanoids sold: 5 (2023), 412 (2024), 5,215 (2025; 5,511 shipped). Humanoids were 51.8% of 2025 revenue.
- Quadrupeds: 23,037 sold in 2025 at an average RMB 30,300.
- List prices: R1 Air $4,900, R1 $5,900 (launched July 2025 at RMB 39,900), G1 from $13,500 (launched in China at RMB 99,000), H2 from $29,900.
- 73.6% of humanoid revenue came from research and education. `[primary]` second-hand via https://packetnebula.com/articles/unitree-ipo-9b-valuation-humanoids-to-labs/
- Purchased components are about 14-18% of total costs; motors, reducers, encoders, joint modules, controllers, hands and lidar are made in-house; battery cells, flash and the compute board are bought. `[derived]` https://www.tanayj.com/p/unitrees-ipo-filing-the-state-of
- IPO priced 2026-08-06 at RMB 150.80, about RMB 61bn valuation, RMB 6.1bn gross raised. Stated five-year targets: 75,000 humanoids and 115,000 quadrupeds a year.

**Industry shipments.** `[analyst]`
- 2025: about 18,000 humanoids shipped globally (IDC, second-hand via 36Kr).
- H1 2026: about 19,100 (Smart Analytics Global) or above 22,000 (Counterpoint). AgiBot 8,400-9,700; Unitree 5,000-7,000 depending on the firm.
- Q3 2026: over 16,000 units; year to date over 38,000. Shares: AgiBot 28.8%, Unitree 26.1%, UBTech 19.8%, Booster 5.3%, Galbot 5.0%. Growth came mostly from service and guidance roles; factory and warehouse use grew through proofs of concept. Counterpoint, 2026-12-03, https://counterpointresearch.com/en/insights/global-humanoid-robot-shipments-top-16000-units-in-q3-2026-as-service (read in the original).
- Smart Analytics Global's Q3: 16,500 units; AgiBot about 4,900, UBTech about 4,500, Unitree about 4,400. Second-hand via https://www.humanoidsdaily.com/news/counterpoint-q3-2026-humanoid-shipments-agibot-ubtech
- IDC: 69% of H1 2026 shipments went to research, exhibitions and similar uses. Second-hand.
- Morgan Stanley raised its 2026 China shipment forecast from 28,000 to 50,000. Second-hand via https://chinabizinsider.com/morgan-stanley-bets-on-china-humanoid-robots-50k-units-2b-market-in-2026/
- UBTech raised 2026 Walker S guidance to 5,000 units. Counterpoint.

**Tesla: targets against actuals.**
- Targets: 1 million a year from the Fremont line, 10 million a year in Texas; about $20,000 cost at scale. `[speaker]` Musk; Tesla posted that the Fremont line is "installed & commissioned (1M/year)." `[primary]` second-hand via https://www.tikr.com/blog/musk-says-tesla-invented-gear-making-more-than-an-order-of-magnitude-more-efficient-optimus-needs-800-million-precision-parts
- Actuals: Tesla has never published a unit count. Q3 2026 call (2026-10-21): early production started on the Fremont line; customer deliveries "towards the end of next year"; AI5 chip into Optimus around April 2027. `[speaker]` https://www.benzinga.com/news/26/10/62515021/tesla-q3-2026-earnings-call-transcript
- Shareholder meeting 2026-12-03: volume production moved to Q4 2027; scaling is "at least 10 times harder, possibly close to 100 times harder" than the design; Tesla has "invented new ways to make gears that in some cases are more than an order of magnitude more efficient" and designs most of its own production machines. `[speaker]` Musk, via tikr and https://www.humanoidsdaily.com/news/musk-optimus-80-percent-tesla-revenue-shareholder-meeting-2026
- The V3 robot had still not been formally unveiled as of 2026-12-28. `[derived]` Electrek scorecard, https://electrek.co/2026/12/28/elon-musk-2026-scorecard-tesla-predictions
- One report says Optimus produced "a few hundred" units against a 5,000-unit target; supply-chain reports spoke of parts for 5,000 to 15,000 units. None confirmed. `[derived]`
- Germany's Federal Cartel Office cleared Tesla's purchase of EMAG assets (machines, IP, about 220 staff in Salach) on 2026-12-23. EMAG lost €42m on €496m revenue in 2024. `[derived]` https://longbridge.com/en/news/309735147 ; https://dealroom.co/news/176772-tesla-files-to-buy-german-gear-maker-emag-to-unblock-optimus/ ; https://chipdispatch.com/articles/tesla-buys-emag-machine-tool-assets-as-germany-clears-robot-supply-deal . Tesla and EMAG had not commented in the reports I found.

**Western makers (all unaudited).** Figure: over 350 Figure 03 delivered by April 2026 and one robot an hour at BotQ; a single blog claims 1,000 by 2026-07-23. 1X: says 10,000 first-year units sold out; no confirmed deliveries found. Boston Dynamics: 2026 output committed to Hyundai and Google DeepMind, estimated at 200-500 units. Agility and Apptronik: only third-party estimates. `[derived]` https://en.wikipedia.org/wiki/Figure_AI ; https://www.robolist.ai/industry-knowledge/humanoid/whats-actually-shipping-in-2026

---

## 6. History as a guide: the industrial-robot component trio, 1980-2025

**The structure.** An industrial arm's three core components are the reducer, the servo (motor plus drive) and the controller, about 70% of cost between them (section 2). The big four robot makers (Fanuc, Yaskawa, ABB, KUKA) make their own servos and controllers but buy reducers. `[derived]` https://www.inrobots.shop/blogs/buyers-guide/industrial-robot-industry-chain ; Yaskawa's own description of robot composition at https://www.yaskawa-global.com/?p=51036

**Where profit pooled.**
- Fanuc owned the controller and servo. It separated from Fujitsu in 1972 and had half the world CNC market by 1982. `[derived]` https://en.wikipedia.org/wiki/FANUC . Operating margin peaked around 43-45% in 2008 and 2011, was about 34% in 2018, and was 21.4% in the year to March 2026 (19.9% the year before). `[derived]` third-party series at https://companiesmarketcap.com/fanuc/operating-margin/ and https://japanstockpulse.com/article/2026/04/24/6954-1.html ; these series do not match each other exactly.
- Harmonic Drive Systems (strain-wave, licensed from USM of the United States; "S" tooth profile in 1988) held the global market for more than forty years, at times above 90% and still about 85% in 2023 by one estimate, about 40% in 2024 by another (QY Research). `[derived]` https://www.icmintelligence.com/p/the-robot-joint-that-works-by-being ; https://nextfinancial.substack.com/p/the-joint-problem-who-owns-the-most ; BigGo 2026-09-02. These share figures use different denominators and cannot all be right.
- Nabtesco (RV reducers) took the heavy joints and still claims about 60% globally.

**Why it lasted.** The parts are fatigue-limited, so proof takes years; a robot maker that designs a joint around a reducer has to requalify the whole arm to switch; failures show up in the customer's factory, not on the supplier's bench; and the installed base generated the application data. Patents were not the barrier (the strain-wave patents expired decades ago). `[derived]` icmintelligence; consistent with Leaderdrive's ten-year customer relationships in its filing `[primary]`.

**What happened when Chinese suppliers arrived.**
- Harmonic: Chinese producers went from about 15% of China's market (2022) to about 38% (Q1 2024); Harmonic Drive held about 38% of China in 2022 against Leaderdrive's 26%. `[derived]` icmintelligence. By the year to March 2026 Harmonic Drive's China sales were ¥4.05bn, down 28%. `[primary]`
- The entrant's margins fell too: Leaderdrive 52% gross margin (2021) to 32% (H1 2026) while volume tripled. `[derived]` BigGo, consistent with `[primary]` 2023-2025 series.
- RV: domestic makers from about 11% (2014) to 60.8% (2024) of China's volume. `[derived]` Tianxia Gongchang.
- Servos: Yaskawa, Panasonic and Mitsubishi together fell from over 60% of China (2019) to about 35%; Inovance is put at 22-31% in 2025 depending on the firm and definition, ahead of Siemens (7.5%) and Yaskawa (6.4%) on one count. Domestic automation typically sells 20-30% below foreign equivalents. Inovance's company-wide gross margin was about 29% in 2025. `[derived]` https://wattanalysis.substack.com/p/inovance-the-servo-maker-behind-chinas ; https://faxiangongchang.com/en/reports/china-industrial-automation-2026 ; https://decodingthedragon.substack.com/p/199-why-does-one-firm-own-a-third
- Robots themselves: Chinese brands took 51-57% of China's installations in 2025 on different counts; Fanuc's China robot revenue fell 48.9% in 2024; domestic listed robot makers' gross margins fell from about 30-35% (2021) to 22-28% (2024); Estun lost about RMB 810-836m in 2024 and returned to a 0.85% net margin in 2025. Foreign brands still hold about 65-70% inside car-maker plants. `[derived]` Tianxia Gongchang, https://faxiangongchang.com/en/reports/china-industrial-robot-2026 ; https://leonliao.substack.com/p/inside-chinas-robot-export-breakout
- Japanese incumbents' margins collapsed more than their global share did: Harmonic Drive 4.3% operating margin, Nabtesco group 4.6% (2024). `[primary]` / `[speaker]`

**The pattern.** The incumbent keeps the hardest customers (car plants, surgical robots, chip tools) and the high-reliability grades. The entrant takes the home market, then the volume, then exports. Prices fall by half within about seven years of credible entry, and both sides end up with thinner margins than the incumbent had alone. The entrant's overseas business earns more than its home business (Leaderdrive: 44.6% against 30.2%).

---

## 7. Long-term pattern: what stays scarce

This section is my reading. `[derived]` throughout.

**Likely to commoditize within a decade.**
- Frameless and coreless motors. Many suppliers, a 75% price fall in three years, no qualification moat. Value moves upstream to magnets.
- Encoders and drives. Electronics on a learning curve.
- Low-ratio planetary gearsets. Conventional gear-making; robot makers already do it in-house.
- Standard-grade harmonic reducers. Already under RMB 600 a unit at the second-tier maker, which loses money.
- Ordinary bearings.

**Likely to stay hard to make, with unclear profit.**
- High-life flexsplines and thin-section crossed-roller bearings for surgical, aerospace and chip-tool use. The moat is fatigue data, and it protects a niche, not humanoid volume.
- Precision roller-screw nuts at grade C3 and better. Scarce today; ten million sets of announced Chinese capacity and three competing process routes point to oversupply once the process is learned, on the harmonic-reducer precedent.
- Six-axis force/torque sensors. Large share of the bill in the Tesla-style design, but the cheaper architecture designs them out.

**Likely to stay scarce longest.**
- Process know-how held in machine tools: thread grinders, gear grinders, heat-treatment recipes. Lead times of 12-24 months, few vendors, closed control systems. Both Leaderdrive and Tesla responded by taking control of a machine maker. The durable position may be the firm that owns its own process equipment, not the firm that sells parts.
- Qualification at the high-reliability customers, which in the industrial-robot history lasted decades.

**Analogies and where they break.**
- Automotive tier 1 (Bosch, Denso, ZF): large, durable, low-margin. Schaeffler at a 4% EBIT margin, and Tuopu's 27% actuator gross margin, suggest the actuator assembler ends up here. The carmaker (here, the robot maker) dictates price.
- Hard-drive components: a few suppliers of motors and heads survived consolidation and kept share for decades, at modest margins, serving three customers. The reducer and screw makers could look like this if humanoid makers consolidate to a handful.
- Smartphone components: where the phone maker could design around a part or dual-source it, the supplier's margin went to near zero; where physics limited substitutes, it held. For humanoids the question is whether any motion part is physics-limited. The evidence so far (Unitree shipping the most robots with none of the scarce parts) says the architecture can route around every one of them, at some cost in torque density.
- The break in all three analogies: in cars, drives and phones the end product's architecture was settled. In humanoids it is not, and the choice between Camp A and Camp B decides whether the scarce parts have a market.

---

## 8. Company table

| Company | Ticker | Component | Share / capacity | Margins | Why it matters | Key risk |
|---|---|---|---|---|---|---|
| Harmonic Drive Systems | 6324.T | Strain-wave reducers | About 40% (2024) to 85% (2023) of the world depending on source; ¥59.6bn sales | Operating 4.3% (year to Mar 2026); guidance implies 11.4% (year to Mar 2027) | Incumbent; supplies Western humanoid, surgical and chip-tool makers | China share loss; humanoids about 5% of orders; Camp B designs skip the part |
| Leaderdrive | 688017.SH | Strain-wave reducers; roller screws in development | 640k units capacity (2025); 80-90% of Chinese humanoids using harmonic | Gross 36.9% (2025), 32.3% (H1 2026), from 52.2% (2021) | Volume leader; owns a route to thread grinders through a related party | Price war; related-party equipment dealings drew a regulator inquiry |
| Laifual | HK-listed June 2026 | Strain-wave reducers | 239.5k units in H1 2026 | Net loss RMB 171m (2025) | Shows the floor of the price war | Survival |
| Nabtesco | 6268.T | RV / cycloidal reducers | About 60% of world heavy-joint reducers (company claim) | Segment 10.6% (H1 2026); group 4.6% (2024) | Incumbent in heavy joints; humanoid hips and waists | Lost majority of China volume by 2024 |
| Shuanghuan (Huandong) | 002472.SZ | RV reducers, gears | 24.98% of China RV (2024); 128k units (2025) | Not found | Largest Chinese RV maker | Humanoid content unproven |
| Zhongda Leader | 002896.SZ | RV and planetary reducers | Not verified | Not found | In Morgan Stanley's list | Not researched in depth |
| Rollvis / GSA | Private | Planetary roller screws | With Ewellix about 70% of China's market; over half the world | Private | Reported original Optimus screw source | Chinese entrants at a tenth to a half of the price |
| Schaeffler (incl. Ewellix) | SHA0.DE | Roller screws, bearings, actuators | No. 3 in roller screws; about €400m humanoid order book reported | Group EBIT 4.0% (2025) | Only Western firm offering the whole motion set | Car-parts decline funds it; low-margin tier-1 economics |
| Hengli Hydraulic | 601100.SH | Roller and ball screws | About 100k a year, 500k target by 2027 | Not found for screws | Deep precision-machining base | Denied rumoured Tesla link |
| Beite | 603009.SH | Roller screws | 2.6m sets planned (Kunshan) plus 800k (Thailand) | Not found | Largest announced capacity | "Small-batch delivery" only as of Jan 2026 |
| Zhejiang Xinjian | IPO pending | Roller screws | 1m a year planned | Not found | Reported Optimus link; Thai plant | Own prospectus calls the quality gap "large" |
| Shuanglin | 300100.SZ | Roller screws, own grinder | 100k line from 2026 | Not found | Claims RMB 3m grinder and RMB 499 screw | Company claims, unverified |
| Wuzhou Xinchun | 603667.SH | Roller screws, bearings | 980k roller-screw sets planned | Not found | Reported at half of Rollvis's price | Capacity ahead of demand |
| Sanhua | 002050.SZ / 2050.HK | Actuator assembly | RMB 3.8bn base; Thai plant | Robot line not disclosed | Reported certified Tesla partner | No disclosed customer, order or revenue |
| Tuopu | 601689.SH | Actuator assembly | RMB 14m robot revenue in H1 2026 | Actuator gross 27% | Reported certified Tesla partner | Tiny revenue against large capex |
| Inovance | 300124.SZ | Servos, motors | 22-31% of China servos | Company gross about 29% (2025) | Precedent for localization; humanoid motor entrant | Commodity economics |
| Leadshine | 002979.SZ | Frameless motors | 120k+ delivered in 2025 | Not found | Volume frameless supplier | Price down about 75% in three years |
| Regal Rexnord (Kollmorgen) | RRX | Frameless motors | Not found | Not found | Western frameless reference | Chinese price gap |
| Maxon | Private | Coreless motors | Not found | Private | Hand-motor reference | Moons at under half the price |
| Fanuc | 6954.T | Controllers, servos, robots | About half of world CNC since 1982 | Operating 21.4% (year to Mar 2026) | The long-lived profit pool of the last era | China robot revenue fell 48.9% in 2024 |
| Unitree | 688836.SH | Robots; in-house joints | 26% of Q3 2026 shipments | Humanoid gross 63.2% (2025) | Proof that the integrator can hold the margin | 74% of humanoid revenue is research and education |
| EMAG (assets to Tesla) | Private | Gear and screw machine tools | €496m revenue (2024) | Lost €42m (2024) | Tesla is internalizing the machine layer | Deal details unconfirmed by the parties |
| Jiangsu Juanji | Private (Leaderdrive related party) | Thread grinders | Sells only to Leaderdrive | Not disclosed | Chinese answer to imported grinders at about a fifth of the price | Claims are the company's own |
| THK, NSK, Timken, Moog, Novanta, Estun, Zhaowei | Various | Screws, bearings, actuators, encoders, micro-drives | Not researched to a usable standard | Not found | Named in Morgan Stanley's list or the brief | See "Could not verify" |

---

## 9. Disagreements between sources

1. **Actuator share of the bill.** 56% (attributed to Morgan Stanley by aggregators), 48% (another reading of Morgan Stanley), 38% for legs alone, about 55% (Schaeffler citing Goldman and BofA: 30% linear plus 25% rotary), 51% (BofA 2030), 40-60% (McKinsey), above 30% or above 50% (Interact Analysis). Morgan Stanley's original gives 95% of the bill to the 28 actuators by function, because it counts sensors inside them. The percentages depend on whether sensors, hands and drives are counted as "actuator."
2. **Total bill.** $50-60k (Morgan Stanley, Optimus Gen 2, list prices), about $50k (Schaeffler citing Goldman, 2025), $35k (BofA, China-built, 2025), $27.7k (later Goldman average, 2025), $150k (Goldman, high-spec, 2023), about $8.5-9k actual cost of goods at Unitree (2025).
3. **Roller screw price.** About $790 each (implied by Morgan Stanley), $1,350-2,700 (J.P. Morgan), RMB 2,000-3,000 (Chinese typical), RMB 499 (Shuanglin's advertised C3), $145 manufacturing cost (one article).
4. **Screw share of the bill.** 20.2% (Morgan Stanley), about 19% (a secondary reading), 15-25% (eefocus), about 30% (21st Century Business Herald via 36Kr).
5. **Roller-screw supply.** eefocus says demand of just over 100,000 screws against capacity under 1 million, and also says supply falls short. Both cannot hold unless most capacity is the wrong grade or type.
6. **Harmonic Drive's global share.** About 40% (QY Research, 2024), 58% of revenue, 85% (2023), "at times above 90%."
7. **Leaderdrive's share.** 12-15% global; 18-35% global by volume; 27.5% of China (2025); 30-40% of China (J.P. Morgan); about 60% of China's service and humanoid segment; 80-90% of Chinese humanoids using harmonic reducers (Goldman).
8. **Leaderdrive's 2025 gross-margin change.** Down 0.63 points (press) against the 37.54% to 36.91% in its own filing; the filing's "-1.69%" is a relative change.
9. **Harmonic reducer prices.** RMB 4,000-6,000 against 1,800-2,800 (one guide) or RMB 2,000-3,000 against 800-1,500 (Gasgoo), against an implied Leaderdrive average near RMB 1,100 and Laifual near RMB 600.
10. **Frameless motor price.** RMB 1,200 and RMB 500 in the same article; $400-800 in another; $78-200 retail listings.
11. **H1 2026 shipments.** 19,100 (Smart Analytics Global) against over 22,000 (Counterpoint). AgiBot 8,400 / 8,600 / 9,700; Unitree 5,000 / 5,900 / over 7,000.
12. **Q3 2026 ranking.** Counterpoint has Unitree second and UBTech third; Smart Analytics Global has UBTech second.
13. **Unitree 2024 humanoid units.** 410 or 412. 2025 gross margin 60.13%, 60.27% or 60.44% depending on the outlet.
14. **Optimus hand actuators.** 50 per hand (seed note) against 25 per hand-forearm, 50 for both (Wikipedia), against "about 20 coreless motors in each hand" (Chinese supply-chain reporting).
15. **Optimus 2026 output.** "A few hundred," parts for 5,000, parts for 15,000, and 1,000-2,500 a week. No Tesla figure exists.
16. **China RV share.** Domestic makers at 60.8% of 2024 volume (Tianxia Gongchang) against Chinese suppliers at 38% of 2024 installations (robotichina) and "20-25%" (another report). Nabtesco "more than 30% in China in 2024."
17. **Nabtesco 2026 guidance.** Sales ¥344bn and operating profit ¥32.6bn against about ¥327bn at an 8.5% margin.
18. **Inovance servo share.** 22%, 29.8%, 31%, or 37% of AC servo drives in Q2 2026.
19. **Fanuc historical margin.** Third-party series disagree (a ten-year range of 17-32% against peaks of 43-45%).
20. **Imported thread-grinder price.** "Order of RMB 10 million" and €0.6-1.0m (RMB 5-8m) in the same Leaderdrive filing; "tens of millions of RMB" in eefocus.
21. **Atlas transmission.** The seed note says planetary roller screws from Hyundai Mobis; a trade site calls Atlas a QDD design; the joint-map site lists all 26 as undisclosed.

---

## 10. Corrections to the seed notes

1. **"Actuators are ~56% of BOM" is not a Morgan Stanley figure.** The original report splits by part (sensors 37.0%, motors 20.3%, screws 20.2%, reducers 12.6%) and by function (95% to the 28 actuators including their sensors). The seed's body-part table is also off: the original has legs 26.6%, hands 17.3%, shoulder 14.3%, feet 12.2%, arm 10.7%, pelvis 9.5%, waist 4.8%, head 3.8%. There are no separate "thigh" and "calf" lines at 13.2% each.
2. **"About 12 roller screws at $1,350-2,700 = $16-32k of a $55k bill" overstates it.** Morgan Stanley has 14 screws totalling about $11k. The $1,350-2,700 range is J.P. Morgan's, for incumbent parts.
3. **"About 128 actuators" for Optimus V3 is probably double-counted.** The better-supported figure is 25 actuators per hand-forearm, about 78 in all, which matches the "80 actuators per robot" used at the shareholder meeting. This lowers the seed's bottom-up magnet estimate by roughly 40%. Not confirmed by Tesla.
4. **Unitree G1 does not use planetary roller screws in the legs** on Morgan Stanley's description ("lack of linear actuators").
5. **Tesla's timeline has slipped again since September:** volume production is now Q4 2027, external deliveries late 2027, and there was still no formal V3 reveal at year-end.
6. **The 2026 industry total is tracking the seed's projection:** over 38,000 in nine months against the roughly 60,000 full-year projection, which needs a fourth quarter of about 22,000.
7. **The thesis note's line that "the precision-actuator supply chain is the bottleneck" needs splitting.** The roller-screw nut and the machines that grind it are the bottleneck for Tesla-style designs. For the designs that are shipping in volume, there is no component bottleneck visible in the data.

---

## 11. Could not verify

- Morgan Stanley's per-component unit prices and suppliers behind the $50-60k (the exhibits give totals only).
- The Bank of America, McKinsey, J.P. Morgan, Bernstein, Jefferies, Caitong and Interact Analysis numbers in the original; all are second-hand here. Goldman's 2023 report refused a direct fetch. I found no TrendForce bill-of-materials breakdown.
- Whether GSA/Rollvis still supplies Optimus, and which Chinese screw makers have passed Tesla qualification. Every Tesla supplier link (Sanhua, Tuopu, Joyson, Xinjian, Beite, Shuanghuan in hips, Leaderdrive) is reported, none confirmed by Tesla, and several were denied by the supplier.
- Rollvis, GSA and Ewellix capacity, and the claim of "100k+ units a month" for incumbents.
- Gross margins for Rollvis/GSA, Maxon, Kollmorgen, Hengli's screw line, Shuanghuan's reducer line, Sanhua's robot line.
- Harmonic Drive's peak-era operating margin and Nabtesco's precision-reducer segment margins for 2017-2021. From memory they were far higher than today, but I did not confirm figures this session.
- Keyence's role and margins (asked for in the brief; no evidence gathered).
- THK, NSK, Timken, Moog, Novanta, Estun, Zhaowei and Fourier, Xpeng, UBTech engineering details: not researched to a citable standard.
- The Chinese quality-gap numbers (30% lower dynamic load, 20-50% shorter life, 60-70% yield): unnamed sources.
- Jiangsu Juanji's grinder performance: the company's own claims in a regulatory reply.
- The Tesla-EMAG clearance date (one source) and deal scope; neither party had commented.
- Tesla's "order of magnitude" gear-making claim: no evidence beyond the statement.
- Figure, 1X, Agility, Apptronik and Boston Dynamics 2026 unit counts.
- The hard-drive and smartphone analogies rest on general industry history I did not re-source this session.
- The N-squared reflected-inertia statement is standard mechanics; I cited the MIT Cheetah paper for the design argument but did not open the PDF to quote it.

---

## 12. Questions this raises for the thesis

1. If the best-selling humanoids use no harmonic reducers, no roller screws and no joint torque sensors, is "scarce motion components" a thesis about robots in general, or only about one architecture that has not yet shipped?
2. Does heavy work (a 20 kg payload, eight-hour shifts, 20,000-hour life) force the industry back to roller screws and high-ratio reducers? What evidence would show that, and when? Factory deployments in 2027 are the test.
3. The robot maker holds the margin today (Unitree 63%) and the part makers do not (27-37%, falling). Is that a research-market artefact that disappears when buyers are factories, or the settled shape of the industry?
4. In every precedent here, Chinese entry halved prices in about seven years and left the incumbent with share but little profit. Is there any motion part where that will not happen? The candidates are the machines, not the parts.
5. If the machine tool is the scarce layer, who is investable? The German and Japanese grinder makers are small, private or distressed (EMAG lost money and sold assets to Tesla). Does scarcity without pricing power count?
6. Tesla and Leaderdrive both integrated backwards into machine tools. Does vertical integration by the largest buyers remove the merchant component market, as it did for Fanuc's servos and controllers?
7. Ten million sets of roller-screw capacity are announced against demand of about 100,000. Who is the Laifual of roller screws, and does the essay want to own the eventual survivor or avoid the layer?
8. What is the right denominator for "humanoid" demand when about 70% of 2026 shipments went to research, exhibitions and reception desks?
9. For the one position Jake holds: the corrected actuator count for Optimus (about 78, not 128) and the Camp B trend toward larger motors with lower gear ratios pull magnet content per robot in opposite directions. Which dominates?
10. Where does the Japanese precision base (Harmonic Drive, Nabtesco, THK, NSK, the grinder makers) end up if Western robot makers need a non-Chinese supply chain? Morgan Stanley's reported $46k to $131k cost gap without China suggests the premium is very large. Who pays it?

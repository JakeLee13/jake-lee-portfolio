# Robotics Trades, layers 03: sensing and hands, energy

Researched 2026-12-30. Links on search-summary claims were not opened, so confirm that the page says it before citing one in the essay.

Tier tags: **primary** = I opened the company, filing, paper or author page and read it (web pages came through an extraction tool, so check exact wording before quoting). **analyst** = secondary press, research firm, aggregator, or anything I saw only in a search summary (marked "not opened"). **speaker** = a named person's claim. **derived** = my arithmetic or physics reasoning, with inputs stated.

## 10-line summary

1. Most robot sensing is already a falling-price component business: lidar ASP halved in a year, Chinese six-axis force sensors sell at a fraction of imported ones, IMUs are a few dollars.
2. The fat margins in "vision" (Keyence 83% gross) are in factory inspection systems and sales reach, not in the cameras on a humanoid, which are mostly ordinary stereo RGB.
3. The hand is the one unsolved part. Tesla calls it a hardest hardware area; Figure's top hardware failure at BMW was the forearm.
4. Dexterity is limited by both hardware and data, and they are coupled: touch data only transfers if the glove and the hand match, and only accumulates if the hand survives.
5. Hand hardware itself is commoditizing fast (about $2,000 per Inspire unit sold to Unitree); the scarce thing is durable, sensorized hands plus the data collected on them.
6. Humanoid packs run 0.4 to 2.3 kWh for 2 to 5 hours; a full 8-hour shift needs 1.6x to 4x the energy.
7. No cell today gives that with good power and cycle life, but fast charge and swap solve the shift problem for a few percent more robots, so energy density is not the gate.
8. A humanoid pack is about $270 of cells and pack at 2026 average prices; a million robots would be about 0.35% of CATL's 2025 battery volume.
9. Power electronics (MOSFET, GaN, drivers) is real but small: about $500 of chips per robot, and Innoscience's 2025 robotics GaN sales were RMB1.26m, 0.1% of revenue.
10. Verdict: scarce = reliable hands and contact data, maybe calibrated tactile skin; commodity = cameras, depth, lidar, encoders, IMUs, cells, power chips.

---

## A. Sensing and hands

### A1. Cameras and image sensors

**Physics (derived).** A CMOS pixel counts photons. The limits are photons per pixel, read noise and readout speed. Making the best ones takes stacked wafers and pixel process know-how, which is hard; assembling a camera module is not.

- Sony forecast a 56% revenue share of image sensors for CY2025. [Sony Corporate Report](https://www.sony.com/en/SonyInfo/IR/library/corporatereport/CorporateReport2025_E.pdf), 2025, analyst (company forecast, not opened). Gartner put it at 50.2% for 2024 and Omdia at 51.6%, analyst (not opened).
- Sony's imaging and sensing segment: sales ¥2,151.5bn, operating income ¥357.3bn in the year to March 2026 (16.6% margin). [Sony FY2025 speech](https://www.sony.com/en/SonyInfo/IR/library/presen/er/pdf/25q4_sonyspeech.pdf), May 2026, analyst (not opened).
- About ¥1,561bn of ¥1,983bn image sensor sales were mobile (79%). [Sony supplement](https://www.sony.com/ja/SonyInfo/IR/library/er/pdf/25q4_supplement.pdf), May 2026, analyst (not opened). Robots are a rounding error for this supplier (derived).
- 1X NEO uses two 8.85MP 90Hz stereo fisheye cameras. [1X NEO](https://www.1x.tech/neo), undated, primary.
- UBTech Walker S2 uses passive RGB binocular stereo with learned depth. [UBTech](https://www.ubtrobot.com/en/humanoid/products/walker-s2), undated, primary.
- Figure 03 has head cameras plus a wide-angle camera in each palm; it claims doubled frame rate and a quarter of the latency of the prior design. [Figure](https://www.figure.ai/news/introducing-figure-03), 2025-10-09, primary.

### A2. Depth: stereo, ToF, lidar

**Physics (derived).** Stereo depth error grows with distance squared: error ≈ z² × (pixel matching error) / (focal length × baseline). Time of flight measures light's travel time (directly, or by phase shift), so error grows more slowly with range but costs an emitter. Humanoid hands work within a metre, where stereo is good enough.

- Hesai 2025: 1,620,406 lidar units (up 223%), of which robotics 239,273 (up 426%); gross margin 41.8% against 42.6%. [Hesai 20-F](https://www.sec.gov/Archives/edgar/data/0001861737/000110465926048025/hsai-20251231x20f.htm), 2026, analyst (figures from search summary).
- Hesai average lidar selling price fell from about $530 (2024) to about $260 (2025), mainly from mix toward cheaper car units. Same filing, analyst (search summary).
- Hesai Q3 2026: revenue RMB1,068.3m (up 34%), gross margin 41.0% (from 42.1%), robotics lidar 91,618 units (up 51%). It also shipped 23,405 **robotic actuation modules** in the quarter, up 97% on Q2. [Hesai 6-K](https://www.sec.gov/Archives/edgar/data/0001861737/000110465926125142/tm2629463d1_ex99-1.htm), 2026-11-10, primary.
- Cognex agreed to buy RealSense (Intel's former depth camera unit) for about $500m; RealSense expected $80m to $90m 2026 revenue, and Cognex sizes the whole robotic perception market at $600m today and about $1.6bn in 2030. [Cognex release](https://www.prnewswire.com/news-releases/cognex-to-acquire-realsense-expanding-machine-vision-leadership-into-high-growth-robotic-perception-market-302885738.html), 2026-09-22, primary. Completion on 2026-12-01: [8-K](https://www.sec.gov/Archives/edgar/data/851205/000085120526000092/cgnx-20261201.htm), analyst (not opened).
- RealSense claims 60% of autonomous mobile robots and humanoids (other versions say 80% of humanoids). [Nodvolt](https://www.nodvolt.com/reports/3d-camera-market), 2026, analyst (company claim, unaudited).
- Orbbec (688322.SH) claims 29.0% of the 2025 global robot 3D vision market, the next vendor 27.9%. [Bamboo Works](https://thebambooworks.com/orbbecs-booming-robotic-eye-sales-fail-to-wake-up-its-bottom-line/), 2026, analyst (not opened; page refused the fetch). One analysis puts that whole market near RMB600m.

### A3. Factory machine vision (not the same business)

- Keyence, year to 2026-03-20: sales ¥1,169.3bn, cost of sales ¥198.6bn, operating income ¥595.8bn. [Keyence annual report](https://www.keyence.co.jp/pdf/AnnualReport_2026_en.pdf), 2026, primary. That is 83.0% gross and 51.0% operating margin (derived).
- Cognex 2025: revenue $994m, gross margin 66.9% (68.4% in 2024), operating margin 16.3%. [Cognex release](https://www.prnewswire.com/news-releases/cognex-reports-fourth-quarter-2025-results-302685567.html), 2026-02-11, primary.
- Keyence sells solved inspection problems through direct sales engineers. A general-purpose robot with learned vision is a long-run threat to that model as much as a new customer (derived, speculative).

### A4. Tactile

**Physics (derived).** Touch sensors turn skin deformation into a signal: change in capacitance, resistance, magnetic field (Hall sensor under a magnet-filled gel) or an image (camera under a soft gel, the GelSight method). The hard part is not sensitivity. It is surviving abrasion, wiring hundreds of points through a moving finger, and reading the same way after replacement.

- Figure's in-house fingertip sensor detects forces as small as 3 g. [Figure](https://www.figure.ai/news/introducing-figure-03), 2025-10-09, primary.
- Helix 02 policies use palm cameras and fingertip touch, demonstrated on picking one pill and dispensing 5 ml from a syringe. [Figure](https://www.figure.ai/news/helix-02), 2026-01-27, primary (company demo).
- In accelerated tests, the surface film on commercial GelSight Mini and DIGIT fingertips ruptured after 24 to 30 seconds of sanding and 25 to 35 minutes of repeated loading; a new film design lasted 2 to 3 hours of sanding and 5 or more days of loading. [arXiv 2608.24242](https://arxiv.org/abs/2608.24242), 2026-08-25, primary (preprint).
- A 2026 survey says fragmentation of sensor types is a major obstacle to reusing tactile data across hands. [arXiv 2611.06724](https://arxiv.org/html/2611.06724), 2026-11-04, primary (first ~30% of the paper read).
- I found no credible tactile market share or margin data. It is pre-standard.

### A5. Force-torque

**Physics (derived).** A six-axis sensor is a machined flexure with strain gauges and a calibration matrix that untangles forces from moments. The difficulty is crosstalk, temperature drift, overload survival and per-unit calibration. Walking robots usually want them at wrists and ankles; joint torque can also be estimated from motor current.

- China humanoid six-axis sensors, 2025: about 13,200 units, about RMB330m; Bluetech (Link-touch) 80.3%, Kunwei 9.2%, Yuli 3.3%. [Robotichina citing CCID](https://www.robotichina.com/china-six-axis-force-sensors-vs-ati.html), 2026-09-17, analyst. Average about RMB25,000 a unit (derived).
- Same article: imported units ¥70,000 to ¥80,000, Chinese ¥5,000 to ¥30,000, prices down 30% to 40% (unnamed reports). The article has internal arithmetic errors, so treat it as indicative.
- Another firm puts current pricing at ¥8,000 to ¥15,000 falling to about ¥3,000 in three to five years. [Tianxia Gongchang](https://faxiangongchang.com/en/reports/china-force-sensor-2026), 2026, analyst (not opened).
- ATI's parent Novanta reported $981m 2025 revenue; the segment holding ATI was $500.8m. It does not break out ATI. [Novanta annual report coverage](https://www.stocktitan.net/sec-filings/NOVT/10-k-novanta-inc-files-annual-report-54b0118f9386.html), 2026, analyst (not opened).

### A6. Encoders and IMUs

**Physics (derived).** An encoder reads shaft angle magnetically, optically or inductively. Joints often carry two (motor side and output side), so one humanoid can use dozens. A MEMS IMU measures acceleration directly and rotation through the Coriolis force on a vibrating mass; drift accumulates, so it is fused with joint angles and vision.

- ST recommends a second encoder per joint to monitor backlash and compliance, plus a joint-mounted IMU to cross-check. [ST AN6569](https://www.st.com/resource/en/application_note/an6569-motor-control-architectures-for-humanoid-robot-joints-stmicroelectronics.pdf), 2026, primary.
- Bosch BMI270 IMU: about $4 at 1,000 units. [DigiKey listing](https://www.digikey.ca/en/products/detail/bosch-sensortec/BMI270/9974488), undated, analyst (not opened; currency unclear).
- A tracker counts 44 makers of robot joint encoders, 24 in Greater China. [DOF Wire](https://dofwire.com/en/encoder/), 2026-11-23, analyst (not opened).
- Renishaw's position measurement segment made £71.5m adjusted operating profit on £260.9m revenue (27%) in the year to June 2026, driven by semiconductor equipment, not robots. [Renishaw results](https://www.investegate.co.uk/announcement/rns/renishaw--rsw/final-results/9785594), 2026, analyst (not opened).
- Verdict (derived): commodity. High-precision optical encoders stay a good niche; robots do not need them.

### A7. Dexterous hands

**Physics (derived).** A human-like hand needs about 20 powered joints in a small volume. Motors in the hand are heat and space limited; motors in the forearm need tendons, which stretch, creep and wear. Small gears carry high loads on impact. That is why the hand breaks.

- "Hand is one of the most challenging hardware areas"; some bespoke gears carry much of the burden for reliability. Tesla's Optimus lead, [Q3 2026 call](https://stockanalysis.com/stocks/tsla/transcripts/712902-q3-2026/), 2026-10-21, speaker.
- "It is hard to make a hand that can handle lots of wear and tear." Elon Musk, same call, speaker.
- Figure 02 ran 10-hour weekday shifts at BMW and logged over 1,250 hours in 11 months; the forearm was the top hardware failure point. [Figure](https://www.figure.ai/news/production-at-bmw), 2025-11-19, primary.
- Flagship hands converge on 20 to 22 powered joints; the survey concludes durability under real loads, not joint count, is now the binding hardware limit, and reports some popular hands fail after about 50 grasps of a 5 kg object (conditions not matched across hands). [arXiv 2611.06724](https://arxiv.org/html/2611.06724), 2026-11-04, primary.
- Shadow Robot's DEX-EE, built with Google DeepMind: 12 degrees of freedom, hundreds of tactile channels per finger, designed for long mean time to failure. [Shadow](https://shadowrobot.com/dex-ee/), undated, primary.
- Shadow's full 20-joint hand is about €110,000. [Robot Price Index](https://robotpriceindex.com/robots/shadow-dexterous-hand), 2026-09, analyst (not opened).
- Unitree bought 1,210 Inspire hands for RMB17.2m in the first nine months of 2025, 96% of its outside hand purchases. [36Kr](https://eu.36kr.com/en/p/3945679641902464), 2026, analyst (not opened). About RMB14,200, near $2,000 a hand (derived).
- GGII: about 19,200 dexterous hands sold in China in 2025, 70,200 expected in 2026; Inspire first by volume (says over 10,000). [Humanoid Analytics](https://humanoidanalytics.com/2026/10/12/who-leads-humanoid-dexterous-hands-in-2026/), 2026-10-12, analyst (not opened). LinkerBot claims over 80% of "high degree of freedom" hands, a narrow self-defined segment.
- Unitree's components line (hands, arms, lidar) had a 60.4% gross margin on a bit over RMB60m, first nine months of 2025. [KrASIA](https://kr-asia.com/what-is-the-secret-behind-unitrees-high-gross-margins), 2026-03-31, analyst. Unitree builds hands and lidar in-house (same source).

### A8. Is dexterity limited by hardware or data?

**Case for data.**
- "Collecting just visual data is not collecting the right data"; there is no tradition of recording touch. [Rodney Brooks](https://rodneybrooks.com/why-todays-humanoids-wont-learn-dexterity/), 2025-09-26, speaker. He also expects deployable dexterity to take well over ten years.
- Generalist pretrained on over 500,000 hours from wearables with no robot data and reports 99% average success on its mastery tasks with about an hour of robot data each. [Generalist GEN-1](https://generalistai.com/blog/gen-1), 2026-04-02, primary (company claim).
- One result cited in the survey: 10,000 hours of glove data beat 2 million hours of web video under identical post-training. [arXiv 2611.06724](https://arxiv.org/html/2611.06724), primary for the citation.

**Case for hardware, or for coupling.**
- Sunday matches its capture glove to its robot hand in geometry and sensor layout and says it converts glove data to robot data at 90% success. [Sunday](https://www.sunday.ai/blog/no-robot-data), 2025-11-19, primary (company claim).
- "The value of human data depends on kinematic, visual and contact alignment, not recording volume alone." [arXiv 2611.06724](https://arxiv.org/html/2611.06724), primary.
- Tesla says it needs on the order of 10,000 to 20,000 robots of its own to gather data. [Q3 2026 call](https://stockanalysis.com/stocks/tsla/transcripts/712902-q3-2026/), 2026-10-21, speaker. Those robots need hands that last.

**My read (derived).** Data is the nearer limit on what a hand can be shown doing in a demo. Hardware is the limit on doing it for years in a paid job. They compound: change the hand or the sensor and part of the touch data is stranded. Whoever freezes a good hand design early and ships it in volume gets a data advantage that a better hand bought later does not erase.

---

## B. Energy

### B1. Actual packs and runtimes

| Robot | Pack | Stated runtime | Implied average power (derived) | Charging or swap | Source, tier |
|---|---|---|---|---|---|
| Figure 03 | 2.3 kWh | 5 h "at peak performance" | 460 W | 2 kW, including wireless through the feet | [Figure battery](https://www.figure.ai/news/f-03-battery-development) 2025-07-17 and [F.03](https://www.figure.ai/news/introducing-figure-03), primary |
| 1X NEO | 842 Wh | 4 h | 210 W | 6 min per hour of runtime | [1X](https://www.1x.tech/neo), primary |
| Unitree G1 | 9,000 mAh, 13 cells in series (about 421 Wh) | about 2 h | 210 W | quick-release | [Unitree](https://www.unitree.com/g1), primary; Wh from the [manual](https://manuals.plus/unitree-robotics/g1-humanoid-robot-manual-2), analyst |
| Unitree H1 | 864 Wh | under 4 h static | n/a | swappable | [TrendForce](https://www.trendforce.com/presscenter/news/20260128-12902.html), 2026-01-28, analyst |
| Tesla Optimus Gen 2 | 2.3 kWh | about 2 h dynamic (TrendForce) | about 1.1 kW if so | n/a | same, analyst |
| Agility Digit 5 | not disclosed | 90 min | n/a | 9 min charge (10:1; Digit 4 was 2:1) | [Humanoids Daily](https://www.humanoidsdaily.com/news/agility-digit-5-nyobolt-nine-minute-charging), 2026-10, analyst. Early access 1H 2027 |
| UBTech Walker S2 | two 48V packs | n/a | n/a | swaps itself within 3 min | [UBTech](https://www.ubtrobot.com/en/humanoid/products/walker-s2), primary |

- Tesla's 2022 prototype: 2.3 kWh, about 100 W sitting and 500 W walking briskly. [Teslarati](https://www.teslarati.com/tesla-production-optimus-bot-specs-price), 2022-09-30, speaker via press (not opened).
- Most humanoids run 2 to 4 hours, mostly on packs under 2 kWh. [TrendForce](https://www.trendforce.com/presscenter/news/20260128-12902.html), 2026-01-28, analyst.
- Figure's pack: 94% higher energy density over three generations (no absolute Wh/kg given), 78% cheaper than F.02's, UL2271 and UN38.3 work. [Figure](https://www.figure.ai/news/f-03-battery-development), primary.

### B2. Physics of runtime (derived)

- Walking power ≈ cost of transport × mass × g × speed. For 61 kg at 1 m/s, each 1.0 of cost of transport is 600 W. Humans are near 0.2; electric humanoids are generally several times worse.
- Standing is not free: motors holding a bent knee burn copper loss (current² × resistance) while doing no work. Compute adds a fixed load.
- So the levers are actuator efficiency, posture, brakes and springs, and compute watts, not only the battery.

### B3. What a full shift needs (derived)

- Energy multiple needed = 8 h / actual runtime: 1.6x at 5 h, 2x at 4 h, 2.7x at 3 h, 4x at 2 h.
- At 460 W average, 8 h is 3.7 kWh delivered. Assuming 180 Wh/kg at pack level (my assumption), 2.3 kWh weighs about 13 kg and 3.7 kWh about 20 kg, on a 61 kg robot.
- To hold pack weight and reach 8 h from a real 3 h, cells would need roughly 2.7x today's energy, near 700 Wh/kg. From a real 5 h, about 430 Wh/kg.

**Cells today.**
- Molicel P50B (high power 21700): 260 Wh/kg, 60 A continuous with temperature cut-off. [Molicel datasheet](https://www.fsaeonline.com/content/Molicel-TDS--INR-21700-P50B-80122.pdf), undated, primary.
- Samsung 58E (high energy 21700): about 270 Wh/kg, 11 A continuous. [About:Energy](https://www.aboutenergy.io/voltt-battery-library/samsung-58e), undated, analyst (not opened).
- Amprius silicon anode: a 400 Wh/kg cell is rated 300 cycles, 365 Wh/kg 200 cycles, 325 Wh/kg 150 cycles, while a 340 Wh/kg balanced cell reaches 700 and a 315 Wh/kg 21700 reaches 500. [Amprius catalog](https://amprius.com/documents/Amprius_Product_Catalog.pdf), Q4 2026, primary.
- At two full cycles a day, 300 cycles is five months (derived). High energy cells trade away exactly what a working robot needs.
- Solid state: Samsung SDI targets mass production in 2H 2027; CATL is reported to plan small batches in 2027 with scale near 2030 (search summary, page not pinned). Samsung: [JoongAng](https://www.koreajoongangdaily.com/business/exclusive-global-clients-give-early-nod-to-samsung-sdis-solidstate-batteries-executive-says/12748083), 2026, analyst (not opened). LG Energy targets 2029 to 2030. [Korea Times](https://www.koreatimes.co.kr/business/tech-science/20260311/robots-ess-take-center-stage-at-interbattery-2026), 2026-03-11, analyst (not opened).

### B4. Charging and swapping are the actual answer (derived)

- Availability ≈ run / (run + recharge). At 2:1 it is 67%; Figure at 5 h run and about 1.2 h charge (2.3 kWh at 2 kW) is about 81%; 10:1 is 91%.
- A three-minute swap or 10:1 charging means roughly 1.1 robots per 24-hour station. That is cheaper than waiting for new chemistry.
- Nyobolt gets 10:1 with a niobium-based anode, which charges fast and lasts long but stores less energy than graphite. [Tech Times](https://www.techtimes.com/articles/329191/20261019/digit-5-battery-charges-nine-minutes-graphite-cannot-reach-nyobolts-101-ratio.htm) and [Battery Design](https://www.batterydesign.net/chemistry/anode/niobium-tungsten-oxide-nbwo-anodes/), 2026, analyst (not opened).
- Plugged-in operation or a tether covers many fixed workstations, at which point the legs are in question too.

### B5. Battery supply, price, margins

- 2026 average lithium-ion pack price $117/kWh, up 5% in real terms, only the second rise since 2010; China $88, North America $145; BEV packs $104, LFP cells $58. BNEF expects a fall in 2027. [BNEF](https://about.bnef.com/insights/clean-transport/battery-pack-prices-rise-5-to-117-per-kilowatt-hour-as-storage-demand-and-policy-changes-push-up-costs-bloombergnef/), 2026-12-01, primary.
- 2.3 kWh × $117 = about $270 (derived). Robot packs will cost more per kWh (small volume, high power cells, certification), but even 4x is about $1,100.
- CATL 2025: revenue RMB423.7bn, net profit RMB72.2bn (17%, derived), 39.2% global power battery share (SNE). [CATL](https://www.catl.com/en/news/6773.html), 2026-03-10, primary. It sold 661 GWh. [CATL on X](https://x.com/catl_official/status/2032096201957679571), analyst (not opened).
- One million humanoids × 2.3 kWh = 2.3 GWh, about 0.35% of that (derived). With spare packs, under 1%.
- CATL led a RMB1.1bn round in robot maker Galbot ([TechNode](https://technode.com/2025/06/25/galbot/), 2025-06-25) and is also reported as a customer ([China AI Dispatch](https://chinaaidispatch.substack.com/p/galbot-sold-236-million-yuan-of-robots), undated), analyst (not opened).
- LG Energy says it supplies cylindrical cells to six major robotics companies. [Korea Times](https://www.koreatimes.co.kr/business/tech-science/20260311/robots-ess-take-center-stage-at-interbattery-2026), 2026-03-11, analyst (not opened).

### B6. Power electronics

**Physics (derived).** Each joint has a three-phase inverter: six switches chopping the bus (usually 48 V) to shape motor current. Losses are conduction (I² × on-resistance) plus switching (voltage × current × transition time × frequency, plus gate and output charge). GaN has less charge for a given resistance, so it can switch near 100 kHz, shrink capacitors and fit inside the joint. SiC is for 650 V and up: it matters for chargers and the grid, barely for the robot.

- ST: silicon MOSFETs remain cost-effective for many 48 to 60 V drives; GaN is attractive where space and switching matter, but fast edges raise overshoot, EMI and motor insulation stress. [ST AN6569](https://www.st.com/resource/en/application_note/an6569-motor-control-architectures-for-humanoid-robot-joints-stmicroelectronics.pdf), primary.
- TI offers a 48 V, 1 kW GaN joint drive on a 70 mm board (design guide dated 2026-03-23). [TI TIDA-010979](https://www.ti.com/tool/TIDA-010979), primary.
- Infineon estimates about $500 of addressable semiconductors per humanoid excluding big compute chips, nearly half in motor control, with up to 70 motorized joints. [All About Industries](https://www.all-about-industries.com/how-infineon-powers-the-joints-of-humanoid-robots-with-gan-a-c1b49d5c860ed39961e2c4e400e662d0/), 2026-06-15, analyst. UBS's wider scope is about $1,400. [Cestrian](https://www.cestriancapitalresearch.com/robotics-the-coming-semiconductor-opportunity/), analyst (not opened).
- A million robots × $500 = $500m, about 3% of Infineon's FY2026 revenue of €16.35bn (derived; revenue from [Infineon annual report](https://www.infineon.com/assets/row/public/documents/corporate/investors/annual-reports/2026/2026-annual-report-v01-00-en.pdf), analyst, not opened).
- Innoscience 2025: revenue RMB1,213.3m (up 46%), gross margin 7.3% (from -19.5%), and **robotics GaN chip sales of RMB1.26m**, its first mass shipments. It claims 39% lower losses than MOSFET drives. [Innoscience annual report](https://newsfile.futunn.com/public/NN-PersistNoticeAttachment/7781/20260430/12140732-0.PDF), 2026-04, primary. Robotics is 0.1% of revenue (derived).
- Navitas GAAP gross margin was negative (-9.3%) in Q1 2026. [Navitas 8-K](https://www.sec.gov/Archives/edgar/data/0001821769/000110465926055620/tm2613492d1_ex99-1.htm), analyst (not opened).
- SiC 6-inch wafers fell from about $1,500 to about $500; Wolfspeed went through Chapter 11 and still reported -27% GAAP gross margin. [Wolfspeed 8-K](https://www.sec.gov/Archives/edgar/data/0000895419/000089541926000024/ex991q3-26.htm), 2026, analyst (not opened). A useful precedent for what Chinese capacity does to a "strategic" power material.

---

## Company table

| Name | Ticker / private | Component | Share | Margins | Why it matters | Key risk |
|---|---|---|---|---|---|---|
| Sony | SONY / 6758.T | Image sensors | ~50-56% of image sensors | I&SS 16.6% op | Best pixel process | 79% mobile; robots immaterial |
| Keyence | 6861.T | Factory vision, sensors | not found | 83% gross, 51% op | Proof sensing can earn rents when sold as a solution | General learned vision erodes the solution premium |
| Cognex (owns RealSense) | CGNX | Factory vision, depth | RealSense claims 60%+ of mobile robots and humanoids | 66.9% gross, 16.3% op (pre-deal) | Listed way into robot depth | Market only ~$600m; stereo RGB replaces depth modules |
| Orbbec | 688322.SH | 3D cameras | claims 29% of robot 3D vision | ~42-44% gross (sources differ) | China's depth supplier | Small market, customer concentration, subsidies |
| Hesai | HSAI / 2525.HK | Lidar, now actuator modules | leader by units (not quantified for robots) | 41.0% gross | Shows the move from sensor into actuation | ASP decline; humanoids may skip lidar |
| Bluetech (Link-touch) | private | Six-axis force | 80.3% of China humanoid (CCID; GGII says 72.6%) | not found | Current volume leader | Price war; current-based torque sensing substitutes |
| Novanta (ATI) | NOVT | Force-torque, drives, encoders | ATI ~22% global F/T (analyst) | segment not isolated | High-precision incumbent | Chinese price |
| Renishaw | RSW.L | Precision encoders | not found | position segment 27% op | Metrology niche | Not a robot volume play |
| Bosch, ST, TDK | private / STM / 6762.T | IMUs, MCUs, drivers | ST leads accelerometers ~20% (analyst) | not isolated | Cheap, mature parts | Commodity |
| Shadow Robot | private | Research hands | niche | not found | Durability benchmark | Price |
| Inspire Robots | private | Dexterous hands | first by volume in China (GGII) | not found | Cost leader | In-house hands at Unitree, Tesla, Figure |
| LinkerBot | private | Dexterous hands | claims 80%+ of high-DoF | not found | Low-cost high-DoF | Self-defined share |
| CATL | 300750.SZ / 0750.HK | Cells, packs | 39.2% power battery | 17% net | Scale and fast-charge know-how | Robots immaterial to it |
| Samsung SDI, LG Energy | 006400.KS / 373220.KS | Cylindrical, solid state | not robot-specific | not checked | Non-China supply for US and Korean robots | Solid state slips; EV cycle dominates the stock |
| Nyobolt | private | Fast-charge packs | n/a | n/a | Changes duty cycle instead of density | Lower density; alternatives from LTO and others |
| Infineon | IFX.DE | MOSFET, GaN, drivers, MCUs | 24.2% auto power semis (analyst) | 19.7% segment result FY26 (analyst) | Broadest joint bill of materials | Robots ~3% of revenue even at 1m units |
| TI | TXN | Drivers, GaN stages, sensing | not checked | not checked | Integrated joint reference designs | Same |
| STMicro, onsemi | STM / ON | Power, MCUs, IMUs, SiC | not checked | company gross ~35% / ~43% (analyst) | Parts supplier | SiC oversupply |
| Innoscience | 2577.HK | GaN | claims global first (F&S) | 7.3% gross | 100 V GaN price setter | Loss-making; patent disputes |

---

## What stays scarce, what commoditizes (my judgment, derived)

**Stays scarce**
1. **A hand that survives paid work.** Physics (size, heat, impact) plus manufacturing learning. Few can show hours to failure. But the value likely accrues to whoever integrates it into a robot, not to a merchant hand vendor, unless one vendor becomes the standard data platform.
2. **Contact data tied to a specific hand.** Not transferable across sensor designs today. It compounds with deployment.
3. **Calibrated, replaceable tactile skin**, possibly. Scarce now; could become a standard part within 10 years.
4. **Franchises outside the robot**: Sony's pixel process and Keyence's sales model stay good, but robot volume barely moves them.

**Commoditizes**
- Cameras, depth, lidar, IMUs, magnetic encoders: built on phone and car volume, many vendors, China capacity.
- Six-axis force: hard to calibrate, not hard enough; many entrants and falling prices.
- Hand hardware at mid-range: prices have already dropped from six figures to thousands.
- Cells and packs: cost a few hundred dollars per robot and draw on a market thousands of times larger.
- MOSFET, GaN, SiC, gate drivers: multiple sources, falling prices; SiC already shows the end state.

**Why.** A component keeps pricing power when it limits what the robot can do, has few qualified makers, and cannot be designed around. Hands meet the first, partly the second, not yet the third. Batteries fail the third (swap, charge, tether). Sensors fail the second.

**Geopolitical exception.** "Commodity" means commodity at China's price. Non-China cells, lidar and sensors may carry a protected premium in the US. That is policy rent, not technical scarcity.

---

## Disagreements between sources

- **Figure runtime:** 5 h at "peak performance" (Figure) against one secondary listing reporting 3 to 4 h rotations on a May 2026 livestream (analyst, seen only in a search summary; exact page not pinned, so do not cite). Certification wording: "in process" on the battery page, "has achieved UN38.3" on the later F.03 page.
- **Tesla runtime:** about 2 h dynamic (TrendForce) against "full shift" style claims elsewhere.
- **Battery demand from humanoids:** a Korean analyst says eventually 20% to 40% of today's EV battery market ([Korea JoongAng](https://www.koreajoongangdaily.com/business/beaten-by-china-in-ev-batteries-korea-finds-an-edge-in-humanoids/11280963), speaker, not opened). At 2.3 kWh each that implies on the order of 100 million packs (derived). TrendForce has 74 GWh of solid state by 2035, about 30 million 2.3 kWh packs (derived).
- **Grid-scale runtime:** one cited review says continuous industrial work may need 10 to 20 kWh (analyst, not traced), far above any current design.
- **Force sensor price:** ¥3,000 to ¥4,000 today ([JD Capital](https://www.jdcapital.com/en/news/1e6b5efc355be2784dc817d08d3ee9a0), 2025-11) against ¥8,000 to ¥15,000 and ¥5,000 to ¥30,000 elsewhere. Bluetech share 80.3% (CCID) against 72.6% (GGII).
- **Sensor and hand share of robot cost:** hands quoted anywhere from 10% to 50%; battery from 0.5% to 7%. A secondhand Morgan Stanley Optimus sheet has hands $9.5k and force sensing $10.1k of about $49.5k ([blog](https://equitybypiyush.substack.com/p/the-money-in-a-humanoid-is-in-its), analyst, not opened). Today's prices for Chinese hands and force sensors look far lower.
- **Dexterity:** Brooks says video cannot teach it and it is more than a decade out; Generalist and Sunday report strong results from wearable data now. They are measuring different things: demo success against years of reliable work.
- **Sony share:** 50% to 56%, one outlier at 64%.

## Could not verify

- Any tactile sensor market share, price or margin. Any GelSight company data.
- Encoder and IMU share specific to robots; AS5047-class encoder pricing.
- Tesla's current pack size, runtime or hand specification from Tesla itself.
- Actual measured full-shift runtime or swap frequency at any customer site.
- Pack mass or Wh/kg for any humanoid. My 180 Wh/kg is an assumption.
- Measured cost of transport for current commercial humanoids.
- GaN price trend at 100 V; low-voltage MOSFET pricing from a research firm.
- Gross margins of Inspire, LinkerBot, Bluetech, Kunwei (private).
- Hesai robotics lidar ASP; Sony 2026 industrial sensor detail.
- Unitree's prospectus itself (margins here are from press coverage).
- Infineon's own release with the $500 figure (page body did not load).
- Hours-to-failure for any commercial hand under matched conditions.

## Questions this raises for the thesis

1. If the hand plus its data is the only scarce thing here, is there any public company that captures it other than the robot integrators (Tesla, Figure private, Unitree)?
2. Does touch data transfer across sensor designs within five years? If yes, the hand lock-in argument collapses.
3. Do factory customers need legs and batteries at all for the first wave, or wheels and a cable? That changes the energy layer more than chemistry does.
4. Is the better energy trade "none", with batteries and power chips treated as AI-era and grid-era positions where robots are a free option?
5. Do US restrictions on Chinese sensors and cells create the only durable margins in this layer, and how long would policy rent last over 10 to 30 years?
6. Are sensor makers moving into actuators (Hesai) the tell that sensing alone is not enough to earn a return?
7. Compute watts compete with runtime. Does low-power inference silicon belong in the energy layer of the essay?

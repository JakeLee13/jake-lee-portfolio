# 07. Integrators and markets: who sells the whole robot, what gets done first, and what it pays

Research file for "Robotics Trades". Compiled 2026-12-30. Covers the top of the stack. Components, compute and profit-pool history are in the other notes and are not repeated here.

**Tier tags.** **primary** = a filing, results release, statistics table, company post or paper that I opened and read this session (some through a page-reading tool that returns extracts, so re-check any quote before printing it). **analyst** = research firm, trade press, aggregator or a search summary of them; I did not read the original. **speaker** = a claim by a named company or person, reported by someone else. **derived** = my arithmetic or inference.

Currency is as reported. Nothing is converted unless it says so.

## Summary (10 lines)

1. The robot businesses that clearly make good money today are narrow and specialized: Intuitive Surgical (84% recurring revenue, 66% gross, 29% operating margin), AutoStore (71% gross) and Fanuc (21% operating, 25% in H1 FY2026).
2. General-purpose arms are a modest business. Yaskawa's robot segment earned 5% in its latest half, ABB Robotics 13% before stranded costs, KUKA about 1.5% EBIT, and Teradyne's cobot and mobile-robot segment lost money in 2023, 2024 and 2025.
3. The factory installed base reached 5 million in 2025 with over 600,000 installed that year. China took 59% and Chinese suppliers held 55% of their home market.
4. Humanoids are not yet a labor market. IFR counts about 7,000 full-size units sold in 2025 and names "lack of economic viable business case" as a challenge. Most Chinese volume goes to research, display and government-linked buyers.
5. On list economics a $200k humanoid running one shift cannot beat a US worker at any speed: it would need more than 100% of human output. At two to three shifts it needs 50-120%.
6. Cheap hardware changes the answer more than better autonomy does. At $40k all-in the break-even output falls to 16-43% of a human (the $40k working robot is my assumption and does not exist on evidence yet).
7. Robotaxis are the largest new deployment: Waymo reports over 925,000 rides in a week and over 7,000 vehicles, while the Alphabet segment that holds it lost $2.05bn in Q3 2026.
8. Defense drones grow fast on thin accounting margins (AeroVironment 27% gross, 1% operating in its latest quarter) and are being walled off from DJI by US rules.
9. Forecasts disagree by orders of magnitude. Goldman moved its own 2035 humanoid unit forecast from about 1.4 million to about 6.5 million in one revision.
10. Long-run reading: control is most likely with whoever owns the deployment (procedure, fleet, warehouse system, ride), not whoever builds the body. The biggest buyers (Amazon, Hyundai, Tesla, Walmart) are pulling robot making inside or contracting it.

---

## 1. What makes money today, and why

### Surgical: the best business in robotics

- Intuitive 2025: revenue $10,064.7m, gross profit $6,642.3m (66.0%), operating income $2,945.5m (29.3%). Instruments and accessories $6,018.9m, systems $2,473.7m, services $1,572.1m. 2026-01-22. [release](https://www.biospace.com/press-releases/intuitive-announces-fourth-quarter-earnings) **primary**
- Recurring revenue (instruments, service, operating leases) was $8,465m, about 84% of revenue. [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm) **analyst** (from search extracts of the 10-K; my fetch did not reach the MD&A). Ratio is **derived**.
- Q3 2026: revenue $3.05bn (+22%), GAAP gross margin 68.4%, 12,094 da Vinci systems installed (+12%), 546 placed, of which 291 on operating leases and 160 of those paid by usage. [Q3 release](https://www.sec.gov/Archives/edgar/data/0001035267/000103526726000067/q326ex-991earningsrelease.htm) **primary**
- About 3.15 million da Vinci procedures in 2025, just over 300 per system per year. [10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm) **analyst** (search extract)
- Why it earns: the surgeon still operates, so the robot does not need autonomy; each procedure consumes instruments with limited uses; surgeons train on the system; a regulator stands between it and copies. **derived**
- The cracks, all in 2026: Intuitive will cut prices so that instrument revenue per procedure falls about 3-5% once fully in place; a Chinese charge-code change cuts instrument prices there from November; management cites tender competition in China; it took a $450m charge to settle US claims over third-party instrument remanufacturing. [Q3 call](https://www.fool.com/earnings/call-transcripts/2026/10/21/intuitive-surgical-isrg-q3-2026-earnings-call-transcript/) 2026-10-21, **speaker**; charge also in the [release](https://www.sec.gov/Archives/edgar/data/0001035267/000103526726000067/q326ex-991earningsrelease.htm) **primary**
- Chinese systems took 63% of endoscopic-robot tenders counted in H1 2026 (17 domestic, 10 da Vinci). [MedChina](https://www.medchina.tech/news-article/china%E2%80%99s-endoscopic-surgical-robot-procurement-in-h1-2026:-domestic-systems-reach-a-63%25-share-as-edge-medical-maintains-its-lead) **analyst**
- Stryker says its Mako orthopedic robot base passed 3,000 systems. [Q4 2025 call](https://www.fool.com/earnings/call-transcripts/2026/01/29/stryker-syk-q4-2025-earnings-call-transcript/) **analyst**

### Industrial arms: durable, cyclical, mid-margin

- Fanuc FY to March 2026: sales ¥857.8bn, operating income ¥183.8bn (21.4%); robots ¥378.6bn (44% of sales, +15%); service ¥141.1bn (16.5%). [results](https://www.fanuc.co.jp/en/ir/announce/pdf/2026/financialresult202603_e.pdf) 2026-04-24, **primary**
- Fanuc H1 FY2026: sales ¥473.7bn (+16%), operating income ¥116.7bn (24.6%); full-year forecast ¥240.7bn (23.7%). [results](https://www.fanuc.co.jp/en/ir/announce/pdf/2026/financialresult202609_e.pdf) and [Q&A](https://www.fanuc.co.jp/en/ir/announce/pdf/2026/qasummary202609_e.pdf) 2026-10-23, **primary**
- Fanuc says demand to machine **parts for humanoid robots in China** has "especially boosted" its factory-automation orders. Today Fanuc earns from humanoids by selling the tools that make them. [Q&A](https://www.fanuc.co.jp/en/ir/announce/pdf/2026/qasummary202609_e.pdf) **primary** (the framing is **derived**)
- Yaskawa robotics, April-September 2026: revenue ¥118.4bn (-0.7%), operating profit ¥6.0bn (5.0%, from 8.8%). Humanoid commercialization is still at data-gathering stage. [H1 deck](https://www.yaskawa-global.com/wp-content/uploads/2026/10/20261009_haifu_en.pdf) 2026-10-09, **primary**
- ABB Robotics 2025 (discontinued operation): revenue $2,331m, gross margin 34.5%, operating income $294m (12.6%). This excludes stranded corporate costs, so it flatters the unit. Sold to SoftBank at about $5.4bn. [ABB Q4 2025](https://library.e.abb.com/public/efa424a5e55545ef99275bfafc6ff638/ABB-Q4-2025-financial-information.pdf) **primary**; margins **derived**
- Teradyne Robotics (Universal Robots cobots, MiR mobile robots): revenue $375.2m (2023), $364.8m (2024), $308.3m (2025); pre-tax loss $54.3m, $77.6m, $99.4m. [10-K](https://investors.teradyne.com/sec-filings/all-sec-filings/content/0001193125-26-127510/0001193125-26-127510.pdf) **primary**
- Teradyne Robotics 2026: nine months revenue $287.0m (+31%), pre-tax loss $3.2m; Q3 profit $0.3m. [10-Q](https://investors.teradyne.com/sec-filings/all-sec-filings/content/0001193125-26-441091/0001193125-26-441091.pdf) **primary**. The recovery leans on one unnamed large customer whose revenue management says tripled. [Q3 call](https://www.fool.com/earnings/call-transcripts/2026/10/28/teradyne-ter-q3-2026-earnings-call-transcript/) **speaker**. It is widely read as Amazon; I did not confirm that.
- KUKA (owned by Midea) 2025: revenue €3,897m, EBIT €58.7m (1.5%). [robot24](https://robot24.com/factory-robots-who-actually-owns-industrial-automation-now) **analyst**
- Why the big four still matter: they own motion control and decades of field data. Why margins are only middling: buyers are businesses with spec sheets, integration sits with third parties, and Chinese makers took over half of the largest market. **derived**
- The installed cell costs a multiple of the arm: claims run from 2-4x to 4-6x. [Industrial Robotics Hub](https://www.industrialroboticshub.com/articles/robot-integration-cost-reality/) **analyst** (its own figures are stated as budgeting assumptions). That multiple is where the money and friction are, and it goes mostly to integrators, not arm makers. **derived**

### Warehouse: the revenue is in systems, the margin depends on the design

- Symbotic FY to 2026-09-26: revenue $2,804.9m (systems $2,618m, operation services $135m, software maintenance $52m); gross margin 22.1%; operating income $100.2m (3.6%). [release](https://www.sec.gov/Archives/edgar/data/0001837240/000183724026000047/q4268-k_ex991.htm) **primary**
- Walmart was about 87% of that revenue and about 47% of a $22.3bn backlog. [10-K summary](https://www.stocktitan.net/sec-filings/SYM/10-k-symbotic-inc-files-annual-report-18c867bb0982.html) **analyst**
- AutoStore Q3 2026: revenue $192.1m (+38%), gross margin 71.3%, adjusted EBITDA margin 42.3%, about 2,000 systems at 1,300+ customers in 68 countries. [release](https://www.autostoresystem.com/investors/press-releases/autostore-q3-2026-financial-result-33b7a) 2026-11-05, **primary**
- The contrast is the lesson. AutoStore sells a standard grid and robots through integrators, who carry installation. Symbotic designs and installs whole sites for a few very large buyers and books the construction. **derived**
- Geek+ H1 2026: revenue RMB1,284m (+25%), gross margin 35.8%, adjusted net loss. **analyst** (search result, not opened)
- Amazon reports over one million robots in fulfillment centers and says it may sell robotics to other industrial and consumer customers. [2025 shareholder letter](https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-2025-letter-to-shareholders) **primary**
- Morgan Stanley estimates $2-4bn a year of savings for Amazon by 2027. [CNBC](https://www.cnbc.com/2025/10/22/amazon-switch-to-robots-will-save-it-up-to-4-billion-a-year-morgan-stanley-says.html) 2025-10-22, **analyst**. Amazon gives no dollar figure.

### Other robots that already earn

- Autonomous mine trucks: Caterpillar reports over 820 in operation (January 2026); Komatsu commissioned its 1,000th since 2008 (April 2026, cumulative, not the live count). [International Mining](https://im-mining.com/2026/09/22/komatsus-ahs-journey-past-present-and-future/) **analyst**. No separate margin is disclosed.
- Milking and barn robots: Lely sales €1,014m in 2025 (2024: €857m), private. [Lely](https://www.lely.com/gb/about-lely/news/lely-closes-fantastic-year-record-sales-astronaut/) **analyst** (search extract). Profit not found.
- The common thread: a structured site, one repeated job, long hours, and a buyer who can measure output. **derived**

### Humanoids: revenue is real, the labor business is not

- Unitree 2025: revenue about RMB1.70bn, gross margin about 60%, net profit RMB278m statutory and RMB591m adjusted. [China Daily via SSE](https://english.sse.com.cn/news/newsrelease/voice/c/c_20260811_10828578.shtml) **analyst**. 73.6% of 2025 humanoid revenue from research and education ([packetnebula](https://packetnebula.com/articles/unitree-ipo-9b-valuation-humanoids-to-labs/), **analyst**, single source).
- UBTech H1 2026: revenue RMB1.27bn (+104%), gross margin 44.7%, loss RMB339m; 921 full-size humanoids for RMB590m, about RMB641k each. [EmbodiedWire](https://embodiedwire.com/ubtech-h1-2026-humanoid-revenue) **analyst**; per-unit **derived**. One analysis says about six in ten of 2025 humanoid orders came from local-government buyers ([Substack](https://abundanceeconomicsresearch.substack.com/p/ubtech-robotics-corp-ltd-hkex-9880), **analyst**).
- Agility: 2025 sales about $1.8m, net loss $138m, going-concern language, over $300m of contingent multi-year orders from one customer for 1,000 Digit v5 units. S-4 figures as reported by [Industrial Robotics Hub](https://www.industrialroboticshub.com/news/agility-robotics-s4-going-concern-1400x-valuation/) **analyst**. I could not open the S-4.
- Figure at BMW Spartanburg: over 1,250 operating hours and 90,000 parts loaded; target of zero interventions per shift and 84-second cycle; no uptime or intervention figure published; forearm the top failure point. [Figure](https://www.figure.ai/news/production-at-bmw) **primary** (company account)
- IDC: 69% of H1 2026 shipments went to research, exhibitions and similar uses (see 02 section 5). **analyst**, second-hand
- IFR: nearly 7,000 full-size (over 140 cm) humanoids sold in 2025; 174 makers, more than half in China; still "on the verge of making the leap from laboratories to pilots, let alone real deployments"; challenges are safety and reliability, training data and "lack of economic viable business case". [IFR press deck](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) 2026-09-24, **primary**
- Tesla has shipped no Optimus externally; see 02 section 5.

---

## 2. Integrators by segment and region

| Segment | US | China | Japan | Europe | Korea |
|---|---|---|---|---|---|
| Humanoids | Tesla, Figure, Agility, Apptronik, 1X | AgiBot, Unitree, UBTech, Galbot, Booster | Yaskawa (developing) | Neura, Humanoid | Hyundai (owns Boston Dynamics, US) |
| Industrial arms | few | Estun, Inovance, others | Fanuc, Yaskawa, Kawasaki, ABB (now SoftBank-bound) | KUKA (Chinese-owned), Stäubli | HD Hyundai Robotics |
| Cobots | Teradyne (UR is Danish) | several | Fanuc | Universal Robots | Doosan, Rainbow |
| Warehouse | Amazon, Symbotic | Geek+, Hai | Daifuku | AutoStore, Ocado | |
| Robotaxi | Waymo, Tesla, Zoox | Baidu, Pony, WeRide | | | |
| Drones / defense | AeroVironment, Anduril, Skydio, Kratos | DJI | | Helsing; Ukraine's makers | |
| Surgical | Intuitive, Stryker, Medtronic | Edge Medical, MicroPort MedBot | | CMR | |

The table is a map (**derived**), not a share ranking.

- Hyundai plans capacity of 30,000 Atlas a year by 2028 and more than 25,000 units in its own plants. [Axios](https://www.axios.com/2026/01/05/hyundai-humanoid-robots-boston-dynamics) **speaker**
- Doosan Robotics 2025: revenue KRW33.0bn (-30%), operating loss KRW59.5bn. [linevestnews](https://linevestnews.com/article/2026-04-28-doosan-robotics-fy2025-financials-revenue-296-operating-loss-widens-594b) **analyst**

### Robotaxi

- Waymo, late December 2026: over 925,000 rides in the past week, over 7,000 vehicles, over 420 million driverless miles, more than 7 million a week, 15 cities. It reports 84% fewer injury crashes than human drivers through September. [Waymo](https://waymo.com/blog/2026/12/2026-year-in-review/) **primary** (company safety claim)
- That is at most about 132 rides per vehicle per week, about 19 a day. The in-service fleet is not disclosed. **derived**
- In California filings the share of miles with no passenger was 49.2% in September 2026 (41.6% in March). [GoodCarBadCar](https://www.goodcarbadcar.net/waymo-925000-weekly-rides-7000-vehicles-december-2026/) summarizing CPUC data, **analyst**
- Alphabet "Other Bets" Q3 2026: revenue $372m, operating loss $2.05bn. Waymo raised $16bn in February 2026 at a reported $126bn valuation and added a $5bn term loan in October. [Fortune](https://fortune.com/2026/10/30/waymo-126-billion-alphabet-372-million-2-05-billion-google/) **analyst**; revenue line also in the [10-Q](https://www.sec.gov/Archives/edgar/data/0001652044/000165204426000084/goog-20260930.htm) **primary**
- Pony.ai H1 2026: revenue $70.5m, gross margin 16.9%, operating loss $124.1m; robotaxi revenue $20.6m from a fleet of 1,975. It claims city-level unit-economics breakeven in Guangzhou and Shenzhen. [interim report](https://www.sec.gov/Archives/edgar/data/1969302/000110465926109772/tm2625374d1_ex99-1.pdf) **primary** (breakeven is the company's own definition)
- Tesla reports nearly 2 million cumulative unsupervised miles; an outside estimate put the unsupervised fleet near 21 cars in July. **analyst** (search results)
- Read: the ride is the product and the operator keeps the customer, but no operator has shown company-level profit. **derived**

### Drones and defense

- AeroVironment FY to April 2026: revenue $1,976.8m (+141%, mostly acquisition; organic +26%), gross profit $500.6m (25%). **analyst** (search extract of the [release](https://investor.avinc.com/news-releases/news-release-details/aerovironment-announces-fiscal-2026-fourth-quarter-and-fiscal))
- Quarter to 2026-10-31: revenue $549.5m (+16%), gross margin 27%, operating income $7.1m, funded backlog $2.0bn (+80%). [8-K](https://www.sec.gov/Archives/edgar/data/0001368622/000110465926135575/avav-ex99d1.htm) **primary**. A $1.5bn program (SCAR) fell out of unfunded backlog earlier in 2026 (**analyst**).
- Anduril says 2025 revenue was about $2.2bn; reporting puts 2026 at about $4.3bn with about a $1.2bn operating loss; valued at $61bn in May 2026. [TechCrunch](https://techcrunch.com/2026/05/13/anduril-raises-5b-doubles-valuation-to-61b/) **speaker/analyst**, private, unaudited
- DJI: estimated 2025 revenue about RMB80bn and net profit over RMB20bn; 70-80% of civilian drones. **analyst**, private, estimates only. [BigGo](https://finance.biggo.com/news/8480bc831ae18e60)
- The FCC added DJI and foreign-made drones to its Covered List on 2025-12-22, blocking new models. **analyst** (vendor sites; verify on fcc.gov)
- Ukraine: the defense ministry put 2025 output near 4 million drones with a 2026 target above 7 million. [Kyiv Post](https://www.kyivpost.com/post/93300) **speaker**. Attritable drones are ammunition: volume is enormous and the price pressure is too. **derived**

---

## 3. Which jobs first, and why

The order robots have actually arrived in (**derived** from the data below):

1. **Fixed, repeated, heavy or precise factory work** (welding, painting, handling, electronics). The environment is built around the robot. 5 million units.
2. **Moving goods on flat floors.** Transport and logistics is about 47% of professional service robots sold (about 117,500 of nearly 250,000 units in 2025). [IFR deck](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) **primary** for the total; the split is **analyst**.
3. **Cleaning and inspection.** 2025 unit growth: inspection and maintenance +83%, cleaning +40%, transport +21%. [IFR](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) **primary** (a sample of 238 of 1,001 makers, not scaled up)
4. **Human-in-the-loop high-value work** (surgery). Medical robots 15,300 units, +19%. same deck **primary**
5. **Driving in mapped cities**, now scaling.
6. **Unstructured manipulation** (homes, construction, care). Not yet.

What sorts a job: how controlled the site is; the cost of one failure; hours per day the job exists; wage and vacancy rate; whether a wheeled or bolted-down machine already does it. A humanoid competes only where the job is too varied for fixed automation, too tied to human-shaped spaces for a wheeled robot, and still forgiving of failure. That is a narrow set today. **derived**

---

## 4. Robot against worker: a cost model

### Inputs

| Input | Value | Status |
|---|---|---|
| US manufacturing production, transport and material-moving total compensation | $38.66/hour | [BLS ECEC Table 4](https://www.bls.gov/news.release/ecec.t04.htm), Sept 2026, **primary** |
| US hand laborer median wage | $18.38/hour | [BLS OOH](https://www.bls.gov/ooh/transportation-and-material-moving/hand-laborers-and-material-movers.htm), May 2025, **primary** |
| Benefits load on that wage | x1.43 ($47.39 / $33.17, private industry) | [BLS ECEC](https://www.bls.gov/news.release/ecec.nr0.htm) **primary**; applying it to this job is **derived** |
| Loaded hand laborer | $26.3/hour | **derived** |
| Humanoid bought: price + deployment | $200,000 + $20,000 | Agility S-4 as [reported](https://www.industrialroboticshub.com/news/agility-robotics-s4-going-concern-1400x-valuation/), **analyst** |
| Its maintenance | $36,000/year | same, **analyst** |
| Humanoid rented | $8,500/month + $25,000 deployment | same, **analyst** |
| Industrial arm cell | $200,000 all-in | **assumption** ($50k arm x4) |
| Arm cell upkeep | 8% of price a year | **assumption** (a year-1 support contract of 5-10% is quoted [here](https://www.industrialroboticshub.com/articles/robot-integration-cost-reality/)) |
| Cheap working humanoid | $40,000 all-in, $4,000/year | **assumption**; list prices of $5-30k exist (02 section 5) but not for proven industrial work |
| Life, discount rate | 5 years, 10% | life per Agility example; rate **assumption** |
| Supervision | 1 person per 10 robots at $38.66 | **assumption** |
| Power | 0.5 kW at $0.10/kWh | **assumption** |
| Scheduled hours | 2,000 / 4,000 / 6,000 a year (1, 2, 3 shifts) | **assumption** |

Cost per human-equivalent hour = (annual cost / scheduled hours + power + supervision) / (uptime x speed relative to a human). All outputs below are **derived**.

### Output: dollars per human-equivalent hour

Three performance cases: **weak** (70% uptime, 30% speed), **middle** (85%, 50%), **strong** (95%, 100%).

| Robot | Annual cost | 1 shift: weak / middle / strong | 2 shifts | 3 shifts |
|---|---|---|---|---|
| Humanoid bought, $220k | $94k | 243 / 120 / 54 | 131 / 65 / 29 | 93 / 46 / 21 |
| Humanoid rented | $109k | 277 / 137 / 61 | 148 / 73 / 33 | 105 / 52 / 23 |
| Cheap humanoid, $40k | $15k | 53 / 26 / 12 | 36 / 18 / 8 | 30 / 15 / 7 |
| Industrial arm cell, $200k | $69k | 182 / 90 / 40 | 101 / 50 / 22 | 73 / 36 / 16 |

Compare with $26 to $39 for a US worker.

### Break-even output (uptime x speed, as a share of one human)

| Robot | 1 shift, $26 / $39 worker | 2 shifts | 3 shifts |
|---|---|---|---|
| Humanoid bought | 194% / 132% | 104% / 71% | 74% / 51% |
| Humanoid rented | 221% / 151% | 118% / 80% | 84% / 57% |
| Cheap humanoid | 43% / 29% | 29% / 20% | 24% / 16% |
| Industrial arm cell | 146% / 99% | 80% / 55% | 58% / 40% |

An arm cell usually runs well above one human's speed, which is why it pays on one shift in practice despite the 99-146% line. The model sets the bar; it does not say the arm misses it. **derived**

What the model says:
- Hours and price dominate. Going from one shift to three cuts cost per hour by more than half.
- At today's list economics a humanoid needs round-the-clock work and near-human output. A trade-press claim that pilots run at 20-50% of human speed or success ([search summary](https://www.smashingrobotics.com/are-humanoid-robots-actually-used-in-factories/), **analyst**, unverified) would fail that bar.
- Agility's own example (about $535k over five years per rented unit, payback under a year for the customer) needs far more hours or far dearer labor than these cases. I could not reproduce it from what I read. **derived**
- In lower-wage countries the bar is higher still. I did not source a China wage for this file.

### Reliability thresholds

- At 99% success per step, a 20-step job finishes cleanly about 82% of the time (05, **derived**). Industrial buyers may need 99%+ per step ([REPEAT](https://arxiv.org/html/2612.30665v1), see 05).
- A line that stops costs far more than one robot, so the threshold depends on whether a buffer or a person covers the failure. Tote moving with a buffer tolerates failure; line-side loading with a takt time does not. **derived**
- No humanoid maker I found publishes mean time between failures or intervention rate. **analyst**
- Trade-press pilot uptime figures range from 70% to 95% with no method given. Do not use them as evidence. **analyst**

---

## 5. Labor and demographics

Population aged 15-64, millions, UN WPP 2024 medium variant as served by [Our World in Data](https://ourworldindata.org/grapher/population-young-working-elderly-with-projections) (CSV opened 2026-12-30). Changes are **derived**.

| | 2025 | 2035 | 2050 | 2025-2050 |
|---|---|---|---|---|
| China | 987 | 930 | 745 | -24% |
| Japan | 72.3 | 66.3 | 53.9 | -25% |
| South Korea | 35.9 | 31.6 | 23.7 | -34% |
| Germany | 52.5 | 47.5 | 44.3 | -16% |
| Europe (UN) | 476 | 455 | 406 | -15% |
| United States | 224 | 227 | 232 | +4% |
| India | 1,002 | 1,092 | 1,134 | +13% |
| World | 5,366 | 5,791 | 6,117 | +14% |

- The shortage case is strongest in China, Japan, Korea and Germany, not the US or the world as a whole. **derived**
- US hand laborers and material movers: about 6.9 million jobs, about 904,000 openings a year, mostly replacement; employment still projected to grow 4% over 2025-35. BLS does not expect this work to vanish within the decade. [BLS OOH](https://www.bls.gov/ooh/transportation-and-material-moving/hand-laborers-and-material-movers.htm) **primary**
- US private industry compensation averaged $47.39 an hour in September 2026. [BLS](https://www.bls.gov/news.release/ecec.nr0.htm) **primary**
- Japan shows the limit of the demographic argument: it is shrinking and its 2025 robot installations were the lowest in a decade. [IFR deck](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) **primary** (the inference is **derived**)

---

## 6. Installed base, shipments and adoption history

### Factory robots

- 2025: operational stock 5 million (+9%), installations over 600,000 (+11%). [IFR](https://ifr.org/ifr-press-releases/five-million-robots-now-operate-in-factories-globally) 2026-09-24, **primary**
- China 59% of installations; Chinese suppliers 55% of the home market. Collaborative robots 11% of installations. Japan installations at a decade low. [IFR deck](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) **primary**
- China about 354,000 installed (+20%); US nearly 38,500 (+12%). IFR forecasts about 806,000 installations in 2029. [Automation Mag](https://www.automationmag.com/ifr-releases-world-robotics-2026-report/) **analyst**
- 2024: 542,076 installed; stock 4.66 million, of which China 2.03 million (43%) and Japan 450,000. 2022 record 552,946, then flat for 2023 and 2024. [IFR executive summary](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2025_Industrial_Robots.pdf) **primary**
- IFR puts annual global robot-system turnover, including software and peripherals, at $50bn. [IFR deck](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf) **primary**. Less than five times Intuitive's revenue. **derived**

### How fast robots actually spread

- First Unimate in a GM plant in 1961; Kawasaki licensed the design for Japan in 1969; Japan's mass adoption began around 1980. [Kawasaki](https://kawasakirobotics.com/asia-oceania/blog/1807-01/) **analyst** (search extract)
- The stock took about 60 years to reach a few million. **derived**
- Robot prices in six rich economies roughly halved between 1990 and 2005, and fell to about one fifth on a quality-adjusted basis. Robots added about 0.36 points a year to labor productivity growth 1993-2007 without a significant fall in total employment, though the low-skilled share fell. [Graetz and Michaels](https://personal.lse.ac.uk/michaels/graetz_michaels_robots.pdf) **primary**
- The 1980s bust: early forecasts of 30% annual growth ran into under 20% by 1983; GM cancelled orders; US robot sales fell in 1986 and a shakeout followed. [CS Monitor 1984](https://www.csmonitor.com/1984/0531/053120.html), [UPI 1987](https://www.upi.com/Archives/1987/02/22/Falling-costs-insufficentNEWLNGeneral-Motors-cutbacks-manufacturers-seek-to-diversify/2058540968400/) **analyst** (search extracts)
- Lesson: adoption followed falling price and engineered workplaces over decades, with at least one hype-and-bust on the way. Value went to the users and to a few suppliers. **derived**

### Forecasts

| Source | Claim | Tier |
|---|---|---|
| IFR | 806,000 industrial installations in 2029 | analyst |
| Goldman Sachs, earlier | humanoids: 256,000 shipped 2030; ~1.4m 2035; $38bn | analyst |
| Goldman Sachs, Sept 2026 | 75,000 in 2026; 890,000 in 2030; ~6.5m in 2035; ~$138bn ([Yahoo](https://finance.yahoo.com/technology/ai/articles/goldman-sachs-just-supercharged-humanoid-135551371.html), 2026-09-14) | analyst |
| Morgan Stanley | over 1bn humanoids in use and about $5T by 2050; slow until 2035 | analyst |
| Citi | about $7T, about 650m units, 2050 | analyst, second-hand |
| UBS | about $1.4T, 2050 | analyst, second-hand |
| Rodney Brooks | deployable dexterity stays far below human hands past 2036; most early humanoid makers vanish ([scorecard](https://rodneybrooks.com/predictions-scorecard-2026-january-01/), 2026-01-01) | speaker |

The $1.4T to $7T spread is 5x on the same year. The figures may not measure the same thing (hardware sales against wages addressed). **derived**

---

## 7. Company table

"n/f" = not found. Margins are the latest I have; see sections above for dates and tiers. Moat and risk are my judgment (**derived**). Revenue rows marked (e) are estimates or second-hand.

| Name | Ticker / status | Segment | Revenue | Margin | Installed base | Moat | Key risk |
|---|---|---|---|---|---|---|---|
| Intuitive Surgical | ISRG | Surgical | $10.06bn 2025 | 66% gross, 29% op | 12,094 da Vinci (Q3 2026) | consumables, training, clinical record | China, price cuts, remanufactured instruments, rivals |
| Stryker (Mako) | SYK | Orthopedic | Mako not split out | n/f | 3,000+ (e) | tied to its implants | implant rivals with robots |
| Fanuc | 6954 | Arms, CNC | ¥857.8bn FY25 | 21.4% op; 24.6% H1 FY26 | n/f | controls, own servos, service | Chinese makers, capex cycle |
| Yaskawa | 6506 | Arms, servos | robotics ¥118.4bn (half) | 5.0% op | n/f | motion control | same; Europe restructuring |
| ABB Robotics | going to SoftBank (9984) | Arms | $2.33bn 2025 | 34.5% gross, 12.6% op | n/f | breadth, service | ownership change |
| KUKA | Midea (000333) | Arms, systems | €3.9bn 2025 (e) | 1.5% EBIT (e) | n/f | auto-plant integration | margin, price competition |
| Teradyne Robotics | TER | Cobots, AMRs | $308m 2025 | -32% pre-tax 2025; ~0 in 2026 | n/f | UR ecosystem | one large customer, Chinese cobots |
| Doosan Robotics | 454910 KS | Cobots | KRW33bn 2025 (e) | op loss > revenue (e) | n/f | thin | scale |
| Symbotic | SYM | Warehouse systems | $2.80bn FY26 | 22% gross, 3.6% op | n/f | installed sites, backlog | Walmart 87% |
| AutoStore | AUTO (Oslo) | Warehouse grid | ~$750m 2026 guide | 71% gross, 42% adj. EBITDA | ~2,000 systems | standard product, patents, partners | clones, project cycle |
| Geek+ | HK-listed | Mobile robots | RMB1.28bn H1 26 (e) | 36% gross (e) | n/f | cost, scale | price war |
| Amazon | AMZN | Captive warehouse | internal | n/a | 1m+ robots | own demand and data | may stay internal |
| Waymo | in GOOGL | Robotaxi | Other Bets $372m Q3 (includes others) | segment loss $2.05bn Q3 | 7,000+ vehicles | safety record, miles, capital | cost per ride, rivals, regulation |
| Tesla | TSLA | Robotaxi, humanoid | robot revenue n/f | n/f | few unsupervised cars (e) | manufacturing, fleet data | execution and timing |
| Pony.ai | PONY | Robotaxi, trucks | $70.5m H1 26 | 17% gross, loss | 1,975 robotaxis | China permits | cash burn, policy |
| AeroVironment | AVAV | Defense drones | $1.98bn FY26 | 27% gross, 1% op (Oct qtr) | n/f | qualified programs | program loss, new entrants |
| Anduril | private | Defense autonomy | $2.2bn 2025 (e) | operating loss (e) | n/f | software, Pentagon ties | valuation, procurement |
| DJI | private | Drones | ~RMB80bn (e) | >RMB20bn net (e) | n/f | integration, cost | US exclusion |
| Unitree | 688836 SS | Humanoid, quadruped | RMB1.7bn 2025 (e) | ~60% gross (e) | 5,500 humanoids shipped 2025 (e) | cost, in-house parts | buyers are labs; 170+ rivals |
| UBTech | 9880 HK | Humanoid | RMB1.27bn H1 26 (e) | 45% gross, loss (e) | 921 sold H1 26 (e) | factory projects | government-linked demand |
| AgiBot | private | Humanoid | n/f | n/f | largest shipper 2026 (02) | volume | same |
| Figure | private | Humanoid | n/f | n/f | 350+ delivered by April 2026 (02) | capital, own model | unaudited, unproven economics |
| Agility | SPAC (AGLT) | Humanoid | $1.8m 2025 (e) | loss $138m (e) | 65,000+ hours (e) | safety work, early sites | going concern |
| Hyundai / Boston Dynamics | 005380 KS | Humanoid | n/f | n/f | n/f | captive demand, parts group | labor relations, timing |

---

## Disagreements between sources

- **Humanoids shipped in 2025.** IFR about 7,000 full-size over 140 cm; IDC about 18,000 (02). Definitions differ (height, wheels, what counts as sold).
- **Robot density.** China appears as 470, 193 and 166 per 10,000 manufacturing workers in different releases and write-ups; one says IFR revised its method in April 2026. Korea appears as 1,012, 1,066 and 1,220. Do not print a density figure without the IFR original.
- **Chinese suppliers' home share.** 55% in 2025 (IFR deck); 57% in 2024; other counts 51-57% (02).
- **Goldman humanoids.** $38bn and ~$138bn are both "Goldman's 2035 number"; many articles still cite the old one.
- **2050 humanoid market.** $1.4T to $9T.
- **Integration multiple.** 2-4x, 2-5x, 4-6x the arm price.
- **Unitree net profit.** RMB278m, RMB288m, RMB600m depending on adjustments.
- **Waymo vehicle cost.** Estimates from about $40,000 (hardware) to $150,000-180,000 (Jaguar configuration); cost per mile $0.85 to about $2. None is a company P&L.
- **Surgical China share.** Different tender samples give da Vinci anything from under 40% to about 48%.
- **Teradyne.** The company says robotics "achieved profitability" in Q3 2026; the segment table shows $0.3m pre-tax on $95.8m and a nine-month loss.

## Could not verify

- Agility S-4 itself (too large to fetch); its unit economics are second-hand.
- Intuitive 10-K MD&A; recurring-revenue split and year-end 2025 installed base (11,106) come from search extracts.
- Unitree prospectus and any post-listing quarterly report.
- UBTech filings; government share of its orders.
- Amazon as Teradyne's large customer.
- Any audited DJI, Anduril, Figure or AgiBot financials.
- IFR World Robotics 2026 full report: country totals, density, 2029 forecast.
- Pre-2014 IFR installation series.
- China manufacturing wage (needed to run the cost model for China).
- Typical payback periods for robot cells from a survey rather than a vendor.
- Rainbow Robotics and Samsung ownership; Kawasaki and Estun full-year robot margins; Medtronic Hugo status.
- Fcc.gov text of the drone listing.

## Questions this raises for the thesis

1. If the good margins sit with whoever owns the deployment and the consumable or fee, is there a humanoid equivalent of the da Vinci instrument? A model subscription is the obvious candidate. Who bills it, the robot maker or the model owner (see 05)?
2. Intuitive is cutting price in China and on routine procedures. Is surgical robotics entering the same curve as harmonic reducers, a decade later?
3. The largest buyers build or control their supplier (Amazon, Hyundai, Tesla, Walmart with Symbotic). Does that leave the independent integrator only the mid-size customer, where integration cost kills the case?
4. Should the essay bet on the integrator layer at all, or on who gets paid in every outcome: machine tools for robot parts (Fanuc's own comment), motion control, and the few standard-product system makers?
5. Cheap hardware moves break-even more than skill does. That favors China on cost. Which Western markets stay closed to it by rule, and for how long?
6. The demographic case is strongest where the capital market is hardest for a US holder (China, Korea) or where adoption is currently weak (Japan, Germany). How does that map to what can be owned?
7. Robotaxi is the one new category at scale. Is it part of "robotics" for this essay, or a transport-network business with different economics?
8. What would prove the thesis early? Candidates: a humanoid maker publishing intervention rate and hours; a repeat order from a buyer that is not an investor or a government; rental revenue per unit disclosed in a filing.

# Robotics Trades, Layer 1: Atoms and Materials

**Created:** 2026-12-30
**Scope:** Rare earths and magnets (mine to sintered NdFeB), plus copper, aluminum, lithium, cobalt, gallium/germanium where robots change the picture. Builds on and corrects `sources/compute-trades/mp-materials-magnet-stack.md` (2026-09-13), `sources/compute-trades/rare-earth-history-timeline.md` and `perspectives/compute-trades/humanoid-materials-thesis.md`.
**Method:** Live web search and page reads on 2026-12-30. Every claim carries a tier tag and a source. Where I only saw a secondary report of a primary document, the tag says so.

**Tier tags:** `[primary]` company filing, earnings release, government or agency publication, peer-reviewed paper. `[analyst]` a research firm, price reporting agency or trade publication reporting from its own tracking. `[speaker]` a named person on record, no independent check. `[derived]` my own arithmetic or inference from the other tiers.

---

## Ten-line summary

1. Magnets are the only material where humanoids at scale collide with world supply. At 3 to 5 kg of NdFeB each, 100 million robots a year need 300,000 to 500,000 t, which is one to two times all the sintered NdFeB made today. The same 100 million robots take about 2 to 4% of world copper and aluminum. [derived]
2. China's control rises as you move downstream: about 69% of mine output (270,000 of 390,000 t REO in 2025, USGS), over 90% of refining and about 94% of sintered magnets (IEA, 2024 data). The mine is the least concentrated step. [primary]
3. The non-China magnet industry that actually runs today has about 13,000 to 15,000 t/yr of nameplate capacity, against Chinese output of about 330,000 t in 2025 and 367,000 t in 2026 (SMM). That is 4% of the world, and effective output is lower than nameplate. [analyst]
4. Light rare earths are no longer scarce in price terms. Ex-China NdPr traded around $95 to $100/kg in H2 2026, below the $110 floors that the US and Japanese governments wrote into the MP and Lynas contracts. MP realized about $100/kg in Q3 2026 and its stock fell to about $38 in November. [primary/analyst]
5. The scarcity is in heavy rare earths. Dysprosium oxide in Rotterdam was quoted at 4.9 times the Chinese price in August 2026 and 12.8 times in late December (two agencies, different bases). China's April 2025 licensing regime on Dy and Tb was never suspended. [analyst]
6. The October 2025 escalation (the 0.1% extraterritorial rule) is suspended only to 10 January 2027, eleven days from this note. It has been extended in two-month steps, which keeps the threat live. [analyst, secondary report of MOFCOM notice]
7. Rare earths are about 40% of a magnet's cost but under 1% of a car's value; tripling rare earth prices adds about 0.1% to a car (IEA 2026). Buyers cannot be rationed by price. What matters is access, so value goes to whoever holds licences, qualified capacity and government-backed contracts, not to the ore. [primary]
8. The choke point has moved one more step, into equipment and process know-how. Lynas's heavy rare earth plant budget rose 63% (A$180m to A$294m) because it bought equipment outside China, and the IEA says grain boundary diffusion equipment has one supplier outside China at more than ten times the cost. [primary]
9. History says commodity choke points pay their holders for about two to three years, then substitution and new supply take the rent away: the 2010 rare earth crisis was resolved in two years, Molycorp went bankrupt in 2015, polysilicon fell from over $400/kg to $35/kg in three years. The durable winners were low-cost integrated processors and the governments behind them. [primary/analyst]
10. Substitution is real for cars (Tesla says the Cybercab drive motor uses no rare earths, September 2026) and unproven for robot joints. No humanoid maker has published a magnet bill of materials or a rare-earth-free actuator. [analyst/speaker]

---

## 1. Who controls each step of the magnet chain

### 1.1 Mining

- World mine production was 390,000 t REO in 2025, up from 380,000 t in 2024. China 270,000 t in both years (69%), United States 51,000 t (13%), Australia 29,000 t, Burma 22,000 t (down from 27,000), Thailand 4,800 t, India 2,900 t, Madagascar 2,700 t, Russia 2,600 t, Brazil 2,000 t (up from 560). Reserves: China 44 Mt, Brazil 11 Mt, Australia 6.3 Mt, Russia 3.8 Mt, Vietnam 3.5 Mt, US 1.9 Mt. `[primary]` USGS Mineral Commodity Summaries 2026, Rare Earths chapter, https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-rare-earths.pdf (published early 2026; read from a mirror copy 2026-12-30).
- China's flat 270,000 t matches a reported 2025 mining quota of 270,000 t REO and a smelting and separation quota of 255,000 t. `[analyst]` secondary, not checked against the MIIT notice: https://faxiangongchang.com/en/reports/china-critical-minerals-nonferrous-2026-review (2026). China stopped publishing quotas publicly in the usual way in 2024-2025, so treat quota figures as soft.
- US output is one mine. Mountain Pass produced 12,887 t REO in concentrate in Q3 2026, down 3% year on year. `[primary]` MP Materials Q3 2026 earnings release, 5 Nov 2026, https://www.sec.gov/Archives/edgar/data/0001801368/000180136826000056/mpmcq32026er.htm
- Heavy rare earth ore is a separate and narrower problem. Myanmar supplied at least 60% of China's rare earth imports from 2017 to 2024, and over 60% of China's heavy rare earth imports by value in recent years. China's imports of heavy rare earth oxides from Myanmar rose from 19,500 t in 2021 to 41,700 t in 2023. Nearly 80% of more than 600 mines identified by satellite are in Kachin State, a war zone. In February 2025 Chinese imports from Myanmar fell 89% year on year to 311 t after the Kachin Independence Army took the mining area. `[analyst]` https://asialink.unimelb.edu.au/diplomacy/insights/myanmar-underbelly-rare-earth-china-dominance and https://stimson.org/2026/rare-earth-mining-in-myanmar-expands-to-tnla-held-territory/ (2025-2026). So China's own heavy rare earth supply depends on an unstable neighbour. This is a second-order choke point the seed notes did not cover.

### 1.2 Separation and refining

- China held about 91% of separation and refining and about 94% of sintered permanent magnet production in 2024. `[primary]` IEA, as cited in the seed note and re-confirmed in trade coverage, e.g. https://www.metaltechnews.com/story/2026/08/05/tech-metals/mp-swarms-drone-sector-around-us-magnets/2869.html (5 Aug 2026).
- In 2025 rare earths were the only major mineral where refining concentration fell, "helped by new US projects and output growth in Malaysia". For other minerals the top refiner's average share rose from 70% (2023) to 72% (2025). `[primary]` IEA Global Critical Minerals Outlook 2026, executive summary, https://www.iea.org/reports/global-critical-minerals-outlook-2026/executive-summary (2026).
- US production of rare earth compounds and metals went from 95 t (2022) to 800 t (2023), 4,300 t (2024) and 8,900 t (2025). US net import reliance for compounds and metals was 67% in 2025 (53% in 2024, over 95% in 2021-22). Import sources 2021-24: China 71%, Malaysia 13%, Japan 5%, Estonia 5%. `[primary]` USGS MCS 2026 (as above).
- MP Materials: NdPr oxide production 1,018 t in Q3 2026 (up 41%), 2,775 t for the first nine months (up 48%). Annualized run rate is roughly 4,000 t. `[primary]` MP Q3 2026 release (as above).
- Lynas: 7,260 t NdPr in FY26 (year to June 2026), total REO 13,089 t. First samarium oxide in March 2026, adding to Dy and Tb oxides first produced in FY25. `[primary]` Lynas FY26 results announcement, 26 Aug 2026, https://announcements.asx.com.au/asxpdf/20260826/pdf/0737th2rrv5sfn.pdf
- Lynas heavy rare earth output is tiny and unsteady: Dy plus Tb of 26 t, 8 t and 19 t in the last three quarters of FY26. `[analyst]` https://rareearthexchanges.com/news/lynas-fy26-profit-hre-capex-escalation/ (Aug 2026).
- MP started its first heavy rare earth separation circuits (Dy and Tb) in Q3 2026, with on-spec product expected "in short order" and commercial-scale output in Q4 2026. Samarium and gadolinium projects target first production in H1 2028. Design nameplate for the Dy/Tb circuit was 200 t/yr. `[speaker]` Michael Rosenthal (COO), Q3 2026 call, 5 Nov 2026, https://www.fool.com/earnings/call-transcripts/2026/11/06/mp-materials-mp-q3-2026-earnings-call-transcript/ ; nameplate from MP Q3 2025 release `[primary]`.
- Iluka's Eneabba refinery (Australia): capital estimate A$1.7 to 1.8 billion, A$1.237 billion spent and construction 65% complete at 30 Sept 2026, first production 2027. Funded by an A$1.65 billion government loan. First offtake is 1,200 t of magnet rare earth oxides over four years from 2028. `[primary]` Iluka half-year results presentation, 19 Aug 2026, https://www.iluka.com/media/1b5ptzh4/2026-half-year-results-presentation.pdf ; `[analyst]` https://orecast.news/articles/iluka-resources-reaches-65pct-construction-eneabba-refinery/ (Nov 2026).
- IEA projection: by 2035, refining capacity in diversified regions equals about two-thirds of expected mined supply there, but planned magnet production only about one-third. Diversifying magnet supply needs about $60 billion over a decade. `[primary]` IEA GCMO 2026 (as above). The gap is now at the magnet step, not the separation step.

### 1.3 Metal, alloy and sintered magnet

- Chinese output of sintered NdFeB blanks: about 330,000 t in 2025 (SMM, December 2025 blank output about 28,700 t, operating rate 67.3%) and about 367,000 t in 2026, up 6%, at 71.5% utilization. `[analyst]` SMM, https://news.metal.com/newscontent/WX2Q4W6LLZGP3VIV27OKYS3FTC7APP475INETNA-from-cyclical-fluctuation-to-plateau-operation-a-review-of-the-ndfeb-market-in-2026-smm-analysis (Dec 2026). These are blanks; finished magnets are less after machining losses. The two SMM figures do not reconcile (see Disagreements).
- Utilization near 70% means China has roughly 150,000 t/yr of idle blank capacity. `[derived]` from the SMM figures above. This is larger than every announced Western plant combined, and it is the main reason magnet margins are thin.
- China's magnet exports: January to November 2026 totalled 59,800 t, up 16.3% year on year; November 6,081 t; September 6,165 t was the year's high. `[analyst]` SMM reporting Chinese customs data, https://news.metal.com/newscontent/BDD2PYKC6LTNTDAQE2K2Q6IRNK54YK3M5GMTHUA-chinas-rare-earth-magnet-exports-up-68-mom-slight-yoy-dip-in-november-2026 (Dec 2026). Exports are roughly one-sixth of Chinese output. Most magnets leave China inside motors, cars and appliances.
- Non-China sintered NdFeB capacity operating or delivered: about 13,000 to 15,000 t/yr nameplate, "effective output expected to be lower". Under construction: about 20,000 to 25,000 t/yr. Recycling adds 2,000 to 3,000 t/yr long term. `[analyst]` SMM capacity map, 29 Sept 2026, https://news.metal.com/newscontent/104137370-smm-analysis-non-china-sintered-ndfeb-capacity-map-tiered-realization-of-western-magnetic-material-supply-from-estonias-start-of-production
- MP Independence (Fort Worth): magnet manufacturing began December 2025; GM qualification completed; saleable deliveries and revenue begin Q4 2026. Magnetics segment revenue was $18.6m in Q3 2026, down 15% year on year, with $5.3m adjusted EBITDA and $14.2m of start-up costs. No magnet tonnage disclosed. `[primary]` MP Q3 2026 release. CFO Ryan Corbett: magnet volumes will "build gradually, starting quite modestly"; Apple contributes from H2 2027; full Magnetics earnings power shows in 2028. `[speaker]` Q3 2026 call.
- MP 10X (Northlake, Texas): ground broken Q1 2026, commissioning late 2028, "100% contracted" per CEO Jim Litinsky. 2026 capex guidance $500m to $600m; $420.3m spent in nine months. `[primary/speaker]` MP Q3 2026 release and call.
- eVAC (Sumter, South Carolina; VAC subsidiary): first shipment 12 December 2025. Capacity reported as 1,600 or 2,000 t/yr. Energy Fuels agreed in June 2026 to buy VAC at a value of about $1.9 billion (amended October 2026). Expansion to 12,000 t/yr would need new offtake contracts. `[primary]` Energy Fuels 8-K, https://www.sec.gov/Archives/edgar/data/0001385849/000106299326006578/exhibit99-1.htm ; `[analyst]` https://www.metal-powder.tech/evac-ships-first-rare-earth-magnets-from-south-carolina-facility/
- USA Rare Earth (Stillwater, Oklahoma): Phase 1a line commissioned March 2026; about 600 t/yr by end Q4 2026; 1,200 t/yr with Phase 1b by Q1 2027. Owns Less Common Metals (UK metal and alloy maker). `[primary]` company release, 26 Mar 2026, https://www.globenewswire.com/news-release/2026/03/26/3262865/0/en/USA-Rare-Earth-Achieves-Major-Operational-and-Strategic-Milestone-with-Commissioning-of-Phase-1a-Magnet-Production-at-Stillwater-Facility.html
- Neo Performance Materials (Narva, Estonia): commercial production September 2026, about 2,000 t/yr nameplate, first shipments to an EV drive motor supplier, Phase 1B to 5,000 t/yr. Output not disclosed. `[analyst]` https://www.metaltechnews.com/story/2026/09/16/tech-metals/neo-begins-ree-magnet-production-in-estonia/2951.html
- Vulcan Elements (North Carolina): $1.4 billion partnership announced 3 Nov 2025 for a 10,000 t plant in Benson, NC: $620m Office of Strategic Capital loan, $50m Commerce, $550m private. I found no confirmation that the loans closed. `[primary]` company release via https://www.morningstar.com/news/pr-newswire/20251103cl14008/
- Noveon (San Marcos, Texas): about 2,000 t/yr planned, $215m Series C in January 2026, MoU with Lynas October 2025. Actual output not disclosed. `[analyst]` SMM capacity map; `[primary]` Lynas FY26 announcement for the MoU.
- Japan: Shin-Etsu about 3,400 t/yr across Japan and Vietnam (Vietnam plant 2,200 t official), Proterial 2,500 to 3,000 t/yr (estimates). TDK, Daido and Aichi Steel undisclosed. `[analyst]` SMM capacity map. Japanese makers still buy most oxide and metal from China. `[analyst]` https://referently.com/rare-earth-magnet-supply-chain-explained-mining-separation-ndfeb-magnets-and-chinas-hold-on-each-step/
- Lynas and JS Link signed a long-term partnership in July 2026 for a magnet factory in Kuantan, Malaysia, built by JS Link. `[primary]` Lynas FY26 announcement. SMM lists it at 3,000 t/yr for 2027-2028. `[analyst]`
- Metal and alloy making (the step between oxide and magnet) is the least reported link. Outside China the named makers are Less Common Metals (USA Rare Earth), Neo's Silmet in Estonia, MP at Fort Worth and Japanese firms. I found no share data for this step.

### 1.4 How the share was built

Covered in `rare-earth-history-timeline.md`. Additions and checks:

- Magnequench: GM sold it in 1995 to a consortium of Sextant Group, Beijing San Huan New Material and China National Non-Ferrous Metals. CFIUS approved with a condition that equipment and jobs stay in the US for a period (Heritage says ten years). The owners bought a Valparaiso, Indiana magnet plant in 2000, closed the Anderson plant, and later closed Valparaiso and moved production to China. `[analyst]` https://en.wikipedia.org/wiki/Magnequench and https://www.heritage.org/asia/report/magnequench-cfius-and-chinas-thirst-us-defense-technology . Price and closure year differ by source (see Disagreements). Neo Performance Materials still trades under the Magnequench name for bonded powders; its new Narva plant is the corporate descendant coming back to the West.
- China's domestic consolidation: quota allocations were historically spread across six state groups. One 2026 report says China Northern Rare Earth and China Rare Earth Group now hold 100% of mining and separation quotas, and that MIIT's total-volume control measures now cover imported ore with monthly traceability. `[analyst]` single outlet, https://www.mining.com/china-tightens-grip-on-rare-earths-with-strict-enforcement-rules/ ; conflicts with sources still describing six groups.
- China's share of magnet manufacturing was about 50% in 2005 and 94% in 2024. `[primary]` IEA, via seed note.

---

## 2. Export controls, 2025 to 2026, and what they did

- April 2025: China added licensing on alloys, compounds, metals and oxides of samarium, gadolinium, terbium, dysprosium, lutetium, scandium and yttrium. October 2025: expanded to europium, holmium, erbium, thulium, ytterbium, with an extraterritorial rule on foreign goods containing 0.1% or more Chinese rare earth content. November 2025: the October controls were suspended for one year. The April controls stayed, though China began issuing general licences to selected exporters. `[primary]` USGS MCS 2026.
- 9 November 2026: MOFCOM and Customs Announcement No. 58 of 2026 extended the suspension from 11 November 2026 to 10 January 2027. `[analyst]` SMM, https://news.metal.com/newscontent/CNTOCBN4QTSC2L3BEOVBYILPAZVOOIHVV6INVPY-china-extends-suspension-of-rare-earth-export-controls-until-january-2027 . I did not read the MOFCOM text. This corrects the seed note's "suspended to Nov 10, 2026".
- The separate US-specific ban on gallium, germanium, antimony and superhard materials is suspended to 27 January 2027 (extended 24 November 2026). Licences are still required for all countries and sales to US military users stay banned. `[analyst]` https://en.sedaily.com/world/2026/11/24/china-extends-suspension-of-gallium-export-curbs-ahead-of
- Immediate effect in 2025: China's magnet exports fell to 1,238 t in May 2025, down 74% year on year, the lowest in five years; exports to the EU fell 81% and to the US 93%. Several European auto parts plants stopped production in early June. `[analyst]` customs data via https://www.malaymail.com/news/money/2025/06/20/chinas-rare-earth-magnet-exports-plunge-70pc-in-may-amid-trade-tensions-lowest-level-since-2015/181088 and https://www.scmp.com/economy/china-economy/article/3315251/
- "Some automakers" cut utilization or halted operations. `[primary]` IEA GCMO 2026.
- Tesla: on the Q1 2025 call (April 2025) Elon Musk said Optimus production was affected by the magnet licence requirement and that China wanted assurances the magnets were not for military use. `[speaker]` https://thehill.com/business/5262814-tesla-optimus-robots-rare-earth-magnets/ . This is the only on-record case of a humanoid programme being slowed by a material.
- Volumes recovered by 2026 (59,800 t in eleven months, up 16.3%), but the price wedge did not close for heavies:
  - Fastmarkets, 27 Aug 2026: Dy oxide $1,250 to 1,675/kg ex-warehouse Rotterdam vs $270 to 330/kg FOB China (4.9x). Tb oxide $4,200 to 5,000 vs $1,180 to 1,270 (3.8x). `[analyst]` https://www.fastmarkets.com/insights/chinas-looming-november-export-controls-test-rare-earth-refining-recycling-ambitions/
  - SMM, 23 Dec 2026: Dy oxide $3,860/kg bonded Rotterdam, 12.8x FOB China; Tb oxide $7,995/kg, 6.6x. Rotterdam Dy rose 37.9% from 9 Sept to 23 Dec while FOB China fell 2.9%. `[analyst]` https://news.metal.com/newscontent/RMJBORTQXM5IOQTGEOQK3EXXOAP5MB4SOBTHBTQ-heavy-rare-earth-expansion-outside-china-will-take-time-smm-analysis
  - IEA: Dy and Tb in Europe about five times Chinese domestic prices; gallium about five times; germanium nearly three times. `[primary]` IEA GCMO 2026.
- IEA estimate: full implementation of the expanded controls "could put an estimated USD 6.5 trillion per year of downstream production outside China at risk". The number of mineral tariff codes under Chinese export control has tripled since 2023. `[primary]` IEA GCMO 2026.
- US counter-rule: from 1 January 2027, US defense procurement restrictions on NdFeB magnets cover the whole mine-to-magnet chain in designated countries. `[analyst]` Metal Tech News, 5 Aug 2026 (as above). This creates a captive, price-insensitive market for US-made magnets two days from now.
- Samarium is the purest case. China produces essentially all of it; an F-35 carries about 50 lb of SmCo magnets; military end users are barred from licences. `[analyst]` https://www.csis.org/analysis/consequences-chinas-new-rare-earths-export-restrictions (2025). Lynas's March 2026 samarium oxide is the first separated outside China that I found. MP's is due H1 2028.

---

## 3. Prices and where the margin sits

### 3.1 Prices

- USGS annual average NdPr oxide price: $92/kg (2021), $124 (2022), $75 (2023), $55 (2024), $69 (2025). `[primary]` USGS MCS 2026.
- Late December 2026, China: Pr-Nd oxide 732,000 to 734,000 yuan/t (SMM, 21 Dec). NdPr metal in 2026 averaged 898,100 yuan/t, high 1,090,000, low 735,000. `[analyst]` https://news.metal.com/newscontent/QHTKKWFAM75EUK3TVPJLVLEJERUYAKW4QJV2R7I-rare-earth-metals-2026-in-review-ndpr-metal-spikes-then-settles-dyfe-and-tb-rally-twice-and-retreat
- Ex-China NdPr oxide: $95/kg CIF Europe and North America in August 2026, "below the $110/kg price floor as oversupply builds". `[analyst]` Benchmark, https://source.benchmarkminerals.com/article/ex-china-ndpr-prices-slip-below-110-kg-price-floor-as-oversupply-builds
- MP realized about $100/kg NdPr in Q3 2026 and expects similar in Q4, earning about $8/kg of price-protection income on sold NdPr. PPA income was $8.1m in Q3 and $68.0m in nine months. `[speaker/primary]` Ryan Corbett on the Q3 2026 call; MP release.
- Lynas average selling price hit a record A$80.7/kg REO in FY26; NdPr reference reached US$100.8/kg in June 2026, "influenced by floor price agreements led by global governments". `[primary]` Lynas FY26 announcement.
- Reading: the seed note saw NdPr converging on $110 in September 2026 and asked whether it was durable. It was not. NdPr drifted back to about $95 to 100 while Dy and Tb outside China kept rising. The government floors are now in the money for the producers, meaning taxpayers are paying the difference. `[derived]`

### 3.2 Margin along the chain

- Rare earths are about 40% of permanent magnet cost and under 1% of a vehicle's value. A tripling of rare earth prices raises a car's cost by about 0.1%. `[primary]` IEA GCMO 2026.
- Mining and separation with a price floor: MP Materials segment adjusted EBITDA was $47.8m on $133.5m revenue in Q3 2026 (36%). `[primary]` MP release; margin `[derived]`.
- Lynas FY26: revenue A$977.9m, net profit A$222.4m (23%), against A$8.0m profit in FY25 when prices were lower. `[primary]` Lynas FY26.
- Chinese magnet makers earn little in normal years. JL Mag's gross margin was 21.18% in 2025, up 10.05 points from about 11% in 2024. `[primary]` company Q&A, 26 Mar 2026, https://gloom.sh/stocks/300748:szse/transcripts/event-2026-03-26 . One analysis calls JL Mag "a price-taking processor" with net margin rising from about 4.3% to 9.1% on NdPr prices it does not control. `[analyst]` https://investatis.com/stock/06680.HK/
- Grain-boundary-diffused magnets are reported to earn 1.5 to 2 times standard magnet gross margins. `[analyst]` single source, https://faxiangongchang.com/en/reports/china-rare-earth-magnet-2026
- Western magnet start-ups have no disclosed margin yet. MP's Magnetics segment earned $5.3m EBITDA on precursor sales, before start-up costs of $14.2m. `[primary]`
- MP's 10X economics are contractual: 100% offtake, cost-plus, with a stated minimum profit guarantee of about $140m/yr (seed note, from the July 2025 8-K and Payne Institute analysis). That is a regulated-utility return, not a commodity margin. `[primary/analyst]` via seed.
- Why refining and magnet making are the choke point and mining is not: (a) ore is geographically spread (USGS lists reserves in ten countries; China has 59% of listed reserves but Brazil, Australia, Russia, Vietnam, US together hold over 26 Mt); (b) separation needs hundreds of solvent-extraction stages tuned to one ore, and heavy rare earth circuits take years (MP reopened in 2017 and separated its first Dy/Tb in 2026); (c) China runs magnet plants at about 70% utilization, so it can undercut any entrant at will; (d) the equipment itself is now Chinese. `[derived]` from the sources in this note.
- Equipment evidence: Lynas's Malaysian heavy rare earth expansion rose from about A$180m to A$294m, attributed to non-Chinese equipment and cost inflation. `[analyst]` https://www.techtimes.com/articles/325691/20260826/lynas-posts-record-703m-revenue-capex-overrun-exposes-rare-earth-equipment-trap.htm . "Grain boundary diffusion equipment has one supplier outside China, with costs reportedly more than ten times higher." `[primary]` IEA GCMO 2026.

### 3.3 Price spikes and what they did to demand

- 2010-11: dysprosium oxide rose about 26-fold from January 2009 to August 2011, then fell about 33% a year from 2013 to 2015. `[analyst]` https://www.mining.com/featured-article/charts-rare-earth-export-restrictions-price-spikes-and-the-risks-of-demand-destruction/
- The system recovered in two years. Substitution reached about 10% of total demand a year; non-Chinese primary production grew at 4% of market volume a year; recycling did not respond. `[primary]` Sprecher et al., Environmental Science & Technology 51(7), 2017, https://pmc.ncbi.nlm.nih.gov/articles/PMC5770137
- Shortages never materialized, "largely because the world's demand for rare earths decreased". Nissan cut dysprosium in the Leaf motor by 40%. `[analyst]` MIT Technology Review, 25 Feb 2015, https://www.technologyreview.com/2015/02/25/169038/what-happened-to-the-rare-earths-crisis/
- 2021-22: NdPr averaged $124/kg in 2022 and $55/kg in 2024 (USGS). Argus put the China ex-works average at 639 yuan/kg for July 2022 to June 2023 and 436 yuan/kg the following year. `[primary/analyst]` USGS; https://www.argusmedia.com/en/news-and-insights/latest-market-news/2602311-australia-s-lynas-produces-less-rare-earth-in-fy2023-24 . Tesla's March 2023 statement that its next drive unit would use no rare earths came nine months after that peak; Northern Rare Earth lost about 4.3 billion yuan of market value the next day. `[analyst]` https://eu.36kr.com/en/p/3978250359749639
- The pattern in both episodes: thrifting first (less Dy per magnet), design substitution second (induction, wound-rotor and ferrite motors in cars and wind), new supply third, and prices back near the start within three years. `[derived]`

---

## 4. Substitutes and heavy rare earth dependence

- Grain boundary diffusion (GBD) puts Dy or Tb only at grain boundaries. Trade sources say it cuts Dy/Tb use by 50 to 70%; one peer-reviewed example shows a large coercivity gain with remanence falling only from 1.45 T to 1.43 T. `[analyst]` percentage is from trade/blog sources; `[primary]` example, https://pmc.ncbi.nlm.nih.gov/articles/PMC6926540 . The equipment bottleneck is noted above.
- Cars are substituting. On 4 September 2026 Musk reposted a Tesla update that the Cybercab drive motor uses no rare earths at the same range, and called it "extremely difficult". Tesla claims the motor is 18% smaller and 25% lighter than its current high-performance unit. `[speaker]` via https://eu.36kr.com/en/p/3978250359749639 . This updates the seed note, which found no shipping rare-earth-free Tesla motor. I did not verify Cybercab production volumes.
- Other rare-earth-free car motors already in production: BMW's fifth-generation wound-rotor (EESM) drive, ZF's brushless wound-rotor design. A ferrite reluctance prototype (Hitachi Astemo, 180 kW) is about 30% larger than a rare earth motor of equal power. `[analyst]` same 36kr article.
- Robot joints are harder. Trade sources say ferrite designs give up 20 to 30% of torque density, and that induction or reluctance motors of equal power would be about four times larger. `[analyst]` low-quality sources (blogs); direction is consistent with motor physics but the numbers are not from a paper.
- A patent review found no evidence of rare-earth-free actuator R&D for Optimus in 2023-2026. `[analyst]` https://www.patsnap.com/resources/blog/articles/humanoid-robots-in-2026-chips-are-5-of-the-problem/
- Niron Magnetics (iron nitride): Sartell, Minnesota plant at steel-raising in September 2026, operational 2027, up to 1,500 t/yr; $150m loan from the Shakopee Mdewakanton Sioux Community and a conditional $150m from the Office of Strategic Capital. Sampling from a pilot plant. `[primary]` company releases, https://www.anzupartners.com/2026/09/10/niron-magnetics-marks-steel-raising-at-sartell-manufacturing-site/ . I found no independent data on its energy product, coercivity or temperature limit.
- Whether robot actuators need Dy/Tb at all is open. Joint motors are small, run intermittently and can be cooled; some may use Dy-free grades. Trade sources assert Dy/Tb is used to stop demagnetization in frameless torque motors but cite no bill of materials. If robots can use Dy-free magnets, their exposure is to NdPr and magnet-making capacity, not to the tightest element.

---

## 5. Material content per machine

No humanoid maker has published a magnet or materials bill of materials. Every figure below is an estimate.

| Machine | NdFeB magnet | Copper | Aluminum | Lithium | Source and tier |
|---|---|---|---|---|---|
| Humanoid | 3 to 5 kg | | | | Jim Litinsky, MP Q3 2026 call, 5 Nov 2026 `[speaker]` |
| Humanoid | about 4 kg "depending on degrees of freedom"; over 30 t per 10,000 units at 30 to 40 DoF | | | | Adamas Intelligence, 2025-26 `[analyst]` https://www.adamasintel.com/what-boston-dynamics-atlas-reveals-about-the-future-of-ndfeb-magnet-demand/ and related posts |
| Humanoid | 0.9 kg NdPr (0.6 to 1.3 kg range), about 3 kg of magnet at roughly 30% NdPr `[derived]` | 4.5 to 8.5 kg plus 0.5 kg for charging | | 1 to 3.1 kg | Morgan Stanley, May 2025 `[analyst]`, secondary reports: https://www.investmets.com/robots-join-critical-minerals-queue/ |
| Humanoid | 1 to 2 kg rare earth elements | 4 to 8 kg | 17 to 25 kg frame | 4 to 8 kg "battery metals" | CRU `[analyst]`, seen only in a secondary summary |
| Humanoid | | about 6 kg (10% of a 60 kg robot) | | battery 1.3 kWh average, 2.5 kWh advanced | Thunder Said Energy, 8 Jul 2026 `[analyst]` https://thundersaidenergy.com/downloads/humanoid-robots-and-robotics-companies/ |
| Industrial arm | 10 to 15 kg (large); 0.6 kg for a small class | | | none (mains powered) | Peak Resources figure cited in a review paper `[primary, citing industry]` https://www.mdpi.com/2075-163X/13/10/1274 (2023) |
| EV / robotaxi | 1.5 kg average, range 0 to 4 kg, 7.5 g per kW | 53 kg (IEA) or 83 kg (ICA/IDTechEx 2017) | | | Thunder Said Energy `[analyst]` https://thundersaidenergy.com/downloads/electric-vehicles-motors-and-magnets/ ; copper via https://meltvalue.com/how-much-copper-is-in-an-electric-car (secondary) |
| Small drone | about 50 g (MP's illustrative figure); consumer quadcopters 8 to 30 g | | | | MP via Metal Tech News, 5 Aug 2026 `[speaker]` |

Notes:
- One per-motor data point: a modelled bill of materials for Unitree's GO-M8010-6 joint motor (530 g) puts the rotor magnet at 30 g, "inferred". `[analyst]` https://actuatorlist.com/bom/unitree-qdd . At 30 to 40 such motors that is about 1 kg, well below the 3 to 5 kg headline figures; larger hip and knee motors would raise it. `[derived]`
- Unit ambiguity on lithium: a 2.5 kWh pack at roughly 0.1 kg of lithium metal per kWh holds about 0.25 kg of lithium, or about 1.3 kg of lithium carbonate equivalent. Morgan Stanley's "1 to 3.1 kg" therefore reads like LCE or a larger pack. `[derived]`; the 0.1 kg/kWh factor is a common rule of thumb I did not source here.
- Specialty steel: no sourced per-robot figure found for bearings, gears, screws or electrical steel.
- A robotaxi is an EV plus sensors and compute. I found no robotaxi-specific materials estimate. Tesla's Cybercab would carry zero magnet rare earths in the drive motor if the September 2026 claim holds.
- Drone sector magnet use in 2025: 3,000 to 8,000 t, about 3% of demand (S&P Global citing Rare Earth Exchanges data, via Metal Tech News). `[analyst]` This is hard to square with 50 g per drone; it must include large platforms or a wide definition.
- China's industrial robot output was 773,074 units in 2025, up 28%. `[analyst]` unsourced figure in https://www.metalnomist.com/2026/06/china-ndfeb-magnet-output-rose-in-2025.html . World installations were 542,076 in 2024 (IFR figure via secondary). At 10 to 15 kg each, new industrial robots take roughly 5,000 to 12,000 t of magnets a year. `[derived]`

### 5.1 Scale arithmetic `[derived]`

Assumptions: per humanoid 3 to 5 kg NdFeB, 4.5 to 8.5 kg copper, 17 to 25 kg aluminum, 1 to 3.1 kg lithium (unit uncertain, see above). World production: sintered NdFeB about 330,000 t (China blanks 2025, SMM) or about 250,000 t (Litinsky's figure for the global market); copper mine output 23 Mt, aluminum 74 Mt, lithium 290,000 t (USGS MCS 2026; copper and aluminum totals seen only in a secondary summary).

| Humanoids built per year | NdFeB needed | vs world NdFeB | Copper | vs world | Aluminum | vs world | Lithium | vs world |
|---|---|---|---|---|---|---|---|---|
| 1 million | 3,000 to 5,000 t | 1 to 2% | 4,500 to 8,500 t | 0.02 to 0.04% | 17,000 to 25,000 t | 0.02 to 0.03% | 1,000 to 3,100 t | 0.3 to 1.1% |
| 100 million | 300,000 to 500,000 t | 0.9 to 2.0 times | 0.45 to 0.85 Mt | 2 to 3.7% | 1.7 to 2.5 Mt | 2.3 to 3.4% | 100,000 to 310,000 t | 34 to 107% |
| 1 billion | 3 to 5 Mt | 9 to 20 times | 4.5 to 8.5 Mt | 20 to 37% | 17 to 25 Mt | 23 to 34% | 1 to 3.1 Mt | 3.4 to 10.7 times |

Reading the table:
- One million humanoids a year is a rounding error for every metal, but is 3,000 to 5,000 t of magnets, which is 20 to 40% of all non-China magnet capacity operating today (13,000 to 15,000 t). Litinsky put it as 40 to 70% of 10X's planned capacity. `[speaker]`
- The lithium column is the least reliable because of the unit question. If the Morgan Stanley figure is LCE, divide the lithium rows by about 5.3.
- One billion a year is not a forecast anyone makes. Morgan Stanley's "1 billion by 2050" is a deployed stock. Its own flow estimate is humanoid NdPr demand equal to 40% of 2030 NdPr demand in 2040, 110% in 2045 and 167% in 2050, with lithium at about 15,000 t in 2035 and 500,000 t in 2050. `[analyst]` secondary, https://www.investmets.com/robots-join-critical-minerals-queue/ (22 May 2025).
- Litinsky's version: 50 million robots a year would equal "most or all" of today's roughly 250,000 t NdFeB market. `[speaker]`
- Adamas forecasts total NdFeB demand above 880,000 t by 2040 (8.7% CAGR), with robotics the largest end use by then. `[analyst]` https://www.metaltechnews.com/story/2024/09/04/tech-metals/robots-to-take-over-rare-earth-markets/1910.html and https://investornews.com/critical-minerals-rare-earths/where-will-the-metals-for-the-robot-revolution-come-from/
- Current reality check: China produced more than 40,000 humanoids in H1 2026 (MIIT, secondary); global shipments in H1 2026 were 22,000 to 25,000 (Counterpoint, IDC). `[analyst]` https://www.forbes.com/sites/johnkoetsier/2026/08/20/humanoid-robot-shipments-up-300-up-to-30000-so-far-in-2026/ . At 3 to 5 kg that is a few hundred tonnes a year, about 0.1% of magnet output. `[derived]`

---

## 6. Other metals: only where robots matter or a choke point exists

- Copper: the constraint is smelting, and it is already Chinese. China's share of global smelting capacity rose from about 15% to 50% by 2025 and it accounted for over 90% of growth in copper smelting since 2005. Benchmark smelter fees for 2026 were set at $0/t, the lowest ever. The projected 2035 copper supply deficit is about 25%. Copper prices rose about a third from January 2025 to April 2026 to record highs. `[primary]` IEA GCMO 2026. Humanoids add little (2 to 4% of supply at 100 million a year); data centres and grids matter far more.
- Lithium: prices more than doubled between January 2025 and April 2026; lithium company investment fell about 40% in 2025; deficits persist to 2035. World production 290,000 t in 2025, up 31%. `[primary]` IEA GCMO 2026; USGS MCS 2026. Robots carry small packs (1 to 3 kWh against 60 to 80 kWh for a car), so a humanoid uses about one-thirtieth of a car's lithium. `[derived]`
- Cobalt: the DRC banned exports in February 2025, then set quotas in October 2025, with the 2026 quota under half of 2024 production. Prices went from $5.80/lb in January 2025 to $24.85/lb in December 2025. `[analyst]` S&P Global, https://www.spglobal.com/energy/en/news-research/latest-news/metals/123125-congos-export-quotas-squeeze-cobalt-supply-as-indonesias-ramps-up . LFP was 81.8% of China's battery output. `[analyst]` S&P Global, 21 Sept 2026. Relevance to robots is low unless they use high-nickel cells for energy density.
- Graphite and nickel: China is over 90% of graphite refining; Indonesia is the top nickel refiner; "virtually all supply growth in nickel, manganese and graphite came from the dominant supplier". In October 2025 China announced controls on cathode materials, graphite anode materials and battery equipment. `[primary]` IEA GCMO 2026. Robot batteries inherit this.
- Gallium and germanium (GaN power stages, sensors, optics): China over 90% of gallium refining; Europe prices about 5x and 3x Chinese domestic; ultra-high-purity gallium refining relies on one or two equipment suppliers outside China. `[primary]` IEA GCMO 2026. Every robot joint has a motor drive; whether drives move from silicon MOSFETs to GaN at scale is a layer-2 question.
- Tantalum, tungsten, antimony: not researched in depth. The IEA notes tungsten prices rose sixfold. `[primary]`

---

## 7. Past choke points: who captured value and for how long

- Rare earths 2010-11. Price spike lasted about 18 months; system recovered in two years (Sprecher 2017). Molycorp, the listed Western pure play, filed for Chapter 11 in June 2015; Mountain Pass sold for $20.5m in 2017 (seed timeline). Lynas needed repeated debt relief from its Japanese lenders: it had US$440m due by mid-2016 and an auditor warning of material uncertainty. `[analyst]` https://www.hcn.org/issues/47-11/why-rare-earth-mining-in-the-west-is-a-bust/ and https://my.news.yahoo.com/lynas-hit-collapse-rare-earth-ore-prices-021054379.html . Who won: Chinese magnet makers (share rose from about 50% to 94%), and Japan as a buyer.
- Japan's response is the one that worked. JOGMEC and Sojitz lent and invested $250m in Lynas in 2011; Sojitz's CEO said "Lynas was the only option". Japan's dependence on China fell from about 90% to 58% by 2018, then was reported at 66% in 2025. `[analyst]` https://foreignpolicy.com/2023/08/15/japan-rare-earth-minerals-green-transition-china-supply-chains/ and https://eastasiaforum.org/2026/03/19/lessons-from-japans-the-rare-earth-shock/ . In March 2026 Lynas reserved 75% of its heavy rare earth output for Japan. `[analyst]` https://www.caixinglobal.com/2026-03-12/after-china-curbs-japan-secures-75-of-lynas-heavy-rare-earths-102422143.html . The patient state-backed buyer got the supply; the equity holders waited a decade.
- Polysilicon 2008. Spot peaked at $400 to 500/kg in 2008, fell 88% to $55/kg by July 2009 and to about $35/kg by end 2011. Chinese producers went from 2 in 2005 to 41 in 2010. Suntech paid $212m to exit a long-term contract with MEMC. `[analyst]` Bernreuter Research, https://www.bernreuter.com/polysilicon/price-trend/ and https://www.bernreuter.com/newsroom/polysilicon-news/article/why-the-pork-cycle-has-returned-to-the-polysilicon-market/ . By 2024 the four largest producers, all Chinese, were all losing money; Daqo lost 2.72 billion yuan in 2024. `[analyst]` https://www.pv-tech.org/top-polysilicon-producers-post-losses-h1-2024-after-price-crunch . Who won: buyers of solar panels. The choke point holders of 2008 (Hemlock, Wacker, REC, MEMC) lost the market; their successors won share and no profit.
- Cobalt 2018 and 2022. Two spikes above $40/lb, each followed by collapse to about $11/lb and a nine-year low by early 2025. Batteries moved to LFP. `[analyst]` https://www.mining.com/graph-cobalt-price-plunge-and-the-ev-market/ . In 2025 the DRC, the resource owner, used an export ban to restore price. CMOC, the lowest-cost producer, holds the largest quota and a stockpile reported near 190,000 t. `[analyst]` https://www.semafor.com/article/05/04/2026/dr-congos-cobalt-quotas-force-miners-to-stockpile-pivot-or-pause . S&P analysts warned the quotas risk more demand destruction.
- Pattern across the three `[derived]`:
  1. The price spike is short: 18 to 36 months.
  2. Demand responds faster than supply. Engineers design the scarce input out (Dy thrifting, LFP, thinner wafers).
  3. Pure-play miners that financed on spike prices fail (Molycorp) or need a state rescuer (Lynas).
  4. The lasting winner is the lowest-cost integrated processor, usually with state backing, and it wins volume more than margin.
  5. A state can hold a choke point for decades only by keeping prices low enough that nobody else builds. China did this in rare earths from 2012 to 2024. Using the choke point (April 2025) is what triggers the competing build.
  6. The 2025 response differs in one way: Western governments wrote price floors and offtakes (MP at $110/kg for ten years, Lynas-JARE at $110/kg to 2038) so that producers survive the low-price counterattack that killed Molycorp. Returns under those contracts look like utility returns.

---

## 8. Companies

| Name | Ticker | Step | Capacity (operating unless noted) | Why it matters | Key risk |
|---|---|---|---|---|---|
| MP Materials | NYSE: MP | Mine, separation, metal, magnet | About 51,000 t REO/yr in concentrate; NdPr about 4,000 t/yr run rate; magnets 1,000 t/yr nameplate ramping, 10X adds to about 10,000 t in late 2028 (planned) | Only integrated mine-to-magnet chain outside China; $110/kg floor; 10X fully contracted to the US government; Apple prepayments | Magnet ramp unproven (no tonnage disclosed); NdPr below floor means earnings depend on a government contract; heavy rare earths must be bought in or separated at tiny scale; stock about $38 in Nov 2026, far below the 2025 peak |
| Lynas Rare Earths | ASX: LYC | Mine, separation (light and heavy) | 7,260 t NdPr FY26 (nameplate about 10,500 t, target 12,000 t); Dy+Tb 8 to 26 t a quarter; first Sm March 2026 | Largest non-China separator; only commercial non-China heavy rare earth output; floor-priced to Japan to 2038 | Malaysia concentration; heavy rare earth capex up 63%; 75% of heavies committed to Japan; Texas plant status unclear |
| Iluka Resources | ASX: ILU | Refining (construction) | First production 2027; A$1.7 to 1.8bn | Second Australian refinery, takes third-party feed, has Dy/Tb | Cost; government-loan dependent; one offtake signed |
| Energy Fuels / VAC (eVAC) | NYSE: UUUU; VAC private until deal closes | Separation (Utah), magnets (Germany, Sumter SC) | Sumter 1,600 to 2,000 t/yr, shipping since Dec 2025 | VAC is the most experienced Western magnet maker; combined with Energy Fuels oxide it becomes a second integrated chain | Acquisition not closed; expansion needs offtake |
| USA Rare Earth | NASDAQ: USAR | Metal/alloy (LCM), magnets | 600 t/yr by end 2026, 1,200 t/yr Q1 2027 (planned) | Owns Less Common Metals, a rare non-China metal and alloy maker | Small; no confirmed commercial shipments found; no mine in production |
| Neo Performance Materials | TSX: NEO | Separation (Estonia), bonded powder, magnets (Narva) | 2,000 t/yr nameplate, commercial Sept 2026 | Europe's only new sintered plant; Magnequench heir | Chinese operations and feedstock exposure; output undisclosed |
| Noveon Magnetics | private | Magnets (recycled feed), Texas | About 2,000 t/yr planned | Operating US sintered producer; recycling route; Lynas MoU | Scrap feed does not scale; no output data |
| Vulcan Elements | private | Magnets, North Carolina | Pilot in Durham; 10,000 t planned | $1.4bn government-backed plan | Loans not confirmed closed; no operating history |
| Niron Magnetics | private | Iron nitride magnets, Minnesota | 1,500 t/yr planned 2027 | Only funded rare-earth-free magnet chemistry | Performance unverified; not shown in robot actuators |
| Shin-Etsu Chemical | TSE: 4063 | Magnets, Japan and Vietnam | About 3,400 t/yr (estimate) | Largest non-China maker; GBD know-how | Buys Chinese oxide and metal |
| Proterial (ex Hitachi Metals) | private (Bain-led) | Magnets, Japan | 2,500 to 3,000 t/yr (estimate) | Original NdFeB patent holder; India plant planned | Same feedstock exposure |
| JL Mag Rare-Earth | SZSE: 300748, HKEX: 6680 | Magnets, China | 25,000+ t/yr output (third-party estimate); 60,000 t target | Scale leader; Tesla and BYD supplier; holds export licences | Price taker; 21% gross margin in a good year |
| Zhong Ke San Huan | SZSE: 000970 | Magnets, China | 30,000 to 35,000 t/yr (third-party estimate) | Largest by estimate; bought into Magnequench in 1995 | Same |
| China Northern Rare Earth | SSE: 600111 | Mine, separation (light) | Holds the largest share of China's quota | Sets the NdPr reference price | State policy instrument first, company second |
| China Rare Earth Group | state-owned (listed arm SZSE: 000831) | Mine, separation (heavy) | Controls ionic clay heavies and Myanmar feed | The actual Dy/Tb choke point | Myanmar supply; policy |
| JS Link | listed in Korea (unchecked) | Magnets, Korea; Malaysia with Lynas; Georgia US | About 1,000 t Korea; 3,000 t Malaysia and 3,000 t Georgia planned | Pairs Lynas oxide with non-China magnet making | Execution; all 2027-28 |

Capacity figures for Chinese and Japanese makers are third-party estimates, not company disclosures. Tickers and ownership for the Asian companies (Shin-Etsu, Proterial, JL Mag, San Huan, Northern Rare Earth, China Rare Earth Group, JS Link) are from general knowledge and were not checked in this pass; confirm before publishing.

---

## 9. Disagreements between sources

- **World NdFeB output.** The seed note used 200,000 to 250,000 t/yr. Litinsky says about 250,000 t. A trade article says about 300,000 t. SMM says China alone made about 330,000 t of sintered blanks in 2025 and 367,000 t in 2026. SMM's August 2025 monthly figure (29,599 t) annualizes to about 355,000 t. Blanks versus finished magnets explains part of the gap; I could not reconcile the rest.
- **SMM's own 2025 base.** 2026 output of 367,000 t "up 6%" implies about 346,000 t in 2025, not the 330,000 t SMM reported a year earlier.
- **China's share of magnets.** IEA 94% (2024). Benchmark 89%. Goldman Sachs about 98% (secondary). Non-China capacity of 13,000 to 15,000 t against 330,000 to 367,000 t gives about 4%, so 94 to 96%.
- **China's share of mining.** IEA about 60% (magnet rare earths). USGS 270,000 of 390,000 t is 69%.
- **Magnet per humanoid.** Litinsky 3 to 5 kg. Adamas about 4 kg, or "over 30 t per 10,000 units" (over 3 kg). Trade press 3.5 to 4 kg for Optimus. Foundation for American Innovation 2 to 4.5 kg. Other trade sources 1.3 to 3.5 kg. Morgan Stanley 0.6 to 1.3 kg of NdPr (not magnet). CRU 1 to 2 kg of rare earth elements. A bottom-up estimate from one modelled Unitree motor suggests about 1 kg for a small humanoid. Elements, oxides and magnets are different units and sources mix them.
- **Copper per humanoid.** Morgan Stanley is reported as 6.5 kg, 7 kg (up to 9 kg) and 4.5 to 8.5 kg plus 0.5 kg by three secondary sources. CRU 4 to 8 kg. Thunder Said Energy about 6 kg.
- **Copper per EV.** IEA 53.2 kg; ICA/IDTechEx 83 kg.
- **Dy price premium in Europe.** Fastmarkets 4.9x (Aug 2026); IEA about 5x; Benchmark about 7x end June and 16x end September 2026 (CIF Europe vs DDP China); SMM 12.8x (23 Dec 2026). Adamas argues European quotes far exceed volume-backed transactions, citing about $224/kg for Dy and $936/kg for Tb in average transactions. The quoted premium may apply to very small volumes.
- **NdPr in dollars, December 2026.** $98.24/kg (SMM-based, 2 Dec), $109.84/kg (ACREI-based, 14 Dec), 733,000 yuan/t (SMM, 21 Dec). VAT treatment differs.
- **eVAC Sumter capacity.** 1,600 t/yr vs 2,000 t/yr.
- **USA Rare Earth Phase 1a.** 600 t/yr (company, via Mining.com) vs 1,200 t/yr (SMM).
- **MP Fort Worth.** Company nameplate 1,000 t/yr; SMM says "expanding toward 3,000"; management declined to confirm 3,000 on the Q3 call.
- **Lynas Texas (Seadrift).** One profile says the FY26 annual report states the plant "will no longer proceed"; the same profile says an expanded facility is under construction. The FY26 results announcement I read does not mention Texas.
- **Chinese quota holders.** Six groups vs two (Northern Rare Earth and China Rare Earth Group).
- **Magnequench.** Sale price $70m (Wikipedia) vs $56m (Epoch Times). Valparaiso closure 2003 (seed assumption) vs 2004. Whether production moved to Tianjin specifically is not confirmed by the sources I read.
- **Japan's dependence on China.** 58% by 2018; 58% "by 2024"; 66% in 2025. May be different measures.
- **2026 humanoid volumes.** MIIT: over 40,000 produced in China in H1. Counterpoint: 22,000 shipped globally in H1. IDC: 25,000. Full-year forecasts 50,000 to 85,000.
- **Tesla and rare earths.** One Substack claims a rare-earth-free motor in "Optimus Gen 4" in volume production; other sources say this is unconfirmed and that the September 2026 claim concerns the Cybercab drive motor only. I treat the Optimus claim as false until sourced.
- **Polysilicon 2008 peak.** $400, $475 and $500/kg in three sources.
- **Drone magnet use.** 50 g per small drone (MP) against a sector total of 3,000 to 8,000 t in 2025 (S&P via REEx), which would imply tens of millions of 50 g drones or much heavier platforms.

---

## 10. Could not verify

- Any maker's actual magnet mass per humanoid. No teardown with weighed magnets found. Munro and SemiAnalysis are reported to have Unitree G1 teardowns; I did not see their numbers.
- Whether humanoid actuators use Dy/Tb-containing grades, and how much.
- Specialty steel (bearing steel, gear steel, electrical steel, screw rod) per humanoid.
- Robotaxi-specific materials content.
- The primary Morgan Stanley report ("Humanoids and Global Materials"/"Humanoids' Insatiable Hunger for Minerals"). All figures here are from secondary reports.
- The primary CRU humanoid estimate.
- The Adamas report behind "about 4 kg per robot", "880,000 t by 2040" and the "10 billion robots = 186x" stress case.
- MOFCOM Announcement No. 58 of 2026 in the original. Dates are from SMM and trade press.
- MIIT's 2025 and 2026 quota notices.
- USGS copper and aluminum 2025 world totals (23 Mt and 74 Mt) from the chapters themselves; pubs.usgs.gov blocked the fetch. Also the USGS heavy rare earths chapter.
- Actual 2026 output in tonnes for MP Independence, Noveon, eVAC, USA Rare Earth, Neo Narva. None disclose it.
- Whether Vulcan's $620m federal loan closed.
- Niron's magnet performance against N-grade NdFeB.
- Share of world EV motors that are rare-earth-free. Market research estimates of permanent magnet share ranged from 52% to 85%, which is useless.
- Global NdPr oxide production in tonnes for 2025.
- Non-China share of rare earth metal and alloy making.
- Cybercab production volume and independent confirmation of its rare-earth-free motor.
- MP's December 2026 share price and market value (latest found: about $38, mid November 2026).
- The MP-Maaden (Saudi) venture status.
- Tantalum, tungsten and antimony exposure of robots.
- The seed note's Sept 2026 NdPr figure of $107 to 110/kg "China domestic": plausible on a VAT-inclusive basis, but ex-China prices at the time were about $95.

---

## 11. What changed versus the seed notes

- Export-control suspension now runs to 10 January 2027, not 10 November 2026.
- NdPr did not hold $110. Ex-China about $95 (Aug 2026); MP realized about $100 (Q3). The price floor is paying out ($68m in nine months).
- MP stock: about $38 in November 2026, against $50 to 51 in the September note.
- MP Magnetics revenue fell again in Q3 ($18.6m, down 15%). Finished magnet revenue starts Q4 2026. The "needs to inflect" monitor has not yet been met.
- MP heavy rare earth circuit started Q3 2026. Samarium/gadolinium H1 2028.
- MP management now talks about humanoids on the record: 3 to 5 kg per robot, robotics quote requests larger than 10X capacity, widespread production "three to five years away". Still no robotics contract.
- Tesla now claims a rare-earth-free Cybercab drive motor. The seed's "no shipping rare-earth-free Tesla motor" needs that caveat.
- Non-China magnet plants that moved from announced to operating in the last year: eVAC Sumter (Dec 2025), MP Independence (Dec 2025), USA Rare Earth Phase 1a (Mar 2026), Neo Narva (Sept 2026).
- World magnet output is probably 330,000 to 370,000 t of blanks, not 200,000 to 250,000 t. The seed's percentage-of-world figures for humanoid demand are about a third too high.
- New structural facts: the equipment choke point (IEA, Lynas capex), the Myanmar dependence of China's heavies, and the 1 January 2027 US defense sourcing rule.

---

## 12. Questions this raises for the thesis

1. If NdPr is in surplus and below the floor, is the MP position a magnet-capacity trade and a government-contract trade, and not a rare earth price trade? What is the equity worth if the return on 10X is a guaranteed $140m a year?
2. The real scarcity is Dy/Tb and qualified magnet capacity. Who outside China owns those? Lynas (heavies, mostly promised to Japan), VAC and Shin-Etsu (process know-how). Is MP the right vehicle, or only the most visible?
3. Do robot joints need heavy rare earths? If not, humanoids are exposed to magnet-making capacity only, which is the easier step to build. This single engineering fact changes the thesis more than any forecast.
4. Past choke points paid for two to three years. Humanoids at scale are ten or more years out. Does the magnet rent still exist when the robots arrive, or will China's 150,000 t of idle capacity and Western subsidized plants have turned magnets into polysilicon?
5. At what unit volume do robot makers start designing magnets out, as car makers did? Cars could accept a 30% larger motor. A knee cannot. Is that a permanent physical moat for NdFeB in robots, or a ten-year one until iron nitride or better reluctance designs arrive?
6. The IEA's cost-share fact (rare earths under 1% of product value) means buyers will pay almost anything for assured supply. Does that favour long-term contracts with integrated producers (good for MP) or vertical integration by the robot maker (Tesla, BYD buying or building magnet lines)?
7. If the choke point is now equipment and process engineers, is there an investable "ASML of magnets": the one non-China GBD equipment maker, sintering furnace makers, solvent extraction engineering firms? Who are they?
8. China's own heavies depend on Kachin and Shan State militias. Does a Myanmar disruption hurt China's leverage or strengthen its reason to ration exports?
9. Japan's 2011 playbook (state lender takes offtake, equity suffers for a decade, buyer wins) is being rerun by the US with better terms for equity. Which listed companies sit on the buyer side of that trade?
10. Which is the better long-term expression: the materials (thin margins, policy-dependent) or the components that embed them (motors, actuators), where Japanese and Chinese firms hold design know-how? This points to layer 2.
11. The 100 million a year case needs one to two times today's world magnet output from humanoids alone. Mine supply of NdPr would need to roughly double as well. Where does that ore come from, and does Brazil (11 Mt reserves, 2,000 t output) become the next Mountain Pass?
12. Stock versus flow: a billion robots with ten-year lives is a recycling stream of hundreds of thousands of tonnes of magnets a year. Does magnet-to-magnet recycling (Apple-MP, Noveon, HyProMag) become the non-China feedstock that mining never was?

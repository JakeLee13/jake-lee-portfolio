# Robotics Trades, 05: compute, models and data

Researched 2026-12-30. Companion to the "Robotics Trades" essay. Updates, and does not repeat, `perspectives/compute-trades/embodied-inference-thesis.md` and `sources/compute-trades/robotics-voice-inference.md`.

Tier tags: **primary** = I opened and read it (a paper, company post, filing or transcript; company claims are still claims). **analyst** = research firm, trade press or aggregator, including anything I saw only as a search summary. **speaker** = a named person on record. **derived** = my arithmetic or judgment. "[search only]" means the page was not opened. Long arXiv pages were read only through the first 100,000 characters.

## 10-line summary

1. Robots still mostly think onboard, on LPDDR silicon (Jetson Thor, Tesla AI4/AI5, Qualcomm, Chinese SoCs). HBM demand comes from training, and possibly from world models.
2. "The fast loop cannot leave the robot" is too strong: one analytical study finds a nearby server over Wi-Fi beats Thor for a π0-class model.
3. The swing variable for inference demand is world action models. DreamZero needs 2 GB200 GPUs to run one robot at about 7 Hz; 1X says it distilled its world model onto a single onboard Thor.
4. Training compute is no longer cheap: Figure has committed $3.5B (maybe $6B+) for up to 100,000 Rubin GPUs.
5. Onboard silicon is a small prize: 1M Thor-class modules a year is about $3-5B, against NVIDIA's $115.8B in one quarter (derived).
6. Data is the bottleneck, and the recipe is moving from robot teleoperation to human video and wearables, which scale log-linearly in several papers.
7. Reliability is the gap: company numbers reach 99% on chosen tasks; an outside real-robot benchmark put the best policy at 12.8%; Figure reports 56% in unseen homes.
8. Models are multiplying and several are open, so the model alone looks like a weak toll booth. The exception to watch is Skild, which claims $100M+ ARR.
9. Profit today sits with compute and memory (NVIDIA 74.8% gross margin, Micron 86.7%), not with robot models.
10. My 10-30 year bet (derived, low confidence): power goes to whoever owns deployed fleets and their failure data, plus the silicon and memory underneath; a stand-alone model company needs a data loop others cannot copy.

## A. On-robot and training compute

### What a robot computer is

A robot runs several loops at different speeds. A joint controller runs at hundreds of hertz or more on small microcontrollers. A learned policy turns camera frames into movements tens of times a second. A slower planner decides what to do next. The argument about compute is about where the last two run.

- Jetson Thor T5000: 128 GB LPDDR5X at 273 GB/s, 40-130 W, up to 2,070 FP4 TFLOPS sparse (about half that dense). [NVIDIA datasheet and product page](https://developer.nvidia.com/blog/introducing-nvidia-jetson-thor-the-ultimate-platform-for-physical-ai/) (2025-08) **analyst** [search only]
- NVIDIA raised Jetson prices without an announcement: AGX Thor developer kit $3,499 to $5,499. [CNX Software](https://www.cnx-software.com/2026/07/22/nvidia-increases-the-price-of-jetson-modules-and-devkits-by-up-to-101/) (2026-07-22) **analyst**. Module prices reported as T5000 $4,999 and T4000 $2,999 at 1,000 units. [VideoCardz](https://videocardz.com/newz/nvidia-raises-jetson-prices-by-up-to-101-agx-thor-now-costs-5499) (2026-07) **analyst** [search only]
- Tesla: external Optimus deliveries "likely to be towards the end of next year"; AI5 reaches Optimus in about April 2027; AI5 is "an order of magnitude more compute" than AI4. [Q3 2026 call transcript](https://www.fool.com/earnings/call-transcripts/2026/10/22/tesla-tsla-q3-2026-earnings-call-transcript/) (2026-10-21) **speaker**
- AI5 memory was cut from 144 GB to 72 GB, then set at 96 GB (LPDDR5). The stated logic is that bandwidth, not capacity, limits it. [TrendForce](https://www.trendforce.com/news/2026/11/23/news-tesla-cuts-ai4-5-memory-from-32gb-to-24gb-amid-soaring-costs-ai5-reserved-for-optimus/) (2026-11-23) **analyst**. This replaces the "up to 192 GB" in the April research.
- Tesla plans its own fab (Terafab) for "memory, packaging, logic", aiming at useful volume around Q3 2028. [same call](https://www.fool.com/earnings/call-transcripts/2026/10/22/tesla-tsla-q3-2026-earnings-call-transcript/) (2026-10-21) **speaker**
- Qualcomm Dragonwing IQ10: up to 700 TOPS; NEURA is the clearest design win, and Figure is reported to use Qualcomm for some unspecified part. [Forbes](https://www.forbes.com/sites/johnkoetsier/2026/12/16/qualcomm-wants-to-do-for-robots-what-it-did-for-smartphones/) (2026-12-16) **analyst** [search only]
- China: Chinese makers including Unitree, AgiBot, Galbot and UBTech have put Jetson Thor in their platforms. [Bresnick testimony, House Foreign Affairs](https://docs.house.gov/meetings/FA/FA19/20261209/119627/HHRG-119-FA19-Wstate-BresnickS-20261209.pdf) (2026-12-09) **primary**. US officials are reported to be weighing Jetson export limits; nothing is decided. [TokenPost](https://www.tokenpost.com/news/regulation/64823) (2026-12) **analyst** [search only]
- Domestic substitutes exist: D-Robotics S600 (reported 560 INT8 TOPS, not comparable to Thor's FP4 figure) and Huawei Ascend at UBTech; D-Robotics reportedly raised $400M. [TechTimes](https://www.techtimes.com/articles/327765/20260919/d-robotics-raises-400m-humanoid-chips-us-bans-chinese-robot-imports.htm) (2026-09-19) **analyst** [search only]
- China added its own licensing on some legged robots, joints, dexterous hands and robot training software, effective 2026-12-29. Most finished humanoids are exempt from the hardware part. [The Robot Report](https://www.therobotreport.com/china-imposes-export-controls-on-robotics/) (2026-12) **analyst** [search only]

### Latency, power and memory

- Analytical model (VLA-Perf), π0, no network delay: Thor 52.6 ms (19 Hz), RTX 4090 31.1 ms, H100 6.2 ms (162 Hz). A server, even a 4090 over Wi-Fi, usually beats on-device; on-device wins on 4G-class or distant-cloud links. On Thor the vision and language parts are memory-bandwidth bound. The model matched a real 4090 implementation at only 73-83%. [arXiv 2602.18397](https://arxiv.org/html/2602.18397v1) (2026-02) **primary**
- Same study: an 81B-parameter variant reaches about 9.6 Hz on a B100; Thor manages 2.1 Hz at 16.7B. [same](https://arxiv.org/html/2602.18397v1) **primary**
- Current frontier sizes are small by LLM standards: π0.7 is about 5B (4B backbone plus 860M action head), with a separate 14B-derived subgoal-image model running asynchronously. The paper does not say what hardware runs it. [arXiv 2604.15483](https://arxiv.org/html/2604.15483v1) (2026-04) **primary**. π1 is reported at 8B. [Unite.AI](https://www.unite.ai/pi-1-puts-robot-actions-at-the-center-of-foundation-model-training/) (2026-12) **analyst** [search only]
- DreamZero (14B world action model): 5.7 s per action chunk naive; 150 ms after optimization; real-time control at about 7 Hz on 2 GB200 GPUs. [arXiv 2602.15922](https://arxiv.org/html/2602.15922v1) (2026-02) **primary**
- 1X: a distilled version of its world model now runs entirely on the Thor in NEO's head, resampling at 4 Hz. [1X 2026 update](https://www.1x.tech/discover/1x-2026-update) (2026-12-29) **primary**
- Hybrid designs (occasional server calls plus a light local predictor) are being studied. [arXiv 2609.18663](https://arxiv.org/pdf/2609.18663) (2026-09) **analyst** [search only]

### Training compute

- Figure and Nscale: up to 100,000 Vera Rubin GPUs, $3.5B initial commitment, intent to pass $6B, first deployment in the second half of 2027. Nscale also invests in Figure. [Figure](https://www.figure.ai/news/figure-and-nscale-sign-strategic-partnership) (2026-09-03) **primary**. "Up to" is not installed.
- Figure says it plans over $1B on data and compute in the next 12 months. [The Rundown](https://www.therundown.ai/news/figure-nscale-100000-gpus-helix-humanoid-ai) (2026-09) **analyst** [search only]
- Physical Intelligence is reported to have raised $1.5B+ at $20.6B. [Unite.AI](https://www.unite.ai/physical-intelligence-raises-more-than-1-5b-at-20-6b-valuation/) (2026-12) **analyst** [search only]
- Tesla guides to more AI compute spend and depreciation; Cortex was not discussed on the Q3 call. [transcript](https://www.fool.com/earnings/call-transcripts/2026/10/22/tesla-tsla-q3-2026-earnings-call-transcript/) **speaker**
- NVIDIA: physical AI revenue "nearly tripled" year over year in Q3 and is on track to exceed $25B in FY2027. It is not a reported segment and includes much more than robots (autos among them). [Q3 FY27 call transcript](https://s201.q4cdn.com/141608511/files/content_files/NVDA-3Q27-Earnings-Transcript.pdf) (2026-11-17) **primary**
- NVIDIA Edge Computing revenue, where Jetson sits alongside workstations and PCs: $8.2B, up 42% year over year. Total revenue $115.8B, GAAP gross margin 74.8%. [CFO commentary](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm) (2026-11-17) **primary**

### How much new demand (all derived; inputs sourced, assumptions mine)

Memory. Micron says high-end humanoids need more than 100 GB of DRAM and expects "multiple millions" of humanoid and advanced industrial robots a year by 2030 (customer projections). [Micron prepared remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf) (2026-12-17) **primary**. 2026 DRAM capacity is put at 40 EB. [TrendForce citing Commercial Times](https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/) (2025-12-26) **analyst**.

| Robots per year | DRAM at 100-200 GB each | Share of 2026 capacity (40 EB) |
|---|---|---|
| 1M | 0.1-0.2 EB | 0.25-0.5% |
| 10M | 1-2 EB | 2.5-5% |

Capacity will be far larger by the time 10M robots ship, so the share would be lower. **derived**

Silicon dollars. 1M modules at $2,999-4,999 is $3-5B a year, before volume discounts. Large for Jetson, small for NVIDIA. **derived**

Offboard inference. If a π0-class H100 does 162 inferences a second and each robot asks 5-20 times a second, one GPU serves at most 8-32 robots, so 1M robots need roughly 30,000-125,000 H100s. This ignores queueing, batching and peaks, and uses the analytical figure. **derived**

World models. At DreamZero's 2 GB200s per robot, a 1M fleet is 2M GB200s, which nobody will pay for. So either such models are distilled by a large factor (1X's claim) or they stay a training and data tool. Watch this, more than parameter counts. **derived**

## B. Models and data

### Vision-language-action models from first principles

1. A robot policy is a function: camera images, joint readings and an instruction go in; the next second or so of joint targets comes out.
2. Writing that function by hand fails on clutter and novelty, so it is learned by imitation: record someone doing the task, train a network to predict what they did.
3. There is little robot data and a lot of internet images and text. So start from a vision-language model, which already knows what a mug is, and add an action output. That is a VLA.
4. Actions are continuous and there are several good ways to do a thing. Averaging them gives a bad motion. So the action head generates a whole chunk of movement by diffusion or flow matching (start from noise, refine in steps), rather than predicting one average.
5. Chunks also buy time: the model can think at a few hertz while the arm moves smoothly at 50.
6. A dual-system design splits a slow understander from a fast mover.
7. A **world action model** instead predicts future video and the actions together: imagine what should happen, then move to match. It learns physics from video, at much higher compute cost.
8. π1 goes a step further and pretrains with actions from the start instead of bolting them on (company claim). [Unite.AI](https://www.unite.ai/pi-1-puts-robot-actions-at-the-center-of-foundation-model-training/) (2026-12) **analyst** [search only]

### Where the data comes from

| Source | What it gives | What it lacks |
|---|---|---|
| Teleoperation | Exact actions on the exact body | Slow, costly, one body |
| Handheld grippers and gloves | Human speed, no robot needed | Body mismatch |
| Egocentric human video | Huge scale and variety | No forces, noisy actions |
| Simulation | Unlimited, safe, good for walking | Contact and friction are approximations |
| World models | Generated practice and evaluation | Can be wrong in plausible ways |
| Deployment (interventions, failures) | The cases that matter | Needs a deployed fleet |

- EgoScale: pretraining on 20,854 hours of egocentric video; action-prediction loss falls log-linearly with hours (R² 0.998), and average success improves 54% over no pretraining. Trials are small, about 10 per checkpoint. [arXiv 2602.16710](https://arxiv.org/html/2602.16710v1) (2026-02) **primary**
- HumanScale: at 5,000 hours each, human-video pretraining beat real-robot pretraining on unseen-task action loss by about 20%; on three real tasks, success went from 0% to 90% out of distribution against a no-ego-pretraining baseline. [arXiv 2606.20521](https://arxiv.org/html/2606.20521) (2026-06) **primary**
- Generalist GEN-1: pretrained on 500,000+ hours of human wearable data with no robot data, then about 1 hour of robot data per task. [Generalist](https://generalistai.com/blog/apr-02-2026-GEN-1) (2026-04-02) **primary**
- Figure Index: a phone app paying people to record tasks; 16M+ videos at launch, $15M paid out. [Figure](https://www.figure.ai/news/introducing-index) (2026-08-25) **analyst** [search only]. By September it produced 35 minutes of data per second. [Figure](https://www.figure.ai/news/figure-and-nscale-sign-strategic-partnership) **primary**
- Tesla says it lacks a car-fleet equivalent for Optimus, wants 10,000-20,000 robots doing self-play, and bootstraps from watching humans. [Q3 call](https://www.fool.com/earnings/call-transcripts/2026/10/22/tesla-tsla-q3-2026-earnings-call-transcript/) (2026-10-21) **speaker**
- China prices per effective hour (one vendor's estimate): egocentric RMB 100-150, handheld-gripper 200-250, robot teleoperation 300-500; others quote 500-1,000 for teleoperation. [search summary of Chinese data-market coverage](https://hellochinatech.com/p/china-robot-training-data-cost) (2026) **analyst** [search only]
- DreamZero used about 500 hours of teleoperation for one robot's pretraining and adapted to another with about 30 minutes. [arXiv 2602.15922](https://arxiv.org/html/2602.15922v1) **primary**

### Measured success and reliability

| Result | Number | Conditions | Source, tier |
|---|---|---|---|
| Generalist GEN-1 | ~99% average (GEN-0 64%, scratch 19%) | Tasks the company chose to report | [company](https://generalistai.com/blog/apr-02-2026-GEN-1), 2026-04, primary |
| π0.7 | often above 90% seen, 60-80% unseen | Company evaluation; shirt folding 80% against 80.6% for a human teleoperator | [paper](https://arxiv.org/html/2604.15483v1), 2026-04, primary |
| RoboDojo real-robot board | π0.5 12.8%, GR00T N1.7 1.7%, human teleoperation 100% | 18 tasks, 10 trials each, frozen 2026-07-03; older models than the frontier | [paper](https://arxiv.org/html/2607.04434v1), 2026-07, primary |
| DreamZero, unseen tasks (DROID) | 22.5% success (π0.5 7.5%, GR00T N1.6 12.5%) | Authors' own comparison | [paper](https://arxiv.org/html/2602.15922v1), 2026-02, primary |
| Gemini Robotics 2, on humanoid | pick from table 68.4%, floor 45.7%, shelf 76.3%; multi-finger 32-92% | Company; screwing in a bulb 36%, unscrewing 92% | [DeepMind](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/), 2026-07-30, primary |
| Gemini On-Device 2, new robots | 53.3% (SO101), 75.6% (Dexmate) at the high end of the data curve | Company; trusted testers only | [model card](https://deepmind.google/models/model-cards/gemini-robotics-on-device-2/), 2026-07, primary |
| Figure Helix 2.5 | 56% against 9% from scratch | 30 unseen homes, three chores, whole task must finish | [Figure](https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization), 2026-09-17, primary |
| π0.5 over hundreds of trials | ~83% cube stacking, ~23% cloth flattening | Outside test platform | [REPEAT](https://arxiv.org/html/2612.30665v1), 2026-12-18, primary |
| Same, after real-robot RL | 80% to 94% on cube-in-hole | 700 rollouts, 52 human interventions | [REPEAT](https://arxiv.org/html/2612.30665v1), primary |
| RoboChallenge Table30 V2 leader | 43.33% success | Submitters host their own inference | [aggregator](https://www.benchmarkalmanac.com/benchmarks/robochallenge/), 2026-12, analyst [search only] |
| π1 "task horizon" | 6 min 53 s (π0.7 39 s) | Company metric: task length at 50% progress | [Unite.AI](https://www.unite.ai/pi-1-puts-robot-actions-at-the-center-of-foundation-model-training/), 2026-12, analyst [search only] |

- Industrial use may need 99%+, and proving the difference between 90% and 95% takes roughly 430 trials per policy. Most published results use 10-20. [REPEAT](https://arxiv.org/html/2612.30665v1) **primary** (the comparison with typical trial counts is **derived**)
- At 99% per step, a 20-step job finishes cleanly about 82% of the time, if steps fail independently and nothing retries. **derived**
- No humanoid maker I found publishes intervention rate or mean time between failures. **analyst** [search only]

### Open against closed

- Open: openpi (π0, π0.5) under Apache 2.0; GR00T N1.7 weights under NVIDIA's model license allowing commercial use. [comparison](https://voxel51.com/blog/vla-models-compared) (2026) **analyst** [search only]. GR00T 2's release and license are unclear. [status page](https://physicalailab.io/en/nvidia-groot-n2-vs-n17/) (2026-12) **analyst** [search only]
- China: Ant's LingBot-VLA 2.0, 6B, open, trained on 50,000 hours of robot data and 10,000 of human video. [MarkTechPost](https://www.marktechpost.com/2026/07/08/lingbot-vla-2-0/) (2026-07-08) **analyst** [search only]
- Closed or gated: Gemini Robotics 2 VLA and On-Device (early access only; the ER 2 planner is public through the API) [DeepMind](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/) **primary**; π1 by partner API; Helix and Tesla in-house.

### Model layer or hardware layer

- Skild says it passed $100M ARR ten months after first deployment, with 60+ paying customers and $50M recognized; it does not define ARR. It claims each deployment improves the shared base model. [Skild](https://www.skild.ai/blogs/skild-crosses-100m-arr) (2026-09-10) **primary**
- L.E.K.: embodied data is the moat; vertical integration is rational now because controlling hardware is how you capture force, tactile and intervention data; value may move to fleet operations, orchestration and cross-hardware models if interfaces standardize. [L.E.K.](https://www.lek.com/insights/technology/humanoid-robotics-assessing-where-value-may-accrue-physical-ai) (2026-10-14) **analyst**
- Same: Chinese humanoid average prices fell 93% from 2020 to 2025, to about $58,000; about 19,100 units shipped globally in H1 2026. [L.E.K.](https://www.lek.com/insights/technology/humanoid-robotics-assessing-where-value-may-accrue-physical-ai) **analyst**

My read (all **derived**, low confidence):

- **Against a model toll booth:** at least eight credible model lines, open weights from the US and China, and NVIDIA giving models away to sell chips. Recipes (human video plus a little robot data) spread fast through papers.
- **For one:** reliability, not capability, is what customers buy, and reliability comes from a long tail of failures that only deployments reveal. Whoever gets there first on a task could compound.
- **So the power likely sits with whoever owns the deployment and its failure data.** That can be an integrator (Figure, Tesla), a model firm with real deployments (Skild), or a large customer that keeps its own data. A fourth outcome is that Google or NVIDIA turns the model into a platform.
- **Time shape:** 2027-2032, compute and memory earn most; model firms spend. 2032 on, if reliability crosses about 99% on broad tasks, value shifts to fleets and services. Bodies face Chinese price pressure throughout.
- **What would change my mind:** a model firm with audited gross margins above software-like levels across many robot brands (model layer wins); or an open model matching closed ones on an outside real-robot benchmark (model layer is a commodity).

## Companies

| Name | Ticker / private | Layer | Position | Funding or margins | Key risk |
|---|---|---|---|---|---|
| NVIDIA | NVDA | Robot SoC, training, sim, open models | Thor in US and Chinese humanoids; physical AI on track for $25B+ FY27 | 74.8% GAAP gross margin, Q3 FY27 ([filing](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm)) | Jensen Huang resigned 2026-11-12; Colette Kress is interim CEO ([transcript](https://s201.q4cdn.com/141608511/files/content_files/NVDA-3Q27-Earnings-Transcript.pdf)). Jetson export limits; custom silicon |
| Tesla | TSLA | Full stack, own chip | Early Optimus production; external delivery about end 2027 | Not split out | Hands, AI architecture still open (company says so); schedule; chip and memory supply |
| Micron | MU | DRAM | Says it has strong robotics engagements; LPDDR for edge | 86.7% GAAP gross margin, FQ1 27 ([8-K](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000042/a2027q1ex991-pressrelease.htm)) | Memory cycle; robots too small to matter for years |
| SK hynix, Samsung | 000660.KS, 005930.KS | DRAM; Samsung also fabs AI5 | Supply both HBM and LPDDR | Not checked | Memory cycle |
| TSMC | TSM | Foundry | Thor and part of AI5 | Not checked | Taiwan; Terafab and Samsung take some |
| Qualcomm | QCOM | Robot SoC | IQ10; NEURA design win | No robotics revenue disclosed | Late against Thor's software stack |
| D-Robotics / Horizon Robotics | private / 9660.HK | Chinese robot SoC | Main domestic Jetson substitute | D-Robotics reported $400M round | Performance and software gap |
| Google DeepMind | GOOGL | Model, planner API | Gemini Robotics 2; partners Apptronik, Boston Dynamics, Agile | Not split out | Early access only; no hardware or fleet of its own |
| Physical Intelligence | private | Model | π series; open π0/π0.5, API for π1 | ~$20.6B valuation reported; reported no revenue (Oct 2026) | Open and rival models erode price; no fleet |
| Skild AI | private | Model, some deployment | Cross-body brain; 60+ customers | $14B+ valuation (Jan 2026); claims $100M+ ARR | ARR undefined and unaudited; integration-heavy revenue |
| Figure | private | Full stack | Helix, Index data, own compute deal | $39B valuation (Sep 2025) | Compute commitment large against capital raised; reliability |
| 1X | private | Full stack, home | Onboard world model; friends-and-family deliveries | Not checked | Home is the hardest setting; no published success rates found |
| Generalist | private | Model | GEN-1, wearable-data recipe | Not checked | Self-reported results |
| Unitree | 688836.SS (one source) | Body, some models | Volume leader among Chinese makers; 2025 revenue RMB 1.7B | IPO ~$9B ([CNBC](https://www.cnbc.com/2026/08/06/chinese-humanoid-robot-maker-unitree-prices-ipo-at-9-billion-valuation.html), search only) | US restrictions; DoD 1260H list; Jetson dependence |
| Ant Group (Robbyant) | private | Open model | LingBot VLA and touch | Parent-funded | No clear way to charge |
| Nscale | private | Training cloud | Figure's compute provider and investor | Not checked | Customer is a pre-scale robot maker |

## Updates to the April and September 2026 research

- "Onboard only" holds for shipped humanoids, but server inference can be faster than Thor. Factories with good Wi-Fi may use it.
- The trigger "VLAs cross 100B parameters" is probably the wrong one. Frontier policies are 5-8B; compute pressure is coming from video world models.
- "Robotics pretraining is cheap" (OpenVLA 23k A100-hours) is stale at the frontier given multibillion compute commitments.
- AI5 is 96 GB, not up to 192 GB.
- The humanoid Jetson volume "second-order bull driver" is real but small in dollars.

## Disagreements between sources

- **Success rates:** company results of 80-99% against 12.8% best on RoboDojo. Different tasks, models, trial counts and adaptation, so they do not contradict each other strictly, but the gap is the story.
- **Server or onboard:** VLA-Perf favors servers; DeepMind, 1X and Figure ship onboard for dropouts and reliability.
- **Teleoperation price:** RMB 300-500 against 500-1,000 per hour; wages reported far lower.
- **AI5 memory:** 72, 96 and 144 GB all circulate; 96 GB is the latest I found.
- **Where value goes:** "model is the prize" newsletters against L.E.K. (integration now, maybe software later) and others calling fleet data and cost the moat.
- **Humanoid forecasts:** 2035 annual shipments from about 700,000 (Interact Analysis) to 2.1M (Yole); Berg says 26M in 2040. [search summary](https://www.isa.org/web/acom/article/humanoid-robot-revenue-reach-15bn-2035) **analyst** [search only]
- **GR00T N2 and GR00T 2:** unclear whether they are the same thing, or released.

## Could not verify

- π1 and π0.7 task-horizon figures against Physical Intelligence's own π1 post or report (pi.website returned HTTP 429). π1 data hours and training compute not found.
- Physical Intelligence's December raise and Skild's revenue against any audited source.
- What hardware runs π0.7, π1 or Gemini On-Device 2.
- Tesla Optimus model size; status of "Digital Optimus"; Cortex capacity today.
- Figure Index, Nscale side terms and Figure's $1B plan beyond the pages listed.
- NVIDIA robotics-only or Jetson-only revenue. Qualcomm robotics revenue.
- Any published intervention rate or mean time between failures for a humanoid deployment.
- Actual volume of LPDDR going into robots, and actual Thor volume prices.
- The 40 EB DRAM figure is secondhand and describes capacity, not shipments.
- No independent estimate of robotics training or inference GPU demand for 2030 or later.

## Questions this raises for the thesis

1. Is the robot trade a compute trade at all? On these numbers onboard silicon and LPDDR are a small add-on to the AI datacenter trade for years. Should robotics be judged on actuators, materials and fleets instead?
2. Do world models distill well enough to run on one chip? If not, does inference move to a server rack in each factory?
3. Does human-video data scale keep paying beyond tens of thousands of hours on real success rates, or only on prediction loss?
4. If human video is the main fuel, who owns it? A phone app can collect it, so is data a moat or just a budget?
5. What reliability does each job need, and which jobs tolerate 95% with a cheap retry? That sets the order of markets.
6. Can a model firm charge per robot-hour once Google, NVIDIA and Chinese labs offer alternatives?
7. How exposed are Chinese makers to a Jetson cutoff, and how exposed is NVIDIA's robot revenue to China?
8. Over 30 years, does the customer (the factory or warehouse owner) keep the data and squeeze everyone else?

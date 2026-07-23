# Dylan Patel on Invest Like The Best — "The Supply and Demand of AI Tokens"

> The **April 23, 2026** Patrick O'Shaughnessy interview with Dylan Patel. This is the *newest* public Dylan interview — taped days after Opus 4.7 launched, before Mythos is public, and just as SemiAnalysis crossed $7M/yr in internal Claude Code spend (~28% of their salary expense, on trajectory to cross 100% by EOY). The conversation updates several load-bearing numbers from the March 13, 2026 Dwarkesh episode.

## Source metadata

- **Podcast:** Invest Like The Best (Patrick O'Shaughnessy, Positive Sum)
- **Episode title:** "The Supply and Demand of AI Tokens | Dylan Patel Interview"
- **URL:** https://www.youtube.com/watch?v=LF3aUIM57uw
- **Publication date:** April 23, 2026
- **Length:** 45:33 (2,733 s)
- **Host:** Patrick O'Shaughnessy (CEO, Positive Sum; prior host of *Invest Like The Best*)
- **Guest:** Dylan Patel (founder/CEO, SemiAnalysis)
- **Episode chapters (official):**
  - 00:00 — Intro
  - 01:00 — Surging AI Spend
  - 10:27 — Token Demand
  - 16:21 — When Ideas Are Cheap and Execution Is Easy
  - 20:46 — Model Hoarding
  - 22:34 — Robotics
  - 27:03 — The Compute Bottleneck
  - 30:26 — The AI Permanent Underclass
  - 31:39 — Supply Chain Reality
  - 37:47 — CPUs
  - 42:54 — Predictions: Public Backlash

**Extraction method.** `yt-dlp --write-auto-sub` for English auto-captions (~480 KB VTT). Cleaned via a Python script that de-dupes YouTube's progressive-build caption artifacts using a tail-overlap algorithm and buckets text by official chapter. Result: ~9,700 clean words preserving chapter structure. Auto-caption fidelity: high on substance; some mis-spellings (e.g., "Olaflin" = O'Laughlin, "enthropic" = Anthropic, "tokconomics" = tokenomics). All quotes below cleaned for readability but not paraphrased.

**Relationship to existing KB.** This is the newest Dylan source and **supersedes several numbers** in `sources/compute-trades/dwarkesh-dylan-patel.md` (March 13, 2026). Six weeks later, the numbers have moved — and moved further toward the bull case. Cross-reference notes below.

---

## 1. The $7M-per-year internal case study (the most tangible new datapoint)

Dylan opens with his firm's own spend. This is **a 14-person information-services firm as a leading indicator**:

- Last year: "tens of thousands of dollars" on AI subscriptions (ChatGPT, Claude, scattered tools)
- January 2026: spend "started to inflect and rocket"
- Signed enterprise contract with Anthropic
- **Current run-rate: $7M/year** (up from $5M "last week")
- **Salary expense: $25M → spend is 28% of salary**
- Trajectory: "if this continues, we'll spend more than 100% by end of year"

Quote worth keeping:

> "If this person can do the work of five to 10 to 15 people using Claude Code, then all of a sudden I should probably cut people. But right now, I think the use cases are so broad. I don't have to hire nearly as fast and I can spend a lot more on AI and it works and we just grow faster."

### The two case studies he walks through

**The chip reverse-engineering lab.** SA has a reverse-engineering lab in Oregon with SEMs and other microscopes. One engineer, ~$2K of Claude tokens, built a **GPU-accelerated application** (runs on their Coreweave server) that takes an image of a chip and overlays every material — copper, tantalum, germanium, cobalt — so finite element analysis of the stackup is fully visual via a dashboard GUI. Engineer previously at Intel: "that was an entire team's job."

**The economist.** One analyst (Malcolm, ex-major-bank) "where their economist department was 100 or 200 people" built:
- An API-fed aggregator (FRED + employment + other macro data)
- Auto-regressions over deflation/inflation impact
- **A full grading rubric over all 2,000 BLS task categories** for "which can be done by AI"
- A **new eval benchmark** of language models across those 2,000 tasks
- "Phantom GDP" analysis (see §3)

"This would have taken a team of 200 economists a year."

**The energy-grid scraper.** Jeremy at SA (data center / industrial lead). 3 weeks, ~$6K/day spend:
- Scraped every US power plant
- Scraped every transmission line above a threshold voltage
- Built a full US grid map with demand sources
- Dashboard showing micro-region surpluses/deficits
- Customers (energy traders) said "this is better than XYZ company" — a 100-person company that had been building the equivalent for a decade

### Why this matters as a leading indicator
SA is *not* an AI company. They are an information-services/semis research firm. If AI spend at 28% of salary is the trajectory for an information-services firm **this year**, the model for other information-heavy firms (banks, law firms, consulting, research, asset managers) is: **this is the 2026 diffusion curve**.

---

## 2. Anthropic margins and ARR — the huge update vs March

The March 2026 Dwarkesh episode used ~35% GM as the Anthropic baseline (The Information-leaked funding docs). **Dylan has now revised that to a floor of 72%.** This is the single most important numerical update in the interview.

### Dylan's updated math

> "If you take a step back and look at the macro lens — Anthropic has gone from $9B revenue to what they're at, $35-40B now. Probably by the time this airs, $40-45B ARR. **Their compute has not grown to the same degree.** If you do the calculations and you assume they didn't decrease their research and development compute — they clearly didn't, they released Mythos, they have Opus 4.7, so they clearly didn't decrease their research compute spend — then even if you assume all incremental compute they've gotten has gone towards inference, **their margins are at a floor of 72%.** In reality, some of that incremental compute went to research and development. It may be higher than 72% gross margins."

> "At the start of the year they started around 30-something percent gross margins. Where on earth does a business like this grow margins like that?"

### ARR trajectory updates (vs March episode)

| Date | ARR | Monthly incremental | Source |
|------|-----|---------------------|--------|
| End of 2025 | $9B | — | Previously disclosed |
| March 2026 (Dwarkesh) | ~$20B | $4B (Jan) → $6B (Feb) | `dwarkesh-dylan-patel.md` |
| **April 23, 2026 (this ep)** | **$35–40B, headed to $40–45B "by the time this airs"** | **"adding $10 billion a month"** | This interview |

**"Adding $10 billion a month"** is the new monthly-incremental figure. In March it was $6B. Six weeks later it's $10B. Monthly adds *accelerating*, not merely compounding.

### Why margins can expand despite scale
> "It's in principle — their demand is so high. They're able to cut back on usage limits, rate limits, all these things. What really matters is having an Anthropic rep and an enterprise contract."

Translation: tokens are *so* scarce that Anthropic can *withdraw free-tier generosity* and direct more capacity to paying enterprise. That's margin expansion through demand-side rationing.

---

## 3. "Phantom GDP" — a framework worth owning

Dylan credits his economist Malcolm with the term. The claim:

> "Output can go up but because cost falls so much, actually GDP theoretically shrinks. Phantom GDP — the real economic value is not being captured in official statistics."

Concrete illustration: Dylan's own case. The tokens SA buys get transformed into better information which SA sells at a discount to what information used to cost. The economic value flowing through the economy is *much higher* than the measured GDP produced by SA.

> "It's clearly by every subjective metric amazing. But where is the phantom GDP? What is the phantom GDP? How do we track the real economic [value]?"

### Why it matters for the thesis
If official GDP understates the AI-driven output, the standard macro indicators the market uses to judge overbuild risk (revenue-per-compute-dollar, GDP growth) are **structurally too low**. This is an argument that the capex cycle looks more defensible than consensus financials imply — because a lot of the value is accruing invisibly (cheaper outputs, smaller teams doing more, consumer surplus).

---

## 4. Mythos and the "Earwig" problem — model hoarding

The most important strategic update in the interview.

### What Mythos is
- Anthropic's next-frontier model, internally available **since February 2026**
- Publicly still not released as of April 23, 2026
- "Potentially the biggest step up in model capabilities in the past 2 years"
- **Cost: 5–10× the token cost of Opus 4.7**
- Released selectively — Dylan specifically calls out **cyber customers**

### "They actually made the public version worse at cyber"
> "They explicitly said in the model card, hey we actually preferentially made it worse at cyber, I don't know if you read that."

This is an RSP (Responsible Scaling Policy) detail that matters: **Anthropic is deploying materially weakened versions publicly while serving the full-capability model to select enterprise customers**. Dylan trolls this by calling the program "Earwig" or "Glasswig."

### The capability jump
Dylan frames it in terms of Anthropic's own "software engineer level" framework:
- Anthropic's stated end-of-2025 goal: **L4 software engineer**
- Opus 4.6 largely hit that bar
- **Mythos (available internally Feb 2026): L6 engineer**
- L4 is "pretty new"; L6 is "quite well experienced"
- **"In two months they've gone from L4 engineer to L6 engineer."**

Release cadence: "Anthropic's release cadence has compressed. OpenAI's release cadence has compressed."

### Why Mythos isn't public yet
> "It's so good that they're like, don't want to release it, even though they already announced the price to their people and they did a selective release for cyber."

### Dylan and Leopold begging on their knees
> "One of my funniest memories in the past month and a half is myself and a buddy of mine, Leopold, being on our knees in front of an Anthropic co-founder begging him for access to Mythos, and then pretending it doesn't exist because we knew it existed."

### The hoarding thesis (most important strategic frame)
> "Models will have less broad and less broad deployment. I know OpenAI and Anthropic are like 'we want to have great AI for everyone.' AI is very expensive. Who's going to pay for the trillion dollars of infrastructure? People who have money and can build useful things with AI. And then you don't want people to distill your models. So you release them to a fewer and fewer set of customers."

### The Ken Griffin hypothetical
Dylan spins out the natural extreme:

> "Ken Griffin of Citadel signs a deal with OpenAI/Anthropic: 'I'll buy the first $10 billion worth of tokens each year. Whenever you release the model, I'll spend the first 10 billion tokens and then everyone else can get the model after that.' Well, now he's going to crush everyone in the market."

Investment implication: the concentration of *capability access* (not just compute) is a new vector of industrial concentration. Top banks already get Mythos for cybersecurity. The asymmetry widens over time.

---

## 5. "Scaling laws still work" — confirmation in the data

Dylan confirms, per Mythos, that scaling laws are intact:

> "Mythos is a materially larger model. Whether or not it's what chip it's trained on is not really relevant. It's the scale. Yes, Mythos is a significantly larger model. It's proof that the scaling laws still work. Everything about it shows the trend line continues — more compute into model makes model better."

Additionally:

> "Along the whole way we're also getting these compute efficiency wins. If I want X capability tier model every 6 months, that cost is dramatically decreasing. But then if I scale it up massively, I get a humongous capability jump as well."

This contradicts any residual "scaling has plateaued" narrative that floated after GPT-4.5.

### The OpenAI vs Anthropic posture split
- **OpenAI:** "taking a more sensible principled approach to scaling in small steps"
- **Anthropic:** "really went for a huge jump" (Mythos)

But Anthropic now facing **compute-constraint regret**:

> "Dario used to gloat about how OpenAI was being too aggressive on compute and Anthropic was more sensible in their scaling. And now Anthropic is like, we should have — I wish we had a lot more compute."

This ratifies the "Anthropic screwed the pooch on compute commitment" thesis from the March Dwarkesh episode.

---

## 6. The compute bottleneck — a sharper articulation

Dylan's refined framing this episode:

> "Economic value that the best model can deliver is growing faster than our ability to actually serve those tokens to people via the infrastructure. And so this gap will continue to grow and the model labs will continue to have expanding margins until people in the hardware supply chain are like, 'wait no, why don't I just jack up my margins?'"

### The tier 1 / tier 2 / tier 3 lab frame
> "It's pretty clear even the tier-2 lab is going to be sold out of tokens, let alone the tier-1 lab. The tier-1 lab will have better margins, but the tier-2 lab will be sold out, and probably the tier-3 lab will also be close to sold out."

Translation: **the entire frontier-lab cohort is compute-constrained, not demand-constrained**. Even if Anthropic (tier 1) has better margins than OpenAI (arguably tier 1 still), OpenAI will still sell every token it serves. And Google / xAI / Mistral will too.

### The linear-vs-exponential demand frame
> "Let's say a 4.6-Opus-tier model the economy would spend $100 billion on by end of year. I don't think that's unreasonable. It's spending $40 billion right now. That's a linear extrapolation, not an exponential. **To get the exponential, you need the better models.**"

Sharp point: the current $40B Anthropic ARR is on a "linear diffusion" curve for the Opus 4.6 tier. The exponential comes from new capability tiers landing. Both are in play simultaneously.

---

## 7. H100 life extension — confirmed again, sharper

> "There are clusters now — 3- or 4-year-old Hopper clusters — re-signing for 3 or 4 more years. There's A100 clusters re-signing for another couple years. So the useful life is clearly not 5 years. **It's maybe even 7 or 8 years.**"

And on the rental-price side:

> "Prices are going up on that renewal. So in effect the gross margin was not 35% on a cluster, it's beyond that. Margins are expanding in the cloud layer."

This reinforces the H100-appreciation thesis from the March Dwarkesh and directly buries the Burry GPU-depreciation short further.

---

## 8. Supply chain — what's sold out

Beyond the core GPU / HBM / ASML story, Dylan enumerates sold-out adjacent inputs:

| Input | Status / detail |
|-------|-----------------|
| **DRAM** | "Will double or triple from here still" even on current consensus. 20–30%/year capacity growth ceiling (low-double-digit for NAND). Incremental capacity signaled late 2025 **doesn't arrive until late 27 / early 28** |
| **Logic (TSMC)** | Only "single-digit % price increases" so far because TSMC is "good people" — but CapEx guidance rising fast |
| **TSMC capex 2026** | $57.4B (already revised up from $56B); Dylan: "may up it slightly more" |
| **TSMC capex 2028** | **~$100B is a real possibility** (implies massive downstream flow-through to Lam, Applied Materials, ASML, MKSI) |
| **ASML** | "Completely sold out — they need Carl Zeiss to expand faster" |
| **Copper foil** (PCBs) | Sold out, prepayments required |
| **Glass fibers for PCBs** | Sold out |
| **Lasers** | Sold out, niche supply chain |
| **CPUs** | Completely sold out — see §9 |
| **FPGAs** | **120 FPGAs per next-gen AI rack** (SA's own research) |

### The cadence mechanism across all inputs
> "Margins continue to go up. You see this across the whole supply chain. ASML completely sold out. Everywhere along the chain everyone's either sold out and margins are going up or they're getting prepayments — increases the return on invested capital because the invested capital is lower."

**Prepayment ROIC expansion is the new mechanism worth tracking.** Even where reported GM doesn't move much (TSMC's single-digit price increases), the cash cycle is compressing to the supplier's favor.

---

## 9. CPUs — the overlooked bottleneck

This is a completely new thread from Dylan. CPUs are sold out and he explains the two drivers:

### Driver 1: Reinforcement-learning environments
> "When you're doing reinforcement learning, CPUs are very critical. You put all the internet data into the model, then you put it in this environment. The model tries stuff out, and there is an environment which scores whether or not what it tried out is successful. These environments can be anything — hey, check if the text was output in the right way, structured outputs... or hey, I want you to open this file, change it, edit it, update it, submit it to this website... I want you to open up this physics simulation from Siemens and edit this CAD model. **The environments run on CPUs. They don't run on GPUs. They don't run on ASICs.**"

### Driver 2: Serving agent output
> "Once you have these great models and you're deploying them, those models are generating code — that useful output doesn't go from a GPU straight to the human brain. It goes from a GPU or an ASIC through to a deployed app that you're deploying somewhere that actually just runs on CPUs."

Translation: every line of code Claude Code writes needs a CPU to run on somewhere. Vercel/AWS/GCP backend instances for the agent-generated code are CPU demand that scales with agent output volume.

### Investment implication
The thesis now includes a CPU leg that wasn't prominent before. **Graviton, Epyc, Xeon, Ampere, Grace** — anything that runs the RL environment and the downstream app runtime. TSMC's preference for Graviton allocation over Trainium (from the March Dwarkesh episode) takes on new meaning: **CPU allocation is where TSMC is happy because demand is secular and stable, not speculative.**

---

## 10. Robotics — the next demand leg

> "There's this concept of software-only singularity. But the vast majority of the world is physical. You can see the world orient around hardware, not software. That's why I think software-only singularity is just a blip."

### Why robots have been hard
> "Current robot models — VLAs (vision language action models), very popular right now — are probably not going to be the thing that ultimately scales. They are inefficient in data, and we can't scale the data for them fast enough."

### What's coming
> "There is going to be some way to large-scale pre-train robot models — just like humans see all this data throughout their lives. Humans are sample-efficient. One example, two examples, we're good. **In the next 6 to 18 months we'll start seeing real breakthroughs in robotics that enable few-shot learning.**"

### What happens then
> "Niche robots just for cleaning chalkboards. A rental service, or a model package that you download onto your standard robot. There will be a huge explosion in physical good acceleration and deflationary effects there. That's ultimately going to keep token demand going crazy."

**New timeline:** robot demand leg begins to inflect 6–18 months from April 2026 = **Oct 2026 – Oct 2027**.

---

## 11. "The AI permanent underclass" — Dylan's class frame

This is the rhetorical hook of the episode and it's sharper than it sounds.

> "There are three different problems. Using more tokens, generating value from those tokens, and capturing value from the value you created from the tokens. If you don't do these three things, you'll never escape the permanent underclass — i.e., as models continue to skyrocket in capability and the concentration of resources happens."

The layered argument:
1. You must *use* more tokens (be in the wave)
2. You must *generate value* from those tokens (point them at the right thing — SA's chip lab and grid scraper examples)
3. You must *capture* the value (customer relationships, product moats, pricing power)

Individuals who skip step 1 ("I'll just work 1 hour a day instead of 8") are the underclass Dylan means. For firms, the parallel is: if you don't buy Mythos (or the tier of model that unlocks the next productivity step), your competitor will.

This feeds the **model-hoarding investment thesis** directly. It's not just price — it's *access*.

---

## 12. Public backlash prediction

The only prediction Dylan makes when asked what he expects in 3 months:

> "Large-scale protests. Against Anthropic and OpenAI. People hate AI. AI is less popular than ICE, less popular than politicians."

Evidence he cites:
- **Sam Altman had a Molotov cocktail thrown at his house twice in two weeks.** Comments cheering it on.
- Pew survey (per Dylan): AI is less popular than politicians.
- Capex concentration (trillions of dollars of infrastructure) = visible target.

### Dylan's critique of the AI CEOs
> "First of all, Sam Altman and Dario have to stop getting on interviews. They're so uncharismatic. Every interview they do is like, wow, normal people are going to hate you even more. Sam being on Tucker Carlson probably made all Republicans hate OpenAI."

### What the industry should do
> "They need to start showing uplifting things that can be done with AI. They need to stop talking about how the capabilities are going to change the whole world constantly, because then people are going to get fear of that capability because they have no connection to it."

Investment implication: a material political/regulatory backlash in 2026–27 is now a **named risk** from the most plugged-in analyst. The risk framework in `perspectives/compute-trades/investment-thesis.md` flagged "regulatory" as low-probability — Dylan's signal here suggests the likelihood has increased.

---

## 13. What Dylan says he *doesn't* know (the research gap)

Patrick asks the best question of the interview: what do you wish you knew?

> "The hardest area is understanding tokenomics. We have a really tremendously good insight into how much it costs to run infrastructure, what the cost of tokens are, what the cost of models are, what the margins of these labs are. **But the usage and adoption is what's really difficult to model.** In January we had crazy estimates for February — Anthropic smashed them. February we had crazy assumptions for March and they smashed them. Everyone sees the number of $10 billion and they're like, 'how do they add $10 billion in revenue? Who is using all these tokens? Why are they using them? What are they building with them?' And then more importantly, how is that actually diffusing into the economy? And what value is that generating?"

**This is SemiAnalysis's own acknowledged blind spot.** The supply side they track tightly. The *adoption curve and value creation* is underdetermined. The Tokenomics Model (paywalled product) is their attempt to close this gap.

---

## 14. Quotable claims (investment-thesis citations)

Numbered for citation.

**1. Surging internal spend:**
> "We're spending $7 million a year now on Claude Code at the current rate, versus our salary expense being in the neighborhood of $25 million. We're north of 25% of spend on Claude Code as a percentage of salary. If this trajectory continues, we'll spend more than 100% by the end of the year."

**2. Anthropic gross margin floor (updated):**
> "Even if you assume all incremental compute they've gotten has gone towards inference, their margins are at a floor of 72%."

**3. Anthropic ARR (updated):**
> "Anthropic has gone from $9 billion revenue to $35-40 billion now. Probably by the time this airs, $40-45 billion. Adding $10 billion a month."

**4. Model hoarding thesis:**
> "Models will have less broad and less broad deployment. You release them to a fewer and fewer set of customers."

**5. Mythos capability jump:**
> "L4 is like pretty new. L6 is like quite well experienced. Anthropic said the model internally was available in February. In two months they've gone from L4 engineer to L6 engineer."

**6. Release cadence compression:**
> "Anthropic's release cadence has compressed. OpenAI's release cadence has compressed."

**7. Scaling laws intact:**
> "Mythos is proof that the scaling laws still work."

**8. Ideas are cheap / execution is easy:**
> "What used to matter a lot was execution was very very difficult and ideas were cheap. Now ideas are cheap and plentiful but execution is very easy. So really only the good ideas are the ones that can justify the spend on super cheap implementation."

**9. All tier labs sold out:**
> "Even the tier-2 lab is going to be sold out of tokens, let alone the tier-1 lab. The tier-3 lab will also be close to sold out."

**10. Compute gap widening:**
> "Economic value that the best model can deliver is growing faster than our ability to actually serve those tokens. This gap will continue to grow and the model labs will continue to have expanding margins."

**11. H100 useful life (updated):**
> "The useful life is maybe even seven or eight years."

**12. DRAM doubling (updated):**
> "DRAM will double or triple from here still."

**13. TSMC capex forecast:**
> "Three years from now TSMC is going to spend $100 billion on capex. 2028 is a real possibility."

**14. The compute-bound demand frame:**
> "It's a linear extrapolation [to $100B on Opus-4.6-tier spend by EOY] — not an exponential. To get the exponential, you need the better models."

**15. The permanent underclass:**
> "If you don't use more tokens, generate value from those tokens, and capture value from the value you created from the tokens — you'll never escape the permanent underclass."

**16. CPUs are sold out:**
> "CPUs are completely sold out and demand is skyrocketing. Two main reasons: reinforcement learning environments, and serving the agent-generated code downstream."

**17. Robotics timeline:**
> "In the next 6 to 18 months we'll start seeing real breakthroughs in robotics that enable few-shot learning."

**18. Public backlash prediction:**
> "Large-scale protests. I think we'll see large-scale protests against AI in three months."

**19. Phantom GDP:**
> "Output can go up but because cost falls so much, actually GDP theoretically shrinks. It's phantom GDP — the real economic value is not being captured in official statistics."

**20. Supply chain prepayments:**
> "Everywhere along the chain everyone's either sold out and margins are going up or they're getting prepayments — which increases the return on invested capital because the invested capital is lower."

---

## 15. What changed vs the March 2026 Dwarkesh episode

| Variable | March (Dwarkesh) | April 23 (this ep) | Direction |
|----------|-------------------|---------------------|-----------|
| Anthropic GM | ~35% (funding-doc leak) | **72% floor** | Massive upside |
| Anthropic ARR | ~$20B | **$35-40B, headed to $40-45B** | Almost 2× in 6 weeks |
| Anthropic monthly incremental ARR | $4B Jan → $6B Feb | **$10B/month** | Accelerating |
| Hopper useful life | "not 5 years" implied | **7–8 years confirmed** | Confirmed |
| DRAM pricing | "double or triple" | "double or triple **from here still**" | Confirmed, more emphatic |
| TSMC 2028 capex | Not directly quoted | **~$100B "real possibility"** | New anchor |
| Mythos | Not mentioned | **Available since Feb; L4→L6 in 2 months** | Major new datapoint |
| Model hoarding | Implicit | **Explicit thesis** | Formalized |
| CPU bottleneck | Not a focus | **Sold out, explicit** | New leg |
| Robotics timing | Not discussed | **6–18 months** | New timing |
| Public backlash | Not discussed | **3 months — large-scale protests** | New named risk |
| "Phantom GDP" | Not mentioned | **New framework** | New mental model |

---

## 16. Where Dylan is hand-wavy or potentially overstated — internal red-team

Being honest:

**1. The 72% GM math ignores R&D timing.** Dylan backs into 72% by assuming compute grew less than revenue and that R&D compute didn't decrease. But R&D compute *probably also grew* (they shipped Mythos). If R&D compute grew by X and Dylan's "all incremental → inference" assumption underestimates R&D compute growth, the true inference GM is lower. The "floor of 72%" is a floor *conditional on* his compute-growth assumption. Flag for follow-up in paid SA reports.

**2. "TSMC $100B 2028 capex" is not sourced.** Dylan says "a real possibility." But going from $57B (2026) to $100B (2028) implies a ~75% cumulative CapEx growth in 24 months, far faster than historical. Either the supply chain (ASML, AMAT, LRCX) can absorb it — in which case they're massively under-priced — or TSMC can't actually spend that. Dylan doesn't resolve which.

**3. The "L4 → L6 in 2 months" framing uses Anthropic's own ladder.** We don't have an external validation of what L6 means. SWE-Bench? Terminal-Bench? Long-horizon eval? The 2-month compression is real (Opus 4.6 → Mythos) but the *magnitude* (L4 → L6) needs outside validation.

**4. The Pew-style "AI less popular than ICE" claim is under-sourced.** Dylan: "apparently AI is less popular than politicians. I'm confused how Pew surveyed this." He himself is skeptical. Don't over-weight the public-backlash prediction on this alone.

**5. "Phantom GDP" as a coined term.** Malcolm's framework is internally useful but no external academic citation yet. If it catches on it's powerful; if it doesn't it's an SA-internal shorthand.

**6. "Mythos preferentially made worse at cyber."** Dylan is reporting a model-card claim from a version most listeners can't verify. He says he knows it exists; most of us can't check.

**7. The "Ken Griffin $10B token monopoly deal" hypothetical is rhetorical.** It's not claimed to have happened. It's a thought experiment about where hoarding leads.

**8. Robotics timeline is un-backed.** "6 to 18 months" for few-shot breakthroughs is a *big* claim. VLAs have disappointed for 2+ years. No paper or lab cited.

**9. The internal spend figures are real but the extrapolation to "100% of salary by EOY" assumes linear continuation.** SA might hit a natural ceiling on how much token spend can productively absorb. The $7M → $25M+ trajectory is not obviously linear.

**10. The protest prediction is an opinion, not a data point.** 3 months from April 23 = late July 2026. Mark the calendar; calibrate forecasting accuracy.

---

## 17. Implications for our compute-trades blog post

### Updates to bake in (the blog is dated April 22, 2026 — one day before this episode)

1. **Anthropic ARR trajectory** needs updating from "$4B/$6B monthly" to **"$10B monthly"** with the **72% GM floor** instead of 40–46% blended. This is material enough to update the demand-side section and the margin-stack frontier-lab row.

2. **"All tier labs sold out" frame** is a sharper articulation than what's currently in the post. Worth adding to the thesis or demand section.

3. **CPU bottleneck** is a completely new leg that deserves its own callout — possibly a satellite position (ARM or x86 hyperscaler CPUs) beyond just "networking / optical / power."

4. **Model hoarding thesis** is a new strategic frame. "Models will have less broad and less broad deployment" directly supports the capability-stratification argument that underlies the "permanent underclass" thesis. Good material for the "Where margin flows" section.

5. **Mythos and scaling laws** — worth one sentence that scaling laws are explicitly confirmed as still working by the most recent model generation.

6. **H100 7-8 year useful life** (vs "not 5 years" previously) sharpens the GPU-appreciation argument.

7. **TSMC 2028 $100B capex possibility** is a massive anchor for the downstream supply-chain beneficiaries (AMAT, LRCX, ASML, MKSI). Worth a callout.

8. **Phantom GDP** is worth a sidebar. It's a defense mechanism against the "overbuild" bear case — the value *is* being created, just not fully captured in official GDP.

9. **Public backlash risk** should be added to the "What breaks the thesis" section as a named risk (it was not there previously with any specificity).

10. **Robotics 6–18 month breakthrough window** is worth a brief forward-look in the "demand accelerant" section — the next demand leg visible on the horizon.

### Components that could be created or updated

- **ComputeInsightCards:** update "Hyperscaler capex 2026" or add an "Anthropic ARR" card showing $40B+ headed to $45B. Update the 72% Anthropic GM fact somewhere (maybe in MarginStack).
- **MarginStack:** flip frontier-lab row GM to reflect the 72% floor (at least add a note).
- **New possibility:** an `InternalCase` component illustrating the SA $7M internal spend as a leading-indicator tile.

### What NOT to change
- The 5-multiplier demand model stands.
- The bottleneck rotation stands.
- The SA comparison section stands.
- The core portfolio allocation stands.

The newest Dylan interview is a *reinforcement* and *sharpening* of the existing thesis — not a contradiction of it.

---

*Transcript and working materials at `/tmp/new_podcast/`. Clean transcript in `clean2.txt`. YouTube auto-caption fidelity is high on substance; all numbers double-checked across multiple captions; name spellings (Anthropic, O'Laughlin, Olmen → Altman, tokonomics → tokenomics) corrected in quotes.*

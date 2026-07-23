---
name: State of Consumer AI Part 2 - Engagement
description: Apoorv Agrawal's analysis of consumer AI engagement depth and patterns; MS&E 435 reading
type: reference
url: https://apoorv03.com/p/the-state-of-consumer-ai-part-2-engagement
author: Apoorv Agrawal
series: State of Consumer AI (Part 2 of 3)
source: MS&E 435 required reading
---

# The State of Consumer AI. Part 2: Engagement and Retention

**Author:** Apoorv Agrawal (Altimeter Capital)
**Published:** Mar 10, 2026
**Subtitle:** "Usage makes headlines. Habits build franchises."
**Data sources:** Sensortower (per author note); Altimeter internal dataset spanning three years
**Series position:** Part 2 of 3 (Part 1 covered market share / WAU; Part 3 will cover time-spent and monetization)

---

## TL;DR

- **ChatGPT WAU:MAU is 82% today, up from ~50% in mid-2023** — a 30+ percentage-point improvement in three years that breaks the historical rule that engagement is set by category at launch. ChatGPT's stickiness has grown alongside its user base, not despite it.
- **ChatGPT DAU:MAU sits at 45%; Gemini is at 22%** — more than a 2x gap on daily engagement, even though Gemini reported 750M MAU on its last earnings call. The author argues "MAU tells you how many people tried the product in a month. DAU:MAU tells you how many of them are actually using it as part of their day."
- **ChatGPT's Week-4 retention is ~66%** versus Character.AI 48%, Gemini 44%, Claude 41%, Perplexity 24%. "Two out of three people who download it are still active four weeks later."
- **ChatGPT, Gmail, and Chrome are the only consumer products in Altimeter's dataset showing a true "smile curve" in retention** — where retention dips post-onboarding and then recovers, implying the product wins back lapsed users. WhatsApp, Instagram, TikTok, Spotify, Slack, Outlook, and YouTube all "hold users well, but they don't win them back over time."
- **ChatGPT is at 900M WAUs** and retention has improved roughly 25 percentage points (from ~40% to 66% Week-4) even as the user base has grown ~10x — the inverse of the typical scaling pattern where casual users dilute retention.
- **Reference engagement bar (WAU:MAU):** WhatsApp 96%, Instagram 92%, Spotify 79%, Gmail 78%. ChatGPT at 82% has surpassed Gmail and Spotify and is "nearing Instagram."
- **Claude is the only AI peer the author flags as catching up** — "a quiet standout and a huge leap over the last month" — though no specific Claude WAU:MAU figure is disclosed.
- **Bottom line (verbatim):** "ChatGPT is not just the largest AI app. It is also the stickiest. And it is getting stickier."

---

## Engagement metrics by app

### AI apps — daily engagement (DAU:MAU)

| App | DAU:MAU | Notes |
|---|---|---|
| ChatGPT | **45%** | "in a different league" |
| Gemini | **22%** | Despite 750M reported MAU |
| Claude | not disclosed | "seems to be catching up… a huge leap over the last month" |
| Perplexity | not disclosed | Retention figures imply weakest of the cohort |
| Character.AI | not disclosed | Retention figures provided separately |

### AI apps — Week-4 retention (% of installs still active four weeks later)

| App | Week 4 Retention |
|---|---|
| ChatGPT | **~66%** |
| Character.AI | **48%** |
| Gemini | **44%** |
| Claude | **41%** |
| Perplexity | **24%** |

Author's framing on the spread: "At 66%, ChatGPT is building an installed base. At 24%, Perplexity is still struggling to build an installed base on mobile."

### ChatGPT longitudinal engagement & retention

| Metric | Mid-2023 / 3 years ago | Today (Mar 2026) | Delta |
|---|---|---|---|
| WAU:MAU | ~50% | 82% | +32 pp |
| Week-4 retention | ~40% | ~66% | +25 pp |
| WAU scale | (small base) | 900M WAU | ~10x user growth |
| Market share (from Part 1) | — | ~70% AI WAU | — |

### Reference set — consumer & enterprise apps (WAU:MAU)

| App | WAU:MAU | Category |
|---|---|---|
| WhatsApp | **96%** | Consumer messaging |
| Instagram | **92%** | Consumer social |
| **ChatGPT** | **82%** | AI assistant |
| Spotify | **79%** | Consumer media |
| Gmail | **78%** | Productivity / messaging |

The author specifically calls out that ChatGPT now beats Slack, Gmail, and Outlook on retention, and matches "consumer staples like Facebook, Spotify, and X" on engagement.

---

## Engagement vs usage — what's different

Part 1 measured *who showed up* (WAU and market share); Part 2 measures *who stayed and how often they returned*. The author makes the distinction explicit and load-bearing for the entire piece:

> "Usage tells you who showed up. Engagement and retention tell you who stayed, and whether they're forming a habit or just browsing."

> "A user who opens an app once a month out of curiosity is fundamentally different from one who opens it every day out of habit. The real question isn't who has the most users. It's who has the most habitual users."

Why DAU:MAU and WAU:MAU instead of raw usage:

- **DAU:MAU = depth of daily habit.** Used to compare AI apps head-to-head (ChatGPT 45% vs Gemini 22%).
- **WAU:MAU = "rhythm of knowledge-work."** Preferred for cross-category comparisons because "people use enterprise apps a few days a week, not every single day." Used to benchmark ChatGPT against WhatsApp/Instagram/Gmail/Spotify.
- **Week-4 retention = post-honeymoon stickiness.** Strips out novelty installs that decay in the first 1–3 weeks.
- **Smile curve = reactivation.** The rarest signal — whether the product wins lapsed users back.

The Part-1-vs-Part-2 thesis: market share tells you *concentration* (ChatGPT ~70%, Gemini ~20%). Engagement tells you *durability*. The author's punchline is that the engagement gap is *wider* than the market-share gap, which is the opposite of what usually happens as a category leader scales.

> "ChatGPT's engagement lead is wider than its market-share lead among AI peers."

---

## Power user / cohort behavior

The piece does not break out top-decile or top-1% power-user metrics, voice/multimodal usage, or messages-per-session. The cohort lens it does provide is **scale-vs-stickiness**, which is the more striking finding:

- **Retention typically degrades as a product scales** because growth pulls in lighter, more casual users. "Most apps see retention set early and stay flat or decline as the user base matures and more casual users come in. ChatGPT has done the opposite: as its user base has grown 10x, retention has gotten better."
- **The smile curve is reactivation evidence, not just retention.** The author argues the dip-then-recover shape "likely reflects product improvements pulling users back in," and credits OpenAI's release cadence: "OpenAI's pace of product iteration (voice, vision, canvas, search, memory) is not just attracting new users but reactivating lapsed ones."
- **Smile-curve set is tiny.** "In our dataset, very few products show a true smile curve in retention, with rare examples including Gmail, ChatGPT, and Chrome. That's it." Every other benchmarked app — WhatsApp, Instagram, TikTok, Spotify, Slack, Outlook, YouTube — is flat or declining.

The author also flags Claude as the one AI peer showing momentum on the cohort/engagement axis — "a quiet standout and a huge leap over the last month" — but does not put a number on it.

---

## Comparisons to incumbent consumer apps

The author's central reframing is that ChatGPT has migrated out of the "AI cluster" on his adoption-vs-retention scatter plot:

> "Two years ago, I plotted adoption against retention and found the same clustering: consumer apps top-right, enterprise apps in the middle, AI apps bottom-left. ChatGPT has since migrated out of the AI cluster and into enterprise territory, approaching consumer."

Concrete cross-category benchmarks:

- **Engagement (WAU:MAU):** ChatGPT 82% beats Gmail (78%) and Spotify (79%); trails Instagram (92%) and WhatsApp (96%). Author: "matches the engagement levels of consumer staples like Facebook, Spotify, and X."
- **Week-4 retention:** ChatGPT "beats every enterprise app in our dataset, including Slack… It trails the top consumer utilities (WhatsApp, Instagram, Chrome) but sits in the same range as TikTok."
- **Smile curve:** ChatGPT is in a club of three (with Gmail and Chrome). Notably absent: TikTok, Instagram, YouTube — products usually treated as the gold standard of consumer engagement. The author's read: even those apps "hold users well, but they don't win them back over time."

The author repeatedly underlines that ChatGPT is achieving consumer-grade engagement *without* the structural advantages of consumer apps:

> "ChatGPT's engagement is better than Gmail / Spotify and nearing Instagram, which is remarkable for a product that is three years old and doesn't have a social graph, a notification-driven feed, or an inbox that fills up on its own."

> "ChatGPT is behaving like a utility, not a social app. People don't scroll it for dopamine. They open it because they need it."

The implicit comparison set for "spike-then-fade" risk:

- **Clubhouse** — "hit 10M downloads in its first month" but "didn't build a habit"
- **BeReal** — "the #1 app in the App Store" then faded
- **Google Wave** — used as a generic memento mori for hyped consumer products

---

## Key arguments and predictions

1. **Consumer markets follow a power law and concentrate.** "Google took 90%+ of search. Facebook took social. Apple took mobile profits… consumer markets don't split evenly. They concentrate." Consumer AI is on the same script.
2. **Market share without habit is fragile.** Clubhouse and BeReal hit chart-topping usage and collapsed because they didn't build habits. Engagement and retention — not raw downloads — separate "a market leader from a durable franchise."
3. **DAU:MAU and WAU:MAU are the right lenses for AI.** They strip out one-time curiosity installs and reveal whether a product is "part of someone's day" or "a thing they tried in a month."
4. **ChatGPT broke the rule that category sets engagement.** "Historical data across decades of consumer and enterprise apps showed that engagement levels are largely set by a product's category and core value proposition. ChatGPT broke that pattern." This is the single most surprising claim in the piece — implying the AI assistant category is genuinely new, not a clone of search or productivity.
5. **The 80% WAU:MAU bar for billion-user products.** "I argued at the time that apps need 80%+ WAU:MAU to reach a billion users." ChatGPT is now past that bar at 82%.
6. **Retention improving at scale is the strongest moat signal.** Most apps decay as they grow; ChatGPT improved retention 25 pp while growing 10x. The author treats this as evidence that compounding product velocity is more important than network effects in this category.
7. **Reactivation is the rarest signal in consumer software.** Smile curves are vanishingly rare; ChatGPT producing one at 900M WAU "is genuinely rare."
8. **Prediction — the displacement window is closing.** "For competitors, the window to displace ChatGPT is narrowing. Not because the product is unbeatable, but because the habit is compounding. Every week that engagement and retention improve at this scale, switching costs go up and the gravitational pull gets stronger."
9. **Forward-look — Part 3 will tackle time-spent and monetization.** The author signals that the next piece will translate engagement into ARPU/monetization implications.

---

## Quotable lines

- "Usage makes headlines. Habits build franchises." (subtitle)
- "Consumer markets don't split evenly. They concentrate."
- "Not all usage is created equal. A user who opens an app once a month out of curiosity is fundamentally different from one who opens it every day out of habit."
- "ChatGPT is not just the largest AI app. It is also the stickiest. And it is getting stickier."
- "ChatGPT's engagement lead is wider than its market-share lead among AI peers."
- "MAU tells you how many people tried the product in a month. DAU:MAU tells you how many of them are actually using it as part of their day. On that metric, ChatGPT is in a different league."
- "ChatGPT's WAU:MAU has gone from ~50% in mid-2023 to 82% today. That is a 30+ percentage point improvement. No other AI app comes close except for Claude which seems to be catching up (a quiet standout and a huge leap over the last month)."
- "ChatGPT is no longer engaging like an AI curiosity. It is engaging like a tool people rely on every week."
- "ChatGPT is behaving like a utility, not a social app. People don't scroll it for dopamine. They open it because they need it."
- "In our dataset, very few products show a true smile curve in retention, with rare examples including Gmail, ChatGPT, and Chrome. That's it."
- "At 66%, ChatGPT is building an installed base. At 24%, Perplexity is still struggling to build an installed base on mobile."
- "ChatGPT has since migrated out of the AI cluster and into enterprise territory, approaching consumer."
- "As its user base has grown 10x, retention has gotten better."
- "ChatGPT isn't recovering from a weak starting point. It's recovering from an already-strong floor, and doing so while adding hundreds of millions of users. That combination is genuinely rare."
- "A product with 900 million weekly users and improving retention is not just winning attention. It is building a franchise."
- "For competitors, the window to displace ChatGPT is narrowing. Not because the product is unbeatable, but because the habit is compounding."
- "In consumer technology, habit is what separates reach from revenue."

---

## Implications for monetization and moats

The piece is a setup for Part 3 (monetization and time-spent), but several monetization/moat implications fall directly out of the data:

1. **Habit is the moat, not model quality.** With ChatGPT at 82% WAU:MAU and 66% Week-4 retention, switching to a marginally better model becomes a behavioral, not a rational, decision. The compounding habit raises switching costs even when the underlying capability gap narrows.
2. **The smile curve raises LTV math.** Most consumer LTV models assume monotonic decay after onboarding; a smile curve means a fraction of churned users return on subsequent product releases, raising lifetime value and lowering effective CAC. This is structurally similar to Gmail and Chrome, which monetize indirectly via Google's broader stack.
3. **Reactivation as a monetization channel.** "OpenAI's pace of product iteration (voice, vision, canvas, search, memory) is not just attracting new users but reactivating lapsed ones." Each major launch has a reactivation tail — a structurally different ROI profile from feature releases at flat-retention apps.
4. **DAU:MAU gap is a pricing signal.** ChatGPT at 45% DAU:MAU vs Gemini at 22% suggests roughly 2x daily engagement per active user — which translates almost directly into willingness to pay for a subscription, since the per-day utility is what users price against the $20/mo line. Gemini's 750M MAU base may not convert at anywhere near ChatGPT's rate at the same ARPU.
5. **Perplexity's 24% Week-4 retention is a structural problem for monetization.** Subscription products fundamentally require Week-4 retention floors well above 24% to sustain payback periods; the author's "still struggling to build an installed base" line is effectively a flag on the durability of Perplexity's revenue.
6. **ChatGPT engagement profile resembles a utility, which historically monetizes through subscriptions and embedded distribution rather than ads.** The "no social graph, no notification feed" caveat means there is less inventory for an ad model; subscriptions, agent fees, and platform-style distribution (think GPT Store, embedded enterprise) are more natural monetization rails.
7. **Closing-window argument for incumbents.** The piece is, indirectly, an argument for why competitors should buy distribution (Gemini in Google products; Meta AI in WhatsApp/IG/FB; Apple Intelligence on iOS) rather than try to win on standalone product. The standalone window is closing.
8. **Implication for valuation framing.** ChatGPT is being repositioned in the author's model from "AI app" (bottom-left of adoption-vs-retention) to "enterprise/consumer hybrid" (middle/top-right). Comp set therefore shifts from Character.AI / Perplexity to Gmail / Chrome / Spotify / Instagram, which carry materially different revenue multiples and durability assumptions.

---

## Caveats and what's missing

Held for Part 3 or simply not disclosed: time spent per session, messages per session, prompts per user, voice/multimodal usage, subscription conversion / ARPU / paid:free ratios, top-decile and top-1% power-user breakdowns, geographic splits, and mobile-vs-web engagement (except the one callout that Perplexity's 24% Week-4 figure is mobile). Numerical WAU:MAU and DAU:MAU figures are disclosed only for ChatGPT and Gemini; Claude, Perplexity, and Character.AI appear only on the Week-4 retention chart. Source attribution is limited to "Sources used in this post include Sensortower," with Altimeter's internal benchmark dataset referenced but not detailed.

## Cross-references

- **Part 1**: ChatGPT ~70% AI WAU share; Gemini ~20%; Gemini 750M MAU per last earnings call.
- **Part 3** (forthcoming): time spent and monetization implications.
- **Author's prior work**: original adoption-vs-retention scatter from "two years ago"; the 80% WAU:MAU bar argument for billion-user products.

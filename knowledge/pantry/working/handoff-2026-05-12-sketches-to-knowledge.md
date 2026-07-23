# Handoff prompt — Pantry explainer, next session

> **Use this as the opening prompt of a new Claude Code session.** It carries enough context that the next session can plan rather than re-discover.

---

## TL;DR for the next session

You are picking up a half-built visual explainer for the **Domo Pantry** repo (`domo-domosapiens/pantry`, formerly `axiom`, formerly `fde`). It is a single-file HTML scroll-through living at `style/sketches/axiom-explainer/index.html` in the portfolio repo (`~/Downloads/jakeglee/`). It has a masthead, seven sections of prose, and five hand-drawn SVG figures.

**The repo has been renamed and substantially expanded since the explainer was drafted.** Plus, the strategic frame the explainer is meant to serve has widened: it is no longer just *"what is this thing?"* but *"how does this thing become an efficient customer-value-maximizing solution-manufacturing machine?"* Your job is to absorb the new state, propose a revision plan, then execute.

**Do not start drawing immediately.** Read the new repo and the existing explainer first, then come back with a written plan covering scope, ordering, what to keep / cut / add. The user wants alignment on the plan before code.

---

## Project location and how to open it

```bash
# the explainer (the thing you are editing)
open ~/Downloads/jakeglee/style/sketches/axiom-explainer/index.html

# its sibling — the original 4-figure gallery, used as a per-figure scratch pad
open ~/Downloads/jakeglee/style/sketches/fde-readme/index.html

# the source-of-truth repo this explainer documents
# clone it fresh — the local copy may be stale or named `axiom/`
gh repo clone domo-domosapiens/pantry ~/Downloads/pantry
open ~/Downloads/pantry/README.md
```

The portfolio repo is at `~/Downloads/jakeglee/`. Design tokens and the visual register the explainer follows live in `style/diagrams.md`, `style/principles.md`, `style/tokens.md`.

---

## What was built in the prior session

### Folder layout

```
style/sketches/
├── README.md                      # top-level index pointing to both sketch folders
├── fde-readme/                    # original 4-figure gallery (one HTML per figure + gallery index)
│   ├── _tokens.css
│   ├── index.html                 # 4-up gallery + cards
│   ├── fig-001-kitchen.html       # 3-column "kitchen, three pantries"
│   ├── fig-002-revradar-loop.html # 5-primitive loop
│   ├── fig-003-architectures.html # 4-up small-multiples
│   └── fig-004-harness-round.html # 5-phase preview-first workflow
└── axiom-explainer/               # the assembled deliverable (single-file HTML)
    └── index.html                 # masthead + 7 sections + 5 inline SVG figures
```

The explainer is a **single self-contained HTML file** by design — it is meant to be downloaded and shared. No external CSS, no dependencies, no build step. Open in any browser and read.

### The five figures in the explainer (current state)

All five are drawn directly inline in `axiom-explainer/index.html` as SVG. Each follows `style/diagrams.md`: warm cream paper background, warm dark line not pure black, terracotta accent used 1–2 times per figure, mono labels at 10–13px, hand-placed (no chart libraries), one concept per figure, vertical-scroll composition.

| § | Figure | What it argues |
|---|---|---|
| §1 | **FIG_01 OVERVIEW** | Wide-angle map of the six top-level directories at once. A `PLATFORM PRIMITIVES` band runs above (dashed border, paper background — "not in any folder"). Then a row for *on-disk* (scaffold/cookbooks/projects) and a row for *runtime* (skills/tools). A wide thin `docs/` row at the bottom. A single terracotta dashed thread links `cookbooks ↔ skills` labeled "SAME SHAPE · DIFFERENT AUDIENCE". |
| §2 | **FIG_02 SOLUTION_LOOP** | RevRadar's five Domo primitives drawn left-to-right with header strips (01 INGEST → 05 WRITE-BACK). Terracotta dashed return arrow sweeps from Code Engine back to Connectors. Punchline `★` callout: "the loop is what makes this a solution, not an app." Faded anti-pattern row below: "vibecoded chat on raw Salesforce → ships in a week, dies the first time the data shape shifts." |
| §3 | **FIG_03 ARCHITECTURES** | 2×2 small-multiples (workflow / chatbot / agent / harness). Same dotted axis grid in every panel, same node radius. Solid arrows = developer-authored path; dashed terracotta arrows + center accent node = model picks at runtime. "engine: ~23 lines" callout on the harness panel. |
| §4 | **FIG_04 TOOL_SKILL** | Concept diagram, not workflow. Top band = system prompt split into two halves: tool catalog (41 entries, ~200 tokens each) left, skill catalog (9 entries, ~10 tokens each) right. Bottom row mirrors top: tool invocation as a code block, skill invocation as an outlined accent doc with bracketed contents. Punchline: "Without the tool, the skill is just a doc on disk. Without the skill, the model guesses 'bar' and the API 400s." |
| §5 | **FIG_05 PREVIEW_LOOP** | The 5-phase preview-first workflow ported to wide canvas. Phases 3 (preview) and 5 (verifier) are terracotta-bordered safety gates. Right-rail `MANDATORY` bracket on phase 3. Left-rail tier brackets group phases by where load-bearing knowledge lives: SKILL → TOOLS → CODE. Tagline: "Compile invariants. Prompt decisions. Verify outcomes." |

### The prose between figures

§1 *What is it* — kitchen analogy intro. §2 *The shape of a solution* — RevRadar setup. §3 *Vocabulary* — agent/workflow/chatbot/harness. §4 *Inside the runtime* — tools and skills are different things. §5 *One round end-to-end* — preview-first loop in plain English. §6 *Getting started* — three commands aside. §7 *Where to go next* — three reading paths.

The prose voice is **calm-technical editorial** — short declarative sentences, italics for emphasis (rendered as Source Serif italic, not synthesized), no marketing-deck enthusiasm. Match `style/principles.md`.

### Audience priority (locked-in from prior session)

1. **Outside reader** — team buy-in / GTM alignment / explaining the approach to people who don't work at Domo yet. The dominant audience.
2. **New FDE** — onboarding / "how do I get set up?"
3. **Existing FDE** — reference / justifying design decisions.

Static-only, clarity-optimized. Deliverable is a downloadable single-file HTML someone forwards over Slack or attaches to an email.

---

## What changed in the repo (the source material)

The user re-pulled the repo and the structure has moved. **Re-clone before doing anything.**

### Naming
- Repo renamed **`axiom/` → `pantry/`** (PR #13, 2026-05-12). The kitchen analogy is now the actual product name. Every reference in the explainer to "Axiom" needs to become "Pantry."
- `scaffolds/` → `scaffold/` (singular, already reflected).
- The `fde/` legacy name also got swept out.

### New content in README and CLAUDE.md
The most consequential additions are **two new sections in the README** that the explainer does not yet reflect:

1. **`### One skill, two runtimes` — the consumer model** (README:162-178). Skills are a **library shelf**, not a build-time dependency. Project repos *copy* what they need into their own `src/` at project start and tweak freely. Graduation back to `pantry/skills/` happens on the 3rd reuse across engagements. This is a fundamental shift in how the explainer should describe skill flow — it's not "one source, two consumers" anymore in the simple sense; it's a library/consumer pattern with explicit graduation.

2. **`### Adjacent: the hosted MCP plane`** (README:179-193). Domo ships **hosted MCP servers** inside every Domo instance at `/api/ai/v1/assistant/mcp/toolkits/{NAME}`. There's an official Claude Code marketplace plugin `domo@domo-product` that bundles markdown skills + four toolkits (`MAGIC_ETL_TOOLKIT`, `APP_LAYOUT_TOOLKIT`, `APP_STUDIO_CONTENT_TOOLKIT`, `DOMO_BASIC_MCP`). **There are now three consumption planes for the same underlying Domo APIs:**

| Plane | Lives where | Reached by | Used for |
|---|---|---|---|
| `pantry/tools/` (local TS) | This repo | Compiled into a shipped agentic harness (Toolshed, customer apps) | Embedded-agent runtime in shipped apps |
| Hosted MCP toolkits | Inside customer Domo instance | Claude Code on laptop, via `domo` plugin or workspace `.mcp.json` | A coding agent talking to a Domo instance over the wire |
| `domo.get/post` (App Framework) | Inside the running Domo app iframe | `ryuu.js`-authed JS | The visible app surface — no agent in the loop |

The current FIG_04 only shows the first plane. The explainer needs to reflect the three-plane reality or it under-sells what Pantry actually composes against.

Auth gotcha worth carrying: **single header** `X-DOMO-Developer-Token`. The `domo` plugin v1.3.0 also sends `X-DOMO-Jwt-Token` but it's ignored.

### Minor accuracy items
- README still says "9 canonical skills" but the filesystem currently has 8 visible folders (`styling-templates` was consolidated). This was a known inconsistency.
- Tool count is 41 (README says ~41; directory has 41).
- The Agent Skills spec format is now explicit: `name` + `description` frontmatter + markdown body, optional `references/`/`assets/`/`scripts/` subdirectories. Cite `https://agentskills.io/specification`.

---

## The new strategic frame (this is the most important section)

The explainer was originally framed as *"what is this thing?"* The user has widened it. The new frame is:

> **How do we scale the Domo Pantry, the FDE motion, and the GTM strategy together — while increasing efficiency, reducing costs, monetizing deliverables, and flywheeling learnings back into product, projects, and the scaffold? How do we become an efficient customer-value-maximizing solution-manufacturing machine?**

This is the brief. The explainer must now serve a **strategic / GTM purpose** in addition to the existing pedagogical one.

### What this means for the structure

There are five strategic levers in the brief. Each one should be visible in the explainer somewhere — either as its own section, woven into existing sections, or as a punchline figure at the end. The candidates:

1. **Scaling the Pantry** — how the library grows. The graduation flywheel (3rd-reuse rule from CLAUDE.md). Skills graduate from project `src/` → `pantry/skills/`. Tools graduate from prototypes in customer engagements → `pantry/tools/`. Cookbooks codify repeated motions. Each engagement makes the next one cheaper.

2. **Scaling the FDE motion** — how a new FDE gets productive. The cookbook flow (00 → 99) is the on-ramp. The scaffold is the deployable-day-1 floor. Skills are domain knowledge a model carries even when the FDE doesn't.

3. **GTM strategy** — Pantry as a *credible technical artifact* the FDE team brings to customers. "Here is the production-grade kit we build with. Here is the engineering bar we hold. Here are the worked examples." The repo is part of the pitch, not just a tool.

4. **Efficiency + cost reduction** — quantitative claims. Days saved per engagement by starting from the scaffold. Tool-skill reuse rates. CI catches X bugs before they ship. Pre-built `apiProxy` saves an FDE from hand-rolling auth + CORS every time.

5. **Monetization + the flywheel** — what makes a deliverable *resaleable* rather than one-off. Portability is the property (RevRadar's shape repackages by swapping dataset IDs and connectors). The flywheel back into product: customer engagements expose gaps → solutions tested in the field → graduated into the library → next engagement faster + higher quality.

### What does the deliverable now have to do?

**It has to convince three audiences simultaneously:**

- **Outsiders / leadership** that Pantry is the right strategic bet — that we are not just an FDE team that ships React apps, we are a **solution-manufacturing machine** with a measurable flywheel.
- **New FDEs** that the system is approachable — that they can ship value on day 3, not day 30.
- **Existing FDEs** that the standards are worth holding — that the bar exists because it makes the next engagement cheaper.

A blog-style "here's what this is" doesn't carry all three. The revision needs to **end on the flywheel**, not on "where to go next."

---

## What the next session should produce

### Step 1 — read and audit (do not draw yet)

1. **Re-clone** `domo-domosapiens/pantry` to `~/Downloads/pantry/`. Read README.md and CLAUDE.md in full.
2. **Read the existing explainer** at `~/Downloads/jakeglee/style/sketches/axiom-explainer/index.html` end-to-end. Note every place "Axiom" appears (rename pass coming).
3. **Read the style refs** that govern voice and visual: `style/principles.md`, `style/diagrams.md`, `style/tokens.md`. The visual register is non-negotiable; the new content has to fit inside it.
4. **Audit the gap.** For each of the five strategic levers in the brief, ask: *is this argument already in the explainer? If yes, where? If no, where should it go?*

### Step 2 — propose a revision plan (write it as a short markdown doc)

Cover, at minimum:

1. **Naming pass.** Every `Axiom` → `Pantry` change, including in figure labels, masthead, and footer. Cookbook command updates (`copier copy ~/work/pantry/scaffold/app/`).
2. **Section spine — keep / cut / add.** The current seven sections — does the new strategic frame require rearranging? My guess: keep §1–§5 substantially, rewrite §6–§7 to land on the flywheel, possibly add a new §6.5 or §8 dedicated to the manufacturing-machine pitch. But you should argue your own version.
3. **New figure(s).** The strongest candidate is **a flywheel diagram for §6–§7** showing: customer engagement → solution shipped → patterns extracted → graduated into pantry → next engagement faster + better. Make it earn its space (per `style/diagrams.md` §9 — *could the prose alone make this claim?*). Another strong candidate: a **three-planes diagram** to show pantry/tools, hosted MCP toolkits, and `domo.get/post` as parallel consumption surfaces (replacing or extending FIG_04). Argue for which figures to add and which to leave alone.
4. **Quantitative claims to surface.** What numbers does the explainer cite, or should cite? "Day-1 deployable" is in the README. "~23 lines of harness engine" is in. What else? "5 → 1 onboarding day for a new FDE"? "N% of skills reused across engagements"? Some of these the user will need to estimate; some are already in the repo. Pull what's there, flag what's missing.
5. **The MCP plane** — separate figure, woven into FIG_04, or sidebar prose? Argue your call.
6. **Skill-as-library shift** — the new "library shelf, copy + graduate" framing replaces the older "one source, two consumers" framing. Where does the explainer carry this? Probably as a new aside in §4, possibly its own figure if graduation is the load-bearing argument.
7. **Order of execution.** What can be done in parallel? What's blocking what?

### Step 3 — present the plan to the user and wait for direction

The user has been driving the design with course-corrections every few exchanges. The pattern that's worked: short plan, user picks the direction, then execute aggressively. **Do not start drawing until the user signs off on at least the section spine and figure list.**

### Step 4 — execute

Move fast once the plan is approved. The visual register is locked; tokens are in `style/_tokens` (already inlined in the explainer file); figures are hand-placed SVG with no chart libraries; one concept per figure; vertical scroll; mono labels; one accent.

---

## Working constraints from the user (carry these)

- **Repo:** `domo-domosapiens/pantry`. GH auth is on `jake-lee_domo` account (active). `repo` scope is present.
- **Auto-mode in this session has been used heavily.** The user toggles in and out. Default to executing on low-risk work; ask before destructive moves (`rm -rf` of clones, force pushes, anything that touches shared infra). Local sketches and explainer edits are low-risk.
- **The user prefers terse responses and direct work.** Long explanations only when planning. Short ones when implementing.
- **Visual taste:** calm-technical editorial. References: Shu Ding (shud.in), Dan Hollick (alcohollick.com), Bartosz Ciechanowski (ciechanow.ski), Rauno Freiberg, Tufte. **Anti-references:** mood-board pastels, mascot illustration, gradient maximalism, default Tailwind cards, sketchy/rough.js, drop shadows, glow effects.
- **Italics are a typeface change (Source Serif), not a slant** (`font-style: italic` on Inter is forbidden by `style/principles.md`).
- **Single accent slot** is terracotta (`#B5562B`). Use it 1–2 times per figure for the load-bearing element. Never on links.
- **Tokens to inline:** the explainer is single-file. Don't reach for external stylesheets. Tokens are already inlined at the top of `axiom-explainer/index.html`; keep that pattern.

---

## Opening prompt for the new session

Paste this verbatim into the new session:

> I'm picking up work on the **Pantry explainer** — a single-file HTML scroll-through documenting the Domo FDE team monorepo. Half-built. Living at `~/Downloads/jakeglee/style/sketches/axiom-explainer/index.html`.
>
> Read this handoff doc first: `~/Downloads/jakeglee/style/sketches/axiom-explainer/HANDOFF_TO_NEXT_SESSION.md`. It explains:
> - what's already drawn (masthead + 7 sections + 5 SVG figures)
> - what changed in the source repo since (renamed to `pantry`, two new README sections on the consumer model and the hosted MCP plane)
> - the new strategic frame the explainer now has to serve (scaling Pantry, the FDE motion, and GTM together as a customer-value-maximizing solution-manufacturing machine)
> - what I want from you in this session
>
> **Do not start editing yet.** Re-clone `domo-domosapiens/pantry` to `~/Downloads/pantry/`, read the current explainer, read `style/principles.md` and `style/diagrams.md`, then come back with a written revision plan covering: naming pass, section spine (keep/cut/add), proposed new figures, quantitative claims to surface, and execution order. I'll sign off on the plan, then we execute.
</content>
</invoke>

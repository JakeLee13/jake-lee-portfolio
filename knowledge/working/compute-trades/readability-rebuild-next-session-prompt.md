# Prompt for next session

Copy everything below the line into a fresh Claude Code conversation in this repo.

---

I'm continuing a readability rebuild on `content/blog/compute-trades.mdx`. The previous session shipped pass 1 (the inference walkthrough, lines 21–249) and built reusable infrastructure (`<SideNote>` component, layout change, `<RequestPath>` station prop). I want to continue that work down through the rest of the post.

**Before you do anything, read these in order:**

1. [knowledge/working/compute-trades/readability-rebuild-handoff.md](knowledge/working/compute-trades/readability-rebuild-handoff.md) — full context on what shipped, the patterns to reuse, the section-by-section roadmap for what's left, and the MDX gotcha to avoid. This is the load-bearing doc.
2. [style/principles.md](style/principles.md) §8 and §10 — the calm-technical sidenote idiom and the light-is-canonical rule.
3. [components/blog/SideNote.tsx](components/blog/SideNote.tsx) — the component you'll be using
4. [components/blog/InferencePhases.tsx](components/blog/InferencePhases.tsx) and [components/blog/VerdictBox.tsx](components/blog/VerdictBox.tsx) — the visual idiom new sidenotes / callouts should match
5. Skim lines 21–249 of [content/blog/compute-trades.mdx](content/blog/compute-trades.mdx) — that's the pass-1 result so you can match its tone, sidenote density, and rhythm

**Then ask me which section to start with.** The handoff lists them in order (demand side → lab math → consumption modes → robots/voice → thesis → data center → GPU → memory → foundry → EUV → margin stack → catalysts → allocation → SA LP comparison → questions → what breaks the thesis). I'll pick one or a small batch.

**The rules for every section, drawn from the handoff:**

- **Lean on sidenotes, not restructure.** The walkthrough rhythm in pass 1 was specifically right because the inference path is a literal sequential trace. Most remaining sections are argumentative or comparative — for those, sidenotes are the load-bearing improvement, not prose restructure. Only restructure into a walkthrough rhythm if the section is *inherently sequential* (chip fabrication, EUV history) AND the existing prose buries that sequence.
- **Don't rewrite the existing prose.** The investor-grade content is intentional. Add sidenotes around it.
- **Lead each sidenote with what it IS, then what it DOES, then why it MATTERS in this section's context.** 1–3 sentences max, under ~50 words. Match the existing sidenote style — I'll know if it drifts.
- **Place each sidenote immediately after the paragraph that first uses the term**, not at the top of the section.
- **Forward and backward cross-link** between the walkthrough and the deep-dive sections where it helps (the memory section is the obvious one — readers were promised at station 8 that HBM is the binding constraint, so a one-line *"If you came here from station 8, this is the deep dive"* at the section's intro pays off).
- **MDX gotcha:** never write bare `<N%` or `<N` in prose outside backticks. Use "under N%" or wrap in backticks (`` `<5%` ``). Bare `<` + digit parses as a JSX tag and breaks the build.
- **Run `npm run build` before declaring a section done.** Typecheck too. The build is the only thing that catches the MDX gotcha cleanly.

**Workflow per section:**

1. Read the section front-to-back as if you knew nothing about LLMs, GPUs, semiconductors, or finance.
2. List every term used without definition. That's the sidenote backlog.
3. Write each sidenote inline in the MDX, following the rules above.
4. If a section has a forward/back cross-link opportunity to the walkthrough or another section, add a one-line italic note.
5. Build, fix any MDX errors, then summarize what changed and surface anything you're uncertain about before moving to the next section.

**What NOT to do:**

- Don't build new components unless I explicitly ask. The reusable infrastructure is already in place.
- Don't widen scope into other blog posts. This is just `compute-trades.mdx`.
- Don't write new docs or planning files unless I ask. Use the existing handoff as the single source of truth and update it (or replace it) only if I direct you to.
- Don't add sidenotes for terms that are already glossed in the walkthrough (pass-1) sidenotes — link back to the walkthrough's prose instead with an italic one-liner if the term reappears in a new section.
- Don't `<RequestPath />` (the full block) again — it's now sliced station-by-station in the walkthrough; the full version exists only as a fallback for components or contexts I haven't built yet.

Start by reading the handoff doc, then ask me which section to work on first.

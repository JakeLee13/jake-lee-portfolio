# style/sketches

Working surfaces for diagrams and explainers. Each subfolder is a self-contained sketch — `open index.html` and iterate.

## In here

| Folder | What | Status |
|---|---|---|
| [`pantry-explainer/`](pantry-explainer/index.html) | Scroll-through explainer for the Pantry (Domo FDE team) monorepo. Single-file HTML with prose + figures interleaved. Audience: outside reader → team buy-in. Strategic analysis + revision plan live at [`knowledge/pantry/`](../../knowledge/pantry/). | v2 · 8 sections, 7 figures, includes the manufacturing-machine pitch, three-planes diagram, and graduation flywheel |
| [`fde-readme/`](fde-readme/index.html) | The original four-figure gallery the explainer pulls from. Each figure has its own page so we can iterate on them in isolation. | Stable · FIG_001–FIG_004 drawn |

## How they relate

The `fde-readme/` figures are the building blocks. The `pantry-explainer/` is the assembled deliverable — a single downloadable HTML page that wraps the figures in prose and ships as one file.

When a figure changes, edit it in `fde-readme/` first (faster iteration), then port the updated SVG into `pantry-explainer/`.

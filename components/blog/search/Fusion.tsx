"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";

const SIGNALS = [
  ["keyword", "Words", "#171717"],
  ["text", "Meaning", "#0060df"],
  ["image", "Photos", "#9dbdf0"],
] as const;
const ROW = 72;
const SHOWN = 6;
// a style counts once per list, whatever the color
const id = (c: { name: string }) => c.name.replace(/\s*2\.0$/, "");
type Card = (typeof data.signals.text)[number];

/** Three ranked lists merged by reciprocal rank fusion, with a weight per list. */
export function Fusion() {
  const [weights, setWeights] = useState([1, 1, 1]);

  const scores = new Map<string, { card: Card; ranks: (number | null)[]; parts: number[]; score: number }>();
  SIGNALS.forEach(([key], s) =>
    data.signals[key].forEach((card, r) => {
      const e = scores.get(id(card)) ?? { card, ranks: [null, null, null], parts: [0, 0, 0], score: 0 };
      if (key === "text") e.card = card;
      e.ranks[s] = r + 1;
      e.parts[s] = weights[s] / (61 + r);
      e.score += e.parts[s];
      scores.set(id(card), e);
    })
  );
  const fused = [...scores.values()].sort((a, b) => b.score - a.score).slice(0, SHOWN);
  // the longest possible bar: first place in all three lists at full weight
  const full = (3 * 3) / 61;

  return (
    <figure className="not-prose my-10">
      <div className="relative" style={{ height: SHOWN * ROW }}>
        {/* stable DOM order, so a row slides to its new rank instead of jumping */}
        {[...fused]
          .sort((a, b) => id(a.card).localeCompare(id(b.card)))
          .map((row) => {
            const rank = fused.indexOf(row);
            return (
              <div
                key={id(row.card)}
                aria-hidden="true"
                className="absolute inset-x-0 top-0 flex items-center gap-3 border-t border-gray-200 transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ height: ROW, transform: `translateY(${rank * ROW}px)` }}
              >
                <span className="w-3 font-mono text-xs text-gray-600">{rank + 1}</span>
                {row.card.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.card.img} alt="" loading="lazy" className="h-[60px] w-12 rounded object-cover" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-gray-900">{row.card.name}</p>
                  <p className="truncate font-mono text-[11px] sm:text-xs text-gray-600">
                    {SIGNALS.map(([, label], s) => `${label} ${row.ranks[s] ?? "–"}`).join(" · ")}
                  </p>
                  <div className="mt-1.5 flex h-1.5">
                    {SIGNALS.map(([key, , color], s) => (
                      <div key={key} style={{ width: `${(row.parts[s] / full) * 100}%`, background: color }} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
      <ol className="sr-only" aria-live="polite" aria-label="Fused ranking">
        {fused.map((row) => (
          <li key={id(row.card)}>
            {row.card.name}, {row.card.color}.{" "}
            {SIGNALS.map(([, label], s) => (row.ranks[s] ? `${label} rank ${row.ranks[s]}. ` : "")).join("")}
          </li>
        ))}
      </ol>
      <div className="mt-3 grid grid-cols-3 gap-4">
        {SIGNALS.map(([key, label, color], s) => (
          <label key={key} className="font-mono text-xs text-gray-600">
            <span className="mr-1.5 inline-block h-2 w-2" style={{ background: color }} />
            {label}
            <span className="block tabular-nums">× {weights[s].toFixed(1)}</span>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={weights[s]}
              onChange={(e) => setWeights(weights.map((w, i) => (i === s ? +e.target.value : w)))}
              className="block h-11 w-full touch-manipulation accent-gray-900"
            />
          </label>
        ))}
      </div>
      <figcaption className="mt-2 font-mono text-xs text-gray-600">
        Each bar is the sum of what the three lists give that product: weight ÷ (60 + rank).
      </figcaption>
    </figure>
  );
}

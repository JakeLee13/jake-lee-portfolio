"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";

const METHODS = [
  ["count", "Count words"],
  ["keywords", "Keywords (BM25)"],
  ["rich", "Meaning"],
  ["hybrid", "Meaning + keywords"],
  ["images", "All three, with photos"],
] as const;
const SETS = [
  { label: "All 16", kind: null },
  { label: "Their words", kind: "same" },
  { label: "Your words", kind: "other" },
];

/** How much of each method's top five passes, over a fixed set of requests. */
export function Eval() {
  const [i, setI] = useState(0);
  const rows = data.test.filter((t) => !SETS[i].kind || t.kind === SETS[i].kind);
  const out = rows.length * 5;
  const scores = METHODS.map(([key]) => rows.reduce((sum, r) => sum + r.hits[key], 0));
  const best = Math.max(...scores);

  return (
    <figure className="not-prose my-10">
      <div aria-live="polite">
        {METHODS.map(([key, label], m) => (
          <div key={key} className="py-2">
            <div className="flex justify-between text-sm text-black">
              <span>{label}</span>
              <span className="font-mono tabular-nums">
                {scores[m]} of {out}
              </span>
            </div>
            <div className="mt-1 h-2 bg-gray-100">
              <div
                className="h-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${scores[m] / out})`, background: scores[m] === best ? "#0071f6" : "#000" }}
              />
            </div>
          </div>
        ))}
      </div>
      <Steps labels={SETS.map((s) => s.label)} current={i} onPick={setI} />
      <details className="mt-2">
        <summary className="min-h-11 cursor-pointer py-3 font-mono text-xs text-gray-600">The requests, and how many of five each method got</summary>
        <table className="w-full text-xs">
          <thead>
            <tr className="font-mono text-gray-600">
              <th className="py-1 text-left font-normal">Request</th>
              {["Count", "BM25", "Mean.", "+Key", "All"].map((h) => (
                <th key={h} className="w-10 py-1 text-right font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.query} className="border-t border-gray-200 text-black">
                <td className="py-1.5 pr-2">{r.query}</td>
                {METHODS.map(([key]) => (
                  <td key={key} className="text-right font-mono tabular-nums">
                    {r.hits[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <figcaption className="mt-2 font-mono text-xs text-gray-600">
        A result passes if the listing shows the right gender, garment and property. By chance, about 2 in 100 would.
      </figcaption>
    </figure>
  );
}

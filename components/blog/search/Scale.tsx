"use client";

import { useState } from "react";

const STEPS = [
  { n: 3_948, label: "3,948", note: "This catalog" },
  { n: 100_000, label: "100K", note: "A large retailer" },
  { n: 1_000_000, label: "1M", note: "A marketplace" },
  { n: 100_000_000, label: "100M", note: "Memory starts to hurt" },
  { n: 1_000_000_000, label: "1B", note: "Past one machine's RAM" },
];
const bytes = (b: number) =>
  b >= 1e12 ? `${(b / 1e12).toFixed(1)} TB` : b >= 1e9 ? `${(b / 1e9).toFixed(0)} GB` : b >= 1e6 ? `${(b / 1e6).toFixed(0)} MB` : `${(b / 1e3).toFixed(0)} KB`;

// deterministic, so server and browser draw the same dots
const scatter = (k: number, seed: number) => {
  const x = Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};

/** What a flat scan and the raw vectors cost as the catalog grows. */
export function Scale() {
  const [i, setI] = useState(0);
  const { n, label, note } = STEPS[i];
  const ms = n * 0.0002; // the post's working figure: about 200 ms per million vectors
  const float = n * 768 * 4;
  const dots = 40 + i * 190;

  return (
    <figure className="not-prose my-10">
      <svg viewBox="0 0 600 200" className="w-full" aria-hidden="true">
        {Array.from({ length: dots }, (_, k) => (
          <circle key={k} cx={scatter(k, 1) * 596 + 2} cy={scatter(k, 2) * 196 + 2} r="1.6" fill="#a1a1a1" />
        ))}
      </svg>
      <input
        type="range"
        min="0"
        max={STEPS.length - 1}
        value={i}
        onChange={(e) => setI(+e.target.value)}
        aria-label="Catalog size"
        aria-valuetext={`${label} products`}
        className="block h-11 w-full touch-manipulation accent-gray-900"
      />
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          ["Products", label],
          ["Flat scan, per query", ms < 1000 ? `${ms < 10 ? ms.toFixed(1) : ms.toFixed(0)} ms` : `${(ms / 1000).toFixed(0)} s`],
          ["Raw vectors", bytes(float)],
          ["Compressed (96 B each)", bytes(n * 96)],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-2xl font-light tabular-nums">{v}</p>
            <p className="font-mono text-[11px] text-gray-600">{k}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 font-mono text-xs text-gray-600">{note}. Latency is an estimate that grows linearly.</figcaption>
    </figure>
  );
}

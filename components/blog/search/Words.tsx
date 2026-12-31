"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";

const { terms, follow, n, avg } = data.words;
const STAGES = ["Count", "Rarity", "Repeats", "Length"];
const NOTE = [
  "Every match counts the same. The hip pack wins on “of”, “to” and “out”.",
  "Each match is now weighted by how rare the word is. “Kind”, from “some kind of”, is in one listing, so it counts as precious.",
  "The tenth repeat adds almost nothing. That stops any one word from being piled up.",
  `Listings longer than the average ${avg} words are discounted. This is BM25. A pair of shorts is still first.`,
];
const max = Math.max(...follow.flatMap((f) => f.parts.map((p) => p.reduce((a, b) => a + b, 0))));
const weight = (step: number, i: number) => (step === 0 ? 1 : terms[i].idf);
const top = Math.max(...terms.map((t) => t.idf));

/** Keyword scoring built up one idea at a time, on three real listings. */
export function Words() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const total = (f: (typeof follow)[number]) => f.parts[step].reduce((a, b) => a + b, 0);
  const order = [...follow].sort((a, b) => a.rank[step] - b.rank[step]);
  const word = picked === null ? null : terms[picked];

  return (
    <figure className="not-prose my-10">
      <p className="mb-1 font-mono text-xs text-gray-600">Her words, darker when they count for more. Tap one.</p>
      <div className="flex flex-wrap">
        {terms.map((t, i) => (
          <button
            key={t.t}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(picked === i ? null : i)}
            className={`min-h-11 touch-manipulation px-1 text-sm sm:min-h-8 transition-colors duration-500 motion-reduce:transition-none ${
              picked === i ? "text-accent underline underline-offset-4" : "text-[#000]"
            } ${t.df === 0 ? "line-through decoration-gray-400" : ""}`}
            style={picked === i || t.df === 0 ? undefined : { opacity: step === 0 ? 1 : 0.6 + 0.4 * (t.idf / top) }}
          >
            {t.t}
          </button>
        ))}
      </div>
      <p className="min-h-10 font-mono text-xs text-gray-600 sm:min-h-5" aria-live="polite">
        {word
          ? word.df === 0
            ? `“${word.t}” is in no listing, so it can't score.`
            : `“${word.t}” is in ${word.df.toLocaleString("en-US")} of ${n.toLocaleString("en-US")} listings. Weight ${weight(step, picked!).toFixed(1)}.`
          : "Struck through: no listing has the word."}
      </p>

      <div className="relative mt-3 h-[276px]">
        {follow.map((f) => {
          const place = order.indexOf(f);
          const sum = total(f);
          return (
            <div
              key={f.name + f.color}
              className="absolute inset-x-0 top-0 flex h-[92px] items-center gap-3 border-t border-gray-200 transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateY(${place * 92}px)` }}
            >
              {f.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.img} alt="" loading="lazy" className="h-[70px] w-14 rounded object-cover" />
              )}
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-2 text-sm text-[#000]">
                  <span className="truncate">{f.name}</span>
                  <span className="shrink-0 font-mono text-xs tabular-nums">#{f.rank[step]}</span>
                </p>
                <div className="mt-2 flex h-3 bg-gray-100">
                  {f.parts[step].map((v, i) =>
                    v > 0 ? (
                      <div
                        key={terms[i].t}
                        title={`${terms[i].t}: ${v.toFixed(1)}`}
                        className="h-full border-r border-[#fdfdfc]"
                        style={{ width: `${(v / max) * 100}%`, background: picked === i ? "#0071f6" : "#000" }}
                      />
                    ) : null
                  )}
                </div>
                <p className="mt-1.5 truncate font-mono text-[11px] text-gray-600">
                  {f.parts[step]
                    .map((v, i) => [v, terms[i].t] as const)
                    .filter(([v]) => v > 0)
                    .sort((a, b) => b[0] - a[0])
                    .slice(0, 3)
                    .map(([v, t]) => `${t} ${v.toFixed(1)}`)
                    .join(" · ")}
                </p>
              </div>
              <span className="sr-only">
                Rank {f.rank[step]}, score {sum.toFixed(1)}.
              </span>
            </div>
          );
        })}
      </div>
      <Steps labels={STAGES} current={step} onPick={setStep} />
      <figcaption className="min-h-16 font-mono text-xs text-gray-600" aria-live="polite">
        {NOTE[step]}
      </figcaption>
    </figure>
  );
}

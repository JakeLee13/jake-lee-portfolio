"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";
import { Strip } from "./Strip";

const { card, text, pieces, vector, pos, near } = data.example;
const SHOWN = 36;
const STAGES = ["Words", "Pieces", "Numbers", "Place"];
const NEXT = ["Cut it into pieces →", `Turn it into ${vector.length} numbers →`, "Put it on the map →", "Start over ↺"];
const CAPTION = [
  "What goes in: the product's name and description, as plain text. The photo takes a different route, later.",
  `The model cuts text into word pieces from a fixed vocabulary. This is ${pieces.length} of them. “Sedona” isn’t in it, so it arrives in three; ## means “glued to the piece before”.`,
  `The pieces pass through layers where each one adjusts to all the others, and the model keeps one summary: ${vector.length} numbers. Three words or three hundred, the length is the same.`,
  "Read as coordinates, the numbers are a position, flattened here to two dimensions. Closeness is a score: 1 means the same direction.",
];
// every catalog point as one path, so the map costs a single element
const dots = data.map.points.map(([x, y]) => `M${((x as number) * 100).toFixed(1)} ${((y as number) * 70).toFixed(1)}h.01`).join("");

/** One product followed from its words to its place among all the others. */
export function Embed() {
  const [step, setStep] = useState(0);
  const layer = (i: number) =>
    `absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
      step === i ? "opacity-100" : "pointer-events-none opacity-0"
    }`;
  const [x, y] = [pos[0] * 100, pos[1] * 70];

  return (
    <figure className="not-prose my-10">
      <div className="grid grid-cols-[88px_1fr] gap-4 sm:grid-cols-[180px_1fr]">
        <div>
          {card.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.img} alt="" loading="lazy" className="aspect-[4/5] w-full rounded object-cover" />
          )}
          <p className="mt-1 text-xs text-black">{card.name}</p>
        </div>
        <div className="relative h-[340px] sm:h-[280px]">
          <div className={layer(0)} aria-hidden={step !== 0}>
            <p className="line-clamp-[16] text-sm leading-5 text-black sm:line-clamp-[13]">{text}</p>
          </div>
          <div className={layer(1)} aria-hidden={step !== 1}>
            <div className="flex flex-wrap gap-1 font-mono text-xs">
              {pieces.slice(0, SHOWN).map((p, i) => (
                <span key={i} className="border border-gray-300 px-1 py-0.5 text-black">
                  {p}
                </span>
              ))}
              <span className="px-1 py-0.5 text-gray-600">+{pieces.length - SHOWN} more</span>
            </div>
          </div>
          <div className={layer(2)} aria-hidden={step !== 2}>
            <Strip values={vector} shown={step === 2} stagger={2} className="h-full w-full" />
          </div>
          <div className={layer(3)} aria-hidden={step !== 3}>
            <svg viewBox="-2 -2 104 74" className="h-[180px] w-full" aria-hidden="true">
              <path d={dots} stroke="#000" strokeOpacity="0.22" strokeWidth="0.8" strokeLinecap="round" />
              {near.map((n) =>
                n.pos ? (
                  <line key={n.name + n.color} x1={x} y1={y} x2={n.pos[0] * 100} y2={n.pos[1] * 70} stroke="#0071f6" strokeWidth="0.35" />
                ) : null
              )}
              <circle cx={x} cy={y} r="1.8" fill="#0071f6" />
            </svg>
            <ul className="mt-2">
              {near.slice(0, 3).map((n) => (
                <li key={n.name + n.color} className="flex justify-between gap-3 border-t border-gray-200 py-1 text-xs">
                  <span className="truncate text-black">{n.name}</span>
                  <span className="font-mono tabular-nums text-gray-600">{n.score.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Steps labels={STAGES} current={step} onPick={setStep} action={{ label: NEXT[step], to: (step + 1) % STAGES.length }} />
      <figcaption className="min-h-20 font-mono text-xs text-gray-600 sm:min-h-12" aria-live="polite">
        {CAPTION[step]}
      </figcaption>
    </figure>
  );
}

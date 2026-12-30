"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";
import { Strip } from "./Strip";

const { words, meaning, merged, vector } = data.flow;
const terms = data.words.terms;
const STAGES = ["Two readings", "Two lists", "Merge"];
const NEXT = ["Search with each →", "Merge the lists →", "Start over ↺"];
const CAPTION = [
  "Keyword search keeps the words a listing actually uses. The model turns the whole sentence into numbers.",
  "Each reading ranks the whole catalog. These are the two top fives, and they barely agree.",
  "Only the positions are merged. Near the top of both lists beats first in one.",
];
type Card = (typeof words)[number];

function Row({ card, lead, note }: { card: Card; lead: string; note?: string }) {
  return (
    <li className="flex h-[52px] items-center gap-2 border-t border-gray-200">
      <span className="w-3 shrink-0 font-mono text-[11px] text-gray-600">{lead}</span>
      {card.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.img} alt="" loading="lazy" className="h-11 w-9 shrink-0 rounded-sm object-cover" />
      )}
      <span className="min-w-0">
        <span className="line-clamp-2 text-[11px] leading-[14px] text-[#000] sm:text-xs">{card.name}</span>
        {note && <span className="block font-mono text-[11px] leading-[14px] text-gray-600">{note}</span>}
      </span>
    </li>
  );
}

/** One request, followed down both paths and back into one list. */
export function Flow() {
  const [step, setStep] = useState(0);
  const show = (on: boolean) =>
    `transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
      on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
    }`;

  return (
    <figure className="not-prose my-10">
      <p className="text-sm leading-5 text-[#000]">“{data.query}”</p>
      <div className="relative mt-4 h-[300px]">
        <div className={`absolute inset-0 grid grid-cols-2 gap-4 ${show(step === 0)}`} aria-hidden={step !== 0}>
          <div>
            <p className="mb-2 font-mono text-xs text-gray-600">↓ words</p>
            <p className="flex flex-wrap gap-1 font-mono text-[11px]">
              {terms.map((t) => (
                <span key={t.t} className={`border px-1 ${t.df ? "border-gray-300 text-[#000]" : "border-transparent text-gray-600 line-through"}`}>
                  {t.t}
                </span>
              ))}
            </p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs text-gray-600">↓ meaning: {vector.length} numbers</p>
            <Strip values={vector} columns={16} stagger={1} className="h-[260px] w-full" />
          </div>
        </div>
        <div className={`absolute inset-0 grid grid-cols-2 gap-4 ${show(step === 1)}`} aria-hidden={step !== 1}>
          {[
            ["Keywords (BM25)", words],
            ["Meaning", meaning],
          ].map(([label, list]) => (
            <div key={label as string}>
              <p className="mb-1 font-mono text-xs text-gray-600">{label as string}</p>
              <ol>
                {(list as Card[]).map((c, i) => (
                  <Row key={c.name + c.color} card={c} lead={String(i + 1)} />
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className={`absolute inset-0 ${show(step === 2)}`} aria-hidden={step !== 2}>
          <p className="mb-1 font-mono text-xs text-gray-600">Merged by position</p>
          <ol>
            {merged.map((c, i) => (
              <Row key={c.name + c.color} card={c} lead={String(i + 1)} note={`words #${c.w} · meaning #${c.m}`} />
            ))}
          </ol>
        </div>
      </div>
      <Steps labels={STAGES} current={step} onPick={setStep} action={{ label: NEXT[step], to: (step + 1) % STAGES.length }} />
      <figcaption className="min-h-16 font-mono text-xs text-gray-600" aria-live="polite">
        {CAPTION[step]}
      </figcaption>
    </figure>
  );
}

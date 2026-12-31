"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";

const ROWS = [
  ["keyword", "Keywords"],
  ["meaning", "Meaning"],
  ["both", "Both"],
] as const;

/** Requests where one method fails and the other doesn't, and what fusing them does. */
export function Needs() {
  const [i, setI] = useState(0);
  const need = data.needs[i];

  return (
    <figure className="not-prose my-10">
      <p className="mb-3 text-sm text-black">“{need.query}”</p>
      {ROWS.map(([key, label]) => {
        const { cards, hit } = need.lists[key];
        return (
          <div key={key} className="flex items-center gap-3 border-t border-gray-200 py-2">
            <span className="w-16 shrink-0 text-xs text-black sm:w-20 sm:text-sm">{label}</span>
            <div className="grid flex-1 grid-cols-5 gap-1 sm:gap-2">
              {cards.map((c, k) => (
                <div key={k}>
                  {c.img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.img}
                      alt={`${c.name}${hit[k] ? ", has it" : ", does not have it"}`}
                      title={c.name}
                      loading="lazy"
                      className={`aspect-[4/5] w-full rounded object-cover ${hit[k] ? "ring-2 ring-[#0071f6]" : "opacity-30"}`}
                    />
                  )}
                </div>
              ))}
            </div>
            <span className="w-8 shrink-0 text-right font-mono text-sm tabular-nums text-black">
              {hit.filter(Boolean).length}/5
            </span>
          </div>
        );
      })}
      <Steps labels={data.needs.map((n) => n.label)} current={i} onPick={setI} />
      <figcaption className="mt-1 font-mono text-xs text-gray-600">
        Outlined: the listing really has what was asked for. Faded: it doesn’t.
      </figcaption>
    </figure>
  );
}

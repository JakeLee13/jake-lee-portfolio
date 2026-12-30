"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";

const { after, before } = data.rules;
const kept = after.filter((c) => c.ok).length;

/** "No dark colors", applied after the search and before it. */
export function Rules() {
  const [mode, setMode] = useState(0);
  const cards =
    mode === 2 ? before.map((c) => ({ ...c, ok: true })) : mode === 1 ? after : after.map((c) => ({ ...c, ok: true }));

  return (
    <figure className="not-prose my-10">
      <ol className="grid grid-cols-5 gap-2">
        {cards.map((c, i) => (
          <li key={i} className="relative">
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.img}
                alt={c.ok ? `${c.name}, ${c.color}` : "Removed: dark color"}
                loading="lazy"
                className={`aspect-[4/5] w-full rounded object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                  c.ok ? "" : "opacity-10"
                }`}
              />
            )}
            <p className={`mt-1 h-7 text-[11px] leading-[14px] line-clamp-2 ${c.ok ? "text-gray-600" : "text-gray-600 line-through"}`}>{c.color}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-black" aria-live="polite">
        {mode === 0 && "The ten nearest listings, one per style. Some are dark."}
        {mode === 1 && `Filter after searching: ${kept} of 10 left. You asked for ten.`}
        {mode === 2 && "Filter while searching: keep going until ten pass."}
      </p>
      <Steps labels={["No rule", "Filter after", "Filter first"]} current={mode} onPick={setMode} />
    </figure>
  );
}

"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Product } from "./Results";
import { Steps } from "../fig/Steps";
import { Strip } from "./Strip";

const { shopper, agent, browsing } = data.doors;
const DOORS = [
  { label: "Shopper", ...shopper },
  { label: "Agent", ...agent },
  { label: "Browsing", ...browsing },
];

/** Three sources of a request, one engine behind them. */
export function Doors() {
  const [i, setI] = useState(0);
  const door = DOORS[i];

  return (
    <figure className="not-prose my-10">
      <div className="h-36 overflow-hidden sm:h-24">
        {i === 0 && (
          <>
            <p className="font-mono text-xs text-gray-600">Someone types</p>
            <p className="mt-1 text-sm leading-5 text-black">“{data.query}”</p>
          </>
        )}
        {i === 1 && (
          <>
            <p className="font-mono text-xs text-gray-600">A shopping agent calls a tool</p>
            <p className="mt-1 font-mono text-xs leading-5 text-black">
              search(query=&quot;{agent.query}&quot;, exclude=&quot;dark colors&quot;)
            </p>
          </>
        )}
        {i === 2 && (
          <>
            <p className="font-mono text-xs text-gray-600">Nobody asks. They just looked at these</p>
            <div className="mt-1 flex gap-2">
              {browsing.seen.map((c) =>
                c.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={c.img} src={c.img} alt={c.name} loading="lazy" className="h-16 w-[52px] rounded object-cover" />
                ) : null
              )}
            </div>
          </>
        )}
      </div>
      <p className="mb-1 mt-3 font-mono text-xs text-gray-600">↓ becomes {door.vector.length} numbers</p>
      <Strip values={door.vector} columns={64} />
      <p className="mb-2 mt-3 font-mono text-xs text-gray-600">↓ nearest products</p>
      <div className="grid grid-cols-4 gap-2">
        {door.top.map((c, k) => (
          <div key={k}>
            <Product card={c} />
          </div>
        ))}
      </div>
      <Steps labels={DOORS.map((d) => d.label)} current={i} onPick={setI} />
      <figcaption className="mt-2 font-mono text-xs text-gray-600">
        Real results from this catalog. The agent’s call is written by hand here; no language model is running. The shopper and agent searches also use keywords and photos, which we build up to below.
      </figcaption>
    </figure>
  );
}

"use client";

import { useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "./Steps";

type Stage = keyof typeof data.stages;
type Card = (typeof data.flood)[number];

const ORDER: Stage[] = ["count", "embed", "rich", "hybrid", "images"];
const LABEL: Record<string, string> = {
  count: "Count",
  embed: "Meaning",
  rich: "Text",
  hybrid: "Hybrid",
  images: "Photos",
};
const MOVE: Record<string, string> = {
  count: "Count the words",
  embed: "Match by meaning",
  rich: "Give the model better text",
  hybrid: "Bring keywords back",
  images: "Look at the photos",
};
const SHOWN = 5;
const style = (c: Card) => c.name.replace(/\s*2\.0$/, "");

export function Product({ card }: { card: Card }) {
  const facts = [card.oversized && "oversized", card.cropped && "cropped", card.light && "light"].filter(Boolean);
  return (
    <>
      {card.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.img} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover rounded" />
      )}
      <p className="mt-1 text-[11px] leading-[14px] h-[42px] sm:h-7 text-[#000] line-clamp-3 sm:line-clamp-2">{card.name}</p>
      <p className="text-[10px] leading-[14px] h-3.5 text-gray-600 line-clamp-1">{card.color}</p>
      <p className={`text-[10px] leading-[14px] h-[42px] ${card.cropped ? "text-accent" : "text-gray-600"}`}>
        {facts.map((f) => (
          <span key={String(f)} className="block">
            {f}
          </span>
        ))}
      </p>
    </>
  );
}

const nth = (n: number) => `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? "th"}`;

/** The same query's top five after this step, with the step before one press away. */
export function Results({ stage }: { stage: Stage }) {
  const target = ORDER.indexOf(stage);
  const before = Math.max(0, target - 1);
  const [index, setIndex] = useState(target);
  const rank = (data.ranks as Record<string, number>)[ORDER[index]];

  const top = data.stages[ORDER[index]].slice(0, SHOWN);
  const all = new Map<string, Card>();
  [...data.stages[ORDER[before]].slice(0, SHOWN), ...data.stages[stage].slice(0, SHOWN), ...top].forEach((c) =>
    all.set(style(c), c)
  );
  const action =
    target === before
      ? undefined
      : index === target
        ? { label: "Show the step before ↺", to: before }
        : { label: `${MOVE[stage]} →`, to: target };

  return (
    <figure className="not-prose my-10">
      <div className="relative overflow-hidden">
        <div className="invisible flex" aria-hidden="true">
          {top.map((card) => (
            <div key={style(card)} className="w-1/5 px-1">
              <Product card={card} />
            </div>
          ))}
        </div>
        {[...all.entries()].map(([key, card]) => {
          const i = top.findIndex((t) => style(t) === key);
          return (
            <div
              key={key}
              aria-hidden={i < 0}
              className="absolute left-0 top-0 w-1/5 px-1 transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none"
              style={{
                opacity: i < 0 ? 0 : 1,
                transform: `translate(${(i < 0 ? SHOWN - 1 : i) * 100}%, ${i < 0 ? "24px" : "0px"})`,
              }}
            >
              <Product card={i < 0 ? card : top[i]} />
            </div>
          );
        })}
      </div>
      <p className="mt-3 min-h-10 text-sm text-black sm:min-h-5" aria-live="polite">
        Her best match, the cropped Sedona, ranks <span className="font-mono tabular-nums">{nth(rank)}</span>
        {rank > SHOWN ? ", below what’s shown." : "."}
      </p>
      <Steps labels={ORDER.map((s) => LABEL[s])} current={index} onPick={setIndex} action={action} />
    </figure>
  );
}

/** Top five when every colorway is its own row. */
export function Flood() {
  return (
    <figure className="not-prose my-10 grid grid-cols-5 gap-2">
      {data.flood.map((c) => (
        <div key={c.img ?? c.name + c.color}>
          <Product card={c} />
        </div>
      ))}
    </figure>
  );
}

/** Three purchases, and the five nearest styles to their average. */
export function Recommendations() {
  const rows = [
    ["The shopper bought", data.recs.basket],
    ["Nearest to the average", data.recs.taste],
  ] as const;
  return (
    <figure className="not-prose my-10 space-y-5">
      {rows.map(([label, cards]) => (
        <div key={label}>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-gray-600">{label}</p>
          <div className="grid grid-cols-5 gap-2">
            {cards.map((c) => (
              <div key={c.img ?? c.name}>
                <Product card={c} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </figure>
  );
}

/** A query with a checkable right answer: which results actually list UPF. */
export function SunCheck() {
  const rows = [
    ["Keywords", data.upf.keyword],
    ["Meaning", data.upf.meaning],
    ["Fused", data.upf.fused],
  ] as const;
  return (
    <figure className="not-prose my-10">
      {rows.map(([label, r]) => (
        <div key={label} className="flex items-center gap-4 py-3 border-b border-gray-200">
          <span className="w-20 text-sm">{label}</span>
          <div className="grid grid-cols-8 gap-1 flex-1">
            {r.top.map((c, i) =>
              c.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={c.img}
                  src={c.img}
                  loading="lazy"
                  alt={`${c.name}${r.hit[i] ? ", lists UPF" : ""}`}
                  title={c.name}
                  className={`aspect-[4/5] w-full object-cover rounded ${r.hit[i] ? "ring-2 ring-[#0071f6]" : "opacity-30"}`}
                />
              ) : null
            )}
          </div>
          <span className="w-10 text-right font-mono text-sm tabular-nums">
            {r.hits}/{data.upf.total}
          </span>
        </div>
      ))}
      <figcaption className="mt-2 font-mono text-xs text-gray-600">
        Top 8 for “{data.upf.query}”. Outlined: the listing actually says UPF.
      </figcaption>
    </figure>
  );
}

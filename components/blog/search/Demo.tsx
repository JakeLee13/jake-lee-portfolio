"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";
import { Strip } from "./Strip";
import {
  PREFIX, allowed, byMeaning, byWords, fuse, loadCatalog, ranked, taste, thumb,
  type Catalog, type Hit, type Item, type Rules,
} from "./engine";

const MODES = ["Search", "Agent", "For you"];
const SIGNALS = ["Both", "Meaning", "Words"];
const EXAMPLES = [
  ["Her request", data.query],
  ["Thumbholes", "something with thumbholes"],
  ["Swim", "shorts he can swim in"],
  ["Chilly", "a warm layer for a chilly morning, for her"],
];
const STARTERS = [
  "Venture Quarter Zip", "Strato Tech Tee", "Denver Waffle Crew", "Daily Form Legging",
  "Sedona Pullover Hoodie", "Elevate Kore Short", "Sunday Performance Jogger", "Stormbreak Jacket",
];
const SHOWN = 8;
const MODEL_MB = 34;

type Status = "idle" | "loading" | "ready" | "failed";
type Embedded = { vector: number[]; ms: number };

function Card({ hit, note, onPick, pressed }: { hit?: Hit; note?: string; onPick?: () => void; pressed?: boolean }) {
  const item = hit?.item;
  const body = (
    <>
      <span className="block aspect-[4/5] w-full overflow-hidden rounded bg-gray-100">
        {item && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumb(item)} alt="" loading="lazy" className="h-full w-full object-cover" />
        )}
      </span>
      <span className="mt-1 line-clamp-2 h-7 text-[11px] leading-[14px] text-[#000]">{item?.name}</span>
      <span className="block h-3.5 truncate text-[11px] leading-[14px] text-gray-600">{item?.color}</span>
      <span className="block h-3.5 truncate font-mono text-[11px] leading-[14px] text-gray-600">{note}</span>
    </>
  );
  return onPick && item ? (
    <button type="button" onClick={onPick} aria-pressed={pressed} className={`block w-full min-w-0 touch-manipulation text-left ${pressed ? "rounded ring-2 ring-[#0071f6] ring-offset-2" : ""}`}>
      {body}
    </button>
  ) : (
    <div className="min-w-0">{body}</div>
  );
}

const chip = (on: boolean) =>
  `min-h-11 touch-manipulation border-b px-2 font-mono text-xs ${on ? "border-[#000] text-[#000]" : "border-gray-300 text-gray-600 hover:text-accent"}`;

/** The whole post, running on the reader's device. */
export function Demo() {
  const [mode, setMode] = useState(0);
  const [signal, setSignal] = useState(0);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [megabytes, setMegabytes] = useState(0);
  const [text, setText] = useState(data.query);
  const [agentText, setAgentText] = useState("cozy cropped hoodie");
  const [rules, setRules] = useState<Rules>({ gender: "w", group: "sweatshirt", noDark: true, must: "" });
  const [hits, setHits] = useState<Hit[]>([]);
  const [note, setNote] = useState("");
  const [vector, setVector] = useState<number[] | null>(null);
  const [seen, setSeen] = useState<Item[]>([]);

  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, { done: (v: Embedded) => void; fail: (e: Error) => void }>());
  const files = useRef<Promise<Catalog> | null>(null);
  const request = useRef(0); // only the latest request may write results

  useEffect(() => () => worker.current?.terminate(), []);

  const getCatalog = () => {
    files.current ??= loadCatalog().then((c) => (setCatalog(c), c));
    files.current.catch(() => (files.current = null));
    return files.current;
  };

  const embed = (query: string) => {
    if (!worker.current) {
      setStatus("loading");
      const w = new Worker("/semantic-search/worker.js", { type: "module" });
      const giveUp = () => {
        setStatus("failed");
        waiting.current.forEach((p) => p.fail(new Error("model")));
        waiting.current.clear();
        w.terminate();
        worker.current = null;
      };
      w.onerror = giveUp;
      w.onmessage = ({ data: m }) => {
        if (m.type === "progress") return setMegabytes(m.loaded / 1e6);
        if (m.type === "error") return giveUp();
        setStatus("ready");
        waiting.current.get(m.id)?.done(m);
        waiting.current.delete(m.id);
      };
      worker.current = w;
    }
    const id = request.current;
    return new Promise<Embedded>((done, fail) => {
      waiting.current.set(id, { done, fail });
      worker.current!.postMessage({ id, text: PREFIX + query });
    });
  };

  const search = async (query: string, using: number, filters?: Rules) => {
    const id = ++request.current;
    if (!query.trim()) return;
    setNote("Searching…");
    try {
      const c = await getCatalog();
      const needsModel = using !== 2;
      const embedded = needsModel ? await embed(query) : null;
      if (id !== request.current) return;
      const start = performance.now();
      const ok = filters ? allowed(c, filters) : undefined;
      const words = using === 1 ? [] : ranked(c, byWords(c, query), ok, true);
      const meaning = embedded ? ranked(c, byMeaning(c, embedded.vector), ok) : [];
      const found = fuse(words, meaning, SHOWN);
      const took = Math.max(1, Math.round(performance.now() - start));
      setHits(found);
      setVector(embedded?.vector ?? null);
      const passing = ok ? `${ok.filter(Boolean).length.toLocaleString("en-US")} listings pass the rules. ` : "";
      setNote(
        found.length === 0
          ? `${passing}Nothing matches.`
          : `${passing}${embedded ? `Model ${Math.round(embedded.ms)} ms · ` : "No model needed · "}ranked ${c.items.length.toLocaleString("en-US")} listings in ${took} ms.`
      );
    } catch {
      if (id === request.current) {
        setHits([]);
        setNote("Couldn’t load the model. Words and For you still work.");
      }
    }
  };

  const look = async (c: Catalog, next: Item[]) => {
    setSeen(next);
    if (next.length === 0) return setHits([]);
    const styles = new Set(next.map((i) => i.style));
    const near = ranked(c, byMeaning(c, taste(c, next)), c.items.map((i) => !styles.has(i.style)));
    setHits(near.slice(0, SHOWN).map((item) => ({ item })));
  };

  const pickMode = (m: number) => {
    request.current++;
    setMode(m);
    setHits([]);
    setVector(null);
    setNote("");
    setSeen([]);
    if (m === 2) getCatalog().catch(() => setNote("Couldn’t load the catalog. Check your connection and try again."));
  };

  const setRule = (next: Partial<Rules>) => {
    const merged = { ...rules, ...next };
    setRules(merged);
    if (hits.length || note) search(agentText, 0, merged);
  };

  const starters = catalog
    ? STARTERS.map((name) => catalog.items.find((i) => i.name === name) ?? catalog.items.find((i) => i.name.includes(name))).filter((i): i is Item => !!i)
    : [];
  const call = `search(query="${agentText}"${rules.gender ? `, gender="${rules.gender === "w" ? "women" : "men"}"` : ""}${rules.group ? `, type="${rules.group}"` : ""}${rules.noDark ? `, exclude="dark colors"` : ""}${rules.must ? `, must_mention="${rules.must}"` : ""})`;
  const loading =
    status === "loading"
      ? megabytes < MODEL_MB
        ? `Downloading the model: ${megabytes.toFixed(0)} of ${MODEL_MB} MB`
        : "Starting the model…"
      : "";

  return (
    <figure className="not-prose my-10">
      <Steps labels={MODES} current={mode} onPick={pickMode} />

      {mode < 2 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (mode === 0) search(text, signal);
            else search(agentText, 0, rules);
          }}
          className="mt-2"
        >
          <label className="block font-mono text-xs text-gray-600" htmlFor="demo-query">
            {mode === 0 ? "Ask for anything" : "You are the agent. Fill in the tool call"}
          </label>
          <div className="mt-1 flex gap-2">
            <textarea
              id="demo-query"
              rows={2}
              value={mode === 0 ? text : agentText}
              onChange={(e) => (mode === 0 ? setText(e.target.value) : setAgentText(e.target.value))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              className="min-w-0 flex-1 resize-none border-b border-gray-300 bg-transparent py-1 text-base text-[#000] focus:border-[#000] focus:outline-none focus-visible:border-accent sm:text-sm"
            />
            <button type="submit" className="min-h-11 shrink-0 touch-manipulation bg-[#000] px-4 text-sm text-[#fdfdfc] hover:bg-accent">
              Go
            </button>
          </div>
        </form>
      )}

      {mode === 0 && (
        <div className="mt-1 flex flex-wrap items-center gap-x-1">
          {EXAMPLES.map(([label, query]) => (
            <button key={label} type="button" className={chip(text === query)} onClick={() => (setText(query), search(query, signal))}>
              {label}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
          {SIGNALS.map((label, i) => (
            <button key={label} type="button" aria-pressed={signal === i} className={chip(signal === i)} onClick={() => (setSignal(i), (hits.length || note) && search(text, i))}>
              {label}
            </button>
          ))}
        </div>
      )}

      {mode === 1 && (
        <div className="mt-1 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-x-1">
            {(["w", "m", ""] as const).map((g) => (
              <button key={g} type="button" aria-pressed={rules.gender === g} className={chip(rules.gender === g)} onClick={() => setRule({ gender: g })}>
                {g === "w" ? "women" : g === "m" ? "men" : "anyone"}
              </button>
            ))}
            <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
            <button type="button" aria-pressed={rules.noDark} className={chip(rules.noDark)} onClick={() => setRule({ noDark: !rules.noDark })}>
              no dark colors
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-1">
            {["", "sweatshirt", "tops", "bottoms", "outerwear"].map((g) => (
              <button key={g} type="button" aria-pressed={rules.group === g} className={chip(rules.group === g)} onClick={() => setRule({ group: g })}>
                {g || "any type"}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 items-center gap-2 text-gray-600">
            must mention
            <input
              value={rules.must}
              onChange={(e) => setRules({ ...rules, must: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && search(agentText, 0, rules)}
              placeholder="pocket"
              className="min-w-0 flex-1 border-b border-gray-300 bg-transparent py-2 text-base text-[#000] placeholder:text-gray-400 focus:border-[#000] focus:outline-none sm:text-xs"
            />
          </label>
          <pre className="mt-1 min-h-16 whitespace-pre-wrap break-words bg-gray-100 p-2 text-xs leading-4 text-[#000] sm:min-h-12">{call}</pre>
        </div>
      )}

      {mode === 2 && (
        <div className="mt-2">
          <p className="mb-2 font-mono text-xs text-gray-600">Tap what you’d look at</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {Array.from({ length: STARTERS.length }, (_, k) => {
              const item = starters[k];
              const on = !!item && seen.some((s) => s.id === item.id);
              return (
                <Card
                  key={k}
                  hit={item && { item }}
                  pressed={on}
                  onPick={() => catalog && look(catalog, on ? seen.filter((s) => s.id !== item!.id) : [...seen, item!])}
                />
              );
            })}
          </div>
          <p className="min-h-11 py-3 font-mono text-xs text-gray-600" aria-live="polite">
            {seen.length === 0
              ? "Nothing yet, so there is nothing to go on."
              : `The average of ${seen.length} ${seen.length === 1 ? "vector" : "vectors"}, then the nearest styles. No model runs. Tap a result to keep going.`}
          </p>
        </div>
      )}

      {mode < 2 && (
        <>
          <p className="flex h-14 items-center font-mono text-xs text-gray-600 sm:h-10" aria-live="polite">
            {loading || note || (status === "failed" ? "The model couldn’t load." : `First search downloads a ${MODEL_MB} MB model. What you type stays on your device.`)}
          </p>
          <div className="h-3">{vector && <Strip values={vector.slice(0, 128)} columns={128} />}</div>
        </>
      )}

      <div className="mt-3 grid grid-cols-4 gap-2">
        {Array.from({ length: SHOWN }, (_, k) => {
          const hit = hits[k];
          const label = hit && mode === 0 && signal === 0 ? `W ${hit.words && hit.words < 100 ? hit.words : "–"} · M ${hit.meaning && hit.meaning < 100 ? hit.meaning : "–"}` : "";
          return (
            <Card
              key={k}
              hit={hit}
              note={label}
              onPick={mode === 2 && catalog && hit ? () => look(catalog, [...seen, hit.item]) : undefined}
            />
          );
        })}
      </div>
      <figcaption className="mt-3 font-mono text-xs text-gray-600">
        {mode === 0 && "Words and meaning only; the photo model is too large to send to a browser. W and M are each list’s position."}
        {mode === 1 && "No language model is writing the call. Rules are filters, applied before ranking, so they always hold."}
        {mode === 2 && "Average the vectors of what someone viewed and search with the result."}
      </figcaption>
    </figure>
  );
}

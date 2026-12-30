/** The post's search engine, in the browser: dot products, BM25, rank fusion and filters. */

export type Item = {
  id: number;
  name: string;
  color: string;
  slug: string;
  gender: "w" | "m" | "";
  group: string;
  dark: boolean;
  style: string;
};

export type Catalog = {
  items: Item[];
  dims: number;
  vectors: Int8Array;
  scale: number;
  top: number;
  terms: Record<string, [start: number, length: number]>;
  docs: Uint16Array;
  weights: Uint16Array;
};

export type Rules = { gender: "" | "w" | "m"; group: string; noDark: boolean; must: string };

const BASE = "/semantic-search";
export const PREFIX = "Represent this sentence for searching relevant passages: ";
export const thumb = (item: Item) => `/images/semantic-search/thumbs/${item.slug}.webp`;
const tokens = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];

export async function loadCatalog(): Promise<Catalog> {
  const get = async (file: string) => {
    const r = await fetch(`${BASE}/${file}`);
    if (!r.ok) throw new Error(`${file}: ${r.status}`);
    return r;
  };
  const [meta, vectors, docs, weights] = await Promise.all([
    get("catalog.json").then((r) => r.json()),
    get("vectors.bin").then((r) => r.arrayBuffer()),
    get("docs.bin").then((r) => r.arrayBuffer()),
    get("weights.bin").then((r) => r.arrayBuffer()),
  ]);
  const items: Item[] = (meta.items as [string, string, string, Item["gender"], string, number][]).map(
    ([name, color, slug, gender, group, dark], id) => ({
      id, name, color, slug, gender, group, dark: dark === 1,
      style: name.replace(/\s*2\.0$/, ""),
    })
  );
  return {
    items,
    dims: vectors.byteLength / items.length,
    vectors: new Int8Array(vectors),
    scale: meta.scale,
    top: meta.top,
    terms: meta.terms,
    docs: new Uint16Array(docs),
    weights: new Uint16Array(weights),
  };
}

/** Cosine similarity of the request against every listing: one dot product each. */
export function byMeaning(c: Catalog, query: ArrayLike<number>): Float32Array {
  const out = new Float32Array(c.items.length);
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    for (let d = 0, at = i * c.dims; d < c.dims; d++) sum += c.vectors[at + d] * query[d];
    out[i] = (sum * c.scale) / 127;
  }
  return out;
}

/** BM25. Each posting's share was computed ahead of time, so this only adds. */
export function byWords(c: Catalog, query: string): Float32Array {
  const out = new Float32Array(c.items.length);
  for (const t of tokens(query)) {
    if (!Object.hasOwn(c.terms, t)) continue;
    const [start, length] = c.terms[t];
    for (let p = start; p < start + length; p++) out[c.docs[p]] += (c.weights[p] / 65535) * c.top;
  }
  return out;
}

/** Listings that pass every rule. Applied before ranking, so a strict rule never leaves holes. */
export function allowed(c: Catalog, r: Rules): boolean[] {
  // each required word must appear, matched by prefix so "thumbhole" finds "thumbholes"
  const needed = tokens(r.must).map((word) => {
    const has = new Set<number>();
    for (const term in c.terms) {
      if (!term.startsWith(word)) continue;
      const [start, length] = c.terms[term];
      for (let p = start; p < start + length; p++) has.add(c.docs[p]);
    }
    return has;
  });
  return c.items.map(
    (it) =>
      (!r.gender || !it.gender || it.gender === r.gender) &&
      (!r.group || it.group === r.group) &&
      (!r.noDark || !it.dark) &&
      needed.every((has) => has.has(it.id))
  );
}

/** Best listing of each style, in score order. */
export function ranked(c: Catalog, scores: Float32Array, ok?: boolean[], positiveOnly = false): Item[] {
  const order = c.items
    .filter((it) => (!ok || ok[it.id]) && (!positiveOnly || scores[it.id] > 0))
    .sort((a, b) => scores[b.id] - scores[a.id]);
  const seen = new Set<string>();
  return order.filter((it) => !seen.has(it.style) && seen.add(it.style));
}

export type Hit = { item: Item; words?: number; meaning?: number };

/** Reciprocal rank fusion by style. Shown in the color the meaning list picked. */
export function fuse(words: Item[], meaning: Item[], count: number): Hit[] {
  const all = new Map<string, Hit & { score: number }>();
  const add = (list: Item[], key: "words" | "meaning") =>
    list.forEach((item, r) => {
      const hit = all.get(item.style) ?? { item, score: 0 };
      if (key === "meaning") hit.item = item;
      hit[key] = r + 1;
      hit.score += 1 / (61 + r);
      all.set(item.style, hit);
    });
  add(words, "words");
  add(meaning, "meaning");
  return [...all.values()].sort((a, b) => b.score - a.score).slice(0, count);
}

/** The average of what someone looked at, scaled back to length 1. */
export function taste(c: Catalog, seen: Item[]): number[] {
  const sum = new Array<number>(c.dims).fill(0);
  for (const it of seen) for (let d = 0; d < c.dims; d++) sum[d] += c.vectors[it.id * c.dims + d];
  const length = Math.hypot(...sum) || 1;
  return sum.map((v) => v / length);
}

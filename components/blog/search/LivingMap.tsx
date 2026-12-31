"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/lib/semantic-search/data.json";
import { Steps } from "../fig/Steps";
import { ease, reducedMotion, useVisible } from "../fig/use";

const W = 1344;
const H = 960;
const PAD = 40;
const BLUE = "#0071f6";
const { query, cell, cols } = data.map;
const points = data.map.points as [x: number, y: number, group: string, near: number][];

const sx = (x: number) => PAD + x * (W - 2 * PAD);
const sy = (y: number) => PAD + y * (H - 2 * PAD);

const STAGES = ["Heap", "Meaning", "Query", "Top 8"];
const NEXT = ["Arrange them by meaning →", "Drop the query in →", "Pull out the closest →", "Start over ↺"];
const CAPTION = [
  "styles and colors, in no order.",
  "styles and colors, placed by the meaning of their descriptions.",
  "styles and colors. The blue dot is the request.",
  "styles and colors. The eight closest to the request.",
];
const SECONDS = [2.4, 0.8, 1.4]; // per transition

// deterministic scatter for the "before" state
const start = points.map((_, i) => [(i * 0.61803398875) % 1, (i * 0.75487766625) % 1]);

/** Every product as a photo. The reader moves it through four stages. */
export function LivingMap() {
  const [wrap, visible] = useVisible<HTMLElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const position = useRef(0); // 0 to 3, between stages while moving
  const images = useRef<{ atlas: HTMLImageElement; best: HTMLImageElement[] } | null>(null);

  // fetch the photos only once the figure is near the screen
  useEffect(() => {
    if (!visible || images.current) return;
    const load = (src: string) => {
      const img = new Image();
      img.onload = () => setLoaded((n) => n + 1);
      img.src = src;
      return img;
    };
    images.current = {
      atlas: load("/images/semantic-search/live/atlas.jpg"),
      best: data.stages.embed.map((c) => load(c.img ?? "")),
    };
    setLoaded((n) => n + 1);
  }, [visible]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    const art = images.current;
    if (!ctx || !art || !visible) return;
    const { atlas, best } = art;
    let frame = 0;
    let last = 0;

    const paint = (p: number) => {
      const move = ease(p);
      const land = ease(p - 1);
      const gather = ease(p - 2);
      ctx.clearRect(0, 0, W, H);
      const qx = sx(query[0]);
      const qy = sy(query[1]);

      points.forEach(([x, y, , near], i) => {
        const px = sx(start[i][0] + (x - start[i][0]) * move);
        const py = sy(start[i][1] + (y - start[i][1]) * move);
        const size = near ? 34 + 18 * land : 34;
        ctx.globalAlpha = (near ? 1 : 1 - 0.7 * land) * (1 - 0.85 * gather);
        if (atlas.complete && atlas.naturalWidth)
          ctx.drawImage(atlas, (i % cols) * cell, Math.floor(i / cols) * cell, cell, cell, px - size / 2, py - size / 2, size, size);
      });

      // the dot moves to the middle and the best matches open out around it
      const cx = qx + (W / 2 - qx) * gather;
      const cy = qy + (H / 2 - qy) * gather;
      best.forEach((img, i) => {
        if (!gather || !img.complete || !img.naturalWidth) return;
        const a = (i / best.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * 480 * gather;
        const y = cy + Math.sin(a) * 350 * gather;
        const w = 180 * gather;
        const h = w * 1.25;
        ctx.globalAlpha = gather;
        ctx.strokeStyle = BLUE;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
        ctx.fillStyle = BLUE;
        ctx.font = "40px sans-serif";
        ctx.fillText(String(i + 1), x - w / 2 + 8, y - h / 2 + 42);
      });

      ctx.globalAlpha = land;
      ctx.fillStyle = BLUE;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 * land, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    // runs only until the picture reaches the chosen stage
    const tick = (ms: number) => {
      const dt = last ? Math.min(ms - last, 50) / 1000 : 0;
      last = ms;
      const p = position.current;
      const forward = step > p;
      const segment = Math.max(0, Math.min(2, forward ? Math.floor(p) : Math.ceil(p) - 1));
      const next = p + ((forward ? 1 : -1) * dt) / SECONDS[segment];
      position.current = reducedMotion() || (forward ? next >= step : next <= step) ? step : next;
      paint(position.current);
      if (position.current !== step) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [step, visible, loaded]);

  return (
    <figure ref={wrap} className="not-prose my-10">
      <canvas
        ref={canvas}
        width={W}
        height={H}
        className="w-full h-auto"
        role="img"
        aria-label={`${points.length} product photos. ${CAPTION[step]}${
          step === 3 ? ` ${data.stages.embed.map((c) => `${c.name}, ${c.color}`).join("; ")}.` : ""
        }`}
      />
      <Steps
        labels={STAGES}
        current={step}
        onPick={setStep}
        action={{ label: NEXT[step], to: (step + 1) % STAGES.length }}
      />
      <figcaption className="font-mono text-xs text-gray-600 min-h-8">
        {points.length.toLocaleString("en-US")} {CAPTION[step]}
      </figcaption>
    </figure>
  );
}

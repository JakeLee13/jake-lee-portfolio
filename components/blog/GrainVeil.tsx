"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { leave } from "@/components/grain/handoff";

// Carries grain between pages. Into the blog: on click we keep the pixels on screen, then on the
// next page they break up, drift and settle into its titles. Back home: the titles you were
// reading are handed to the home engine, which starts its grain from them.
const BLUE = "#0071f6";
const PAPER = "#fdfdfc";
const DURATION = 1200;

type Snapshot = { points: Float32Array; at: number };

const flow = (x: number, y: number) =>
  Math.sin(x * 3.1 + Math.sin(y * 2.3)) * 1.7 + Math.cos(y * 3.7 - x * 1.3) * 1.3;
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Pixel positions of an element's text, word by word, where the browser laid it out. */
function textPoints(ctx: CanvasRenderingContext2D, els: Element[], step: number) {
  const { canvas } = ctx;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  ctx.textBaseline = "alphabetic";
  const range = document.createRange();
  els.forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const style = getComputedStyle(node.parentElement!);
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      for (const word of (node.textContent ?? "").matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const r = range.getBoundingClientRect();
        ctx.fillText(word[0], r.left, r.top + ctx.measureText(word[0]).fontBoundingBoxAscent);
      }
    }
  });
  return inked(ctx, step);
}

function inked(ctx: CanvasRenderingContext2D, step: number) {
  const { width, height } = ctx.canvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  const out: number[] = [];
  for (let y = 0; y < height; y += step)
    for (let x = (y / step) % step; x < width; x += step) if (data[(y * width + x) * 4 + 3] > 40) out.push(x, y);
  return out;
}

function scratch() {
  const c = document.createElement("canvas");
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  return c.getContext("2d", { willReadFrequently: true })!;
}

/** At most `max` points, spread evenly over the list. */
function thin(points: number[], max: number) {
  const n = points.length / 2;
  const count = Math.min(n, max);
  const out = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const k = Math.floor((i * n) / count);
    out[i * 2] = points[k * 2];
    out[i * 2 + 1] = points[k * 2 + 1];
  }
  return out;
}

const onScreen = (selector: string) =>
  [...document.querySelectorAll<HTMLElement>(selector)].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  });

export default function GrainVeil() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const snapshot = useRef<Snapshot | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const budget = () => (window.innerWidth < 520 ? 5000 : 11000);

    // runs before anything else reacts, while the old page is still fully on screen
    const capture = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href^='/blog'], a[href='/']");
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ctx = scratch();
      if (link.getAttribute("href") === "/") {
        leave(thin(textPoints(ctx, onScreen("[data-grain-title]"), 2), budget()));
        return;
      }
      // the home page's list and whatever was clicked (the corner words stay where they are),
      // then the loose grain around them
      const words = [...document.querySelectorAll(".grain .ln")].filter(
        (el) => Number(getComputedStyle(el).opacity) > 0.3
      );
      const points = textPoints(ctx, words.includes(link) ? words : [...words, link], 2);
      const layers = document.querySelectorAll<HTMLCanvasElement>(".grain canvas");
      if (layers.length) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        layers.forEach((layer) => {
          ctx.globalAlpha = Number(layer.style.opacity || 1);
          ctx.drawImage(layer, 0, 0, ctx.canvas.width, ctx.canvas.height);
        });
        ctx.globalAlpha = 1;
        points.push(...inked(ctx, 3));
      }
      snapshot.current = { points: thin(points, budget()), at: performance.now() };
    };

    // the home page's panel links are plain anchors; keep the page alive so the grain can cross
    const carry = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("[data-panel] a[href^='/blog']");
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      router.push(link.getAttribute("href")!);
    };

    document.addEventListener("click", capture, true);
    window.addEventListener("click", carry);
    return () => {
      document.removeEventListener("click", capture, true);
      window.removeEventListener("click", carry);
    };
  }, [router]);

  // before the new page is painted, put the old grain on top of it
  useLayoutEffect(() => {
    const snap = snapshot.current;
    snapshot.current = null;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || !snap || !pathname.startsWith("/blog") || performance.now() - snap.at > 4000) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const D = Math.min(window.devicePixelRatio || 1, 2);
    el.width = W * D;
    el.height = H * D;
    el.style.display = "block";
    ctx.scale(D, D);

    const from = snap.points;
    const n = from.length / 2;
    let titles: HTMLElement[] = [];
    let to = new Float32Array(0);
    let frame = 0;
    let began = 0;

    const draw = (p: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1 - ease(clamp((p - 0.05) / 0.5));
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, W, H);
      const landing = to.length / 2;
      // two passes, so the color changes once per frame and not once per grain
      for (const blue of [false, true]) {
        ctx.fillStyle = blue ? BLUE : "#000";
        for (let i = 0; i < n; i++) {
          if ((i % 3 === 0 && p > 0.2 && p < 0.75) !== blue) continue;
          const r = ((i * 2654435761) % 1000) / 1000; // fixed per grain
          // every grain has arrived by p = 0.84, so the title is drawn in grain before the text takes over
          const q = ease(clamp(p * 1.6 - r * 0.35));
          const lands = i % 2 === 0 && landing > 0;
          const x0 = from[i * 2];
          const y0 = from[i * 2 + 1];
          const x1 = lands ? to[((i / 2) % landing) * 2] : x0 + (r - 0.5) * 60;
          const y1 = lands ? to[((i / 2) % landing) * 2 + 1] : y0 + 40 + r * 120;
          const a = flow((x0 / W) * 2.2, (y0 / H) * 2.2 + p * 1.5);
          const reach = Math.sin(q * Math.PI) * Math.min(W, H) * 0.14 * (0.4 + r);
          ctx.globalAlpha = lands ? 1 - clamp((p - 0.9) / 0.1) : 1 - clamp((q - 0.25) / 0.65);
          ctx.fillRect(x0 + (x1 - x0) * q + Math.cos(a) * reach, y0 + (y1 - y0) * q + Math.sin(a) * reach, 1.3, 1.3);
        }
      }
      ctx.globalAlpha = 1;
    };

    const finish = () => {
      cancelAnimationFrame(frame);
      el.style.display = "none";
      titles.forEach((t) => (t.style.opacity = ""));
    };

    const tick = (now: number) => {
      began ||= now;
      const p = (now - began) / DURATION;
      titles.forEach((t) => (t.style.opacity = String(clamp((p - 0.86) / 0.14))));
      draw(p);
      if (p < 1) frame = requestAnimationFrame(tick);
      else finish();
    };

    draw(0);
    // give the new page one frame to lay out, then find where the grain should land
    frame = requestAnimationFrame(() => {
      titles = onScreen("[data-grain-title]");
      if (titles.length) {
        to = thin(textPoints(scratch(), titles, 2), Math.ceil(n / 2));
        titles.forEach((t) => (t.style.opacity = "0"));
      }
      frame = requestAnimationFrame(tick);
    });
    return finish;
  }, [pathname]);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden h-dvh w-screen" />;
}

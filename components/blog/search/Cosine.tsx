"use client";

import { useState } from "react";

const ITEMS = [
  { name: "Sweatshirt", v: [-1.5, 1.8] },
  { name: "Sweater", v: [-1.2, 1.4] },
  { name: "Tee", v: [-1.8, -0.5] },
  { name: "Blazer", v: [1.8, -1.6] },
];
const R = 120;
const C = 160;

/** Drag the query arrow; every cosine score follows. */
export function Cosine() {
  const [angle, setAngle] = useState((225 * Math.PI) / 180); // [-2, -2]
  const q = [Math.cos(angle), Math.sin(angle)];
  const degrees = Math.round(((angle * 180) / Math.PI + 360) % 360);

  // only the handle claims touch, so a swipe anywhere else still scrolls the page
  const point = (e: React.PointerEvent<HTMLElement>) => {
    const b = e.currentTarget.parentElement!.getBoundingClientRect();
    setAngle(Math.atan2(b.top + b.height / 2 - e.clientY, e.clientX - b.left - b.width / 2));
  };
  const turn = (by: number) => setAngle((a) => a + (by * Math.PI) / 180);

  return (
    <figure className="not-prose my-10">
      <div className="grid gap-6 sm:grid-cols-2 items-center">
        <div className="relative mx-auto w-full max-w-[300px]">
        <svg viewBox="0 0 320 320" className="block w-full" aria-hidden="true">
          <circle cx={C} cy={C} r={R} fill="none" stroke="#eaeaea" />
          {ITEMS.map(({ name, v }, i) => {
            const l = Math.hypot(v[0], v[1]);
            const x = v[0] / l;
            const y = v[1] / l;
            return (
              <g key={name}>
                <line x1={C} y1={C} x2={C + x * R} y2={C - y * R} stroke="#171717" />
                <text x={C + x * (R + 22)} y={C - y * (R + 22) + (i === 1 ? 14 : 0)} textAnchor="middle" fontSize="11" fill="#666">
                  {name}
                </text>
              </g>
            );
          })}
          <line x1={C} y1={C} x2={C + q[0] * R} y2={C - q[1] * R} stroke="#0060df" strokeWidth="2.5" />
          <circle cx={C + q[0] * R} cy={C - q[1] * R} r="9" fill="#0060df" />
        </svg>
          <button
            type="button"
            role="slider"
            aria-label="Query direction"
            aria-valuemin={0}
            aria-valuemax={359}
            aria-valuenow={degrees}
            aria-valuetext={`${degrees} degrees`}
            className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none cursor-grab rounded-full active:cursor-grabbing"
            style={{ left: `${((C + q[0] * R) / 320) * 100}%`, top: `${((C - q[1] * R) / 320) * 100}%` }}
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && point(e)}
            onKeyDown={(e) => {
              const by = { ArrowLeft: 5, ArrowUp: 5, ArrowRight: -5, ArrowDown: -5 }[e.key];
              if (!by) return;
              e.preventDefault();
              turn(by);
            }}
          />
        </div>
        <div className="space-y-4">
          {ITEMS.map(({ name, v }) => {
            const cos = (v[0] * q[0] + v[1] * q[1]) / Math.hypot(v[0], v[1]);
            return (
              <div key={name}>
                <div className="flex justify-between text-sm">
                  <span>{name}</span>
                  <span className="font-mono tabular-nums" style={{ color: cos > 0.5 ? "#0060df" : "#666" }}>
                    {cos.toFixed(2)}
                  </span>
                </div>
                <div className="relative h-1 mt-1 bg-gray-100">
                  <div
                    className="absolute inset-y-0"
                    style={{
                      left: `${cos >= 0 ? 50 : 50 + cos * 50}%`,
                      width: `${Math.abs(cos) * 50}%`,
                      background: cos > 0 ? "#0060df" : "#a1a1a1",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="mt-2 font-mono text-xs text-gray-600">
        Drag the blue arrow. Cosine similarity only cares about the angle.
      </figcaption>
    </figure>
  );
}

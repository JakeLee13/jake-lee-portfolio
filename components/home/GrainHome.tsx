"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { arrive } from "@/components/grain/handoff";
import { startGrain, type Panels, type PanelLine } from "./engine";
import "./home.css";

const Line = ({ line }: { line: PanelLine }) => (
  <li>{line.h ? <a href={line.h}>{line.s}</a> : line.s}</li>
);

export default function GrainHome({ panels }: { panels: Panels }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) return startGrain(root.current, panels, arrive());
  }, [panels]);

  return (
    <div className="grain" ref={root}>
      <canvas aria-hidden="true" />
      <header>
        <button type="button" className="hw" data-p="jake">
          Jake Lee
        </button>
        <Link className="hw" data-p="blog" href="/blog">
          Blog
        </Link>
      </header>
      <section data-panel />
      <footer>
        <a className="hw" href="https://x.com/jakelee_13" target="_blank" rel="noopener noreferrer">
          X
        </a>
        <button type="button" className="hw" data-p="work">
          Working on
        </button>
      </footer>
      <nav aria-label="Views of one mountain" />
      {/* The same content as plain text, for screen readers, search engines and browsers without WebGL */}
      <div className="plain">
        <h1>Jake Lee</h1>
        {Object.values(panels).map((lines, i) => (
          <ul key={i}>
            {lines.map((line, j) => (
              <Line key={j} line={line} />
            ))}
          </ul>
        ))}
      </div>
      <noscript>
        <style>{`.grain .hw{opacity:1}.grain .plain{position:static;clip:auto;width:auto;height:auto;margin:96px 28px}`}</style>
      </noscript>
    </div>
  );
}

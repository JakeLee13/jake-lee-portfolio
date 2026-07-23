"use client";

import { useState } from "react";

interface CodeCollapseProps {
  label?: string;
  children: React.ReactNode;
}

export function CodeCollapse({
  label = "Show code",
  children,
}: CodeCollapseProps): React.ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <div className="not-prose my-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
      >
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-90" : ""}`}
          viewBox="0 0 12 12"
          fill="currentColor"
        >
          <path d="M4 2l5 4-5 4V2z" />
        </svg>
        {open ? label.replace(/^show/i, "Hide") : label}
      </button>
      {open && <div className="mt-2">{children}</div>}
    </div>
  );
}

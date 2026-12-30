"use client";

/** Stage control under a figure: one hairline per stage, and the next move spelled out. */
export function Steps({
  labels,
  current,
  onPick,
  action,
}: {
  labels: string[];
  current: number;
  onPick: (i: number) => void;
  action?: { label: string; to: number };
}) {
  return (
    <div className="mt-3 font-mono text-xs">
      <div className="flex gap-2">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => onPick(i)}
            aria-pressed={i === current}
            className={`min-h-11 flex-1 touch-manipulation border-t pt-1.5 text-left leading-tight ${
              i === current
                ? "border-gray-900 text-gray-900"
                : "border-gray-300 text-gray-600 hover:text-gray-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {action && (
        <button
          type="button"
          onClick={() => onPick(action.to)}
          className="min-h-11 touch-manipulation text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

/** A vector drawn as cells: blue is positive, black negative, stronger is larger. */
export function Strip({
  values,
  columns = 24,
  shown = true,
  stagger = 0,
  className = "w-full",
}: {
  values: number[];
  columns?: number;
  shown?: boolean;
  stagger?: number;
  className?: string;
}) {
  return (
    <svg viewBox={`0 0 ${columns} ${Math.ceil(values.length / columns)}`} className={className} aria-hidden="true">
      {values.map((v, i) => (
        <rect
          key={i}
          x={i % columns}
          y={Math.floor(i / columns)}
          width="0.86"
          height="0.86"
          fill={v >= 0 ? "#0071f6" : "#000"}
          className="transition-opacity duration-500 motion-reduce:transition-none"
          style={{
            opacity: shown ? 0.06 + Math.min(1, Math.abs(v) / 0.13) * 0.94 : 0,
            transitionDelay: `${shown ? i * stagger : 0}ms`,
          }}
        />
      ))}
    </svg>
  );
}

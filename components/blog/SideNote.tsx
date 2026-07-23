interface SideNoteProps {
  label: string;
  children: React.ReactNode;
}

const floatClasses = [
  "not-prose",
  // Mobile / tablet default: inline aside between paragraphs
  "block my-4 rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 px-4 py-3",
  // Desktop (≥1220px): float into the right rail provided by the page container
  "min-[1220px]:float-right min-[1220px]:clear-right min-[1220px]:w-[16rem] min-[1220px]:-mr-[18rem] min-[1220px]:my-1 min-[1220px]:py-2 min-[1220px]:px-3 min-[1220px]:bg-transparent min-[1220px]:border-0 min-[1220px]:border-l min-[1220px]:rounded-none min-[1220px]:border-gray-200 dark:min-[1220px]:border-gray-800",
].join(" ");

const noteBodyClasses =
  "text-[12.5px] leading-relaxed text-gray-600 dark:text-gray-400 space-y-2 [&_code]:font-mono [&_code]:text-[11.5px] [&_code]:text-gray-700 dark:[&_code]:text-gray-300 [&_strong]:font-medium [&_strong]:text-gray-800 dark:[&_strong]:text-gray-200";

const labelClasses =
  "font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1.5";

export function SideNote({ label, children }: SideNoteProps): React.ReactElement {
  return (
    <aside className={floatClasses}>
      <p className={labelClasses}>{label}</p>
      <div className={noteBodyClasses}>{children}</div>
    </aside>
  );
}

interface SideNotesProps {
  children: React.ReactNode;
}

// SideNotes (plural) — groups 2+ adjacent sidenotes into one float so the
// right rail and the body column stay in vertical lockstep. At ≥1220px the
// whole group floats once; entries stack inside with hairline dividers. At
// narrower widths each child renders as its own inline card (same as a bare
// <SideNote> would).
export function SideNotes({ children }: SideNotesProps): React.ReactElement {
  return (
    <aside
      className={[
        "not-prose",
        // Mobile / tablet default: each child becomes its own inline card via
        // SideNoteItem's own styling. The wrapper here is a flow container.
        "block my-4 space-y-3",
        // Desktop (≥1220px): float once into the right rail, suppress the
        // per-child card chrome so children render as a single stacked block.
        "min-[1220px]:float-right min-[1220px]:clear-right min-[1220px]:w-[16rem] min-[1220px]:-mr-[18rem] min-[1220px]:my-1 min-[1220px]:py-2 min-[1220px]:px-3 min-[1220px]:border-l min-[1220px]:border-gray-200 dark:min-[1220px]:border-gray-800 min-[1220px]:space-y-3",
      ].join(" ")}
    >
      {children}
    </aside>
  );
}

// SideNoteItem — one entry inside a <SideNotes> group. Renders as a card on
// mobile/tablet and as a divider-separated block at ≥1220px.
export function SideNoteItem({
  label,
  children,
}: SideNoteProps): React.ReactElement {
  return (
    <div
      className={[
        // Mobile / tablet: same card chrome as a bare <SideNote>
        "rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 px-4 py-3",
        // Desktop: shed the card chrome — group wrapper handles the rail border
        "min-[1220px]:rounded-none min-[1220px]:border-0 min-[1220px]:bg-transparent min-[1220px]:px-0 min-[1220px]:py-0",
        // Hairline divider between items at desktop only (skip the first via CSS)
        "min-[1220px]:[&:not(:first-child)]:border-t min-[1220px]:[&:not(:first-child)]:border-gray-200 dark:min-[1220px]:[&:not(:first-child)]:border-gray-800 min-[1220px]:[&:not(:first-child)]:pt-3",
      ].join(" ")}
    >
      <p className={labelClasses}>{label}</p>
      <div className={noteBodyClasses}>{children}</div>
    </div>
  );
}

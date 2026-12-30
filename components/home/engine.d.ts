export interface PanelLine {
  s: string;
  c: "t" | "s";
  h?: string;
}
export type Panels = Record<"jake" | "blog" | "work", PanelLine[]>;
export function startGrain(root: HTMLElement, panels: Panels): () => void;

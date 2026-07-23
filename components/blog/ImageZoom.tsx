"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

interface ImageZoomProps {
  /** Full-resolution source shown in the fullscreen overlay. */
  src: string;
  alt: string;
  /** The thumbnail (a next/image) rendered inline and used as the trigger. */
  children: React.ReactNode;
}

const MIN_SCALE = 1;
const MAX_SCALE = 8;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

interface View {
  scale: number;
  x: number;
  y: number;
}

const RESET: View = { scale: 1, x: 0, y: 0 };

/**
 * Wraps a thumbnail in a click-to-open fullscreen overlay with scroll/pinch zoom
 * and drag-to-pan. Server-rendered thumbnail is passed through as `children`;
 * only this leaf is a client component. Zoom math scales about the cursor so the
 * point under the pointer stays fixed.
 */
export function ImageZoom({ src, alt, children }: ImageZoomProps): React.ReactElement {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>(RESET);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDist = useRef<number | null>(null);
  const dragging = useRef(false);
  const dragStart = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);

  const close = useCallback(() => setOpen(false), []);

  // Portals need the DOM; only render the overlay after mount.
  useEffect(() => setMounted(true), []);

  // Fresh view each time we open.
  useEffect(() => {
    if (open) setView(RESET);
  }, [open]);

  // While open: lock body scroll, wire ESC + focus trap, move focus into the
  // overlay, and restore focus to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab") {
        // Close button is the only focusable element — keep focus on it.
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => overlayRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
      trigger?.focus();
    };
  }, [open, close]);

  /** Multiply scale by `factor`, keeping the client point (cx, cy) fixed. */
  const zoomAbout = useCallback((cx: number, cy: number, factor: number) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = cx - (rect.left + rect.width / 2);
    const dy = cy - (rect.top + rect.height / 2);
    setView((v) => {
      const scale = clamp(v.scale * factor, MIN_SCALE, MAX_SCALE);
      if (scale === MIN_SCALE) return RESET;
      const f = scale / v.scale;
      return { scale, x: v.x + dx * (1 - f), y: v.y + dy * (1 - f) };
    });
  }, []);

  const onWheel = (e: React.WheelEvent) => {
    zoomAbout(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      dragging.current = true;
      dragStart.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    } else if (pointers.current.size === 2) {
      dragging.current = false;
      const [a, b] = [...pointers.current.values()];
      pinchDist.current = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size >= 2 && pinchDist.current != null) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 0) {
        zoomAbout((a.x + b.x) / 2, (a.y + b.y) / 2, dist / pinchDist.current);
        pinchDist.current = dist;
      }
    } else if (dragging.current && dragStart.current && view.scale > 1) {
      const { x, y, vx, vy } = dragStart.current;
      setView((v) => ({ ...v, x: vx + (e.clientX - x), y: vy + (e.clientY - y) }));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchDist.current = null;
    if (pointers.current.size === 0) dragging.current = false;
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    if (view.scale > 1) setView(RESET);
    else zoomAbout(e.clientX, e.clientY, 2.5);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Zoom image: ${alt}`}
        className="group relative block w-full cursor-zoom-in"
      >
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-black/60 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.5 12.5 L17 17" strokeLinecap="round" />
            <path d="M8.5 6 V11 M6 8.5 H11" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            tabIndex={-1}
            onClick={(e) => {
              if (e.target === overlayRef.current) close();
            }}
            className="fixed inset-0 z-50 flex touch-none select-none items-center justify-center bg-white/95 p-4 outline-none"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/5 p-2 text-gray-700 transition-colors hover:bg-black/10"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 5 L15 15 M15 5 L5 15" strokeLinecap="round" />
              </svg>
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element -- local static PNG; overlay needs raw transform control, not the optimizer */}
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              draggable={false}
              onWheel={onWheel}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onDoubleClick={onDoubleClick}
              style={{
                transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
                cursor: view.scale > 1 ? "grab" : "zoom-in",
              }}
              className="max-h-full max-w-full object-contain will-change-transform"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/5 px-3 py-1 font-mono text-[11px] text-gray-500"
            >
              scroll or pinch to zoom · drag to pan · esc to close
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

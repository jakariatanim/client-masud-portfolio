"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "play" | "view";

/**
 * Zero-delay desktop-only (pointer: fine) precision studio cursor.
 * Tracks 1:1 with the OS pointer (no laggy lerp, no muddy glow).
 */
export function CustomCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>("default");
  const visibleRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const enableId = window.requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: MouseEvent) => {
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]");
      const cursorVal = cursorEl?.getAttribute("data-cursor");
      let nextMode: CursorMode = "default";
      if (cursorVal === "play" || cursorVal === "view") {
        nextMode = cursorVal;
      } else if (target?.closest("a, button, summary, input, select, textarea")) {
        nextMode = "interactive";
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(enableId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isPill = mode === "play" || mode === "view";
  const isInteractive = mode === "interactive";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={wrapRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,transform] duration-150 ease-out ${
            isPill
              ? "h-8 w-20 border-fg/20 bg-fg text-bg"
              : isInteractive
                ? "h-9 w-9 border-accent bg-accent/10 scale-110"
                : "h-6 w-6 border-fg/55 bg-transparent"
          }`}
        >
          {isPill ? (
            <span className="font-mono text-[10px] font-semibold tracking-wider">
              {mode === "play" ? "PLAY ▶" : "VIEW ↗"}
            </span>
          ) : (
            <span
              className={`h-1 w-1 rounded-full transition-transform duration-150 ${
                isInteractive ? "scale-125 bg-accent" : "scale-100 bg-fg"
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

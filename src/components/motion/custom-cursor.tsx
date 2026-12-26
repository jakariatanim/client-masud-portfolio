"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "play" | "view";

/**
 * Desktop-only (pointer: fine) smooth-lerp studio cursor with contextual
 * ring scaling and PLAY / VIEW pill states over project cards.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const enableId = window.requestAnimationFrame(() => setEnabled(true));

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]");
      const cursorVal = cursorEl?.getAttribute("data-cursor");
      if (cursorVal === "play" || cursorVal === "view") {
        setMode(cursorVal);
      } else if (target?.closest("a, button, summary, input, select, textarea")) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(enableId);
      window.cancelAnimationFrame(rafId);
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
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing Ring / Contextual Pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
            isPill
              ? "h-10 w-20 border-accent bg-accent text-accent-fg shadow-lg shadow-accent/20"
              : isInteractive
                ? "h-11 w-11 border-accent bg-accent/15 scale-110"
                : "h-8 w-8 border-accent/65 bg-transparent"
          }`}
        >
          {isPill ? (
            <span className="font-mono text-[11px] font-semibold tracking-wider">
              {mode === "play" ? "PLAY ▶" : "VIEW ↗"}
            </span>
          ) : null}
        </div>
      </div>

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-150 ${
            isPill ? "scale-0" : isInteractive ? "scale-125" : "scale-100"
          }`}
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Draws the connecting timeline line across process steps as the section enters view.
 */
export function ProcessTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setDrawn(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 right-6 left-6 hidden h-px bg-border lg:block"
      >
        <div
          className="h-full w-full origin-left bg-accent/65 transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: drawn ? "scaleX(1)" : "scaleX(0)" }}
        />
      </div>
      {children}
    </div>
  );
}

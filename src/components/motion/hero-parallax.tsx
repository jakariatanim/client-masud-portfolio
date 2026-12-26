"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}

/**
 * Smooth depth parallax on Hero visual for desktop (pointer: fine) without altering background blend.
 */
export function HeroParallax({
  children,
  className = "",
  maxOffset = 8,
}: HeroParallaxProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = innerRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const dx = (-px * 2 * maxOffset).toFixed(2);
    const dy = (-py * 2 * maxOffset).toFixed(2);
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  }

  function handleMouseLeave() {
    const el = innerRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <div
        ref={innerRef}
        className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

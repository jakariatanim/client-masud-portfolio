"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}

/**
 * Micro-parallax (4-6px) on Hero visual for desktop (pointer: fine) only.
 */
export function HeroParallax({
  children,
  className = "",
  maxOffset = 5,
}: HeroParallaxProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = innerRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * -2 * maxOffset;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * -2 * maxOffset;
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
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
        className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}

/**
 * Noticeable depth parallax + gentle 3D tilt + ambient Teal glow on Hero visual (desktop pointer: fine).
 */
export function HeroParallax({
  children,
  className = "",
  maxOffset = 14,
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
    const rotY = (px * 6).toFixed(2);
    const rotX = (-py * 6).toFixed(2);
    el.style.transform = `perspective(1000px) translate3d(${dx}px, ${dy}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }

  function handleMouseLeave() {
    const el = innerRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-accent/12 blur-3xl"
      />
      <div
        ref={innerRef}
        className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

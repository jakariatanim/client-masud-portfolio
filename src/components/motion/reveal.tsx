"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Scroll-triggered fade + slide-up reveal (once: true, GPU transform + opacity only).
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={delayMs ? ({ transitionDelay: `${delayMs}ms` } as CSSProperties) : undefined}
      className={`studio-reveal ${className}`}
    >
      {children}
    </div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  index: number;
  className?: string;
  stepMs?: number;
}

export function StaggerItem({
  children,
  index,
  className = "",
  stepMs = 95,
}: StaggerItemProps) {
  return (
    <div
      style={{ "--stagger-delay": `${Math.min(index, 12) * stepMs}ms` } as CSSProperties}
      className={`studio-stagger-item ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Word-by-word masked headline reveal for hero / display typography.
 */
export function WordReveal({
  text,
  baseDelayMs = 80,
  stepMs = 55,
}: {
  text: string;
  baseDelayMs?: number;
  stepMs?: number;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <span
            className="studio-mask-inner"
            style={{ "--hero-delay": `${baseDelayMs + idx * stepMs}ms` } as CSSProperties}
          >
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

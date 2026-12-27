"use client";

import { useEffect, useState } from "react";

interface RoleRotatorProps {
  roles: string[];
  inline?: boolean;
}

/**
 * Smoothly cycles through the creator's active disciplines (Site 2-inspired).
 */
export function RoleRotator({ roles, inline = false }: RoleRotatorProps) {
  const items = roles.length > 0 ? roles : ["Video Editing", "Graphic Design", "Meta Marketing"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const current = items[index] ?? items[0];

  if (inline) {
    return (
      <span className="font-mono text-[11px] font-medium text-accent">
        <span key={current} className="studio-role-in">
          {current}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-accent">
      <span key={current} className="studio-role-in">
        {current}
      </span>
    </span>
  );
}

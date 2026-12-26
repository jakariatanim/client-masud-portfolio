"use client";

/**
 * Site 3-inspired single-line studio ticker strip below Hero.
 */
export function StudioTicker({ items }: { items: string[] }) {
  const clean = items.filter(Boolean);
  if (clean.length === 0) return null;
  const track = [...clean, ...clean, ...clean, ...clean];

  return (
    <div
      aria-hidden="true"
      className="studio-marquee-mask overflow-hidden border-y border-border bg-surface/40 py-3"
    >
      <div className="studio-marquee-track flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs tracking-widest text-muted uppercase">
        {track.map((label, i) => (
          <span key={`${label}-${i}`} className="inline-flex items-center gap-8">
            <span className="transition-colors duration-150 hover:text-fg">{label}</span>
            <span className="h-1 w-1 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Site 1-inspired dual-row opposite-direction Tools Marquee with hover pause.
 */
export function ToolsMarquee({ tools }: { tools: { id: number; name: string; groupLabel?: string }[] }) {
  if (tools.length === 0) return null;
  const mid = Math.ceil(tools.length / 2);
  const rowA = tools.slice(0, mid);
  const rowB = tools.length > 3 ? tools.slice(mid) : tools;
  const trackA = [...rowA, ...rowA, ...rowA, ...rowA];
  const trackB = [...rowB, ...rowB, ...rowB, ...rowB];

  return (
    <div className="studio-marquee-mask space-y-2.5 overflow-hidden py-1">
      <div className="studio-marquee-track flex w-max gap-2.5">
        {trackA.map((tool, i) => (
          <span
            key={`a-${tool.id}-${i}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3.5 py-2 text-xs text-fg-secondary transition-colors duration-150 hover:border-accent/60 hover:text-fg"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
            <span>{tool.name}</span>
          </span>
        ))}
      </div>

      <div className="studio-marquee-track-reverse flex w-max gap-2.5">
        {trackB.map((tool, i) => (
          <span
            key={`b-${tool.id}-${i}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3.5 py-2 text-xs text-fg-secondary transition-colors duration-150 hover:border-accent/60 hover:text-fg"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-muted/60" aria-hidden="true" />
            <span>{tool.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

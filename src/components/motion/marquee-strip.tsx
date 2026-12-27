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
      className="studio-marquee-mask w-full max-w-full overflow-hidden border-y border-border bg-surface/40 py-3"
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

export interface ToolGroupRow {
  group: string;
  tools: { id: number; name: string }[];
}

/**
 * 3 separate category-aligned marquee rows (Video Editing, Graphic Design, Meta Marketing)
 * with no dots before tool names.
 */
export function ToolsMarquee({ groups }: { groups: ToolGroupRow[] }) {
  const visibleGroups = groups.filter((g) => g.tools.length > 0);
  if (visibleGroups.length === 0) return null;

  return (
    <div className="w-full min-w-0 max-w-full space-y-4 overflow-hidden">
      {visibleGroups.map((row, rowIdx) => {
        const repeatCount = row.tools.length <= 3 ? 6 : 4;
        const track = Array.from({ length: repeatCount }, () => row.tools).flat();
        const isReverse = rowIdx % 2 === 1;

        return (
          <div key={row.group} className="w-full min-w-0 space-y-1.5 overflow-hidden">
            <p className="font-mono text-[11px] tracking-wide text-muted uppercase">
              {row.group}
            </p>
            <div className="studio-marquee-mask w-full overflow-hidden py-0.5">
              <div
                className={`${
                  isReverse ? "studio-marquee-track-reverse" : "studio-marquee-track"
                } flex w-max gap-2.5`}
              >
                {track.map((tool, i) => (
                  <span
                    key={`${row.group}-${tool.id}-${i}`}
                    className="inline-flex items-center rounded-lg border border-border bg-bg px-3.5 py-2 text-xs text-fg-secondary transition-colors duration-150 hover:border-accent/60 hover:text-fg"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

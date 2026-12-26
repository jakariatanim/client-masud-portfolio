export interface TickerConfig {
  enabled: boolean;
  items: string[];
}

export const DEFAULT_TICKER_ITEMS: string[] = [
  "Video Editing",
  "Graphic Design",
  "Meta Marketing",
  "Reels & Shorts",
  "Retention Cuts",
  "Ad Creatives",
  "Conversion Funnels",
];

export const DEFAULT_TICKER_CONFIG: TickerConfig = {
  enabled: true,
  items: DEFAULT_TICKER_ITEMS,
};

export function parseTickerConfig(raw: unknown): TickerConfig {
  if (typeof raw !== "string" || !raw.trim().startsWith("{")) {
    return DEFAULT_TICKER_CONFIG;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<TickerConfig>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.map((x) => (typeof x === "string" ? x.trim() : "")).filter(Boolean)
      : DEFAULT_TICKER_ITEMS;
    return {
      enabled: parsed.enabled !== false,
      items,
    };
  } catch {
    return DEFAULT_TICKER_CONFIG;
  }
}

export function serializeTickerConfig(cfg: TickerConfig): string {
  return JSON.stringify({
    enabled: Boolean(cfg.enabled),
    items: cfg.items.map((x) => x.trim()).filter(Boolean),
  });
}

"use client";

import { useEffect, useState } from "react";

/**
 * Site 2-inspired real-time Dhaka local clock + minimal audio-waveform indicator.
 */
export function LiveTelemetry() {
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeText(formatted);
      } catch {
        setTimeText("");
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 font-mono text-[11px] text-muted tabular-nums">
      <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
        <span className="studio-wave-bar h-full w-[2px] rounded-full bg-accent/80" style={{ animationDelay: "0ms" }} />
        <span className="studio-wave-bar h-full w-[2px] rounded-full bg-accent/80" style={{ animationDelay: "180ms" }} />
        <span className="studio-wave-bar h-full w-[2px] rounded-full bg-accent/80" style={{ animationDelay: "340ms" }} />
        <span className="studio-wave-bar h-full w-[2px] rounded-full bg-accent/80" style={{ animationDelay: "120ms" }} />
      </span>
      <span>Dhaka, BD · {timeText || "GMT+6"}</span>
    </div>
  );
}

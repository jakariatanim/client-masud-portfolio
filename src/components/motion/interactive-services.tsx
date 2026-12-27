"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SpotlightCard } from "./spotlight-card";

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  isLead: boolean;
}

/**
 * Site 2-inspired Interactive Services Switcher (01-03 selector + live detail panel).
 */
export function InteractiveServices({ services }: { services: ServiceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = services[activeIndex] ?? services[0];
  if (!current) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="min-w-0 space-y-2.5 lg:col-span-5" role="tablist" aria-label="Services list">
        {services.map((service, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`group flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-[border-color,background-color,transform] duration-200 cursor-pointer ${
                active
                  ? "border-accent/60 bg-surface-2/80 text-fg lg:translate-x-1"
                  : "border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg"
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "text-accent" : "text-muted"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-display text-lg">{service.title}</span>
              </div>
              {service.isLead ? (
                <span className="shrink-0 rounded-md border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
                  Lead
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="min-w-0 lg:col-span-7" role="tabpanel">
        <SpotlightCard tilt className="bento-card flex h-full flex-col justify-between p-5 sm:p-8">
          <div key={current.id} className="studio-role-in space-y-5">
            <div className="flex items-center justify-between font-mono text-xs text-muted tabular-nums">
              <span className="text-accent">
                {String(activeIndex + 1).padStart(2, "0")} / SERVICE_SPEC
              </span>
              {current.isLead ? <span>Primary discipline</span> : null}
            </div>

            <h3 className="font-display text-2xl text-fg sm:text-3xl">
              {current.title}
            </h3>

            <p className="max-w-[56ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
              {current.description || current.shortDescription}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("portfolio:filter", { detail: current.slug }),
                );
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity duration-150 hover:opacity-80 cursor-pointer"
            >
              View related work
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <Link
              href="#contact"
              className="bento-btn-secondary studio-btn-shine inline-flex h-9 items-center px-3.5 text-xs"
            >
              Discuss this service
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

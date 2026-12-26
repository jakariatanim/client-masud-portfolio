import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { DEFAULT_FOOTER_CONFIG, type FooterConfig } from "@/lib/footer-config";
import { LiveTelemetry } from "./live-telemetry";
import { MagneticWrap } from "./motion/magnetic-button";

interface SiteFooterProps {
  siteName: string;
  footerText: string;
  footerConfig?: FooterConfig;
}

export function SiteFooter({
  siteName,
  footerText,
  footerConfig = DEFAULT_FOOTER_CONFIG,
}: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t border-border bg-bg">
      {/* Site 3-inspired editorial CTA banner */}
      <div className="studio-container flex flex-col items-start justify-between gap-6 border-b border-border py-12 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <span className="studio-eyebrow">Ready to start</span>
          <p className="font-display text-2xl text-fg sm:text-3xl">
            Let&apos;s build something sharp together.
          </p>
        </div>
        <MagneticWrap strength={4}>
          <a
            href="#contact"
            className="bento-btn-primary studio-btn-shine group inline-flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-1 !rounded-full text-center text-[11px] font-medium leading-tight transition-transform duration-200 hover:scale-105"
          >
            <span>Start a</span>
            <span className="inline-flex items-center gap-0.5">
              Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </a>
        </MagneticWrap>
      </div>

      <div className="studio-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-medium text-fg">{siteName}</p>
          <p className="text-xs text-muted">
            {footerText || `${siteName} portfolio`}
          </p>
        </div>

        <LiveTelemetry />

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
        >
          {footerConfig.showPrivacy ? (
            <Link
              href="/privacy"
              className="inline-flex min-h-10 items-center transition-colors duration-150 hover:text-fg md:min-h-0"
            >
              {footerConfig.privacyLabel || "Privacy"}
            </Link>
          ) : null}

          {footerConfig.showBackToTop ? (
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-1 transition-colors duration-150 hover:text-fg md:min-h-0"
            >
              <span>{footerConfig.backToTopLabel || "Back to top"}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}
        </nav>
      </div>
    </footer>
  );
}

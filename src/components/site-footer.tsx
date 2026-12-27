import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { DEFAULT_FOOTER_CONFIG, type FooterConfig } from "@/lib/footer-config";
import { LiveTelemetry } from "./live-telemetry";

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
      <div className="studio-container flex flex-col items-center gap-6 py-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div className="space-y-1">
          <p className="font-display text-sm font-medium text-fg">{siteName}</p>
          <p className="text-xs text-muted">
            {footerText || `${siteName} portfolio`}
          </p>
        </div>

        <LiveTelemetry />

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted md:justify-end"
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

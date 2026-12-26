import { Suspense } from "react";
import Link from "next/link";
import { getPublicPrivacySection, getPublicShellData } from "@/lib/public-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const DEFAULT_PRIVACY_TEXT = [
  "1. Information We Collect\nWhen you submit an inquiry through the contact form on this portfolio, we collect only the details you choose to provide—such as your name, email address, selected service, optional budget range, and project description.",
  "2. How Your Information Is Used\nYour inquiry details are used strictly to respond to your message, discuss potential creative collaboration, and prepare project estimates. We never sell, rent, or trade your personal information to third parties or marketing lists.",
  "3. Embedded Media & Third-Party Services\nPortfolio video previews use privacy-enhanced YouTube embeds (youtube-nocookie.com) that only connect when you click play. Portfolio images and downloadable documents (such as a CV PDF) are served securely via Cloudinary. Form submissions are stored securely in our database and may trigger an email alert via Resend.",
  "4. Cookies & Tracking\nThis public portfolio does not use invasive advertising trackers, behavioral profiling, or third-party analytics cookies.",
  "5. Data Retention & Your Rights\nInquiry messages are kept only as long as needed for client communication and project records. You may request access to, correction of, or permanent deletion of any message you submitted at any time by contacting the email address listed below.",
  "6. Policy Updates\nWe may update this Privacy Policy occasionally to reflect improvements to this website. Any changes will be posted directly on this page.",
].join("\n\n");

async function PrivacyContent() {
  const [shell, privacyRow] = await Promise.all([
    getPublicShellData(),
    getPublicPrivacySection(),
  ]);

  const siteName = shell.settings?.siteName ?? "Portfolio";
  const publicEmail = shell.settings?.publicEmail ?? "hello@example.com";
  const heading = privacyRow?.heading?.trim() || "Privacy policy";
  const rawBody = privacyRow?.subheading?.trim() || DEFAULT_PRIVACY_TEXT;
  const paragraphs = rawBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <SiteHeader
        logoText={shell.settings?.logoText || siteName}
        logoUrl={shell.settings?.logoUrl || ""}
        navItems={shell.navItems}
        ctaLabel={shell.settings?.headerCtaLabel || "Contact"}
        ctaHref={shell.settings?.headerCtaHref || "#contact"}
        ctaVisible={shell.settings?.headerCtaVisible ?? true}
      />

      <main id="main-content" className="studio-container studio-page-enter max-w-[760px] flex-1 py-12 sm:py-16">
        <div className="bento-card space-y-5 p-6 sm:p-10">
          <h1 className="font-display text-3xl text-fg sm:text-4xl">
            {heading}
          </h1>

          <div className="space-y-4 border-t border-border pt-5">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="whitespace-pre-line text-sm leading-relaxed text-fg-secondary">
                {p}
              </p>
            ))}
          </div>

          {publicEmail ? (
            <p className="border-t border-border pt-4 text-sm text-muted">
              Contact:{" "}
              <a className="text-accent hover:underline" href={`mailto:${publicEmail}`}>
                {publicEmail}
              </a>
            </p>
          ) : null}

          <div className="pt-2">
            <Link href="/" className="bento-btn-secondary inline-flex h-11 items-center px-4 text-sm">
              Back to home
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter
        siteName={siteName}
        footerText={shell.settings?.footerText ?? ""}
        footerConfig={shell.footerConfig}
      />
    </>
  );
}

export default function PrivacyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg p-6 text-sm text-muted">
          Loading
        </div>
      }
    >
      <PrivacyContent />
    </Suspense>
  );
}

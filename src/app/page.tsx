import { Suspense, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { getPublicHomeData } from "@/lib/public-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PortfolioSection } from "@/components/portfolio-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { ContactForm } from "@/components/contact-form";
import { HashScroll } from "@/components/hash-scroll";
import { ScrollProgressBar } from "@/components/motion/scroll-progress";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { Reveal, StaggerItem, WordReveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { MagneticWrap } from "@/components/motion/magnetic-button";
import { HeroParallax } from "@/components/motion/hero-parallax";
import { ProcessTrack } from "@/components/motion/process-track";
import { RoleRotator } from "@/components/motion/role-rotator";
import { StudioTicker, ToolsMarquee } from "@/components/motion/marquee-strip";
import { InteractiveServices } from "@/components/motion/interactive-services";
import { CopyEmailButton } from "@/components/copy-email-button";
import { parseHeroFrame } from "@/lib/hero-frame";
import { parseContactConfig } from "@/lib/contact-config";
import { parseTickerConfig } from "@/lib/ticker-config";

function stripTrailingPeriod(text: string): string {
  return text.trim().replace(/\.$/, "");
}

async function HomeContent() {
  const data = await getPublicHomeData();
  const { settings, hero, sections } = data;

  const siteName = settings?.siteName ?? "Portfolio";
  const publicEmail = settings?.publicEmail ?? "";

  const skillGroups = new Map<string, typeof data.skills>();
  for (const skill of data.skills) {
    const key = skill.groupLabel || "Tools";
    const list = skillGroups.get(key) ?? [];
    list.push(skill);
    skillGroups.set(key, list);
  }

  const sectionRenderers: Record<
    string,
    (meta: { heading: string; subheading: string }) => ReactNode
  > = {
    client_logos: ({ heading }) => {
      if (data.clientLogos.length === 0) return null;
      return (
        <section id="clients" className="scroll-mt-20 border-t border-border py-10">
          <p className="mb-5 text-xs text-muted">{heading}</p>
          <div className="flex flex-wrap items-center gap-6">
            {data.clientLogos.map((logo) => (
              <div
                key={logo.id}
                className="bento-card-sm flex items-center justify-center px-5 py-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.logoUrl}
                  alt={logo.name}
                  className="h-6 w-auto object-contain opacity-85"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      );
    },

    services: ({ heading, subheading }) => {
      if (data.services.length === 0) return null;
      return (
        <Reveal>
          <section id="services" className="studio-section scroll-mt-20 border-t border-border">
            <div className="mb-8 flex flex-col gap-2 text-center md:flex-row md:items-end md:justify-between md:text-left">
              <div>
                <span className="studio-eyebrow mb-3">Disciplines</span>
                <h2 className="font-display text-3xl text-fg sm:text-4xl">{heading}</h2>
              </div>
              {subheading ? (
                <p className="mx-auto max-w-[46ch] text-sm text-muted md:mx-0">
                  {stripTrailingPeriod(subheading)}
                </p>
              ) : null}
            </div>

            <InteractiveServices services={data.services} />
          </section>
        </Reveal>
      );
    },

    work: ({ heading, subheading }) => {
      if (data.projects.length === 0) return null;
      return (
        <Reveal>
          <PortfolioSection
            heading={heading}
            subheading={stripTrailingPeriod(subheading)}
            categories={data.categories}
            projects={data.projects}
          />
        </Reveal>
      );
    },

    process: ({ heading, subheading }) => {
      if (data.processSteps.length === 0) return null;
      return (
        <Reveal>
          <section id="process" className="studio-section scroll-mt-20 border-t border-border">
            <div className="mb-8 flex flex-col gap-2 text-center md:flex-row md:items-end md:justify-between md:text-left">
              <div>
                <span className="studio-eyebrow mb-3">Process</span>
                <h2 className="font-display text-3xl text-fg sm:text-4xl">{heading}</h2>
              </div>
              {subheading ? (
                <p className="mx-auto max-w-[46ch] text-sm text-muted md:mx-0">
                  {stripTrailingPeriod(subheading)}
                </p>
              ) : null}
            </div>
            <ProcessTrack>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {data.processSteps.map((step, idx) => (
                  <StaggerItem key={step.id} index={idx} stepMs={110} className="h-full min-w-0">
                    <SpotlightCard className="bento-card group relative z-10 h-full min-w-0 p-5 sm:p-6">
                      <article>
                        <span className="inline-flex h-6 items-center rounded-md border border-border bg-bg px-2 font-mono text-xs text-accent tabular-nums transition-transform duration-200 group-hover:scale-110 group-hover:border-accent/60">
                          {step.stepNumber}
                        </span>
                        <h3 className="mt-4 font-display text-lg text-fg transition-transform duration-200 group-hover:translate-x-0.5">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                          {step.description}
                        </p>
                      </article>
                    </SpotlightCard>
                  </StaggerItem>
                ))}
              </div>
            </ProcessTrack>
          </section>
        </Reveal>
      );
    },

    testimonials: ({ heading, subheading }) => {
      if (data.testimonials.length === 0) return null;
      return (
        <section id="testimonials" className="studio-section scroll-mt-20 border-t border-border">
          <div className="mb-8">
            <h2 className="font-display text-3xl text-fg sm:text-4xl">{heading}</h2>
            {subheading ? (
              <p className="mt-2 max-w-[56ch] text-sm text-muted">
                {stripTrailingPeriod(subheading)}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {data.testimonials.map((t) => (
              <blockquote key={t.id} className="bento-card flex flex-col justify-between p-6">
                <p className="text-base leading-relaxed text-fg">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-5 text-sm text-muted">
                  <span className="text-fg">{t.authorName}</span>
                  {t.authorRole ? ` — ${t.authorRole}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      );
    },

    about: ({ heading, subheading }) => {
      const hasBio = Boolean(settings?.bio);
      const hasSkills = data.skills.length > 0;
      const hasEdu = data.education.length > 0;
      const hasCerts = data.certifications.length > 0;
      if (!hasBio && !hasSkills && !hasEdu && !hasCerts) return null;

      return (
        <Reveal>
          <section id="about" className="studio-section scroll-mt-20 border-t border-border">
          <div className="mb-8 flex flex-col gap-2 text-center md:flex-row md:items-end md:justify-between md:text-left">
            <div>
              <span className="studio-eyebrow mb-3">Profile</span>
              <h2 className="font-display text-3xl text-fg sm:text-4xl">{heading}</h2>
            </div>
            {subheading ? (
              <p className="mx-auto max-w-[46ch] text-sm text-muted md:mx-0">
                {stripTrailingPeriod(subheading)}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {hasBio ? (
              <SpotlightCard className="bento-card flex min-w-0 flex-col justify-between p-5 text-center sm:p-6 lg:col-span-5 lg:text-left">
                <div className="min-w-0">
                  <h3 className="font-display text-xl text-fg">Background</h3>
                  <p className="mt-3 break-words text-sm leading-relaxed text-fg-secondary">
                    {settings?.bio}
                  </p>
                </div>
                {settings?.location ? (
                  <p className="mt-6 font-mono text-xs text-muted">
                    {settings.location}
                  </p>
                ) : null}
              </SpotlightCard>
            ) : null}

            {hasSkills ? (
              <SpotlightCard className={`bento-card min-w-0 overflow-hidden p-5 text-center sm:p-6 lg:text-left ${hasBio ? "lg:col-span-7" : "lg:col-span-12"}`}>
                <h3 className="mb-4 font-display text-xl text-fg">Tools</h3>
                <ToolsMarquee
                  groups={Array.from(skillGroups.entries()).map(([group, list]) => ({
                    group,
                    tools: list,
                  }))}
                />
              </SpotlightCard>
            ) : null}

            {(() => {
              const eduWide = data.education.length >= 3 || !hasCerts;
              const certWide = data.certifications.length >= 3 || !hasEdu;
              const bothHalf = !eduWide && !certWide;

              return (
                <>
                  {hasEdu ? (
                    <SpotlightCard
                      className={`bento-card-sm min-w-0 p-5 text-center sm:p-6 lg:text-left ${
                        bothHalf ? "md:col-span-1 lg:col-span-6" : "lg:col-span-12"
                      }`}
                    >
                      <h3 className="font-display text-lg text-fg">Education</h3>
                      <div
                        className={
                          eduWide
                            ? "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                            : "mt-4 divide-y divide-border"
                        }
                      >
                        {data.education.map((edu) => (
                          <div
                            key={edu.id}
                            className={
                              eduWide
                                ? "rounded-lg border border-border bg-bg p-4"
                                : "py-3 first:pt-0 last:pb-0"
                            }
                          >
                            <p className="text-sm font-medium text-fg">{edu.degree}</p>
                            <p className="mt-0.5 text-sm text-muted">{edu.institution}</p>
                            {edu.period ? (
                              <p className="mt-1 font-mono text-xs text-muted tabular-nums">
                                {edu.period}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </SpotlightCard>
                  ) : null}

                  {hasCerts ? (
                    <SpotlightCard
                      className={`bento-card-sm min-w-0 p-5 text-center sm:p-6 lg:text-left ${
                        bothHalf ? "md:col-span-1 lg:col-span-6" : "lg:col-span-12"
                      }`}
                    >
                      <h3 className="font-display text-lg text-fg">Certifications</h3>
                      <div
                        className={
                          certWide
                            ? "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                            : "mt-4 divide-y divide-border"
                        }
                      >
                        {data.certifications.map((cert) => (
                          <div
                            key={cert.id}
                            className={
                              certWide
                                ? "rounded-lg border border-border bg-bg p-4"
                                : "py-3 first:pt-0 last:pb-0"
                            }
                          >
                            <div className="flex flex-col items-center gap-0.5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-2">
                              <p className="text-sm font-medium text-fg">{cert.title}</p>
                              {cert.issueYear ? (
                                <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                                  {cert.issueYear}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                            {cert.credentialUrl ? (
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex items-center gap-1 text-xs text-accent hover:underline"
                              >
                                View credential
                                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </SpotlightCard>
                  ) : null}
                  {hero?.cvButtonVisible && settings?.cvUrl ? (
                    <div className="flex w-full justify-center pt-2 lg:col-span-12">
                      <a
                        href={settings.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bento-btn-secondary inline-flex h-11 items-center gap-2 px-6 text-sm"
                      >
                        <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        {hero.cvButtonLabel || "Download CV"}
                      </a>
                    </div>
                  ) : null}
                </>
              );
            })()}
          </div>
        </section>
        </Reveal>
      );
    },

    faq: ({ heading, subheading }) => {
      if (data.faqs.length === 0) return null;
      return (
        <Reveal>
          <section id="faq" className="studio-section scroll-mt-20 border-t border-border">
            <div className="mb-10 text-center">
              <span className="studio-eyebrow mb-3">Answers</span>
              <h2 className="font-display text-3xl text-fg sm:text-4xl">{heading}</h2>
              {subheading ? (
                <p className="mx-auto mt-2 max-w-[48ch] text-sm text-muted">
                  {stripTrailingPeriod(subheading)}
                </p>
              ) : null}
            </div>
            <div className="w-full">
              <FaqAccordion items={data.faqs} />
            </div>
          </section>
        </Reveal>
      );
    },

    contact: ({ heading, subheading }) => {
      const cfg = parseContactConfig(subheading);
      const quickItems = [
        { label: "Response time", value: cfg.responseTime },
        { label: "Availability", value: cfg.availability },
        { label: "Location", value: cfg.location },
      ].filter((item) => item.value.trim().length > 0);
      return (
        <Reveal>
          <section id="contact" className="studio-section scroll-mt-20 border-t border-border">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-6 text-center lg:col-span-5 lg:text-left">
              <div>
                <span className="studio-eyebrow mb-3">Inquiry</span>
                <h2 className="font-display text-3xl text-fg sm:text-4xl">
                  {stripTrailingPeriod(heading)}
                </h2>
                {cfg.introText ? (
                  <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-fg-secondary lg:mx-0">
                    {cfg.introText}
                  </p>
                ) : null}

                {quickItems.length > 0 ? (
                  <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                    {quickItems.map((item) => (
                      <div key={item.label} className="flex flex-col items-center gap-0.5 lg:items-start">
                        <dt className="font-mono text-[11px] text-muted">{item.label}</dt>
                        <dd className="text-fg-secondary">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>

              <div className="space-y-4 border-t border-border pt-6">
                {publicEmail ? (
                  <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                    <a
                      href={`mailto:${publicEmail}`}
                      className="font-display text-base break-all text-fg transition-colors duration-150 hover:text-accent sm:text-lg sm:break-normal"
                    >
                      {publicEmail}
                    </a>
                    <CopyEmailButton email={publicEmail} />
                  </div>
                ) : null}
                {(() => {
                  const rawWa = (settings?.whatsappNumber ?? "").replace(/[^\d]/g, "");
                  const waDigits = rawWa ? (rawWa.startsWith("01") ? `88${rawWa}` : rawWa) : "";
                  if (data.socialLinks.length === 0 && !waDigits) return null;
                  return (
                    <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-3">
                      {data.socialLinks.map((link) => (
                        <a
                          key={link.id}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group bento-card-sm inline-flex min-h-11 items-center justify-between gap-2 px-3.5 py-2 text-xs text-fg-secondary transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent hover:text-fg"
                        >
                          <span className="truncate">{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      ))}
                      {waDigits ? (
                        <a
                          href={`https://wa.me/${waDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group bento-card-sm inline-flex min-h-11 items-center justify-between gap-2 px-3.5 py-2 text-xs text-fg-secondary transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent hover:text-fg"
                        >
                          <span className="truncate">WhatsApp</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  );
                })()}
              </div>
            </div>

            <SpotlightCard className="bento-card min-w-0 p-5 sm:p-8 lg:col-span-7">
              {(() => {
                const contactSection = sections.find((s) => s.key === "contact");
                const cfg = parseContactConfig(contactSection?.subheading);
                return (
                  <ContactForm
                    services={data.services.map((s) => s.title)}
                    showService={cfg.showService}
                    showBudget={cfg.showBudget}
                    sendMode={cfg.sendMode}
                    buttonText={cfg.buttonText}
                    whatsappNumber={settings?.whatsappNumber ?? ""}
                  />
                );
              })()}
            </SpotlightCard>
          </div>
        </section>
        </Reveal>
      );
    },
  };

  return (
    <>
      <ScrollProgressBar />
      <CustomCursor />
      <HashScroll />
      <SiteHeader
        logoText={settings?.logoText || siteName}
        logoUrl={settings?.logoUrl || ""}
        navItems={data.navItems}
        ctaLabel={settings?.headerCtaLabel || "Contact"}
        ctaHref={settings?.headerCtaHref || "#contact"}
        ctaVisible={settings?.headerCtaVisible ?? true}
      />

      <main id="main-content" className="studio-container flex-1">
        {/* Hero — frameless studio visual */}
        {hero ? (() => {
          const frame = parseHeroFrame(hero.showreelDuration);
          const imgSrc = hero.avatarUrl || "/demo-hero.jpg";
          const isFull = hero.showreelVisible && frame.aspect === "full";
          const isPortrait = frame.aspect === "portrait";
          const isShort = frame.aspect === "short";
          const isFree = frame.aspect === "free";
          const heightPx = isShort ? Math.min(frame.height, 280) : frame.height;

          return (
            <section
              className={`studio-enter relative ${
                isFull
                  ? "my-6 overflow-hidden rounded-2xl px-6 py-14 sm:px-10 sm:py-20 lg:py-28"
                  : "py-8 sm:py-16 lg:py-24"
              }`}
              style={isFull ? { minHeight: `clamp(380px, 55vw, ${Math.max(frame.height, 480)}px)` } : undefined}
            >
              {isFull ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={siteName}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    style={{
                      objectPosition: `${frame.x}% ${frame.y}%`,
                      transform: `scale(${frame.scale})`,
                      transformOrigin: `${frame.x}% ${frame.y}%`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, var(--bg) 20%, color-mix(in srgb, var(--bg) 72%, transparent) 55%, transparent 100%), linear-gradient(to top, var(--bg) 0%, transparent 25%)",
                    }}
                  />
                </>
              ) : null}

              <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
                <div
                  className={`order-2 min-w-0 text-center lg:order-1 lg:text-left ${
                    hero.showreelVisible && !isFull ? "lg:col-span-7" : "lg:col-span-8"
                  }`}
                >
                  {hero.badgeVisible && hero.badgeText ? (
                    <div
                      className="studio-hero-fade mb-5 flex justify-center lg:justify-start"
                      style={{ "--hero-delay": "0ms" } as CSSProperties}
                    >
                      <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-border bg-surface/85 px-3.5 py-1.5 text-xs text-fg-secondary">
                        <span className="inline-flex items-center gap-2">
                          <span className="studio-live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{stripTrailingPeriod(hero.badgeText)}</span>
                        </span>
                        {data.services.length > 0 ? (
                          <>
                            <span className="text-border-strong" aria-hidden="true">|</span>
                            <RoleRotator roles={data.services.map((s) => s.title)} inline />
                          </>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  <h1 className="font-display text-[clamp(1.9rem,5.4vw,3.35rem)] leading-[1.2] font-semibold text-fg">
                    <WordReveal
                      text={stripTrailingPeriod(hero.headline)}
                      baseDelayMs={80}
                      stepMs={55}
                      accentLastWords={2}
                    />
                  </h1>

                  {hero.subheadline ? (
                    <p
                      className="studio-hero-fade mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-fg-secondary sm:text-lg lg:mx-0"
                      style={{ "--hero-delay": "340ms" } as CSSProperties}
                    >
                      {hero.subheadline}
                    </p>
                  ) : null}

                  <div
                    className="studio-hero-fade mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
                    style={{ "--hero-delay": "440ms" } as CSSProperties}
                  >
                    {hero.primaryCtaVisible && hero.primaryCtaLabel ? (
                      <MagneticWrap strength={7}>
                        <Link
                          href={hero.primaryCtaHref}
                          className="bento-btn-primary studio-btn-shine inline-flex h-11 items-center justify-center px-5 text-sm"
                        >
                          {hero.primaryCtaLabel}
                        </Link>
                      </MagneticWrap>
                    ) : null}
                    {hero.secondaryCtaVisible && hero.secondaryCtaLabel ? (
                      <MagneticWrap strength={6}>
                        <Link
                          href={hero.secondaryCtaHref}
                          className="bento-btn-secondary studio-btn-shine inline-flex h-11 items-center justify-center px-5 text-sm"
                        >
                          {hero.secondaryCtaLabel}
                        </Link>
                      </MagneticWrap>
                    ) : null}
                  </div>

                  <p
                    className="studio-hero-fade mt-5 text-xs tracking-wide text-muted"
                    style={{ "--hero-delay": "520ms" } as CSSProperties}
                  >
                    Reels &amp; YouTube · Brand Graphics · Meta Ad Funnels
                  </p>
                </div>

                {hero.showreelVisible && !isFull ? (
                  <div
                    className="studio-hero-fade order-1 min-w-0 lg:order-2 lg:col-span-5"
                    style={{ "--hero-delay": "310ms" } as CSSProperties}
                  >
                    <HeroParallax maxOffset={14}>
                      <div
                        className={`relative overflow-hidden ${
                          isFree
                            ? "mx-auto flex items-center justify-center"
                            : isPortrait
                              ? "mx-auto max-w-[440px]"
                              : "w-full"
                        }`}
                        style={
                          isFree
                            ? undefined
                            : { height: `clamp(240px, 52vw, ${heightPx}px)` }
                        }
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgSrc}
                          alt={siteName}
                          className={
                            isFree
                              ? "h-auto w-auto max-w-full object-contain"
                              : "h-full w-full object-cover"
                          }
                          style={
                            isFree
                              ? {
                                  maxHeight: `clamp(230px, 56vw, ${heightPx}px)`,
                                }
                              : {
                                  objectPosition: `${frame.x}% ${frame.y}%`,
                                  transform: `scale(${frame.scale})`,
                                  transformOrigin: `${frame.x}% ${frame.y}%`,
                                }
                          }
                        />
                        {frame.softFade ? (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                "linear-gradient(to top, var(--bg) 0%, transparent 32%), radial-gradient(circle at 50% 42%, transparent 55%, var(--bg) 100%)",
                            }}
                          />
                        ) : null}
                      </div>
                    </HeroParallax>
                  </div>
                ) : null}
              </div>
            </section>
          );
        })() : null}

        {(() => {
          const tickerSection = sections.find((s) => s.key === "ticker");
          const tickerCfg = parseTickerConfig(tickerSection?.subheading);
          if (!tickerCfg.enabled || tickerCfg.items.length === 0) return null;
          return <StudioTicker items={tickerCfg.items} />;
        })()}

        {sections.map((section) => {
          if (!section.isVisible) return null;
          const render = sectionRenderers[section.key];
          if (!render) return null;
          return (
            <div key={section.key}>
              {render({ heading: section.heading, subheading: section.subheading })}
            </div>
          );
        })}
      </main>

      <SiteFooter
        siteName={siteName}
        footerText={settings?.footerText ?? ""}
        footerConfig={data.footerConfig}
      />
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg p-6 text-sm text-muted">
          Loading portfolio
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { MagneticWrap } from "./motion/magnetic-button";

export interface NavItemData {
  id: number;
  label: string;
  href: string;
}

interface SiteHeaderProps {
  logoText: string;
  logoUrl?: string;
  navItems: NavItemData[];
  ctaLabel: string;
  ctaHref: string;
  ctaVisible: boolean;
}

export function SiteHeader({
  logoText,
  logoUrl,
  navItems,
  ctaLabel,
  ctaHref,
  ctaVisible,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Active Navbar Scroll-Spy
  useEffect(() => {
    const hashes = navItems
      .map((item) => {
        const idx = item.href.indexOf("#");
        return idx >= 0 ? item.href.slice(idx + 1) : "";
      })
      .filter(Boolean);

    if (hashes.length === 0) return;

    const elements = hashes
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    const nav = navRef.current;
    const target = activeHash ? linkRefs.current[activeHash] : null;
    const id = window.requestAnimationFrame(() => {
      if (!nav || !target) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const linkRect = target.getBoundingClientRect();
      setIndicator({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
        visible: true,
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [activeHash, navItems]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-bg/92 backdrop-blur-md">
      <div className="studio-container flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={logoText}
          onClick={(e) => {
            setMenuOpen(false);
            if (typeof window !== "undefined" && window.location.pathname === "/") {
              e.preventDefault();
              if (window.location.hash) {
                window.history.replaceState(null, "", "/");
              }
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="inline-flex items-center gap-2.5 font-display text-base font-medium tracking-[-0.02em] text-fg whitespace-nowrap transition-opacity duration-150 hover:opacity-85"
        >
          {logoUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoUrl}
              alt={logoText}
              className="h-8 w-auto max-w-[140px] rounded-md object-contain"
            />
          ) : (
            <span>{logoText}</span>
          )}
        </Link>

        {/* Desktop navigation with Scroll-Spy sliding indicator */}
        <nav ref={navRef} aria-label="Primary" className="relative hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const hashIdx = item.href.indexOf("#");
            const itemHash = hashIdx >= 0 ? item.href.slice(hashIdx) : "";
            const isActive = itemHash && activeHash === itemHash;
            return (
              <Link
                key={item.id}
                ref={(el) => {
                  if (itemHash) linkRefs.current[itemHash] = el;
                }}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                className={`py-1 text-sm transition-colors duration-150 ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-[100px] origin-left rounded-full bg-accent transition-[transform,opacity] duration-250 ease-out will-change-transform"
            style={{
              opacity: indicator.visible ? 1 : 0,
              transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${indicator.width / 100})`,
            }}
          />
        </nav>

        <div className="flex items-center gap-2">
          {ctaVisible && ctaLabel ? (
            <MagneticWrap strength={3} className="hidden md:inline-block">
              <Link
                href={ctaHref.startsWith("#") ? `/${ctaHref}` : ctaHref}
                className="bento-btn-secondary studio-btn-shine inline-flex h-9 items-center px-4 text-sm"
              >
                {ctaLabel}
              </Link>
            </MagneticWrap>
          ) : null}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-fg md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-b border-border bg-surface px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm text-fg transition-colors duration-150 hover:bg-surface-2"
              >
                {item.label}
              </Link>
            ))}
            {ctaVisible && ctaLabel ? (
              <Link
                href={ctaHref.startsWith("#") ? `/${ctaHref}` : ctaHref}
                onClick={() => setMenuOpen(false)}
                className="bento-btn-primary mt-2 flex min-h-11 items-center justify-center px-4 text-sm"
              >
                {ctaLabel}
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

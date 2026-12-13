"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { QuercetoLogo } from "@/components/QuercetoCrest";
import { SUPPORTED_LOCALES } from "@/i18n/config";

const LEFT_LINKS = [
  { href: "/", label: "Home" },
  { href: "/estate", label: "The Estate" },
  { href: "/terroir", label: "Our Land" },
  { href: "/catalogue", label: "The Collection" },
];

const RIGHT_LINKS = [
  { href: "/science", label: "Science & Insights" },
  { href: "/corporate-gifting", label: "Gifting" },
  { href: "/contact", label: "Contact" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-gold/25 bg-nocturne/95 backdrop-blur-md"
          : "bg-gradient-to-b from-nocturne/90 via-nocturne/55 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 transition-all duration-300 sm:px-10 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-7 xl:px-8 2xl:gap-10 2xl:px-12 ${
          scrolled ? "h-20" : "h-24"
        }`}
      >
        {/* Left Symmetrical Nav (Desktop xl+) */}
        <nav
          className="hidden min-w-0 items-center justify-end gap-5 2xl:gap-8 xl:flex"
          aria-label="Primary navigation left"
        >
          {LEFT_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap py-1 text-[10.5px] font-medium uppercase tracking-[0.15em] transition-colors ${
                  active
                    ? "text-gold-light"
                    : "text-ivory/80 hover:text-gold-light"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold-light" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Centered Haute-Maison Brand Lockup */}
        <Link
          href="/"
          aria-label="QUERCETO — Tenuta di Querceto"
          className="group flex shrink-0 items-center xl:justify-self-center"
        >
          <QuercetoLogo
            priority
            className={`w-auto transition-all duration-500 group-hover:scale-[1.04] ${
              scrolled ? "h-14 sm:h-15" : "h-16 sm:h-[74px]"
            }`}
          />
        </Link>

        {/* Right Symmetrical Nav + Language + CTA (Desktop xl+) */}
        <div className="hidden min-w-0 items-center justify-between gap-4 2xl:gap-6 xl:flex">
          <nav
            className="flex items-center gap-4 2xl:gap-6"
            aria-label="Primary navigation right"
          >
            {RIGHT_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap py-1 text-[10.5px] font-medium uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "text-gold-light"
                      : "text-ivory/80 hover:text-gold-light"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold-light" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 2xl:gap-5">
            {/* Language Edition Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:text-gold-light cursor-pointer"
                aria-expanded={langOpen}
                aria-label="Language editions"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>EN</span>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-3 w-52 border border-gold/30 bg-forest-card p-3 text-ivory shadow-2xl">
                  <p className="border-b border-gold/20 pb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light">
                    Language Editions
                  </p>
                  <ul className="mt-2 space-y-1">
                    {SUPPORTED_LOCALES.map((loc) => (
                      <li
                        key={loc.code}
                        className="flex items-center justify-between px-2 py-1.5 text-xs"
                      >
                        <span
                          className={
                            loc.available ? "font-medium text-ivory" : "text-ivory/50"
                          }
                        >
                          {loc.nativeName}
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-[0.15em] ${
                            loc.available ? "text-gold-light" : "text-ivory/35"
                          }`}
                        >
                          {loc.available ? "Active" : "Soon"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link
              href="/catalogue"
              className="whitespace-nowrap border border-gold/65 bg-gold/10 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-light transition-all hover:bg-gold hover:text-nocturne 2xl:px-4 2xl:tracking-[0.16em]"
            >
              Discover Our Collection
            </Link>
          </div>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex items-center gap-4 xl:hidden">
          <Link
            href="/catalogue"
            className="hidden whitespace-nowrap border border-gold/65 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-light transition-colors hover:bg-gold hover:text-nocturne sm:inline-block"
          >
            Discover Our Collection
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 text-gold-light cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Nocturne Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/25 bg-nocturne px-6 pb-10 pt-6 text-ivory xl:hidden">
          <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
            {ALL_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-gold/15 pb-3 font-display text-lg tracking-[0.12em] transition-colors ${
                    active ? "text-gold-light" : "text-ivory/90 hover:text-gold-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/discover"
              className="border-b border-gold/15 pb-3 font-display text-lg tracking-[0.12em] text-gold/80"
            >
              Discover (QR)
            </Link>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {SUPPORTED_LOCALES.map((loc) => (
              <span
                key={loc.code}
                className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] ${
                  loc.available
                    ? "border-gold bg-gold/15 text-gold-light"
                    : "border-ivory/20 text-ivory/45"
                }`}
              >
                {loc.label}
              </span>
            ))}
          </div>

          <Link
            href="/catalogue"
            className="mt-6 block w-full bg-gradient-to-r from-gold via-gold-light to-gold py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-nocturne sm:hidden"
          >
            Discover Our Collection
          </Link>
        </div>
      )}
    </header>
  );
}

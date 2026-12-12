import React from "react";
import Link from "next/link";
import { QuercetoCrest } from "@/components/QuercetoCrest";
import { SUPPORTED_LOCALES } from "@/i18n/config";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-nocturne text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        {/* Centered Aristocratic Footer Crest Header */}
        <div className="text-center">
          <QuercetoCrest className="mx-auto h-16 w-16" />
          <p className="mt-4 font-display text-2xl tracking-[0.28em] text-ivory">
            QUERCETO
          </p>
          <p className="mt-1 font-serif text-base italic tracking-[0.08em] text-gold-light">
            Tenuta di Querceto
          </p>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.26em] text-gold/90">
            San Godenzo · Firenze · Toscana · Italia
          </p>
          <p className="mt-2 text-sm text-ivory/65">
            An agricultural estate of Querceto Greenworks S.S.
          </p>
        </div>

        <div className="gold-rule mx-auto mt-12 max-w-4xl opacity-65" />

        {/* Navigation Strip */}
        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs uppercase tracking-[0.2em] text-ivory/80"
        >
          <Link href="/estate" className="transition-colors hover:text-gold-light">
            The Estate
          </Link>
          <Link href="/terroir" className="transition-colors hover:text-gold-light">
            Our Land
          </Link>
          <Link href="/catalogue" className="transition-colors hover:text-gold-light">
            The Collection
          </Link>
          <Link href="/science" className="transition-colors hover:text-gold-light">
            Science & Insights
          </Link>
          <Link
            href="/corporate-gifting"
            className="transition-colors hover:text-gold-light"
          >
            Gifting
          </Link>
          <Link href="/contact" className="transition-colors hover:text-gold-light">
            Contact
          </Link>
          <Link href="/discover" className="transition-colors hover:text-gold-light">
            Discover (QR)
          </Link>
        </nav>

        {/* International Editions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {SUPPORTED_LOCALES.map((loc) => (
            <span
              key={loc.code}
              className={`border px-3 py-1 text-[10px] uppercase tracking-[0.18em] ${
                loc.available
                  ? "border-gold/70 bg-gold/10 text-gold-light"
                  : "border-ivory/15 text-ivory/40"
              }`}
            >
              {loc.nativeName}
            </span>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>© 2026 Querceto Greenworks S.S. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-ivory/60">
            <Link href="/contact" className="transition-colors hover:text-gold-light">
              Privacy Policy
            </Link>
            <span className="text-gold/30">|</span>
            <Link href="/contact" className="transition-colors hover:text-gold-light">
              Cookie Information
            </Link>
            <span className="text-gold/30">|</span>
            <Link href="/contact" className="transition-colors hover:text-gold-light">
              Legal Information
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

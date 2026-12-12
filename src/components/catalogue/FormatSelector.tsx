"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FORMATS = [
  {
    size: "100 mL",
    edition: "Discovery Edition",
    description:
      "A compact format suited to introductions, tasting and thoughtful gifting.",
  },
  {
    size: "250 mL",
    edition: "Gift Edition",
    description:
      "A refined presentation for those wishing to discover and share QUERCETO.",
  },
  {
    size: "500 mL",
    edition: "Signature Edition",
    description:
      "Our principal retail format, presenting the character of the 2026 harvest.",
  },
  {
    size: "1 L",
    edition: "Table Edition",
    description:
      "A larger dark-glass format for those who wish to enjoy QUERCETO more regularly.",
  },
  {
    size: "5 L",
    edition: "Family Format",
    description: "A traditional metal-tin presentation for larger quantities.",
  },
];

export function FormatSelector() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default 500 mL Signature Edition
  const active = FORMATS[selectedIndex];

  return (
    <div className="mt-10">
      <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
        Available Formats — Select to Inspect
      </p>

      {/* Format Pill Selector */}
      <div className="mt-4 flex flex-wrap gap-2.5">
        {FORMATS.map((f, idx) => (
          <button
            key={f.size}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className={`border px-4 py-2.5 text-xs font-medium tracking-[0.14em] transition-all cursor-pointer ${
              selectedIndex === idx
                ? "border-forest bg-forest text-gold-light"
                : "border-gold-deep/35 bg-ivory text-forest hover:border-forest"
            }`}
          >
            {f.size}
          </button>
        ))}
      </div>

      {/* Active Format Spotlight */}
      <div className="mt-5 min-h-[118px] border border-gold-deep/35 bg-forest p-6 text-ivory">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.size}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
              {active.edition}
            </p>
            <p className="mt-1.5 font-display text-2xl tracking-[0.04em] text-ivory">
              {active.size} — {active.edition}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
              {active.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Complete Accessible Overview Table */}
      <div className="mt-6 divide-y divide-gold-deep/20 border-y border-gold-deep/25">
        {FORMATS.map((f, idx) => (
          <button
            key={f.size}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className={`flex w-full flex-col gap-1 py-3 text-left transition-colors sm:flex-row sm:items-baseline sm:justify-between cursor-pointer ${
              selectedIndex === idx ? "text-forest font-medium" : "text-ink-muted hover:text-forest"
            }`}
          >
            <span className="font-display text-sm tracking-[0.06em]">
              {f.size} · {f.edition}
            </span>
            <span className="text-xs sm:text-right">{f.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

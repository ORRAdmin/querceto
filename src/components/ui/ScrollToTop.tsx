"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

const IMPERIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * V2 Architectural Scroll-to-Top UI:
 * Deep forest-green diamond/lozenge medallion framed in metallic gold
 * with a live SVG scroll progress indicator.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          title="Return to top"
          initial={{ opacity: 0, y: 20, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.88 }}
          transition={{ duration: 0.45, ease: IMPERIAL_EASE }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          className="group fixed bottom-6 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-forest-card/95 text-gold-light shadow-[0_12px_32px_rgba(0,0,0,0.48)] backdrop-blur-md ring-1 ring-gold/40 transition-colors hover:bg-forest-soft hover:ring-gold-light sm:bottom-8 sm:right-8 cursor-pointer"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            <circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="rgba(215, 165, 62, 0.2)"
              strokeWidth="1.2"
            />
            <motion.circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="#F4D584"
              strokeWidth="1.6"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp
            className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.6}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

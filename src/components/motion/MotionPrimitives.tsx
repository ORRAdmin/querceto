"use client";

import React from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

const IMPERIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: IMPERIAL_EASE }}>
      {children}
    </MotionConfig>
  );
}

/**
 * Burnished metallic gold reading progress bar pinned at the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-light"
    />
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}

/**
 * Bi-directional Framer scroll reveal: animates gracefully both when scrolling
 * down and when scrolling back up through the page.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.82,
  direction = "up",
  distance = 26,
}: ScrollRevealProps) {
  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
        ? { y: -distance, x: 0 }
        : direction === "left"
          ? { x: distance, y: 0 }
          : direction === "right"
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration, delay, ease: IMPERIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ArchImageReveal({
  children,
  className = "",
  delay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05, y: 18 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 1.0, delay, ease: IMPERIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GoldRuleReveal({
  className = "w-28",
  align = "center",
  delay = 0.12,
}: {
  className?: string;
  align?: "left" | "center";
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.3 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: IMPERIAL_EASE }}
      style={{ transformOrigin: align === "center" ? "center" : "left" }}
      className={`${
        align === "center" ? "gold-rule mx-auto" : "gold-rule-left"
      } ${className}`}
    />
  );
}

const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.76, ease: IMPERIAL_EASE },
  },
};

export function StaggerGroup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerChild} className={className}>
      {children}
    </motion.div>
  );
}

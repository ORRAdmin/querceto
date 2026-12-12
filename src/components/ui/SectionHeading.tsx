import React from "react";
import {
  ScrollReveal,
  GoldRuleReveal,
} from "@/components/motion/MotionPrimitives";

interface SectionHeadingProps {
  overline: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  overline,
  title,
  description,
  align = "left",
  theme = "dark",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <ScrollReveal
      className={`${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p
        className={`text-[10.5px] font-medium uppercase tracking-[0.28em] ${
          isDark ? "text-gold-light" : "text-gold-deep"
        }`}
      >
        {overline}
      </p>
      <h2
        className={`mt-4 font-display text-2xl font-normal leading-[1.2] tracking-[0.04em] sm:text-3xl lg:text-[2.45rem] ${
          isDark ? "text-ivory" : "text-forest"
        }`}
      >
        {title}
      </h2>
      <div className="mt-6">
        <GoldRuleReveal
          align={isCentered ? "center" : "left"}
          className={isCentered ? "w-28" : "w-24"}
        />
      </div>
      {description && (
        <p
          className={`mt-6 text-sm leading-relaxed sm:text-base ${
            isDark ? "text-ivory/75" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}

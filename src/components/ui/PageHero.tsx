import React from "react";
import Image from "next/image";
import {
  ScrollReveal,
  ArchImageReveal,
  GoldRuleReveal,
} from "@/components/motion/MotionPrimitives";

interface PageHeroProps {
  overline: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  overline,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="bg-nocturne-glow relative overflow-hidden border-b border-gold/20 pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold-light">
            {overline}
          </p>
          <h1 className="mt-5 font-display text-3xl font-normal leading-[1.18] tracking-[0.04em] text-ivory sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          <div className="mt-7">
            <GoldRuleReveal align="center" className="w-28" />
          </div>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-ivory/78 sm:text-base">
            {description}
          </p>
        </ScrollReveal>

        {image && (
          <ArchImageReveal className="gold-frame relative mx-auto mt-14 aspect-[16/8] max-w-6xl overflow-hidden border border-gold/35 bg-forest">
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </ArchImageReveal>
        )}
      </div>
    </section>
  );
}

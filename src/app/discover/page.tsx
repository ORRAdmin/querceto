import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { QuercetoCrest } from "@/components/QuercetoCrest";
import { Button } from "@/components/ui/Button";
import {
  ScrollReveal,
  ArchImageReveal,
  GoldRuleReveal,
} from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Discover QUERCETO",
  description:
    "Welcome to QUERCETO. Discover the provenance story behind your bottle from Tenuta di Querceto in the Florentine hills of Tuscany, our historic olive grove, and the independently analysed 2026 harvest.",
  path: "/discover",
  image: "/images/hero-estate.jpg",
  imageAlt: "Tenuta di Querceto bottle provenance and estate story",
  keywords: [
    "QUERCETO bottle story",
    "Tenuta di Querceto QR provenance",
    "2026 harvest Tuscan olive oil",
  ],
});

export default function DiscoverPage() {
  return (
    <div className="bg-nocturne text-ivory">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Discover", path: "/discover" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Discover QUERCETO — From Our Estate to You",
            url: `${SITE_URL}/discover`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#estate` },
          },
        ]}
      />
      {/* 1. MOBILE-FIRST ARCH-LABEL HERO — Welcome to QUERCETO */}
      <section className="bg-nocturne-glow relative flex min-h-[90svh] flex-col justify-center overflow-hidden border-b border-gold/25 pt-28 pb-12 sm:pt-32 sm:pb-16">
        <Image
          src="/images/hero-estate.jpg"
          alt="Tenuta di Querceto in the Florentine hills of Tuscany"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nocturne/85 via-nocturne/65 to-nocturne" />

        <div className="relative z-10 mx-auto w-full max-w-lg px-5 sm:px-8">
          <div className="rounded-t-[200px] border border-gold/50 bg-forest/75 px-6 pt-12 pb-10 text-center backdrop-blur-sm sm:px-10 sm:pt-14">
            <div className="animate-reveal">
              <QuercetoCrest className="mx-auto h-18 w-18 sm:h-20 sm:w-20" />
              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.3em] text-gold-light">
                Welcome to QUERCETO
              </p>
            </div>
            <h1 className="animate-reveal-1 mt-3 font-display text-3xl font-normal leading-tight tracking-[0.05em] text-ivory sm:text-4xl">
              From Our Estate to You
            </h1>
            <div className="mt-5">
              <GoldRuleReveal align="center" className="w-24" />
            </div>

            <div className="animate-reveal-2 mt-6 space-y-3.5 text-[15px] leading-relaxed text-ivory/85">
              <p>
                The olive oil you have received has its origins at Tenuta di Querceto,
                an agricultural estate in the Florentine hills of Tuscany.
              </p>
              <p>
                It represents the beginning of a renewed journey for a family, an
                historic olive grove and a landscape returning to cultivation.
              </p>
              <p className="font-serif text-lg italic text-gold-light">
                We invite you to discover the story behind your bottle.
              </p>
            </div>

            <div className="animate-reveal-3 mt-8">
              <Button href="/estate" variant="gold" className="w-full py-4">
                Discover Tenuta di Querceto
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="#grove-history"
              className="inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-gold-light/70 transition-colors hover:text-gold-light"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. A GROVE WITH A HISTORY (Parchment Mobile Storytelling) */}
      <section id="grove-history" className="bg-parchment py-16 text-ink sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <ScrollReveal>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-deep">
              San Godenzo · Firenze · Toscana
            </p>
            <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
              A Grove with a History
            </h2>
            <div className="mt-5">
              <GoldRuleReveal align="left" className="w-20" />
            </div>
          </ScrollReveal>

          <ArchImageReveal className="mt-7 border border-gold-deep/35 p-2">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/tuscany-terroir.jpg"
                alt="Historic multi-stemmed olive trees at Tenuta di Querceto"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          </ArchImageReveal>

          <ScrollReveal
            delay={0.08}
            className="mt-7 space-y-4 text-[15px] leading-relaxed text-ink-muted sm:text-base"
          >
            <p>
              Nearly 200 olive trees occupy the estate&apos;s historic grove across two
              hectares of hillside in the landscape of Gugena.
            </p>
            <p>
              Their distinctive multi-stemmed forms tell a story of survival,
              regeneration after the severe winters of the 1980s, and agricultural
              continuity.
            </p>
            <p className="font-medium text-forest">
              Today, they remain at the centre of the estate&apos;s renewed activity.
            </p>
          </ScrollReveal>

          <ArchImageReveal className="mt-8 border border-gold-deep/35 p-2">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/estate-heritage.jpg"
                alt="Stone courtyard and rolling olive hills of Tenuta di Querceto"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          </ArchImageReveal>
        </div>
      </section>

      {/* 3. THE 2026 HARVEST — Independent Quality Results (Nocturne) */}
      <section className="border-y border-gold/25 bg-nocturne py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <ScrollReveal className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-light">
                Quality, Measured
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[0.04em] text-ivory sm:text-3xl">
                The 2026 Harvest
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 border border-gold/50 bg-forest-card px-3.5 py-1.5 text-[11px] font-medium text-gold-light">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Extra Virgin Verified
            </span>
          </ScrollReveal>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5">
            <ArchImageReveal className="rounded-t-[120px] border border-gold/40 p-1.5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[114px] bg-forest">
                <Image
                  src="/images/evoo-classico.jpg"
                  alt="QUERCETO 2026 Extra Virgin Olive Oil bottle"
                  fill
                  sizes="(max-width: 768px) 50vw, 320px"
                  className="object-cover"
                />
              </div>
            </ArchImageReveal>
            <ArchImageReveal
              delay={0.14}
              className="rounded-t-[120px] border border-gold/40 p-1.5"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[114px] bg-forest">
                <Image
                  src="/images/oil-pour-science.jpg"
                  alt="Freshly cold-extracted QUERCETO extra virgin olive oil"
                  fill
                  sizes="(max-width: 768px) 50vw, 320px"
                  className="object-cover"
                />
              </div>
            </ArchImageReveal>
          </div>

          <ScrollReveal
            delay={0.1}
            className="gold-frame mt-7 border border-gold/40 bg-forest-card p-6 sm:p-8"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Independent Chemical & Sensory Analysis
            </p>
            <div className="mt-5 grid grid-cols-3 gap-4 border-b border-gold/20 pb-5">
              <div>
                <p className="font-display text-2xl text-gold-light sm:text-3xl">0.14%</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ivory/75">
                  Free Acidity
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold-light sm:text-3xl">
                  309 <span className="text-xs">mg/kg</span>
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ivory/75">
                  Biophenols
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold-light sm:text-3xl">0</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ivory/75">
                  Defects
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ivory/80 sm:text-sm">
              Classified as extra virgin by a professional tasting panel, with positive
              sensory characteristics of fruitiness, bitterness and pungency.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.12}
            className="mt-7 space-y-4 text-[15px] leading-relaxed text-ivory/80 sm:text-base"
          >
            <p>
              Our first extra virgin olive oil has undergone independent chemical
              analysis and professional sensory evaluation.
            </p>
            <p>
              The tested oil recorded a free acidity of 0.14% and a total biophenol
              concentration of 309 mg/kg, providing a measurable foundation for
              understanding the quality of our first harvest.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="mt-8">
            <Button href="/catalogue" variant="gold" className="w-full py-4 sm:w-auto">
              Explore Our Olive Oil
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. TWO MEDITERRANEAN TRADITIONS (Parchment) */}
      <section className="bg-parchment py-16 text-center text-ink sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <ScrollReveal>
            <QuercetoCrest className="mx-auto h-18 w-18 sm:h-20 sm:w-20" />
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.28em] text-gold-deep">
              Florence & Malta
            </p>
            <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
              Two Mediterranean Traditions
            </h2>
          </ScrollReveal>
          <div className="mt-5">
            <GoldRuleReveal align="center" className="w-24" />
          </div>
          <ScrollReveal
            delay={0.1}
            className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-muted sm:text-base"
          >
            <p>
              QUERCETO brings together the agricultural heritage of Tuscany and the
              vision of a family with Maltese roots.
            </p>
            <p>
              A shared Mediterranean appreciation of the olive tree, family and
              cultivation lies at the heart of our identity.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. CONTINUE THE JOURNEY (Nocturne) */}
      <section className="bg-nocturne-glow px-5 py-16 text-center sm:px-8 sm:py-20">
        <ScrollReveal className="mx-auto max-w-xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-light">
            Tenuta di Querceto
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-[0.05em] text-ivory sm:text-3xl">
            Continue the Journey
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ivory/78">
            Explore the collection, discover our scientific interests or contact us to
            learn more about QUERCETO.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:justify-center">
            <Button href="/catalogue" variant="gold" className="w-full py-4 sm:w-auto">
              View the Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button
              href="/contact"
              variant="outline-gold"
              className="w-full py-4 sm:w-auto"
            >
              Contact Us
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ivory/65">
            <Link href="/estate" className="transition-colors hover:text-gold-light">
              The Estate
            </Link>
            <Link href="/terroir" className="transition-colors hover:text-gold-light">
              Our Land
            </Link>
            <Link href="/science" className="transition-colors hover:text-gold-light">
              Science & Insights
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

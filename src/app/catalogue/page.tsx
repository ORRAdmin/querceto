import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FormatSelector } from "@/components/catalogue/FormatSelector";
import {
  ScrollReveal,
  ArchImageReveal,
  GoldRuleReveal,
} from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "The Collection",
  description:
    "Discover the first agricultural expressions of QUERCETO—Harvest 2026 Extra Virgin Olive Oil (0.14% free acidity, 309 mg/kg biophenols) in five formats alongside traditional Olives in Brine.",
  path: "/catalogue",
  image: "/images/querceto-evoo-2026.jpg",
  imageAlt: "QUERCETO Extra Virgin Olive Oil Harvest 2026 Presentation Box",
  keywords: [
    "Harvest 2026 extra virgin olive oil",
    "0.14% acidity olive oil",
    "309 mg/kg biophenols",
    "Tuscan olives in brine",
    "olive oil bottle formats",
  ],
});

const CATALOGUE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "QUERCETO Harvest 2026 Collection",
  url: `${SITE_URL}/catalogue`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        "@id": `${SITE_URL}/catalogue#olive-oil`,
        name: "QUERCETO Extra Virgin Olive Oil — Harvest 2026",
        description:
          "Estate-grown Tuscan extra virgin olive oil from Tenuta di Querceto in San Godenzo, Florence. Independently analysed at 0.14% free acidity and 309 mg/kg total biophenols with zero sensory defects and positive fruitiness, bitterness, and pungency.",
        image: `${SITE_URL}/images/querceto-evoo-2026.jpg`,
        brand: {
          "@type": "Brand",
          name: "QUERCETO",
        },
        manufacturer: {
          "@id": `${SITE_URL}/#organization`,
        },
        category: "Extra Virgin Olive Oil",
        countryOfOrigin: {
          "@type": "Country",
          name: "Italy",
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Harvest Year",
            value: "2026",
          },
          {
            "@type": "PropertyValue",
            name: "Free Acidity",
            value: "0.14%",
          },
          {
            "@type": "PropertyValue",
            name: "Total Biophenols",
            value: "309 mg/kg",
          },
          {
            "@type": "PropertyValue",
            name: "Sensory Panel Classification",
            value: "Extra Virgin (zero detected defects)",
          },
          {
            "@type": "PropertyValue",
            name: "Available Formats",
            value: "100 mL, 250 mL, 500 mL, 1 L, 5 L",
          },
        ],
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        "@id": `${SITE_URL}/catalogue#olives-in-brine`,
        name: "QUERCETO Olives in Brine",
        description:
          "Traditional Mediterranean olives preserved in brine from Tenuta di Querceto in the Florentine hills of Tuscany.",
        image: `${SITE_URL}/images/querceto-olives-brine.jpg`,
        brand: {
          "@type": "Brand",
          name: "QUERCETO",
        },
        manufacturer: {
          "@id": `${SITE_URL}/#organization`,
        },
        category: "Preserved Olives",
        countryOfOrigin: {
          "@type": "Country",
          name: "Italy",
        },
      },
    },
  ],
};

const CATALOGUE_FAQS = [
  {
    question: "How is QUERCETO 2026 Extra Virgin Olive Oil quality verified?",
    answer:
      "QUERCETO Harvest 2026 Extra Virgin Olive Oil is independently analysed for both chemical parameters (0.14% free acidity, 309 mg/kg total biophenols) and sensory quality by a professional tasting panel, achieving Extra Virgin classification with zero detected defects.",
  },
  {
    question: "Which bottle sizes are available in the QUERCETO collection?",
    answer:
      "The 2026 Extra Virgin Olive Oil is presented in five formats: 100 mL (Discovery Edition), 250 mL (Gift Edition), 500 mL (Signature Edition), 1 L, and 5 L.",
  },
];

export default function CataloguePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The Collection", path: "/catalogue" },
          ]),
          CATALOGUE_SCHEMA,
          buildFaqSchema(CATALOGUE_FAQS),
        ]}
      />
      <PageHero
        overline="The QUERCETO Collection"
        title="Our First Agricultural Expressions"
        description="Our collection begins with the olive, a fruit deeply connected to Mediterranean food culture and agricultural tradition. The first QUERCETO products include extra virgin olive oil and olives preserved in brine."
      />

      {/* 1. QUERCETO EXTRA VIRGIN OLIVE OIL — HARVEST 2026 (Parchment) */}
      <section id="olive-oil" className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid items-start gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ArchImageReveal>
                <div className="border border-gold-deep/40 p-2">
                  <div className="relative aspect-[9/10] overflow-hidden bg-parchment-deep">
                    <Image
                      src="/images/querceto-evoo-2026.jpg"
                      alt="QUERCETO Extra Virgin Olive Oil Harvest 2026 in presentation box"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-nocturne/90 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light ring-1 ring-gold/45">
                      Harvest 2026
                    </span>
                  </div>
                </div>
              </ArchImageReveal>

              {/* Lab Summary */}
              <ScrollReveal
                delay={0.1}
                className="mt-6 border border-gold/40 bg-forest p-6 text-ivory"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light">
                  2026 Independent Analysis
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display text-2xl text-gold-light">0.14%</p>
                    <p className="mt-0.5 text-[11px] text-ivory/75">Free Acidity</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-gold-light">309 mg/kg</p>
                    <p className="mt-0.5 text-[11px] text-ivory/75">Total Biophenols</p>
                  </div>
                </div>
                <p className="mt-4 border-t border-gold/20 pt-3 text-xs leading-relaxed text-ivory/75">
                  Professional sensory panel classification: Extra Virgin, zero
                  detected sensory defects, positive fruitiness, bitterness and
                  pungency.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                theme="light"
                overline="Harvest 2026"
                title="QUERCETO Extra Virgin Olive Oil"
              />

              <ScrollReveal
                delay={0.08}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <p>
                  Produced from olives harvested at Tenuta di Querceto, our 2026 extra
                  virgin olive oil represents the first documented production following
                  the estate&apos;s agricultural restoration.
                </p>
                <p>
                  Independent chemical analysis recorded low free acidity and measured
                  phenolic and tocopherol content.
                </p>
                <p>
                  A professional sensory panel classified the tested oil as extra
                  virgin, with no detected sensory defects and positive attributes of
                  fruitiness, bitterness and pungency.
                </p>
              </ScrollReveal>

              <FormatSelector />

              <p className="mt-5 text-xs italic text-ink-muted">
                Availability and fulfilment depend on current bottling arrangements
                and remaining production stock.
              </p>

              <div className="mt-8">
                <Button href="/contact" variant="forest">
                  Enquire About Our Olive Oil
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OLIVES IN BRINE (Nocturne) */}
      <section
        id="olives-in-brine"
        className="border-y border-gold/25 bg-nocturne py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                theme="dark"
                overline="Olives in Brine"
                title="Another Expression of the Olive"
                description="The olive offers more than its oil. Our developing collection includes two preparations of olives preserved in brine, intended to celebrate a traditional Mediterranean way of enjoying this fruit."
              />

              <div className="mt-9 grid gap-6 sm:grid-cols-2">
                <ScrollReveal className="border border-gold/30 bg-forest-card/70 p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light">
                    Preparation 01
                  </p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.04em] text-ivory">
                    Classic Olives in Brine
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                    A simple preparation centred on the flavour and character of the
                    olives.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.1} className="border border-gold/30 bg-forest-card/70 p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light">
                    Preparation 02
                  </p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.04em] text-ivory">
                    Spicy Olives in Brine
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                    A seasoned variation offering a more pronounced flavour.
                  </p>
                </ScrollReveal>
              </div>

              <p className="mt-6 text-xs italic text-ivory/60">
                Product specifications, provenance, packaging and commercial release
                details are being finalised.
              </p>

              <div className="mt-8">
                <Button href="/contact" variant="outline-gold">
                  Enquire About Our Olives
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchImageReveal className="gold-frame relative mx-auto aspect-[9/10] max-w-md overflow-hidden border border-gold/35">
                <Image
                  src="/images/querceto-olives-brine.jpg"
                  alt="QUERCETO Olive Verdi in Salamoia — Olives in Brine"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </ArchImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FUTURE COLLECTIONS (Forest Card) */}
      <section id="future-collections" className="bg-forest py-24 sm:py-28">
        <ScrollReveal className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <span className="inline-block border border-gold/55 bg-nocturne/60 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
            Currently Unavailable
          </span>
          <h2 className="mt-6 font-display text-3xl font-normal tracking-[0.05em] text-ivory sm:text-4xl">
            New Expressions of QUERCETO
          </h2>
          <div className="mt-6">
            <GoldRuleReveal align="center" className="w-24" />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/78 sm:text-base">
            Our long-term vision includes seasonal selections, personalised bottles,
            curated gift presentations and additional agricultural products.
          </p>
          <div className="mt-9">
            <Button href="/contact" variant="gold">
              Contact Us About Future Collections
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}

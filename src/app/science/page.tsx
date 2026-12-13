import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  ScrollReveal,
  ArchImageReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Science & Insights",
  description:
    "The QUERCETO Journal—exploring olive genetics, phytochemistry, biophenols, free acidity, sensory science, Mediterranean nutrition research, agronomy, and international olive oil markets.",
  path: "/science",
  image: "/images/oil-pour-science.jpg",
  imageAlt: "Extra virgin olive oil phytochemistry and sensory science at QUERCETO",
  keywords: [
    "olive oil phytochemistry",
    "olive oil biophenols",
    "extra virgin olive oil acidity",
    "olive oil sensory panel",
    "olive genetics biodiversity",
    "Mediterranean nutrition research",
  ],
});

const SCIENCE_FAQS = [
  {
    question: "Why do free acidity and biophenols matter in extra virgin olive oil?",
    answer:
      "Free acidity reflects fruit integrity, harvest timing, and extraction care—extra virgin olive oil must stay below 0.80% oleic acid, and QUERCETO 2026 measured 0.14%. Biophenols (309 mg/kg in QUERCETO 2026) are natural phenolic compounds linked to oxidative stability, bitterness, and pungency.",
  },
  {
    question: "What are the positive sensory attributes evaluated by olive oil tasting panels?",
    answer:
      "Trained sensory panels evaluate fruitiness, bitterness, and pungency as recognised positive attributes of virgin olive oil while confirming the absence of sensory defects.",
  },
];

const RESEARCH_THEMES = [
  {
    number: "01",
    title: "Olive Genetics and Biodiversity",
    paragraphs: [
      "Different olive genotypes can display distinct agronomic and compositional characteristics.",
      "Explore how genetic research contributes to understanding olive biodiversity, cultivar relationships and agricultural heritage.",
    ],
  },
  {
    number: "02",
    title: "The Chemistry of Olive Oil",
    paragraphs: [
      "Extra virgin olive oil contains a complex mixture of compounds influenced by cultivar, cultivation, processing and storage.",
      "Discover the science of acidity, oxidation, phenolic compounds and tocopherols.",
    ],
  },
  {
    number: "03",
    title: "Sensory Science",
    paragraphs: [
      "Fruitiness, bitterness and pungency are recognised positive sensory attributes of virgin olive oil.",
      "Learn how trained tasting panels evaluate these characteristics and identify sensory defects.",
    ],
  },
  {
    number: "04",
    title: "Mediterranean Nutrition Research",
    paragraphs: [
      "Scientific literature continues to investigate olive oil, dietary patterns and the biological activity of individual olive-derived compounds.",
      "We explore this research through its published evidence, distinguishing experimental findings from demonstrated effects in humans.",
    ],
  },
  {
    number: "05",
    title: "Cultivation and the Environment",
    paragraphs: [
      "Explore the relationship between soil, climate, water management, genetics and agricultural practices.",
    ],
  },
  {
    number: "06",
    title: "Olive Oil Markets",
    paragraphs: [
      "Follow developments in olive oil production, trade, quality standards and international markets.",
    ],
  },
];

export default function SciencePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Science & Insights", path: "/science" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "The QUERCETO Journal — Science & Insights",
            url: `${SITE_URL}/science`,
            description:
              "Evidence-based exploration of olive genetics, olive oil chemistry, sensory science, Mediterranean nutrition research, agronomy, and olive oil markets.",
            publisher: { "@id": `${SITE_URL}/#organization` },
            about: RESEARCH_THEMES.map((t) => ({
              "@type": "Thing",
              name: t.title,
              description: t.paragraphs.join(" "),
            })),
          },
          buildFaqSchema(SCIENCE_FAQS),
        ]}
      />
      <PageHero
        overline="Exploring the Science Behind the Olive"
        title="Tradition, Investigation and Discovery"
        description="The olive tree has been cultivated for thousands of years, yet scientific research continues to reveal new dimensions of its biology and the composition of its products. At QUERCETO, we are interested in making this knowledge accessible."
      />

      {/* Research Themes on Warm Parchment */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <SectionHeading
            theme="light"
            overline="Research Themes"
            title="The QUERCETO Journal"
            description="Our journal explores olive genetics, phytochemistry, agronomy, sensory science, Mediterranean agricultural history and international olive oil markets."
          />

          <StaggerGroup className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_THEMES.map((theme) => (
              <StaggerItem
                key={theme.title}
                className="flex flex-col border border-gold-deep/30 bg-ivory p-8"
              >
                <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                  Theme {theme.number}
                </span>
                <h2 className="mt-4 font-display text-xl tracking-[0.03em] text-forest">
                  {theme.title}
                </h2>
                <div className="gold-rule-left mt-4 w-16" />
                <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {theme.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <ScrollReveal delay={0.12} className="mt-12">
            <Button href="/contact" variant="forest">
              Browse Our Journal
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* Research at Querceto (Nocturne) */}
      <section className="bg-nocturne py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ArchImageReveal className="rounded-t-[200px] border border-gold/45 p-2">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[192px] bg-forest">
                  <Image
                    src="/images/oil-pour-science.jpg"
                    alt="Laboratory and sensory focus on Tenuta di Querceto extra virgin olive oil"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </ArchImageReveal>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                theme="dark"
                overline="Research at Querceto"
                title="Questions Worth Investigating"
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/80 sm:text-base"
              >
                <p>
                  The historic grove offers opportunities to investigate the genetic
                  diversity of its approximately 200 olive trees.
                </p>
                <p>
                  Future work may also examine relationships between cultivar selection,
                  agronomic performance and the composition of olive products.
                </p>
                <p>
                  These investigations form part of our long-term research ambitions and
                  will be documented as they develop.
                </p>
              </ScrollReveal>

              <div className="mt-10 grid gap-6 border-t border-gold/25 pt-8 sm:grid-cols-2">
                <div>
                  <p className="font-display text-3xl text-gold-light">0.14%</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory">
                    2026 Harvest Free Acidity
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-gold-light">309 mg/kg</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory">
                    2026 Total Biophenols
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/catalogue" variant="gold">
                  Explore the 2026 Harvest
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button href="/terroir" variant="outline-gold">
                  Our Land
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

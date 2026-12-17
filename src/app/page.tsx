import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, QrCode } from "lucide-react";
import { QuercetoCrest } from "@/components/QuercetoCrest";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  ScrollReveal,
  ArchImageReveal,
  GoldRuleReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { EstateMediaGallery } from "@/components/home/EstateMediaGallery";
import { buildFaqSchema } from "@/lib/seo";

const HOME_FAQS = [
  {
    question: "What is QUERCETO and where is Tenuta di Querceto located?",
    answer:
      "QUERCETO is the extra virgin olive oil and agricultural estate brand of Tenuta di Querceto, operated by Querceto Greenworks S.S. The estate is located in Località Gugena, in the municipality of San Godenzo in the Florentine hills of Tuscany, Italy.",
  },
  {
    question:
      "What are the independent laboratory results for QUERCETO Harvest 2026 Extra Virgin Olive Oil?",
    answer:
      "Independent analysis of the 2026 harvest recorded 0.14% free acidity (well below the 0.80% EU extra virgin limit) and 309 mg/kg total biophenols, with a professional sensory panel classification of Extra Virgin, zero detected sensory defects, and positive fruitiness, bitterness, and pungency.",
  },
  {
    question: "What is the Mediterranean heritage behind QUERCETO?",
    answer:
      "QUERCETO unites the Tuscan agricultural landscape and historic olive groves of Florence with the vision of a family with Maltese roots. Its gold emblem combines motifs inspired by Maltese and Florentine heraldic traditions.",
  },
  {
    question: "What bottle sizes are available for QUERCETO Extra Virgin Olive Oil?",
    answer:
      "QUERCETO Harvest 2026 Extra Virgin Olive Oil is offered in five formats: 100 mL (Discovery Edition), 250 mL (Gift Edition), 500 mL (Signature Edition), 1 L, and 5 L, alongside traditional Olives in Brine.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      {/* HERO — Split-Screen Label-Immersed Nocturne & Arch-Framed Vista */}
      <section className="bg-nocturne-glow relative overflow-hidden border-b border-gold/25 pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Monumental Typography */}
            <div className="lg:col-span-7">
              <p className="animate-reveal text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold-light">
                Tenuta di Querceto · San Godenzo, Firenze
              </p>

              <h1 className="animate-reveal-1 mt-6 font-display text-3xl font-normal leading-[1.14] tracking-[0.04em] text-ivory sm:text-5xl lg:text-[3.65rem]">
                Rooted in Tuscany. Inspired by the Mediterranean.
              </h1>

              <div className="mt-7">
                <GoldRuleReveal align="left" className="w-28" />
              </div>

              <p className="animate-reveal-2 mt-7 max-w-xl text-sm leading-relaxed text-ivory/82 sm:text-base">
                An ancient olive grove. A renewed agricultural estate. A Mediterranean
                family&apos;s vision of bringing heritage, knowledge and cultivation
                together.
              </p>
              <p className="animate-reveal-2 mt-3 font-serif text-lg italic text-gold-light/95 sm:text-xl">
                Welcome to Tenuta di Querceto, in the Florentine hills of Tuscany.
              </p>

              <div className="animate-reveal-3 mt-10 flex flex-wrap items-center gap-4">
                <Button href="/estate" variant="gold">
                  Discover Our Story
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button href="/catalogue" variant="outline-gold">
                  Explore the Collection
                </Button>
              </div>
            </div>

            {/* Right Label-Inspired Arch Frame */}
            <div className="lg:col-span-5">
              <ArchImageReveal className="mx-auto max-w-md lg:max-w-none">
                <div className="rounded-t-[240px] border border-gold/55 p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[228px] border border-gold/25 bg-forest">
                    <Image
                      src="https://res.cloudinary.com/depeqzb6z/image/upload/v1797448658/61ad4008-dae4-4aab-9b11-24dec9b7d144_n3abat.jpg"
                      alt="Historic olive tree at sunset at Tenuta di Querceto in the Florentine hills of Tuscany"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nocturne/60 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-5 text-center">
                      <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-light">
                        Harvest 2026 · Toscana
                      </span>
                    </div>
                  </div>
                </div>
              </ArchImageReveal>
            </div>
          </div>

          {/* Harvest Ledger Strip */}
          <StaggerGroup className="mt-16 grid grid-cols-2 gap-6 border-t border-gold/25 pt-8 sm:mt-20 sm:grid-cols-4">
            {[
              { label: "Location", value: "San Godenzo, Firenze" },
              { label: "2026 Free Acidity", value: "0.14%" },
              { label: "Total Biophenols", value: "309 mg/kg" },
              { label: "Historic Grove", value: "~200 Olive Trees" },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold/85">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-lg tracking-[0.04em] text-ivory sm:text-xl">
                  {item.value}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 01. A FAMILY VISION — Warm Tuscan Parchment Interlude */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ArchImageReveal>
                <div className="rounded-t-[200px] border border-gold-deep/35 p-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[192px] bg-parchment-deep">
                    <Image
                      src="https://res.cloudinary.com/depeqzb6z/image/upload/v1797448660/3190714f-8ba9-4163-84e3-10dee138130c_a3iw4e.jpg"
                      alt="Hand-harvesting the historic olive trees at Tenuta di Querceto in San Godenzo"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </ArchImageReveal>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                theme="light"
                overline="01 · A Family Vision"
                title="A New Chapter for an Old Estate"
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <p className="font-serif text-xl italic text-forest">
                  Some places deserve another chapter.
                </p>
                <p>
                  Tenuta di Querceto began its renewal with a family&apos;s decision to
                  restore an abandoned agricultural property and bring its land back
                  into cultivation.
                </p>
                <p>
                  What started as an investment in the countryside has become something
                  more: a place where generations reconnect with nature, agricultural
                  traditions are rediscovered and a productive future takes shape.
                </p>
                <p className="font-medium text-forest">
                  For us, the land is both a responsibility and an opportunity.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.16} className="mt-9">
                <Button href="/estate" variant="forest">
                  Explore the Estate
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02. MEDITERRANEAN HERITAGE — Nocturne Gold Medallion Frame */}
      <section className="bg-nocturne-glow border-y border-gold/25 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <ScrollReveal className="gold-frame border border-gold/40 bg-forest-card/65 px-6 py-16 text-center sm:px-14 sm:py-20">
            <QuercetoCrest className="mx-auto h-20 w-20 sm:h-24 sm:w-24" />
            <p className="mt-7 text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
              02 · Mediterranean Heritage
            </p>
            <h2 className="mt-4 font-display text-2xl font-normal tracking-[0.05em] text-ivory sm:text-4xl">
              Two Shores. One Shared Heritage.
            </h2>
            <div className="mt-6">
              <GoldRuleReveal align="center" className="w-28" />
            </div>
            <div className="mx-auto mt-8 max-w-2xl space-y-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
              <p>The olive tree has connected Mediterranean cultures for millennia.</p>
              <p>
                At QUERCETO, the agricultural heritage of the Florentine hills meets
                the vision of a family with Maltese roots.
              </p>
              <p>
                Our identity celebrates this union: two Mediterranean traditions
                brought together by a shared appreciation of the land, its history and
                the knowledge passed between generations.
              </p>
            </div>
            <div className="mt-10">
              <Button href="/estate#mediterranean" variant="gold">
                Discover Our Heritage
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 03. THE COLLECTION — Arch-Topped Nocturne Gallery */}
      <section className="bg-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              theme="dark"
              overline="03 · The Collection"
              title="From Our Grove, with Purpose."
              description="Our first collection celebrates one of the Mediterranean's most enduring agricultural treasures: the olive. Discover our extra virgin olive oil, supported by independent chemical and sensory analysis, alongside traditional olive preparations."
            />
            <ScrollReveal delay={0.1}>
              <Link
                href="/catalogue"
                className="group inline-flex items-center gap-2 border-b border-gold/55 pb-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors hover:border-ivory hover:text-ivory"
              >
                Explore the Collection
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <p className="mt-4 max-w-2xl text-sm text-ivory/65">
              Produced in limited quantities, these first agricultural products mark
              the beginning of QUERCETO&apos;s renewed journey.
            </p>
          </ScrollReveal>

          <StaggerGroup className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Extra Virgin Olive Oil",
                badge: "Harvest 2026",
                meta: "100 mL · 250 mL · 500 mL · 1 L · 5 L",
                copy: "Independently analysed 2026 harvest recording 0.14% free acidity and 309 mg/kg total biophenols, with zero sensory defects.",
                image: "/images/querceto-evoo-2026.jpg",
                href: "/catalogue#olive-oil",
              },
              {
                title: "Olives in Brine",
                badge: "Developing Collection",
                meta: "Classic & Spicy Preparations",
                copy: "Two traditional Mediterranean brine preparations centred on the character of the olive—specifications currently being finalised.",
                image: "/images/querceto-olives-brine.jpg",
                href: "/catalogue#olives-in-brine",
              },
              {
                title: "Future Collections",
                badge: "Coming Soon",
                meta: "Seasonal & Personalised Editions",
                copy: "Seasonal selections, personalised bottles, curated gift presentations, and additional estate agricultural products.",
                image: "/images/evoo-riserva.jpg",
                href: "/catalogue#future-collections",
              },
            ].map((item) => (
              <StaggerItem key={item.title} className="flex">
                <Link
                  href={item.href}
                  className="group flex w-full flex-col border border-gold/25 bg-forest-card/70 p-4 transition-colors hover:border-gold/70"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-[180px] border border-gold/25 bg-nocturne">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-nocturne/90 px-3.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.22em] text-gold-light ring-1 ring-gold/40">
                      {item.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-6 pb-3 text-center">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                      {item.meta}
                    </p>
                    <h3 className="mt-2.5 font-display text-xl tracking-[0.04em] text-ivory transition-colors group-hover:text-gold-light">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/72">
                      {item.copy}
                    </p>
                    <span className="mt-5 inline-flex items-center justify-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light">
                      Discover
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 04. QUALITY, MEASURED — Warm Parchment Analytical Spread */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                theme="light"
                overline="04 · Quality"
                title="Quality, Measured."
                description="For QUERCETO, quality is not simply a description. It is something to investigate, measure and continuously improve."
              />

              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <p>
                  Our 2026 extra virgin olive oil was independently analysed, recording
                  a free acidity of{" "}
                  <strong className="font-semibold text-forest">0.14%</strong> and a
                  total biophenol concentration of{" "}
                  <strong className="font-semibold text-forest">309 mg/kg</strong>.
                </p>
                <p>
                  Professional sensory assessment classified the tested oil as extra
                  virgin, with no sensory defects and positive characteristics of
                  fruitiness, bitterness and pungency.
                </p>
                <p>
                  These results provide the first documented quality profile of our
                  restored olive production.
                </p>
              </ScrollReveal>

              <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-3">
                {[
                  { value: "0.14%", label: "Free Acidity", note: "EU EVOO limit ≤ 0.80%" },
                  { value: "309 mg/kg", label: "Total Biophenols", note: "Independent lab test" },
                  { value: "0 Defects", label: "Sensory Panel", note: "Fruity, bitter & pungent" },
                ].map((stat) => (
                  <StaggerItem
                    key={stat.label}
                    className="border border-gold-deep/30 bg-forest p-5 text-ivory"
                  >
                    <p className="font-display text-2xl text-gold-light">{stat.value}</p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11px] text-ivory/65">{stat.note}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <ScrollReveal delay={0.16} className="mt-10">
                <Button href="/catalogue" variant="forest">
                  Discover Our Olive Oil
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ArchImageReveal className="border border-gold-deep/35 p-2">
                <div className="relative aspect-[3/4] overflow-hidden bg-forest">
                  <Image
                    src="https://res.cloudinary.com/depeqzb6z/image/upload/v1797448657/3cf79eff-525e-4593-8f7b-ecf5dfdf985a_c0oucu.jpg"
                    alt="Freshly cold-extracted emerald green 2026 QUERCETO extra virgin olive oil pouring at the mill"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </ArchImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05. PRESERVING THE PAST. CULTIVATING THE FUTURE. */}
      <section className="bg-nocturne py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ArchImageReveal className="gold-frame relative aspect-[16/10] overflow-hidden border border-gold/35">
                <Image
                  src="https://res.cloudinary.com/depeqzb6z/image/upload/v1797448659/63560f77-380f-4631-814b-637f37d2eed6_zjz5it.jpg"
                  alt="Golden hour panorama over the olive groves and Florentine hills of San Godenzo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ArchImageReveal>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                theme="dark"
                overline="05 · Our Land & Vision"
                title="Preserving the Past. Cultivating the Future."
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/78 sm:text-base"
              >
                <p>
                  The estate&apos;s historic grove contains approximately 200
                  distinctive olive trees across two hectares of cultivated land.
                </p>
                <p>
                  Beyond this grove, more than ten additional hectares of
                  west-south-west-facing valley land offer opportunities for future
                  agricultural development and experimental cultivation.
                </p>
                <p>
                  Our ambition is to preserve the existing trees while investigating
                  how genetics, environmental conditions and modern agronomic knowledge
                  can guide future cultivation.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.16} className="mt-9">
                <Button href="/terroir" variant="outline-gold">
                  Explore Our Vision
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05.5. ESTATE FILMS & PHOTOGRAPHY — Warm Parchment Gallery */}
      <EstateMediaGallery />

      {/* 06. SCIENCE & DISCOVERY */}
      <section className="border-y border-gold/20 bg-forest py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <SectionHeading
            theme="dark"
            align="center"
            overline="06 · Science & Discovery"
            title="Curiosity Is Part of Cultivation."
          />
          <ScrollReveal
            delay={0.1}
            className="mx-auto mt-7 max-w-2xl space-y-4 text-sm leading-relaxed text-ivory/78 sm:text-base"
          >
            <p className="font-serif text-xl italic text-gold-light">
              Not every olive tree is genetically identical. Not every olive oil has the
              same composition.
            </p>
            <p>
              Olive genetics, growing conditions, harvest timing and extraction methods
              influence the characteristics of the oils we produce.
            </p>
            <p>
              At QUERCETO, we are interested in understanding these differences through
              scientific literature, analytical testing and future agricultural
              research. We believe that traditional knowledge and scientific
              investigation have much to offer one another.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="mt-10">
            <Button href="/science" variant="gold">
              Explore Science & Insights
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* 07. THE ART OF GIVING — Warm Parchment Showcase */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <SectionHeading
                theme="light"
                overline="07 · The Art of Giving"
                title="A Gift with a Story Worth Sharing."
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <p>The most memorable gifts carry meaning beyond their contents.</p>
                <p>
                  QUERCETO brings together Tuscan provenance, a family restoration
                  story, carefully considered presentation and independently documented
                  olive oil quality.
                </p>
                <p>
                  Discover our current collection and our vision for future exclusive
                  and personalised gifts.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.16} className="mt-9">
                <Button href="/corporate-gifting" variant="forest">
                  Discover Gifting
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </ScrollReveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <ArchImageReveal className="mx-auto max-w-md border border-gold-deep/35 p-2">
                <div className="relative aspect-[9/10] overflow-hidden bg-forest">
                  <Image
                    src="/images/querceto-evoo-2026.jpg"
                    alt="QUERCETO forest green satin-lined gift presentation box with 1L Extra Virgin Olive Oil"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>
              </ArchImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 08. STAY CONNECTED */}
      <section className="bg-nocturne-glow border-t border-gold/25 py-24">
        <ScrollReveal className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
            08 · Stay Connected
          </p>
          <h2 className="mt-4 font-display text-3xl font-normal tracking-[0.05em] text-ivory sm:text-4xl">
            Become Part of the Journey.
          </h2>
          <div className="mt-6">
            <GoldRuleReveal align="center" className="w-28" />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/78 sm:text-base">
            For product enquiries, corporate gifting, distribution opportunities or
            simply to discover more about our estate, we welcome your interest.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="gold">
              Contact QUERCETO
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button href="/discover" variant="outline-gold">
              <QrCode className="h-3.5 w-3.5" />
              QR Bottle Companion
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}

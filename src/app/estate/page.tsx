import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { QuercetoCrest } from "@/components/QuercetoCrest";
import {
  ScrollReveal,
  ArchImageReveal,
  GoldRuleReveal,
} from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "The Estate",
  description:
    "Tenuta di Querceto in the hills of San Godenzo, within the historic landscape of Gugena—a rural Tuscan estate reawakened by a Mediterranean family uniting Florence and Malta.",
  path: "/estate",
  image: "/images/estate-heritage.jpg",
  imageAlt: "Historic olive grove at Tenuta di Querceto in San Godenzo, Tuscany",
  keywords: [
    "Tenuta di Querceto",
    "San Godenzo estate",
    "Gugena Florence",
    "Malta Florence olive oil heritage",
    "Tuscan olive grove restoration",
  ],
});

export default function EstatePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The Estate", path: "/estate" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "The Estate — Tenuta di Querceto",
            url: `${SITE_URL}/estate`,
            mainEntity: { "@id": `${SITE_URL}/#estate` },
          },
        ]}
      />
      <PageHero
        overline="Tenuta di Querceto · San Godenzo, Firenze"
        title="A Rural Estate Reawakened"
        description="In the hills of San Godenzo, within the historic landscape of Gugena, stands Tenuta di Querceto. Once an abandoned agricultural property, the estate is now undergoing a process of renewal, with its olive groves returned to cultivation and its rural character preserved."
        image="/images/estate-heritage.jpg"
        imageAlt="Tenuta di Querceto stone villa courtyard and olive terraces"
      />

      {/* Quote + The Trees That Endured (Parchment Interlude) */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-2xl italic leading-relaxed text-forest sm:text-3xl">
              “This restoration is a family undertaking, guided by the belief that
              neglected agricultural land can find a productive future without losing
              its identity.”
            </p>
            <div className="mt-8">
              <GoldRuleReveal align="center" className="w-24" />
            </div>
          </ScrollReveal>

          <div className="mt-20 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                theme="light"
                overline="The Trees That Endured"
                title="A Story of Regeneration"
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <p>
                  At the heart of the estate lies an olive grove of approximately two
                  hectares, containing nearly 200 trees. Their distinctive multi-stemmed
                  forms reflect a history of regeneration and careful cultivation.
                </p>
                <p>
                  According to the estate&apos;s history, severe winter weather during
                  the 1980s damaged the trees&apos; aerial structures. Surviving basal
                  tissues subsequently supported new shoots, which were selected and
                  trained into the remarkable canopies visible today.
                </p>
                <p>
                  The trees are a living connection with the grove&apos;s agricultural
                  past. Their preservation and continued productivity remain central to
                  our long-term plans.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ArchImageReveal className="border border-gold-deep/35 p-2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/tuscany-terroir.jpg"
                    alt="Ancient multi-stemmed olive trees at Tenuta di Querceto"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </ArchImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* A Family's Relationship with the Land + Mediterranean Connection */}
      <section className="bg-nocturne-glow border-y border-gold/25 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            theme="dark"
            align="center"
            overline="A Family's Relationship with the Land"
            title="Something to Share Across Generations"
          />
          <ScrollReveal
            delay={0.1}
            className="mx-auto mt-8 max-w-2xl space-y-4 text-center text-sm leading-relaxed text-ivory/78 sm:text-base"
          >
            <p>
              For our family, the restoration of Querceto goes beyond the agricultural
              harvest.
            </p>
            <p>
              It represents a place to reconnect with the countryside, experience the
              changing seasons and share the values of care, patience and responsibility
              with younger generations.
            </p>
            <p>
              The estate offers something increasingly rare in contemporary life: an
              opportunity to participate directly in the rhythms of nature and
              cultivation. That connection is part of what makes QUERCETO meaningful to
              us.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.12}
            className="gold-frame mt-20 border border-gold/40 bg-forest-card/70 px-6 py-14 text-center sm:px-14 sm:py-16"
          >
            <div id="mediterranean">
              <QuercetoCrest className="mx-auto h-22 w-22" />
              <p className="mt-6 text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
                The Mediterranean Connection
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[0.05em] text-ivory sm:text-4xl">
                From Malta to Florence
              </h2>
              <div className="mt-6">
                <GoldRuleReveal align="center" className="w-24" />
              </div>
              <div className="mx-auto mt-7 max-w-2xl space-y-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                <p>QUERCETO brings together two distinct Mediterranean identities.</p>
                <p>
                  Florence contributes the landscape, agricultural history and
                  traditions of the estate. Malta contributes the roots of the family
                  undertaking its restoration, within an island culture that has its own
                  longstanding relationship with olive cultivation and Mediterranean
                  exchange.
                </p>
                <p>
                  Our emblem was conceived as a contemporary expression of this
                  connection, bringing together motifs inspired by Maltese and
                  Florentine heraldic traditions.
                </p>
                <p className="font-serif text-sm italic text-gold-light/85">
                  It is a symbol of shared cultural inspiration, not a claim to
                  historical heraldic affiliation.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Beyond Restoration & Reimagining Rural Productivity (Parchment) */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <ScrollReveal className="border-t border-gold-deep/50 pt-8">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Beyond Restoration
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
                A Wider Agricultural Vision
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                <p>The historic grove will remain preserved and cultivated.</p>
                <p>
                  The estate also includes more than ten additional hectares of
                  west-south-west-facing valley land, offering space for planned
                  experimental plots and future agricultural development.
                </p>
                <p>
                  We envisage research into olive genetics, agronomic performance,
                  environmental adaptation and the phytochemical characteristics of
                  agricultural products. These ambitions form part of a long-term
                  programme of development, complementing the estate&apos;s existing
                  agricultural activity.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="border-t border-gold-deep/50 pt-8">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Reimagining Rural Productivity
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
                A New Future for Neglected Land
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                <p>
                  Across Mediterranean rural regions, changes in work, family life and
                  agricultural economics have contributed to the abandonment of
                  once-productive properties. Querceto represents one family&apos;s
                  attempt to reverse that process.
                </p>
                <p>
                  Modern agricultural science, appropriate technology and professional
                  knowledge can help landowners make more informed decisions about
                  restoring and managing rural properties.
                </p>
                <p>
                  Our experience is still developing. Yet the return of the olive grove
                  to productive cultivation demonstrates that a neglected estate can
                  begin a new agricultural chapter. The ambition is not merely to
                  preserve the past, but to build a future in which the land remains
                  meaningful to families and contributes once again to rural economic
                  life.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.14} className="mt-14 flex flex-wrap gap-4">
            <Button href="/terroir" variant="forest">
              Discover Our Land
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button href="/catalogue" variant="outline-forest">
              The Collection
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

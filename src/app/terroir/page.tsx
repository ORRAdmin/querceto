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
import { SITE_URL, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Land",
  description:
    "The landscape of Tenuta di Querceto in the municipality of San Godenzo, within the geographical area of Gugena, Province of Florence, Tuscany—2 hectares of historic olive grove and 10+ hectares of valley terrain.",
  path: "/terroir",
  image: "/images/tuscany-terroir.jpg",
  imageAlt: "Wooded hills and olive groves of Gugena in San Godenzo, Tuscany",
  keywords: [
    "San Godenzo terroir",
    "Gugena Tuscany",
    "Florentine hills olive grove",
    "Comano River valley Tuscany",
  ],
});

export default function TerroirPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Land", path: "/terroir" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: "Tenuta di Querceto — Gugena, San Godenzo",
            description:
              "Historic agricultural landscape in Gugena, municipality of San Godenzo, Province of Florence, Tuscany, featuring ~2 hectares of historic olive grove (~200 trees) and 10+ hectares of west-south-west facing valley land.",
            url: `${SITE_URL}/terroir`,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Località Gugena",
              addressLocality: "San Godenzo",
              addressRegion: "Firenze, Toscana",
              addressCountry: "IT",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 43.9261,
              longitude: 11.6194,
            },
          },
        ]}
      />
      <PageHero
        overline="The Landscape of Querceto · San Godenzo"
        title="Tuscany Beyond the Familiar"
        description="Beyond the familiar images of Florence and the vineyards of Chianti, Tuscany reveals a landscape of wooded hills, valleys and historic rural settlements. Tenuta di Querceto lies in the municipality of San Godenzo, within the geographical area of Gugena."
        image="/images/hero-estate.jpg"
        imageAlt="Wooded hills and valleys surrounding Tenuta di Querceto in San Godenzo, Tuscany"
      />

      {/* Parchment Geographic Metrics */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ScrollReveal>
                <p className="font-serif text-2xl italic leading-relaxed text-forest sm:text-3xl">
                  Here, agricultural land forms part of a wider environment shaped by
                  topography, seasonal changes and generations of human activity.
                </p>
              </ScrollReveal>

              <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
                {[
                  { metric: "San Godenzo", label: "Municipality · Province of Florence" },
                  { metric: "Gugena", label: "Historic Landscape toward Comano River" },
                  { metric: "~2 Hectares", label: "Historic Grove (~200 Olive Trees)" },
                  { metric: "10+ Hectares", label: "West-South-West Valley Land" },
                ].map((item) => (
                  <StaggerItem
                    key={item.label}
                    className="border border-gold-deep/30 bg-forest p-6 text-ivory"
                  >
                    <p className="font-display text-xl tracking-[0.04em] text-gold-light">
                      {item.metric}
                    </p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-ivory/75">
                      {item.label}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <div className="lg:col-span-6">
              <ArchImageReveal className="border border-gold-deep/35 p-2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/tuscany-terroir.jpg"
                    alt="Olive trees in the hills of Gugena at Tenuta di Querceto"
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

      {/* The Hills of Gugena + Cultivation and Environment (Nocturne) */}
      <section className="bg-nocturne py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <div className="border border-gold/25 bg-forest-card/60 p-8 sm:p-10">
              <SectionHeading
                theme="dark"
                overline="The Hills of Gugena"
                title="A Landscape of Elevation and Contrast"
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/78 sm:text-base"
              >
                <p>
                  Querceto occupies a smaller hill within the wider Gugena landscape, in
                  the direction of the Comano River.
                </p>
                <p>
                  The surrounding valley and hillsides provide a varied agricultural
                  setting, with differences in slope, exposure and local environmental
                  conditions.
                </p>
                <p>
                  Understanding these features is important to the estate&apos;s
                  agricultural planning and future development.
                </p>
              </ScrollReveal>
            </div>

            <div className="border border-gold/25 bg-forest-card/60 p-8 sm:p-10">
              <SectionHeading
                theme="dark"
                overline="Cultivation and Environment"
                title="Working with the Land"
              />
              <ScrollReveal
                delay={0.1}
                className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/78 sm:text-base"
              >
                <p>
                  Agricultural performance reflects the interaction of soils, climate,
                  plant genetics and management.
                </p>
                <p>
                  At Querceto, the historic olive grove offers an opportunity to
                  continue traditional cultivation while documenting the conditions that
                  shape its productivity.
                </p>
                <p>
                  The additional valley land provides a setting for future comparative
                  cultivation and investigation. Our ambition is to understand these
                  environments rather than assume their potential.
                </p>
              </ScrollReveal>
            </div>
          </div>

          <ScrollReveal delay={0.14} className="mt-14 flex flex-wrap justify-center gap-4">
            <Button href="/estate" variant="gold">
              Explore the Estate
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button href="/science" variant="outline-gold">
              Science & Insights
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Gifting",
  description:
    "A gift with Mediterranean character—QUERCETO Harvest 2026 extra virgin olive oil in 100 mL, 250 mL, and 500 mL editions for executive appreciation, client gifts, and business relationships.",
  path: "/corporate-gifting",
  image: "/images/querceto-evoo-2026.jpg",
  imageAlt: "QUERCETO forest green satin-lined gift presentation box for corporate gifting",
  keywords: [
    "luxury olive oil corporate gifts",
    "Tuscan olive oil executive gifting",
    "QUERCETO gift edition",
    "bespoke Italian food gifts",
  ],
});

export default function CorporateGiftingPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Corporate Gifting", path: "/corporate-gifting" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "QUERCETO Private & Corporate Gifting",
            serviceType: "Luxury Olive Oil Corporate & Executive Gifting",
            provider: { "@id": `${SITE_URL}/#organization` },
            url: `${SITE_URL}/corporate-gifting`,
            description:
              "Tuscan extra virgin olive oil gift editions (100 mL Discovery Edition, 250 mL Gift Edition, 500 mL Signature Edition) for personal gifts, executive appreciation, and corporate relationships.",
            areaServed: "Worldwide",
          },
        ]}
      />
      <PageHero
        overline="The Art of Giving"
        title="A Gift with Mediterranean Character"
        description="Some gifts express more than appreciation. They communicate thoughtfulness, provenance and a connection to the people who created them. QUERCETO brings together a family restoration story, the agricultural heritage of Tuscany and the tradition of sharing Mediterranean food."
        image="/images/querceto-evoo-2026.jpg"
        imageAlt="QUERCETO forest green satin-lined gift presentation box with Extra Virgin Olive Oil"
      />

      {/* Editorial Story (Parchment) */}
      <section className="bg-parchment py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <ScrollReveal className="border-t border-gold-deep/50 pt-8">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Provenance & Meaning
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
                A Story Behind Every Bottle
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                <p>
                  Our olive oil is presented in a range of formats suited to personal
                  gifts and business relationships.
                </p>
                <p>
                  From the historic trees of Tenuta di Querceto to the independent
                  analysis of its first harvest, QUERCETO offers a product with a story
                  that can be explored and shared.
                </p>
                <p>
                  Each gift can introduce its recipient to the estate through our
                  website, photography, agricultural history and scientific insights.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="border-t border-gold-deep/50 pt-8">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Current & Developing Offering
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[0.04em] text-forest sm:text-3xl">
                Corporate & Private Enquiries
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                <p>
                  We welcome enquiries concerning our current olive oil collection and
                  potential future gifting collaborations.
                </p>
                <p>
                  Personalised packaging, curated gift sets and seasonal editions remain
                  part of our developing offering.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gold-deep/25 pt-6">
                {[
                  { size: "100 mL", label: "Discovery Edition" },
                  { size: "250 mL", label: "Gift Edition" },
                  { size: "500 mL", label: "Signature Edition" },
                ].map((f) => (
                  <div key={f.size} className="bg-forest p-4 text-center text-ivory">
                    <p className="font-display text-lg text-gold-light">{f.size}</p>
                    <p className="mt-1 text-[9.5px] uppercase tracking-[0.16em] text-ivory/75">
                      {f.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Enquiry Form (Nocturne) */}
      <section id="enquiry" className="bg-nocturne-glow border-t border-gold/25 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            theme="dark"
            align="center"
            overline="Corporate & Private Gifting"
            title="Discuss a Gift Enquiry"
            description="Share your preferred formats, anticipated timing, and any bespoke presentation requirements."
          />

          <ScrollReveal
            delay={0.1}
            className="gold-frame mt-14 border border-gold/35 bg-forest-card/70 p-7 sm:p-12"
          >
            <EnquiryForm
              defaultCategory="Private & Corporate Gifting"
              submitLabel="Discuss a Gift Enquiry"
            />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

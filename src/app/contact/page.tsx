import type { Metadata } from "next";
import { MapPin, Building2, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";

const CONTACT_CATEGORIES = [
  "Product Availability",
  "Private & Corporate Gifting",
  "Distribution & Commercial Partnerships",
  "General Enquiries",
  "Other",
] as const;

export const metadata: Metadata = {
  title: "Contact QUERCETO",
  description:
    "Begin a conversation with Querceto Greenworks S.S. regarding product availability, private and corporate gifting, distribution, or Tenuta di Querceto.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        overline="Contact QUERCETO"
        title="Begin a Conversation"
        description="Whether you are interested in our products, corporate gifts, distribution opportunities or the story of Tenuta di Querceto, we welcome your enquiry."
      />

      <section className="bg-nocturne py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Left Info Column */}
            <ScrollReveal className="space-y-8 lg:col-span-4">
              <div className="border-t border-gold/55 pt-6">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <Building2 className="h-4 w-4" strokeWidth={1.5} />
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
                    Agricultural Estate
                  </span>
                </div>
                <p className="mt-3 font-display text-xl tracking-[0.05em] text-ivory">
                  Tenuta di Querceto
                </p>
                <p className="mt-1.5 text-sm text-ivory/70">
                  An agricultural estate of Querceto Greenworks S.S.
                </p>
              </div>

              <div className="border-t border-gold/20 pt-6">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
                    Location
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  San Godenzo · Firenze · Toscana · Italia
                </p>
              </div>

              <div className="border-t border-gold/20 pt-6">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
                    Enquiry Categories
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-ivory/75">
                  {CONTACT_CATEGORIES.map((cat) => (
                    <li key={cat} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 rounded-full bg-gold-light" />
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-gold/25 bg-forest-card/60 p-5 text-xs italic leading-relaxed text-ivory/65">
                [Verified business email, registered address and company particulars to
                be inserted before publication.]
              </div>
            </ScrollReveal>

            {/* Right Interactive Contact Form */}
            <ScrollReveal
              delay={0.1}
              className="gold-frame border border-gold/35 bg-forest-card/70 p-7 sm:p-12 lg:col-span-8"
            >
              <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-light">
                Contact Form
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[0.04em] text-ivory sm:text-3xl">
                Send an Enquiry to QUERCETO
              </h2>
              <div className="mt-8">
                <EnquiryForm defaultCategory="Product Availability" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

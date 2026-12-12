"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const ENQUIRY_CATEGORIES = [
  "Product Availability",
  "Private & Corporate Gifting",
  "Distribution & Commercial Partnerships",
  "General Enquiries",
  "Other",
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

interface EnquiryFormProps {
  defaultCategory?: EnquiryCategory;
  submitLabel?: string;
}

export function EnquiryForm({
  defaultCategory = "Product Availability",
  submitLabel = "Submit Enquiry",
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState<EnquiryCategory>(defaultCategory);
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!privacyAccepted) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-gold/45 bg-forest-card p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-9 w-9 text-gold-light" strokeWidth={1.3} />
        <p className="mt-5 text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
          Enquiry Received
        </p>
        <h3 className="mt-3 font-display text-2xl tracking-[0.06em] text-ivory sm:text-3xl">
          Thank you, {fullName || "Valued Guest"}.
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
          Your enquiry regarding{" "}
          <strong className="font-medium text-gold-light">{category}</strong> has been
          recorded for Querceto Greenworks S.S. We appreciate your interest in Tenuta
          di Querceto and will respond shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-8 border-b border-gold/50 pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors hover:border-ivory hover:text-ivory cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="q2-name"
            className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
          >
            Full Name *
          </label>
          <input
            id="q2-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border-b border-gold/30 bg-transparent py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-light focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="q2-email"
            className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
          >
            Email Address *
          </label>
          <input
            id="q2-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-2 w-full border-b border-gold/30 bg-transparent py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-light focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="q2-company"
            className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
          >
            Company / Organisation <span className="normal-case opacity-65">(optional)</span>
          </label>
          <input
            id="q2-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-2 w-full border-b border-gold/30 bg-transparent py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-light focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="q2-country"
            className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
          >
            Country <span className="normal-case opacity-65">(optional)</span>
          </label>
          <input
            id="q2-country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. Italy, Malta, South Korea"
            className="mt-2 w-full border-b border-gold/30 bg-transparent py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-light focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="q2-category"
          className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
        >
          Enquiry Category *
        </label>
        <select
          id="q2-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as EnquiryCategory)}
          className="mt-2 w-full border-b border-gold/30 bg-forest-card py-2.5 text-sm text-ivory focus:border-gold-light focus:outline-none"
        >
          {ENQUIRY_CATEGORIES.map((item) => (
            <option key={item} value={item} className="bg-nocturne text-ivory">
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="q2-message"
          className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-light/90"
        >
          Your Message *
        </label>
        <textarea
          id="q2-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your interest in QUERCETO..."
          className="mt-2 w-full resize-none border-b border-gold/30 bg-transparent py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-light focus:outline-none"
        />
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-ivory/75 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
          />
          <span>
            <strong className="font-medium text-gold-light">
              Privacy Notice Acknowledgement:
            </strong>{" "}
            I acknowledge that the information submitted will be used by Querceto
            Greenworks S.S. solely to respond to my enquiry.
          </span>
        </label>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold via-gold-light to-gold px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-nocturne transition-all hover:brightness-105 cursor-pointer"
        >
          {submitLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );
}

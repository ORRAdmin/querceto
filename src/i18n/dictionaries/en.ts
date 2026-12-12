export const enDictionary = {
  brand: {
    name: "QUERCETO",
    estate: "Tenuta di Querceto",
    company: "Querceto Greenworks S.S.",
    origin: "Tuscany, Italy",
    tagline: "Single-Estate Tuscan Extra Virgin Olive Oil",
  },
  nav: {
    estate: "Estate",
    terroir: "Terroir",
    catalogue: "Collection",
    science: "Science",
    gifting: "Corporate Gifting",
    discover: "Discover",
    contact: "Contact",
    enquire: "Private Enquiry",
  },
  hero: {
    overline: "Tenuta di Querceto · Tuscany",
    headline: "Liquid Heritage from Ancient Tuscan Groves",
    subheadline:
      "Cold-extracted within hours of hand-harvest at Tenuta di Querceto. Crafted in numbered lots for discerning tables, premium retail, and bespoke corporate gifting.",
    primaryCta: "Explore the Collection",
    secondaryCta: "Corporate Gifting",
  },
  footer: {
    statement:
      "Querceto Greenworks S.S. stewards Tenuta di Querceto in the heart of Tuscany—uniting centuries-old olive cultivation with analytical precision.",
    sectionsTitle: "The Estate",
    commercialTitle: "Private & Trade",
    languagesTitle: "Editions",
    upcomingNote: "Upcoming regional editions",
    rights: "All rights reserved.",
  },
} as const;

export type Dictionary = typeof enDictionary;

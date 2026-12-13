import type { Metadata } from "next";

export const SITE_URL = "https://www.quercetogreenworks.com";
export const SITE_NAME = "QUERCETO";
export const BRAND_FULL_NAME = "QUERCETO — Tenuta di Querceto";
export const LEGAL_ENTITY = "Querceto Greenworks S.S.";

export const DEFAULT_DESCRIPTION =
  "Rooted in Tuscany. Inspired by the Mediterranean. Tenuta di Querceto in the Florentine hills of San Godenzo — independently analysed 2026 Tuscan extra virgin olive oil (0.14% free acidity, 309 mg/kg biophenols) from Querceto Greenworks S.S.";

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-estate.jpg",
  width: 1200,
  height: 630,
  alt: "Tenuta di Querceto olive grove estate in the Florentine hills of San Godenzo, Tuscany",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE.url,
  imageAlt = DEFAULT_OG_IMAGE.alt,
  keywords = [],
  type = "website",
}: PageMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/$/, "");
  const fullUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    title,
    description,
    keywords: [
      "QUERCETO",
      "Tenuta di Querceto",
      "Querceto Greenworks",
      "Tuscan extra virgin olive oil",
      "San Godenzo olive oil",
      "Florence Tuscany EVOO",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${BRAND_FULL_NAME}`,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BRAND_FULL_NAME}`,
      description,
      images: [image],
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getGlobalEntityGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ["Tenuta di Querceto", LEGAL_ENTITY],
        legalName: LEGAL_ENTITY,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/images/querceto-logo.png`,
          contentUrl: `${SITE_URL}/images/querceto-logo.png`,
          caption: "QUERCETO — Tenuta di Querceto Official Emblem and Wordmark",
        },
        image: `${SITE_URL}/images/hero-estate.jpg`,
        description: DEFAULT_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "San Godenzo",
          addressRegion: "Firenze, Toscana",
          addressCountry: "IT",
        },
        areaServed: [
          { "@type": "Country", name: "Italy" },
          { "@type": "Country", name: "Malta" },
          { "@type": "Continent", name: "Europe" },
          "Worldwide",
        ],
        knowsAbout: [
          "Tuscan Extra Virgin Olive Oil",
          "Olive Cultivation and Grove Restoration",
          "Olive Phytochemistry and Biophenols",
          "Olive Oil Sensory Science",
          "Mediterranean Agricultural Heritage",
          "Corporate Luxury Olive Oil Gifting",
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#estate`,
        name: "Tenuta di Querceto",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/estate`,
        image: `${SITE_URL}/images/estate-heritage.jpg`,
        description:
          "Historic agricultural estate in Gugena, San Godenzo (Province of Florence, Tuscany), comprising a ~2-hectare historic olive grove of approximately 200 olive trees and over 10 hectares of valley land undergoing restoration by Querceto Greenworks S.S.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Località Gugena",
          addressLocality: "San Godenzo",
          addressRegion: "FI",
          addressCountry: "IT",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 43.9261,
          longitude: 11.6194,
        },
        priceRange: "$$$",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_FULL_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}

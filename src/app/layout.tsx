import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BRAND_FULL_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  LEGAL_ENTITY,
  SITE_NAME,
  SITE_URL,
  getGlobalEntityGraph,
} from "@/lib/seo";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "QUERCETO | Tenuta di Querceto — Tuscany",
    template: `%s | ${BRAND_FULL_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: LEGAL_ENTITY, url: SITE_URL }],
  creator: LEGAL_ENTITY,
  publisher: LEGAL_ENTITY,
  keywords: [
    "QUERCETO",
    "Tenuta di Querceto",
    "Querceto Greenworks",
    "Tuscan extra virgin olive oil",
    "San Godenzo olive oil",
    "Florence Tuscany EVOO",
    "high polyphenol olive oil",
    "Harvest 2026 olive oil",
    "luxury olive oil corporate gifting",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "QUERCETO | Tenuta di Querceto, Tuscany",
    description:
      "An ancient olive grove. A renewed agricultural estate. Independently analysed 2026 Tuscan extra virgin olive oil (0.14% acidity, 309 mg/kg biophenols) from Tenuta di Querceto.",
    url: SITE_URL,
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "QUERCETO | Tenuta di Querceto, Tuscany",
    description:
      "Independently analysed 2026 Tuscan extra virgin olive oil (0.14% acidity, 309 mg/kg biophenols) from Tenuta di Querceto in San Godenzo, Florence.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-nocturne font-sans text-ivory antialiased">
        <JsonLd data={getGlobalEntityGraph()} />
        <MotionProvider>
          <ScrollProgressBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </MotionProvider>
      </body>
    </html>
  );
}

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
  metadataBase: new URL("https://quercetogreenworks.com"),
  title: {
    default: "QUERCETO | Tenuta di Querceto — Tuscany",
    template: "%s | QUERCETO — Tenuta di Querceto",
  },
  description:
    "Rooted in Tuscany. Inspired by the Mediterranean. Tenuta di Querceto in the Florentine hills of San Godenzo — an agricultural estate of Querceto Greenworks S.S.",
  openGraph: {
    title: "QUERCETO | Tenuta di Querceto, Tuscany",
    description:
      "An ancient olive grove. A renewed agricultural estate. Independently analysed 2026 Tuscan extra virgin olive oil from Tenuta di Querceto.",
    type: "website",
    locale: "en_US",
    siteName: "QUERCETO",
  },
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

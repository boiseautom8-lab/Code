import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { BUSINESS, SITE_URL, ENABLE_AI_ASSISTANT } from "@/CONFIG";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    template: `%s — ${BUSINESS.name}`,
  },
  description: `${BUSINESS.name}, ${BUSINESS.tagline}. Sacs, cabas, portefeuilles et ceintures façonnés main dans notre atelier du Vieux Lyon. À découvrir en boutique, ${BUSINESS.address}.`,
  openGraph: {
    title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    description:
      "Pièces de maroquinerie façonnées main à Lyon. Explorez la collection en 3D, puis venez toucher le cuir en boutique.",
    url: SITE_URL,
    siteName: BUSINESS.name,
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        {ENABLE_AI_ASSISTANT && <AIAssistant />}
      </body>
    </html>
  );
}

import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import JsonLd from "./components/JsonLd";
import { COMPANY, SITE_URL } from "@/lib/company";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: COMPANY.legalName,
    template: `%s | ${COMPANY.shortName}`,
  },
  description:
    "Your fastest route to the digital world. AI workspace apps, data analysis, web development, smart farming, home automation, and more — built for African businesses.",
  keywords: [
    "SMAT Concept",
    "tech company Nigeria",
    "AI solutions Africa",
    "web development Nigeria",
    "smart farming IoT",
    "data analysis",
    "home automation CCTV",
  ],
  icons: { icon: "/mainlogo.png", apple: "/mainlogo.png" },
  openGraph: {
    title: COMPANY.legalName,
    description:
      "Transforming Africa through cutting-edge technology — AI · Data · Web · IoT · Automation",
    url: SITE_URL,
    siteName: COMPANY.shortName,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "SMAT Concept — Your Fastest Route to the Digital World",
      },
    ],
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY.legalName,
    description: "Transforming Africa through cutting-edge technology.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#080B16] text-gray-100 antialiased font-sans">
        {/*
          Keyboard users previously had to tab through the entire header on
          every page. Visually hidden until focused.
        */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        {/* Scroll animations ship content at opacity 0; show it if JS is off. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <JsonLd data={[organizationSchema(), websiteSchema()]} />

        {children}

        <Analytics />
        {/*
          Plausible — cookie-free, so no consent banner is required. Loaded from
          plausible.io, which next.config.ts allows in script-src/connect-src.
          `manual` + the pageview-props extension lets us fire conversion events
          (see lib/analytics.ts) alongside automatic pageviews.
        */}
        <Script
          defer
          data-domain="smatconcept.com.ng"
          src="https://plausible.io/js/script.tagged-events.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

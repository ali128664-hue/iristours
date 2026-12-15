/**
 * layout.tsx — Root Layout (شروع سے آخر تک ہر صفحے پر لاگو ہوتی ہے)
 *
 * This file wraps every page on the website with:
 *  - Global metadata (SEO title, description, keywords)
 *  - Google Analytics tracking
 *  - Google Search Console verification
 *  - Schema.org structured data (for Google rich results)
 *  - The shared Navbar, Footer, and Floating WhatsApp button
 *
 * HOW TO USE:
 *  - To change the site-wide SEO title/description → edit the `metadata` object below
 *  - To change phone/business info for Google → edit src/lib/structured-data.ts and src/lib/site.ts
 *  - To switch Google Analytics → replace both instances of G-F5EG9TRQPR
 *  - To re-verify Google Search Console → replace the `google` verification value
 */

import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import { CurrencyProvider } from "@/context/CurrencyContext";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BUSINESS_SCHEMA, WEBSITE_SCHEMA, schemaJson } from "@/lib/structured-data";
import { WebMcpTools } from "@/components/agent/WebMcpTools";

// ─── SITE-WIDE SEO METADATA ───────────────────────────────────────────────────
// These values appear in Google search results and social media link previews.
// Update title, description, and keywords to match your current offerings.
// Brand typeface (self-hosted by Next.js at build time — no external font request).
// One variable family: normal width for text, wider cut for headings (see globals.css).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

// Display face for headings: a characterful grotesque with optical sizes.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iristours.net"),
  title: {
    default: "Rent a Car in Lahore with Driver | Iris Tours",
    template: "%s | Iris Tours",
  },
  description: "Best rent a car in Lahore with verified professional chauffeurs. Luxury SUVs (Prado, Fortuner, Land Cruiser V8), executive sedans, wedding cars, airport transfers & northern tours at transparent rates. Book 24/7!",
  openGraph: {
    title: "Rent a Car in Lahore | Best Luxury Car Rental Service - Iris Tours",
    description: "Best rent a car in Lahore with verified professional chauffeurs. Luxury SUVs, executive sedans, wedding cars, and airport transfers at transparent rates.",
    type: "website",
    locale: "en_PK",
    url: "https://iristours.net",
    siteName: "Iris Tours",
    images: [
      {
        url: "https://iristours.net/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Iris Tours - Rent a Car in Lahore",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rent a Car in Lahore | Best Car Rental Service - Iris Tours",
    description: "Best rent a car in Lahore with verified professional chauffeurs. Luxury SUVs, executive sedans, wedding cars, and airport transfers.",
    images: ["https://iristours.net/twitter-image.jpg"],
  },
  other: {
    // Geographic metadata — helps local SEO. Update if office location changes.
    "geo.region": "PK-PB",
    "geo.placename": "Lahore",
    "geo.position": "31.4820;74.4079",
    "ICBM": "31.4820, 74.4079"
  },
  verification: {
    // Change this if you re-verify Google Search Console with a new account/token.
    // Get the new value from: Google Search Console → Settings → Ownership verification
    google: "gsCo28S1rrtbINhhxk28uBe6F6LReKN3LzkDCOfiq14",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script id="local-business-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJson(BUSINESS_SCHEMA) }} />
        <script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJson(WEBSITE_SCHEMA) }} />

        {/* ─── GOOGLE ANALYTICS ─────────────────────────────────────────────────
            Change the ID "G-F5EG9TRQPR" in BOTH lines below if you switch
            Google Analytics accounts. Get your ID from:
            analytics.google.com → Admin → Property → Data Streams
        ──────────────────────────────────────────────────────────────────────── */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-F5EG9TRQPR"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-F5EG9TRQPR');
          `}
        </Script>
      </head>

      {/* ─── PAGE BODY ──────────────────────────────────────────────────────────
          The Navbar, Footer, and FloatingWhatsApp button are included on
          every page automatically through this layout wrapper.
      ──────────────────────────────────────────────────────────────────────── */}
      <body className="antialiased bg-bg-primary text-text-primary min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-ink focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
        <WebMcpTools />
        <CurrencyProvider>
          <SmoothScroll>
            <Navbar />
            <main id="main" className="flex-grow pt-[72px] pb-[76px] md:pb-0">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
            <MobileBottomBar />
            <SpeedInsights />
          </SmoothScroll>
        </CurrencyProvider>
      </body>
    </html>
  );
}

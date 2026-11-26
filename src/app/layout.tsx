import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteHeader } from "@/components/site-header";
import { MobileContactBar, SiteFooter } from "@/components/site-footer";
import { business } from "@/lib/business";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.name} | Uckfield Taxi & Gatwick Transfers`,
    template: `%s | ${business.name}`,
  },
  description: `Western Cars Uckfield provides local taxi journeys in Uckfield and the surrounding area, plus Gatwick Airport transfers. Available 24 hours. Call ${business.phone}.`,
  keywords: [
    "Uckfield taxi",
    "Uckfield taxis",
    "taxi Uckfield to Gatwick",
    "Gatwick airport transfer Uckfield",
    "local taxi service Uckfield",
    "24 hour taxi Uckfield",
    "Western Cars Uckfield",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: business.url,
    siteName: business.name,
    title: `${business.name} | ${business.tagline}`,
    description: `Local taxi journeys in Uckfield and Gatwick Airport transfers. Available ${business.hours}. Call ${business.phone}.`,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141C34",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${raleway.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-[76px] lg:pb-0">
        <script
          type="application/ld+json"
          // Static, build-time JSON from our own data — no user input.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-surface"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileContactBar />
        <CookieBanner />
      </body>
    </html>
  );
}

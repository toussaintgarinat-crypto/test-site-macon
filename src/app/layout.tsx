import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import JsonLd from "@/components/JsonLd";
import { SITE, COMMUNES } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.seoDescription} Intervention dans un rayon de ${SITE.zoneLabel}.`,
  robots: {
    index: false,
    follow: false,
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": SITE.businessType,
  name: SITE.name,
  description: SITE.seoDescription,
  telephone: SITE.phoneTel,
  email: SITE.email,
  url: SITE.siteUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: "FR",
  },
  areaServed: COMMUNES.map((c) => ({ "@type": "City", name: c })),
  priceRange: SITE.priceRange,
  hasCredential: SITE.credentials.map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  sameAs: [
    SITE.socials.facebook,
    SITE.socials.instagram,
    SITE.socials.linkedin,
    SITE.socials.youtube,
    SITE.socials.google,
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={homeJsonLd} />
        <Header />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <StickyBottomBar />
      </body>
    </html>
  );
}

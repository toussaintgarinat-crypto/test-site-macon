import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import JsonLd from "@/components/JsonLd";
import { SITE, COMMUNES } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://demo.pages.dev"),
  title: {
    default: `${SITE.name} — Maçonnerie générale, rénovation pierre et extensions dans le Tarn`,
    template: `%s | ${SITE.name}`,
  },
  description: `Maçonnerie générale, rénovation pierre à la chaux, ouverture de mur porteur et extensions dans un rayon de ${SITE.zoneLabel}. Devis gratuit sous 48 h. Garantie décennale, RGE & Qualibat.`,
  robots: {
    index: false,
    follow: false,
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.name,
  description: `Maçonnerie générale, rénovation pierre et patrimoine, ouvertures de murs porteurs et extensions dans le ${SITE.departement}.`,
  telephone: SITE.phoneTel,
  email: SITE.email,
  url: "https://demo.pages.dev",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: "FR",
  },
  areaServed: COMMUNES.map((c) => ({ "@type": "City", name: c })),
  priceRange: "€€",
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "RGE (exemple démo)" },
    { "@type": "EducationalOccupationalCredential", name: "Qualibat (exemple démo)" },
    { "@type": "EducationalOccupationalCredential", name: "Garantie décennale BTP (exemple démo)" },
  ],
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

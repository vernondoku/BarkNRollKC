import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site, services } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Mobile Dog Baths & De-Shedding, Kansas City`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name} — Mobile Dog Baths & De-Shedding`, description: site.description, url: site.url, images: ["/logo.png"] },
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.legalName,
  url: site.url,
  telephone: "+1-816-300-2348",
  email: site.email,
  image: `${site.url}/logo.png`,
  description: site.description,
  areaServed: { "@type": "City", name: "Kansas City" },
  openingHoursSpecification: site.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", ...h })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mobile dog grooming services",
    itemListElement: services.map((s) => ({ "@type": "Offer", price: s.pricing[0].price.replace(/[^0-9.]/g, ""), priceCurrency: "USD", itemOffered: { "@type": "Service", name: s.name, description: s.short } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

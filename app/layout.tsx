import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Kings' House, Georgian Guest House in Douglas, Isle of Man",
    template: "%s | Kings' House, Douglas",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.domain,
    siteName: "Kings' House",
    title: "Kings' House, Georgian Guest House in Douglas, Isle of Man",
    description: site.description,
    images: [{ url: "/images/site/lounge.jpg", width: 2400, height: 1902, alt: "Sea-view lounge at Kings' House, Douglas" }],
  },
  icons: {
    icon: "/images/site/favicon-32.png",
    apple: "/images/site/favicon-180.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GuestHouse",
  name: "Kings' House",
  alternateName: "Kings Guest House",
  description: site.description,
  url: site.domain,
  image: `${site.domain}/images/site/lounge.jpg`,
  telephone: "+44 1624 620829",
  email: "bookings@kingshouse.im",
  foundingDate: "1822",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Queens Promenade",
    addressLocality: "Douglas",
    addressRegion: "Isle of Man",
    postalCode: "IM2 4NL",
    addressCountry: "IM",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "69",
  },
  numberOfRooms: 14,
  checkinTime: "14:00",
  checkoutTime: "11:00",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free high-speed Wi-Fi" },
    { "@type": "LocationFeatureSpecification", name: "En-suite bathrooms" },
    { "@type": "LocationFeatureSpecification", name: "Sea views" },
    { "@type": "LocationFeatureSpecification", name: "Breakfast" },
    { "@type": "LocationFeatureSpecification", name: "Pet-friendly room" },
  ],
  potentialAction: {
    "@type": "ReserveAction",
    target: `${site.domain}${site.bookingUrl}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${cormorant.variable} ${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

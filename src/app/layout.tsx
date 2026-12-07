import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Analytics } from "@/components/Analytics";

/*
 * Fonts are downloaded at build time and served from kamsmicmall.com itself,
 * so visitors never wait on Google and the layout does not jump on load.
 * Headings: Bricolage Grotesque (bold, characterful, reads well on signage).
 * Body: Plus Jakarta Sans (clear and friendly at small sizes on phones).
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Shops to let in Onitsha`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "shops for rent in Onitsha",
    "shopping mall Onitsha",
    "Kamsmic Shopping Mall",
    "Kamsmic Mall",
    "shop to let Onitsha Asaba Road",
    "plaza in Onitsha",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    url: site.url,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#2a1c16",
};

/** Structured data so Google understands the business, its address and contact. */
function businessJsonLd() {
  const { lat, lng } = site.address;
  return {
    "@context": "https://schema.org",
    "@type": "ShoppingCenter",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    image: `${site.url}/og.jpg`,
    description: site.description,
    telephone: `+${site.whatsapp}`,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      addressCountry: site.address.country,
    },
    ...(lat !== null && lng !== null ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } } : {}),
    parentOrganization: { "@type": "Organization", name: site.manager.name },
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-cocoa"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }}
        />
        <Analytics />
      </body>
    </html>
  );
}

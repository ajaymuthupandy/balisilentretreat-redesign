import type { Metadata, Viewport } from "next";
import { Caladea } from "next/font/google";
import "./globals.css";

// Caladea is metric-compatible with Cambria, the face of the Bali Silent Retreat logo
const caladea = Caladea({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-caladea",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.balisilentretreat.com"),
  title: "Bali Silent Retreat | Meditation, Wellness & Stillness in Tabanan",
  description:
    "Retreat into nature with mindful programs, meditation, stillness, self-discovery and an organic All-Day-Buffet at Bali Silent Retreat in Tabanan.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    siteName: "Bali Silent Retreat",
    type: "website",
    title: "Bali Silent Retreat",
    description: "An eco-sustainable nature sanctuary in the UNESCO rice fields of Tabanan, Bali.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Bali Silent Retreat",
  description: "An eco-sustainable meditation and wellness sanctuary in the UNESCO rice fields of Tabanan, Bali.",
  url: "https://www.balisilentretreat.com/",
  image: "https://www.balisilentretreat.com/images/og-image.jpg",
  email: "bsrbookings@balisilentretreat.com",
  telephone: "+62 823 3398 2528",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Banjar Mongan, Penatahan, Kec. Penebel",
    addressLocality: "Tabanan",
    addressRegion: "Bali",
    postalCode: "82152",
    addressCountry: "ID",
  },
  sameAs: [
    "https://www.facebook.com/BaliSilentRetreat/",
    "https://www.instagram.com/balisilentretreat/",
    "https://www.youtube.com/@balisilentretreat9529",
  ],
};

export const viewport: Viewport = { themeColor: "#f8f7f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={caladea.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {/* Structured data so search engines and Maps show the retreat as a place to stay */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        {children}
      </body>
    </html>
  );
}

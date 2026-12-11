import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCall from "@/components/StickyCall";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.parent,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Trang Nguyễn – Chuyên nhà phố Quận 7" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true },
  // verification: { google: "MÃ_XÁC_MINH_GOOGLE_SEARCH_CONSOLE" },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "RealEstateAgent"],
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      alternateName: "Trang Nguyễn Real Estate",
      url: SITE.url,
      logo: `${SITE.url}/images/logo.jpg`,
      image: `${SITE.url}/images/og.jpg`,
      telephone: `+84${SITE.phone.replace(/^0/, "")}`,
      parentOrganization: { "@type": "Organization", name: SITE.parent },
      areaServed: { "@type": "City", name: "Thành phố Hồ Chí Minh" },
      description: SITE.description,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+84${SITE.phone.replace(/^0/, "")}`,
        contactType: "customer service",
        availableLanguage: "Vietnamese",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "vi-VN",
      publisher: { "@id": `${SITE.url}/#org` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={orgLd} />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCall />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { author, siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Verre Noir — fragrance as a closed room",
    template: "%s — Verre Noir",
  },
  description:
    "Verre Noir is a fragrance concept: six compositions, one 3D flacon and a slow opening. A design concept, not a perfume house.",
  keywords: ["fragrance concept", "perfume design", "3D flacon", "design concept", "Verre Noir"],
  authors: [{ name: author.name, url: author.url }],
  openGraph: {
    title: "Verre Noir — fragrance as a closed room",
    description: "Six compositions and one flacon, built as a design concept.",
    siteName: "Verre Noir",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Verre Noir — fragrance as a closed room. A design concept.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Verre Noir",
    description: "Fragrance as a closed room. A design concept.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b060c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${siteUrl}/#concept`,
      name: "Verre Noir",
      description: "A fragrance concept with a 3D flacon. Not a real perfume house.",
      genre: "design concept",
      creator: { "@type": "Person", name: author.name, url: author.url },
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      name: "Verre Noir",
      url: siteUrl,
      inLanguage: "en",
      about: { "@id": `${siteUrl}/#concept` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-ink text-smoke">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

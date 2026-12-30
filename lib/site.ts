import type { Metadata } from "next";

/**
 * The public origin of the deployment, used for canonical URLs, Open Graph,
 * robots.txt, sitemap.xml and JSON-LD. Set SITE_URL in the deployment
 * environment (see .env.example); on Vercel the production URL is used
 * automatically when SITE_URL is not set.
 */
const configuredUrl = process.env.SITE_URL?.trim();
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

// An empty SITE_URL (a cleared env var) counts as unset, and trailing
// slashes are stripped so `${siteUrl}/sitemap.xml` never doubles them.
export const siteUrl = (configuredUrl || (vercelUrl ? `https://${vercelUrl}` : "https://verre-noir.example")).replace(
  /\/+$/,
  "",
);

export const author = {
  name: "Ahmed Adel",
  url: "https://ahmedadel.is-a.dev",
};

/**
 * Metadata for one route, with its own canonical URL and Open Graph card
 * instead of inheriting the home page's.
 */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Verre Noir — fragrance as a closed room. A design concept.",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} — Verre Noir`,
      description,
      url: path,
      siteName: "Verre Noir",
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Verre Noir`,
      description,
      images: [shareImage.url],
    },
  };
}

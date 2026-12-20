import type { MetadataRoute } from "next";
import { scents } from "./(site)/data/scents";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/collection", "/notes", "/consult"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.7 })),
    ...scents.map((scent) => ({ url: `${siteUrl}/scent/${scent.slug}`, priority: 0.6 })),
  ];
}

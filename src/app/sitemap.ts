import type { MetadataRoute } from "next";

import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1, alternates: { languages: { en: siteUrl, ar: `${siteUrl}/ar` } } },
    { url: `${siteUrl}/ar`, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: siteUrl, ar: `${siteUrl}/ar` } } },
  ];
}

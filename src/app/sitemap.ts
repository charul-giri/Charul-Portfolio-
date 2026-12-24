import type { MetadataRoute } from "next";
import { siteContent, isRealUrl } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = isRealUrl(siteContent.siteUrl)
    ? siteContent.siteUrl
    : "http://localhost:3000";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

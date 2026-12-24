import type { MetadataRoute } from "next";
import { siteContent, isRealUrl } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = isRealUrl(siteContent.siteUrl)
    ? siteContent.siteUrl
    : "http://localhost:3000";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

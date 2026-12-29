import type { MetadataRoute } from "next";
import { INSIGHTS, SITE_URL, insightUrl } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ashishlalwani.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/insights`,
      lastModified: new Date(Math.max(...INSIGHTS.map(({ dateModified }) => Date.parse(dateModified)))),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...INSIGHTS.map(({ slug, dateModified }) => ({
      url: insightUrl(slug),
      lastModified: new Date(dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

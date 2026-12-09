import type { MetadataRoute } from "next";
import { INSIGHTS, insightUrl } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ashishlalwani.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...INSIGHTS.map(({ slug, dateModified }) => ({
      url: insightUrl(slug),
      lastModified: new Date(dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

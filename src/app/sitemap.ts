import type { MetadataRoute } from "next";
import { DEALS } from "@/data/deals";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dealstra.io";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/trust`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/partners`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/membership`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const dealRoutes: MetadataRoute.Sitemap = DEALS.map((deal) => ({
    url: `${baseUrl}/deals/${deal.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: deal.spotlight || deal.editorsChoice ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...dealRoutes];
}

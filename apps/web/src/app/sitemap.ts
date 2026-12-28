import type { MetadataRoute } from "next";
import { REGISTRY_INDEX } from "@reelkit/templates/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://framefoundrypc.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${baseUrl}/examples`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/license`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6
    }
  ];

  const templateRoutes: MetadataRoute.Sitemap = REGISTRY_INDEX.items.map(
    (item) => ({
      url: `${baseUrl}/templates/${item.name}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: item.tier === "free" ? 0.8 : 0.75
    })
  );

  return [...staticRoutes, ...templateRoutes];
}

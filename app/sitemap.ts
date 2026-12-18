import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { allItems, getAllCategories } from "@/lib/items";
import { TOILETRIES_REVIEWED, TOILETRIES_SLUG } from "@/lib/toiletries-hub";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/editorial-policy`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/affiliate-disclosure`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = getAllCategories().map((cat) => ({
    url: `${SITE_URL}/category/${cat.slug}`,
    // Only real edit dates belong here. A build timestamp on every URL tells Google nothing.
    ...(cat.slug === TOILETRIES_SLUG ? { lastModified: TOILETRIES_REVIEWED } : {}),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const itemRoutes: MetadataRoute.Sitemap = allItems.map((item) => ({
    url: `${SITE_URL}/can-i-bring/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...itemRoutes];
}

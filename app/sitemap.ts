import type { MetadataRoute } from "next";
import { menuCategories } from "@/app/data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sk-foods.co.in";

  const categoryUrls: MetadataRoute.Sitemap =
    menuCategories.map((category) => ({
      url: `${baseUrl}/menu/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...categoryUrls,
  ];
}
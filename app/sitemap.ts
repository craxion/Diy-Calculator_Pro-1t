import type { MetadataRoute } from "next"
import { calculatorCategories, createUrlSlug, getAllImplementedCalculators } from "@/lib/utils/url-slug"

const BASE_URL = "https://diycalculatorpro.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/calculators`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]

  // Category hub pages
  const categoryRoutes: MetadataRoute.Sitemap = Object.keys(calculatorCategories).map((category) => ({
    url: `${BASE_URL}/calculators/${createUrlSlug(category)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  // Individual implemented calculator pages
  const calculatorRoutes: MetadataRoute.Sitemap = getAllImplementedCalculators().map(({ category, calculator }) => ({
    url: `${BASE_URL}/calculators/${createUrlSlug(category)}/${createUrlSlug(calculator.name)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...categoryRoutes, ...calculatorRoutes]
}

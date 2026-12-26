import type { MetadataRoute } from "next";
import { PROJECT_CASES } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/projects/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...PROJECT_CASES.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/experience/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact/`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}

import type { MetadataRoute } from "next";
import { featuredProjects, profile } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, priority: 1.0 },
    { url: `${base}/projects/`, lastModified: now, priority: 0.9 },
    { url: `${base}/experience/`, lastModified: now, priority: 0.8 },
    { url: `${base}/writing/`, lastModified: now, priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = featuredProjects.map((project) => ({
    url: `${base}/projects/${project.slug}/`,
    lastModified: now,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}

import type { MetadataRoute } from "next";
import { projects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const now = new Date();
  return [
    { url: base, lastModified: now, priority: 1 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: now, priority: 0.8 })),
  ];
}

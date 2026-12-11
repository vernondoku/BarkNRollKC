import type { MetadataRoute } from "next";
import { site } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    { url: `${site.url}/services/`, lastModified: now, priority: 0.9 },
    { url: `${site.url}/faq/`, lastModified: now, priority: 0.6 },
  ];
}

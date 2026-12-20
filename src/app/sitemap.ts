import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/origin";
import { projects } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return [
    { url: siteOrigin + "/" },
    ...projects.map((p) => ({ url: siteOrigin + "/work/" + p.slug + "/" })),
  ];
}

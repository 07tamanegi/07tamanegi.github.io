import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { basePath } from "@/lib/path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}${basePath}/`, lastModified: new Date() }];
}

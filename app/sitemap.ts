import type { MetadataRoute } from "next";
import { PUBLIC_PATHS } from "@/features/marketing/services/site-links.service";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}

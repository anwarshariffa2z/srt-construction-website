import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/content/company";
import { projects } from "@/content/projects";

export const dynamic = "force-static";
const PATHS = ["", "/about", "/services", "/portfolio", ...projects.map((p) => `/portfolio/${p.slug}`), "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((l) => PATHS.map((p) => ({ url: `${SITE_URL}/${l}${p}` })));
}

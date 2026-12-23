import type { MetadataRoute } from "next";
import { articles } from "@/data/insights";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}/`), ...articles.map((a) => `/insights/${a.slug}/`)].map((p) => ({ url: site.url + p }));
}

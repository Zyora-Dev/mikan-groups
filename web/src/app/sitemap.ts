import type { MetadataRoute } from "next";
import { categories, projectHref, projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";

/** Every public page. The portal and team area are left out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, priority: number) => ({ url: `${SITE_URL}${path}`, priority });
  return [
    at("", 1), at("/services", 0.9), at("/projects", 0.9), at("/sectors", 0.8), at("/about", 0.8),
    at("/contact", 0.8), at("/certificates", 0.6), at("/careers", 0.6),
    ...categories.map((c) => at(`/projects/${c.slug}`, 0.7)),
    ...projects.filter((p) => !p.page).map((p) => at(projectHref(p), 0.5)),
  ];
}

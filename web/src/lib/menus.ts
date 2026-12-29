import { categories, coverOf, type ProjectImage } from "@/lib/projects";
import { opening, services } from "@/lib/services";

/** Just what the header's picture menus need. Built on the server and handed
 *  to the header, so the browser never downloads the full project list. */
export type MenuItem = {
  href: string; title: string;
  /** One line shown under the large picture. */
  note: string;
  photo?: { src: string; focus: string };
  model?: ProjectImage;
};
export type Menus = Record<string, { all: string; items: MenuItem[] }>;

export const menus: Menus = {
  "/services": {
    all: "All services",
    items: services.map((s) => ({
      href: `/services#${s.id}`, title: s.short ?? s.title, note: opening(s), photo: { src: s.wide, focus: "object-center" },
    })),
  },
  "/projects": {
    all: "All projects",
    items: categories.map((c) => ({
      href: `/projects/${c.slug}`, title: c.title, note: c.question, model: coverOf(c),
    })),
  },
};

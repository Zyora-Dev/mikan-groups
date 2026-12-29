import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Private pages carry their own noindex tag, so they are not named here:
 *  this file is public and would only advertise them. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}

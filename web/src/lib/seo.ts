import type { Metadata } from "next";
import { site } from "@/lib/site";

/** The public address. Every canonical link, share image and sitemap entry
 *  uses it, whichever host is serving the page. */
export const SITE_URL = "https://mikan-groups.com";

/** Whole sentences that fit a search result, or the first one cut at a word. */
export function brief(text: string, max = 158) {
  let out = "";
  for (const s of text.match(/[^.?!]+[.?!]+(?=\s|$)/g) ?? [text]) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  // Too little to be useful: use as much of the text as fits instead.
  if (out.trim().length >= 70 || text.length <= max) return out.trim();
  return `${text.slice(0, max - 1).replace(/[\s,]+\S*$/, "")}…`;
}

/** Title, description, canonical link and share card for one page.
 *  `image` is a file name in public/og, without its extension. */
export function seo({ title, description, path, image, absolute = false }: {
  title: string; description: string; path: string; image: string; absolute?: boolean;
}): Metadata {
  const full = absolute ? title : `${title} | Mikan Engineering`;
  const card = { url: `/og/${image}.jpg`, width: 1200, height: 630, alt: full };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full, description, url: path, siteName: site.name,
      type: "website", locale: "en_GB", images: [card],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [card.url] },
  };
}

/** Structured data for search engines. */
export const jsonLd = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

const mail = (contactType: string, email: string) => ({ "@type": "ContactPoint", contactType, email });

export const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: site.name,
      alternateName: ["Mikan Groups", "Mikan Engineering"],
      url: SITE_URL,
      logo: `${SITE_URL}/mikan-logo.png`,
      slogan: site.tagline,
      email: site.email,
      areaServed: ["Ireland", "Singapore", "United Arab Emirates", "India"],
      knowsAbout: [
        "Structural engineering", "Structural steel detailing", "BIM coordination", "Piping design",
        "Pipe stress analysis", "Process skid design", "Finite element analysis",
        "Computational fluid dynamics", "HVAC design", "Fire protection design", "Temporary works design",
      ],
      contactPoint: [
        mail("sales", site.salesEmail),
        ...site.phones.filter((p) => p.number).map((p) => ({
          "@type": "ContactPoint", contactType: "customer service",
          telephone: p.number.replace(/\s/g, ""), areaServed: p.country,
        })),
      ],
      address: [
        { "@type": "PostalAddress", streetAddress: "32 Boughlone Way, Bellingham", addressLocality: "Portlaoise", addressRegion: "Co. Laois", postalCode: "R32 H7DT", addressCountry: "IE" },
        { "@type": "PostalAddress", streetAddress: "2 Kallang Avenue, #08-16, CT Hub", addressLocality: "Singapore", postalCode: "339407", addressCountry: "SG" },
        { "@type": "PostalAddress", streetAddress: "Door No. 2/165/B, Mikan Complex, Thenkaiprai Road, Chithanthopu", addressRegion: "Tamil Nadu", postalCode: "629810", addressCountry: "IN" },
      ],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.name, publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...trail].map((t, i) => ({
    "@type": "ListItem", position: i + 1, name: t.name, item: `${SITE_URL}${t.path}`,
  })),
});

import type { Metadata } from "next";
import { LegalText } from "@/components/legal-text";
import { PageHero } from "@/components/page-hero";
import type { LegalPage } from "@/lib/api";
import { seo } from "@/lib/seo";
import { legalPages, site } from "@/lib/site";

type Slug = (typeof legalPages)[number]["slug"];

/** The website and API share one machine, so this stays inside it. */
const API = process.env.API_INTERNAL_BASE ?? "http://127.0.0.1:8000/api/v1";
const titleOf = (slug: Slug) => legalPages.find((p) => p.slug === slug)!.title;

/** Read on every visit, so what the admin publishes shows at once. */
async function load(slug: Slug): Promise<LegalPage | null> {
  try {
    const res = await fetch(`${API}/public/pages/${slug}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function legalMetadata(slug: Slug): Promise<Metadata> {
  const page = await load(slug);
  return {
    ...seo({
      title: titleOf(slug), path: `/${slug}`, image: "contact",
      description: `${titleOf(slug)} for the Mikan Engineering & Construction website and services.`,
    }),
    // Nothing for search engines to show until the text is there.
    ...(page?.content ? {} : { robots: { index: false, follow: true } }),
  };
}

export async function LegalPageView({ slug }: { slug: Slug }) {
  const page = await load(slug);
  return (
    <>
      <PageHero breadcrumb={titleOf(slug)} eyebrow="Mikan Engineering" title={titleOf(slug)} image="/media/team-review.jpg" />
      <section className="container py-16 text-foreground md:py-24">
        <div className="max-w-3xl">
          {page?.content ? (
            <>
              {page.updated_at && (
                <p className="mb-10 border-b border-border pb-5 text-[15px] font-semibold">
                  Last updated {new Date(page.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}
                </p>
              )}
              <LegalText content={page.content} />
            </>
          ) : (
            <p className="text-base font-medium leading-[1.75]">
              This page will be published soon. For any question, email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand-green underline underline-offset-4">{site.email}</a>.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

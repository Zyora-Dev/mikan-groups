import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectBreadcrumb } from "@/components/project-breadcrumb";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectPicture } from "@/components/project-image";
import { ProjectVideo } from "@/components/project-video";
import { ProjectsNav } from "@/components/projects-nav";
import { Reveal } from "@/components/reveal";
import { categories, categoryMenu, projectHref, projects } from "@/lib/projects";
import { breadcrumbs, brief, jsonLd, seo, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ category: string; slug: string }> };

export const dynamicParams = false;
/** A project shown in two categories has one page, in its main category. */
const pages = projects.filter((p) => !p.page);
const find = (a: { category: string; slug: string }) =>
  pages.findIndex((p) => p.category === a.category && p.slug === a.slug);

export const generateStaticParams = () =>
  pages.map((p) => ({ category: p.category, slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = pages[find(await params)];
  if (!p) return {};
  const c = categories.find((x) => x.slug === p.category)!;
  const long = `${p.title}: ${c.title}`;
  return seo({
    title: long.length <= 48 ? long : p.title,
    description: brief(p.description), path: projectHref(p), image: `${p.category}--${p.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const at = find(await params);
  if (at < 0) notFound();

  const p = pages[at];
  const category = categories.find((c) => c.slug === p.category)!;
  const prev = pages[at - 1];
  const next = pages[at + 1];
  const related = p.seeAlso && projects.find((x) => x.category === p.seeAlso!.category && x.slug === p.seeAlso!.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([
        { name: "Projects", path: "/projects" },
        { name: category.title, path: `/projects/${category.slug}` },
        { name: p.title, path: projectHref(p) },
      ]))} />
      {p.video && p.duration && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${p.title}: installation video`,
          description: p.description,
          thumbnailUrl: `${SITE_URL}${p.poster ?? p.images[0].src}`,
          contentUrl: `${SITE_URL}${p.video}`,
          uploadDate: "2026-12-29T00:00:00Z",
          duration: `PT${Number(p.duration.split(":")[0]) * 60 + Number(p.duration.split(":")[1])}S`,
        })} />
      )}
      {/* ================= Title ================= */}
      <section className="relative overflow-hidden bg-foreground text-white">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" aria-hidden="true" />
        <div className="container relative py-14 md:py-20">
          <ProjectBreadcrumb current={p.title}
            trail={[{ label: "Projects", href: "/projects" }, { label: category.title, href: `/projects/${category.slug}` }]} />
          <h1 className="mt-8 max-w-4xl text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-6xl">{p.title}</h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg font-semibold">
            <span className="h-1 w-14 bg-brand-green" />
            {p.industry}
            {p.location && <><span className="text-white/50" aria-hidden="true">/</span>{p.location}</>}
          </p>
        </div>
      </section>

      <ProjectsNav items={categoryMenu} current={category.slug} />

      {/* ================= Project ================= */}
      <section className="container grid gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-14">
        <div id="drawings" className="min-w-0 scroll-mt-[173px] lg:scroll-mt-[226px]">
          {p.video ? (
            <ProjectVideo src={p.video} poster={p.poster ?? p.images[0].src} title={p.title} duration={p.duration} caption={p.caption} />
          ) : (
            <ProjectGallery images={p.images} title={p.title} caption={p.caption} />
          )}
          {p.drawings && <p className="mt-4 text-[15px] font-medium text-foreground">{p.drawings.note}</p>}
        </div>

        <div>
          <p className="text-base font-medium leading-[1.75] text-foreground">{p.description}</p>

          {p.scope && (
            <>
              <h2 className="mt-9 border-b-2 border-foreground pb-4 font-display text-2xl font-700 uppercase leading-none text-foreground">{p.scope.title}</h2>
              <ul>
                {p.scope.items.map((s) => (
                  <li key={s} className="flex gap-3.5 border-b border-border py-3.5 text-[15px] font-medium leading-[1.55] text-foreground">
                    <Check className="mt-[3px] size-4 shrink-0 text-brand-green" strokeWidth={3} />
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}
          {p.notes?.map((n) => (
            <div key={n.title} className="mt-8 border-t-2 border-foreground pt-5">
              <h2 className="font-display text-2xl font-700 uppercase leading-none text-foreground">{n.title}</h2>
              <p className="mt-3.5 text-[15px] font-medium leading-[1.7] text-foreground">{n.text}</p>
            </div>
          ))}

          {p.drawings && (
            <a href="#drawings" className="mt-8 flex items-start gap-2.5 text-[15px] font-bold leading-snug text-brand-green underline-offset-4 hover:underline">
              <ArrowUp className="mt-0.5 size-4 shrink-0" />
              {p.drawings.link}
            </a>
          )}

          <Button asChild className="group mt-9 h-12 rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
            <Link href={`/contact?${new URLSearchParams({ service: category.title, project: p.title })}#enquiry`}>
              {p.supply ? "Request a quotation" : "Discuss a similar project"}
              <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* ================= See also, previous, next ================= */}
      <section className="border-t border-border bg-secondary/50">
        <div className="container py-14 md:py-20">
          {related && (
            <Reveal>
              <Link href={projectHref(related)}
                className="group grid border border-border bg-background transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(21,30,40,0.45)] md:grid-cols-[5fr_7fr]">
                <span className="relative block aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[17rem]">
                  <ProjectPicture image={related.images[0]} alt="" zoom sizes="(max-width:768px) 100vw, 40vw" />
                </span>
                <span className="flex flex-col justify-center p-7 md:p-11">
                  <span className="text-[15px] font-bold text-brand-green">See also</span>
                  <span className="mt-3 flex items-center justify-between gap-6">
                    <span className="text-balance font-display text-2xl font-700 uppercase leading-[1.1] text-foreground transition-colors group-hover:text-brand-green md:text-3xl">
                      {p.seeAlso?.label}
                    </span>
                    <ArrowRight className="size-6 shrink-0 text-brand-green transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          )}

          <nav aria-label="More projects" className={`grid border-y border-border sm:grid-cols-2 ${related ? "mt-10" : ""}`}>
            {prev ? (
              <Link href={projectHref(prev)} className="group flex items-center gap-4 border-b border-border py-6 pr-6 text-foreground sm:border-b-0 sm:border-r">
                <ArrowLeft className="size-5 shrink-0 text-brand-green transition-transform duration-300 group-hover:-translate-x-1" />
                <span>
                  <span className="block text-[15px] font-medium">Previous project</span>
                  <span className="mt-1 block font-display text-xl font-700 uppercase leading-tight transition-colors group-hover:text-brand-green">{prev.title}</span>
                </span>
              </Link>
            ) : <span className="hidden sm:block" />}
            {next && (
              <Link href={projectHref(next)} className="group flex items-center justify-end gap-4 py-6 pl-6 text-right text-foreground">
                <span>
                  <span className="block text-[15px] font-medium">Next project</span>
                  <span className="mt-1 block font-display text-xl font-700 uppercase leading-tight transition-colors group-hover:text-brand-green">{next.title}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </nav>
        </div>
      </section>
    </>
  );
}

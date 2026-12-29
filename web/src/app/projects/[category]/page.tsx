import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoopVideo } from "@/components/loop-video";
import { ProjectBreadcrumb } from "@/components/project-breadcrumb";
import { ProjectCard } from "@/components/project-card";
import { ProjectPicture } from "@/components/project-image";
import { ProjectsNav } from "@/components/projects-nav";
import { Reveal } from "@/components/reveal";
import { categories, categoryMenu, coverOf, projectsIn } from "@/lib/projects";
import { breadcrumbs, brief, jsonLd, seo } from "@/lib/seo";
import { talkLabel } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  return c ? seo({ title: `${c.title} Projects`, description: brief(c.canDo), path: `/projects/${c.slug}`, image: c.slug }) : {};
}

const H2 = "text-balance font-display text-3xl font-700 uppercase leading-[1.05] md:text-4xl";

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const at = categories.findIndex((x) => x.slug === category);
  if (at < 0) notFound();

  const c = categories[at];
  const prev = categories[(at + categories.length - 1) % categories.length];
  const next = categories[(at + 1) % categories.length];
  const list = projectsIn(c.slug);
  const supply = list.every((p) => p.supply);
  // Lead with a large card only when the rest then fill their rows.
  const lead = list.length === 1 || list.length === 5;
  const rest = lead ? list.slice(1) : list;
  const thirds = rest.length % 3 === 0;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([
        { name: "Projects", path: "/projects" }, { name: c.title, path: `/projects/${c.slug}` },
      ]))} />
      {/* ================= Banner ================= */}
      <section className="bg-foreground text-white">
        <div className="grid lg:min-h-[27rem] lg:grid-cols-2">
          <div className="relative flex flex-col justify-center overflow-hidden px-5 py-14 md:py-20 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14">
            <div className="absolute inset-0 bg-grid opacity-[0.06]" aria-hidden="true" />
            <div className="relative">
              <ProjectBreadcrumb trail={[{ label: "Projects", href: "/projects" }]} current={c.title} />
              <h1 className="mt-8 text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-6xl">{c.title}</h1>
              <span className="mt-6 block h-1 w-14 bg-brand-green" />
            </div>
          </div>
          <div className="relative min-h-[17rem] sm:min-h-[24rem]">
            {c.video ? (
              <LoopVideo src={c.video} poster={coverOf(c).src} label={`${c.title}: highlights from three installation videos`} />
            ) : (
              <ProjectPicture image={coverOf(c)} alt="" small={false} priority sizes="(max-width:1024px) 100vw, 50vw" />
            )}
          </div>
        </div>
      </section>

      <ProjectsNav items={categoryMenu} current={c.slug} />

      {/* ================= What we do ================= */}
      <section className="container grid gap-px py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
        {[
          ["What we can do for you", c.canDo],
          ["What we’ve delivered", c.delivered],
        ].map(([title, text], i) => (
          <Reveal key={title} delay={i * 90} className={i ? "mt-10 lg:mt-0" : ""}>
            <div className="border-t-2 border-foreground pt-6">
              <h2 className="font-display text-2xl font-700 uppercase leading-tight text-foreground">{title}</h2>
              <p className="mt-4 text-base font-medium leading-[1.75] text-foreground">{text}</p>
            </div>
          </Reveal>
        ))}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 lg:col-span-2 lg:-mt-4">
          <Button asChild className="h-12 rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
            <a href="#projects">
              {supply ? "View supply range" : list.length === 1 ? "View project" : c.video ? "Watch the project videos" : "Explore projects"}
              <ArrowDown className="ml-3 size-4" />
            </a>
          </Button>
          <Link href="/projects#engineering-procurement" className="group inline-flex items-center gap-2 text-[15px] font-bold text-foreground transition-colors hover:text-brand-green">
            Engineering &amp; procurement support
            <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* ================= Projects ================= */}
      <section id="projects" className="scroll-mt-[153px] border-t border-border bg-secondary/50 lg:scroll-mt-[202px]">
        <div className="container py-16 md:py-24">
          <h2 className={`${H2} text-foreground`}>{supply ? "Supply range" : list.length === 1 ? "Project" : "Projects"}</h2>
          <ul className={`mt-10 grid gap-6 md:grid-cols-2 ${thirds ? "lg:grid-cols-3" : ""}`}>
            {lead && (
              <li className="md:col-span-full"><Reveal className="h-full"><ProjectCard p={list[0]} wide /></Reveal></li>
            )}
            {rest.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % (thirds ? 3 : 2)) * 80} className="h-full"><ProjectCard p={p} /></Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= Enquiry ================= */}
      <section className="container py-16 md:py-20">
        <Reveal>
          <div className="grid items-center gap-8 border-l-4 border-brand-green bg-secondary p-7 md:p-11 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-3xl">
              <h2 className="text-balance font-display text-2xl font-700 uppercase leading-[1.1] text-foreground md:text-3xl">{c.question}</h2>
              <p className="mt-4 text-base font-medium leading-[1.7] text-foreground">{c.ask}</p>
            </div>
            <Button asChild className="group h-12 w-fit rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
              <Link href={`/contact?${new URLSearchParams({ service: c.title })}#enquiry`}>
                {talkLabel}
                <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <nav aria-label="More categories" className="mt-12 grid border-y border-border sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group flex items-center gap-4 border-b border-border py-6 pr-6 text-foreground sm:border-b-0 sm:border-r">
            <ArrowLeft className="size-5 shrink-0 text-brand-green transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="font-display text-xl font-700 uppercase leading-tight transition-colors group-hover:text-brand-green">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group flex items-center justify-end gap-4 py-6 pl-6 text-right text-foreground">
            <span className="font-display text-xl font-700 uppercase leading-tight transition-colors group-hover:text-brand-green">{next.title}</span>
            <ArrowRight className="size-5 shrink-0 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </nav>
      </section>
    </>
  );
}

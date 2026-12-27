import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { ProjectPicture } from "@/components/project-image";
import { ProjectsNav } from "@/components/projects-nav";
import { Reveal } from "@/components/reveal";
import { categories, categoryMenu, coverOf, engineeringProcurement as ep, projectsIn } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected Mikan engineering projects: plant modelling and BIM, skids, structural steel, FEA and CFD, piping, vessels, silos, solar and supply.",
};

const H2 = "text-balance font-display text-3xl font-700 uppercase leading-[1.05] md:text-4xl";

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Projects"
        eyebrow="Selected projects"
        title={<>From concept to<br />commissioning</>}
        intro={
          <>
            <p>
              Explore how Mikan combines multidisciplinary engineering, advanced
              analysis and BIM expertise to deliver practical, cost-effective
              solutions across diverse industries worldwide.
            </p>
            <p className="text-base">
              Each project reflects our commitment to technical excellence,
              precision and reliable delivery.
            </p>
          </>
        }
        image="/media/site-work.jpg"
      />

      <ProjectsNav items={categoryMenu} expanded />

      {/* ================= Introduction ================= */}
      <section className="border-b border-border">
        <div className="container grid gap-10 py-16 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <h2 className={`${H2} text-foreground`}>
              Our team has worked on <span className="text-brand-green">200+</span> engineering projects.
            </h2>
            <span className="mt-6 block h-1 w-14 bg-brand-green" />
          </Reveal>
          <Reveal delay={90}>
            <p className="text-lg font-medium leading-[1.7] text-foreground">
              Mikan provides engineering and procurement (EP) for plant owners,
              EPC contractors and fabricators. We support new facilities and
              upgrades from concept to handover.
            </p>
            <p className="mt-6 border-l-[3px] border-brand-green bg-secondary px-6 py-5 text-[15px] font-medium leading-[1.7] text-foreground">
              To respect client confidentiality, selected projects are presented
              by sector, scope and outcome. Further project references are
              available upon request, subject to client approval.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= Categories ================= */}
      <section className="container py-16 md:py-24" aria-label="Project categories">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const cover = coverOf(c), n = projectsIn(c.slug).length;
            return (
              <li key={c.slug}>
                <Reveal delay={(i % 4) * 70} className="h-full">
                  <Link href={`/projects/${c.slug}`}
                    className="group relative flex h-full flex-col border border-border bg-background transition-[border-color,box-shadow] duration-500 hover:border-foreground/25 hover:shadow-[0_24px_50px_-28px_rgba(21,30,40,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green">
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <ProjectPicture image={cover.images[0]} alt="" zoom
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" />
                    </span>
                    <span className="flex flex-1 items-start justify-between gap-4 p-5">
                      <span>
                        <span className="block text-balance font-display text-xl font-700 uppercase leading-[1.1] text-foreground transition-colors duration-300 group-hover:text-brand-green">
                          {c.title}
                        </span>
                        <span className="mt-2 block text-[15px] font-medium text-foreground">
                          {n} {n === 1 ? "project" : "projects"}
                        </span>
                      </span>
                      <ArrowRight className="mt-0.5 size-5 shrink-0 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ================= Engineering & Procurement ================= */}
      <section id="engineering-procurement" className="scroll-mt-[153px] border-t border-border bg-secondary lg:scroll-mt-[202px]">
        <div className="container grid gap-12 py-16 md:py-24 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <h2 className={`${H2} text-foreground`}>Engineering &amp; Procurement (EP)</h2>
            <span className="mt-6 block h-1 w-14 bg-brand-green" />
            <p className="mt-6 text-base font-medium leading-[1.7] text-foreground">{ep.intro}</p>
            <figure className="mt-9">
              <div className="relative aspect-[3/2] overflow-hidden bg-neutral-900">
                <Image src="/projects/87-pipe-welding-and-preparation-01.webp" alt="" fill
                  sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-[15px] font-medium text-foreground">{ep.caption}</figcaption>
            </figure>
          </Reveal>

          <div>
            <ol className="border-t-2 border-foreground">
              {ep.steps.map((s, i) => (
                <li key={s.title} className="border-b border-foreground/15">
                  <Reveal delay={i * 60}>
                    <div className="grid gap-x-8 gap-y-3 py-7 sm:grid-cols-[4rem_1fr]">
                      <span className="font-display text-4xl font-700 leading-none text-brand-green">{i + 1}</span>
                      <div>
                        <h3 className="text-lg font-bold leading-snug text-foreground">{s.title}</h3>
                        <p className="mt-2.5 text-[15px] font-medium leading-[1.7] text-foreground">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button asChild className="group h-12 rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
                <Link href="/contact">
                  Discuss your project
                  <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Link href="/projects/fabrication-and-supply" className="group inline-flex items-center gap-2 text-[15px] font-bold text-foreground transition-colors hover:text-brand-green">
                Explore fabrication and supply
                <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

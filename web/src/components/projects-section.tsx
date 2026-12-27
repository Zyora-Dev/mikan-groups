import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { categories, projects } from "@/lib/projects";

const FEATURED = [
  "offshore-water-treatment-skid", "horizontal-pressure-vessel", "south-solar-array-supports",
  "arched-storage-shed", "storage-tank-jacking", "four-tank-storage-facility",
];

/** Home page: six projects from across the portfolio. */
export function ProjectsSection() {
  const shown = FEATURED.map((s) => projects.find((p) => p.slug === s)!);

  return (
    <section id="projects" className="scroll-mt-44 border-y border-border bg-secondary/40 py-20 md:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Selected projects</span>
            </div>
            <h2 className="mt-5 text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-5xl">
              From concept to<br />commissioning
            </h2>
          </div>
          <p className="border-l-2 border-brand-green pl-6 text-base font-medium leading-[1.7] text-foreground lg:self-center">
            Explore how Mikan combines multidisciplinary engineering, advanced
            analysis and BIM expertise to deliver practical, cost-effective
            solutions across diverse industries worldwide.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <ProjectCard p={p} tag={categories.find((c) => c.slug === p.category)!.title} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Button asChild className="group mt-10 h-12 rounded-none bg-foreground px-7 text-[15px] font-semibold text-background hover:bg-brand-green hover:text-white">
          <Link href="/projects">
            View all projects
            <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

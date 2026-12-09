import type { Metadata } from "next";
import Image from "next/image";
import { Globe2, GraduationCap, TrendingUp, Users } from "lucide-react";
import { CareersClient } from "@/components/careers-client";
import { CountUp } from "@/components/count-up";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { benefits, jobs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Engineering careers at Mikan — structural steel detailing, Revit MEP, E&I design and project support roles in Thuckalay, Tamil Nadu.",
};

const ICONS = { GraduationCap, Globe2, Users, TrendingUp } as const;

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Careers"
        eyebrow="Join us"
        title={<>Build your career<br />in engineering</>}
        intro="We're always looking for talented people who combine the power of imagination with engineering expertise to turn ideas into practical solutions."
        image="/media/about-main.jpg"
      />

      {/* ---------- How to apply ---------- */}
      <section className="border-b border-border bg-secondary/30">
        <div className="container grid items-center gap-10 py-14 md:py-16 lg:grid-cols-[auto_1fr] lg:gap-16">
          <div className="flex items-center gap-6">
            <div>
              <span className="block h-0.5 w-10 bg-brand-green" />
              <CountUp to={jobs.length}
                className="mt-5 block font-display text-6xl font-700 tabular-nums text-brand-green" />
              <p className="mt-2 text-base font-bold text-foreground">Open roles</p>
            </div>
          </div>

          <div className="max-w-2xl space-y-4">
            <p className="text-lg font-medium leading-relaxed text-foreground">
              Explore our current vacancies below, or send your CV to{" "}
              <a href={`mailto:${site.hrEmail}`}
                className="font-bold text-brand-green underline-offset-4 hover:underline">
                {site.hrEmail}
              </a>.
            </p>
            <p className="text-base font-medium leading-relaxed text-foreground/75">
              Can&apos;t find a suitable role? We welcome applications from
              skilled and motivated candidates, even when a matching position
              isn&apos;t currently advertised.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Why work here ---------- */}
      <section className="container py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-green" />
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                  Why Mikan
                </span>
              </div>
              <h2 className="mt-5 text-balance font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-5xl">
                Learn the work,<br />not just the software
              </h2>
              <p className="mt-6 text-lg leading-[1.7] text-foreground/85">
                Every drawing you produce is checked by a senior engineer before
                it goes to a client — and they explain what they changed. That
                feedback loop is how our detailers become checkers, and checkers
                become leads.
              </p>

              <div className="relative mt-10 aspect-[16/10] overflow-hidden">
                <Image src="/media/team-review.jpg" alt="Mikan engineers at work"
                  fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-px self-start bg-border sm:grid-cols-2">
            {benefits.map((b, i) => {
              const Icon = ICONS[b.icon as keyof typeof ICONS] ?? GraduationCap;
              return (
                <Reveal key={b.title} delay={i * 110} className="h-full">
                  <div className="group relative h-full overflow-hidden bg-background p-8 transition-colors duration-300 hover:bg-secondary/60">
                    <Icon className="size-7 text-brand-green transition-transform duration-500 group-hover:scale-110" />
                    <h3 className="mt-6 font-display text-xl font-700 uppercase leading-tight text-foreground">
                      {b.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-foreground/80">{b.body}</p>
                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-green transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Roles + application form ---------- */}
      <CareersClient />
    </>
  );
}

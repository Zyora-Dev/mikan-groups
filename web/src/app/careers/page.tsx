import type { Metadata } from "next";
import Image from "next/image";
import { CareersClient } from "@/components/careers-client";
import { CountUp } from "@/components/count-up";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { jobs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Engineering careers at Mikan — structural steel detailing, Revit MEP, E&I design and project support roles in Thuckalay, Tamil Nadu.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Careers"
        eyebrow="Join us"
        title={<>Build your career with<br className="hidden md:block" /> Mikan Engineering</>}
        wide
        intro={
          <>
            <p>
              At Mikan Engineering, we&rsquo;re always looking for talented
              individuals who combine engineering expertise, creativity and
              imagination to develop practical and innovative solutions.
            </p>
            <p>
              Our recruitment process focuses on technical competence, practical
              knowledge and problem-solving abilities. Through
              engineering-focused interviews and technical assessments, we
              evaluate candidates based on their skills, capabilities and
              suitability for the role.
            </p>
            <p>
              We value individuals who are passionate about engineering,
              committed to quality and eager to learn, grow and take on new
              challenges.
            </p>
            <p>
              Explore our current vacancies below or send your CV to{" "}
              <a href={`mailto:${site.hrEmail}`}
                className="whitespace-nowrap font-bold text-brand-green underline underline-offset-4">
                {site.hrEmail}
              </a>.
            </p>
            <h2 className="pt-3 text-xl font-bold">
              Can&rsquo;t find a suitable position?
            </h2>
            <p>
              We welcome applications from talented and motivated professionals,
              even when a matching position is not currently advertised. Join us
              and grow your career with Mikan Engineering.
            </p>
          </>
        }
        image="/media/about-main.jpg"
      />

      {/* ---------- Open roles ---------- */}
      <section className="border-b border-border bg-secondary/30">
        <div className="container py-10 md:py-12">
          <span className="block h-0.5 w-10 bg-brand-green" />
          <CountUp to={jobs.length}
            className="mt-5 block font-display text-6xl font-700 tabular-nums text-brand-green" />
          <p className="mt-2 text-base font-bold text-foreground">Open roles</p>
        </div>
      </section>

      {/* ---------- Why work here ---------- */}
      <section className="container py-20 md:py-28">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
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
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src="/media/team-review.jpg" alt="Mikan engineers at work"
                fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- Roles + application form ---------- */}
      <CareersClient />
    </>
  );
}

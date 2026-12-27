"use client";

import Image from "next/image";
import { useState } from "react";
import { Mail } from "lucide-react";
import { ApplicationForm } from "@/components/application-form";
import { CountUp } from "@/components/count-up";
import { JobList } from "@/components/job-list";
import { jobs, site } from "@/lib/site";

export function CareersClient() {
  const [role, setRole] = useState<string | undefined>(undefined);
  const [key, setKey] = useState(0);

  function apply(title: string) {
    setRole(title);
    setKey((k) => k + 1); // remount so the Select picks up the new default
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section id="roles" className="scroll-mt-36 border-t border-border bg-secondary/50">
        <div className="container py-20 md:py-28">
          <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex items-end gap-6 md:gap-8">
              <CountUp to={jobs.length}
                className="block font-display text-7xl font-700 leading-[0.8] tabular-nums text-brand-green md:text-8xl" />
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                  Open roles
                </p>
                <h2 className="mt-2 text-balance font-display text-3xl font-700 uppercase leading-none text-foreground md:text-4xl">
                  Where we&apos;re hiring now
                </h2>
              </div>
            </div>
            <p className="max-w-lg text-base font-medium leading-[1.7] text-foreground lg:justify-self-end">
              Explore our current vacancies below or send your CV to{" "}
              <a href={`mailto:${site.hrEmail}`}
                className="whitespace-nowrap font-bold text-brand-green underline underline-offset-4">
                {site.hrEmail}
              </a>.
            </p>
          </div>

          <div className="mt-14">
            <JobList onApply={apply} />
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-36 bg-background lg:grid lg:grid-cols-[2fr_3fr]">
        {/* The open invitation, beside the form it leads to */}
        <div className="relative isolate overflow-hidden bg-neutral-950 text-white">
          <Image src="/media/steel-frame.jpg" alt="" aria-hidden="true" fill
            sizes="(max-width:1024px) 100vw, 40vw" className="-z-20 object-cover object-[60%_center]" />
          <div className="absolute inset-0 -z-10 bg-neutral-950/75" />
          <div className="px-5 py-16 md:px-12 lg:sticky lg:top-36 lg:px-14 lg:py-28 xl:pl-[max(2rem,calc((100vw-1360px)/2+2rem))]">
            <span className="block h-1 w-14 bg-brand-green" />
            <h2 className="mt-7 text-balance font-display text-3xl font-700 uppercase leading-[1.05] md:text-4xl">
              Can&rsquo;t find a suitable position?
            </h2>
            <p className="mt-6 max-w-md text-base font-medium leading-[1.75]">
              We welcome applications from talented and motivated professionals,
              even when a matching position is not currently advertised. Join us
              and grow your career with Mikan Engineering.
            </p>
            <a href={`mailto:${site.hrEmail}`}
              className="mt-9 inline-flex items-center gap-3 border-b-2 border-brand-green pb-1.5 text-base font-bold transition-colors hover:text-brand-green">
              <Mail className="size-5 text-brand-green" />
              {site.hrEmail}
            </a>
          </div>
        </div>

        <div className="px-5 py-16 md:px-12 md:py-20 lg:px-16 lg:py-28 xl:pr-[max(2rem,calc((100vw-1360px)/2+2rem))]">
          <h2 className="font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-4xl">
            Send us your CV
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium leading-[1.7] text-foreground">
            Applying for a specific role, or sending an open application — both
            reach the same engineering team.
          </p>
          <div className="mt-10">
            <ApplicationForm key={key} defaultRole={role} />
          </div>
        </div>
      </section>
    </>
  );
}

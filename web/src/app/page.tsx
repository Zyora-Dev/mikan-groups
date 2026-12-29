import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { Hero } from "@/components/hero";
import { ClientMarquee } from "@/components/client-marquee";
import { ProcessSteps } from "@/components/process-steps";
import { ProjectsSection } from "@/components/projects-section";
import { ServicesGrid } from "@/components/services-grid";
import { StatsBand } from "@/components/stats-band";
import { WorldMap } from "@/components/world-map";
import { certifications, industries } from "@/lib/site";
import { jsonLd, organization, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Structural, Piping & BIM Engineering Company | Mikan",
  description:
    "Structural engineering, piping design, BIM coordination and steel detailing for EPC contractors, plant owners and fabricators. Ireland, Singapore, UAE and India.",
  path: "/", image: "home", absolute: true,
});

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organization)} />
      <Hero />

      <AboutSection />

      <StatsBand />

      <ServicesGrid />

      <ProjectsSection />

      <ClientMarquee />

      <ProcessSteps />

      {/* ---------- Sectors, image tiles ---------- */}
      <section id="sectors" className="container scroll-mt-44 py-24 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Sectors</p>
            <h2 className="mt-5 text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-5xl">
              Industries we serve
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            We work to the standard your project is governed by, and to your own
            detailing conventions where you have them.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {industries.map((s) => (
            <li key={s.id}>
              <Link href={`/sectors#${s.id}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-neutral-950 sm:aspect-[4/3]">
                <Image src={s.image} alt="" fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className={`object-cover ${s.focus} transition-transform duration-700 group-hover:scale-105`} />
                <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                  <span className="text-balance font-display text-lg font-600 uppercase leading-tight text-white">{s.name}</span>
                  <ArrowUpRight className="hidden size-5 shrink-0 text-white transition-colors group-hover:text-brand-green sm:block" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <WorldMap />

      {/* ---------- Certifications ---------- */}
      <section id="contact" className="scroll-mt-44 border-y border-border bg-secondary/40">
        <div className="container py-16">
          <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
            <div className="max-w-sm text-center md:text-left">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Certified</p>
              <h2 className="mt-4 font-display text-3xl font-700 uppercase leading-tight">
                Audited to international standards
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {certifications.map((c) => (
                <div key={c.code} className="flex items-center gap-4 border border-border bg-background p-5">
                  <div className="relative size-16 shrink-0">
                    <Image src={c.image} alt="" fill sizes="64px" className="object-contain" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-600">{c.code}</p>
                    <p className="text-xs text-muted-foreground">{c.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

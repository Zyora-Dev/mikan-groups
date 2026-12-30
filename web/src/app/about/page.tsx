import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Compass, Eye, Factory, Layers, type LucideIcon,
} from "lucide-react";
import { AboutTeam } from "@/components/about-team";
import { CoreValues } from "@/components/core-values";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { about, site, talkLabel } from "@/lib/site";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "About Us: Engineering, BIM & Procurement",
  description:
    "Mikan is one in-house team for structural, piping, mechanical, electrical and HVAC engineering, BIM and procurement in Ireland, Singapore, the UAE and India.",
  path: "/about", image: "about",
});

export default function AboutPage() {
  return (
    <>
      {/* ================= Opening ================= */}
      <section className="bg-background py-16 md:py-24">
        <div className="container">
          <Reveal>
            <div className="grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-brand-green" />
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                    About Mikan
                  </span>
                </div>
                <h1 className="mt-6 font-display text-4xl font-700 uppercase leading-[1] text-foreground md:text-6xl">
                  Precision in design.<br />
                  <span className="text-brand-green">Excellence in delivery.</span>
                </h1>
                <h2 className="mt-7 text-balance text-xl font-bold leading-snug text-foreground md:text-2xl">
                  One Team for Engineering, BIM and Procurement
                </h2>
              </div>
              <div className="space-y-4 border-border text-base font-medium leading-[1.75] text-foreground lg:border-l lg:pl-16">
                <p>
                  Mikan provides a single point of contact for your complete
                  engineering and procurement needs, from concept design and
                  FEED to handover and beyond.
                </p>
                <p>
                  Our multidisciplinary in-house team delivers technical
                  consultancy, process design, mechanical, piping, civil,
                  structural, electrical, instrumentation and HVAC engineering,
                  alongside bespoke design solutions, 3D modelling, BIM
                  coordination, engineering calculations and fabrication
                  drawings.
                </p>
                <p>
                  By integrating these capabilities, we simplify project
                  coordination, identify potential issues early, minimise rework
                  and help keep your project on schedule and within budget.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-14 grid gap-4 md:grid-cols-4 lg:grid-cols-12 lg:gap-5">
              <div className="relative aspect-[4/3] overflow-hidden md:col-span-4 md:aspect-[2/1] lg:col-span-6 lg:aspect-auto lg:min-h-[32rem]">
                <Image src="/media/steel-frame.jpg" alt="Two engineers in hard hats reviewing a drawing on site"
                  fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4 md:col-span-2 md:grid-cols-1 lg:col-span-3 lg:gap-5">
                <Figure href="/services" n="7" label="Engineering disciplines" Icon={Layers}
                  className="bg-brand-green" iconClass="text-white" />
                <Figure href="/sectors" n="12" label="Industries served" Icon={Factory}
                  className="bg-foreground" iconClass="text-brand-green" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden md:col-span-2 md:aspect-auto md:min-h-[24rem] lg:col-span-3">
                <Image src="/media/s-process.jpg" alt="Process plant towers and pipework"
                  fill sizes="(max-width:768px) 100vw, 30vw" className="object-cover object-[70%_center]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= One team ================= */}
      <section className="border-y border-border bg-secondary py-16 md:py-24">
        <div className="container">
          <Reveal>
            <AboutTeam />
          </Reveal>
        </div>
      </section>

      {/* ================= Vision & mission ================= */}
      <section className="lg:grid lg:min-h-[40rem] lg:grid-cols-2">
        <div className="relative min-h-[20rem] overflow-hidden md:min-h-[28rem]">
          <Image src="/media/s-structural.jpg" alt="An engineer directing work beneath a large steel component"
            fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 md:px-12 lg:px-16 lg:py-24 xl:pr-[max(2rem,calc((100vw-1360px)/2+2rem))]">
          {[
            { Icon: Eye, label: "Our vision", body: about.vision },
            { Icon: Compass, label: "Our mission", body: about.mission },
          ].map(({ Icon, label, body }, i) => (
            <Reveal key={label} delay={i * 120}>
              <div className={i ? "mt-12 border-t border-border pt-12" : ""}>
                <div className="flex items-center gap-4">
                  <Icon className="size-8 text-brand-green" strokeWidth={1.75} />
                  <h2 className="font-display text-2xl font-700 uppercase leading-none text-foreground md:text-3xl">
                    {label}
                  </h2>
                </div>
                <p className="mt-6 text-base font-medium leading-[1.65] text-foreground">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Core values ================= */}
      <section className="border-t border-border bg-background py-20 md:py-28">
        <div className="container">
          <Reveal>
            <h2 className="font-display text-3xl font-700 uppercase leading-none text-foreground md:text-5xl">
              Our core values
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <CoreValues />
          </Reveal>
        </div>
      </section>

      {/* ================= Standards ================= */}
      <section className="border-t border-border bg-secondary py-16 md:py-20">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-3xl font-700 uppercase leading-none text-foreground md:text-4xl">
              Standards we work with
            </h2>
            <Link href="/contact"
              className="group inline-flex items-center gap-2 border-b-2 border-brand-green pb-1 text-base font-bold text-foreground transition-colors hover:text-brand-green">
              Ask about our standards
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <dl className="mt-12 grid gap-10 border-t-2 border-foreground pt-10 md:grid-cols-3">
            {about.standards.map((s) => (
              <div key={s.code}>
                <dt className="font-display text-4xl font-700 leading-none text-brand-green lg:text-5xl">{s.code}</dt>
                <dd className="mt-3 text-base font-bold text-foreground">{s.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= Global presence ================= */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <Image src="/media/bridge.jpg" alt="" aria-hidden="true" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-neutral-950/70" />
        <div className="container grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-700 uppercase leading-none md:text-5xl">
              Our global presence
            </h2>
            <p className="mt-7 max-w-2xl text-base font-medium leading-[1.65]">
              Our teams in Ireland, Singapore, the UAE and India support projects
              across Asia, Europe, the USA, the Middle East and Africa.
            </p>
            <p className="mt-8 border-l-4 border-brand-green pl-5 text-base font-bold">{site.tagline}</p>
          </Reveal>
          <div className="flex flex-col items-start gap-6 lg:items-end">
            <a href={`mailto:${site.salesEmail}`} className="text-lg font-bold transition-colors hover:text-brand-green">
              {site.salesEmail}
            </a>
            <Button asChild className="group h-14 rounded-none bg-brand-green px-8 text-base font-semibold text-white hover:bg-brand-green/90">
              <Link href="/contact">
                {talkLabel}
                <ArrowRight className="ml-3 size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Figure({
  href, n, label, Icon, className, iconClass,
}: { href: string; n: string; label: string; Icon: LucideIcon; className: string; iconClass: string }) {
  return (
    <Link href={href} className={`group flex min-h-[11rem] flex-col justify-between p-6 text-white md:p-8 ${className}`}>
      <span className="flex items-start justify-between">
        <span className="font-display text-6xl font-700 leading-[0.85] md:text-7xl">{n}</span>
        <Icon className={`size-8 ${iconClass}`} strokeWidth={1.75} />
      </span>
      <span className="mt-6 flex items-end justify-between gap-3 text-sm font-bold leading-tight md:text-base">
        {label}
        <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

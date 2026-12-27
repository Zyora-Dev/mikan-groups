import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Box, Calculator, Clock, Compass, Crosshair, Eye, Factory,
  FileText, Layers, Lightbulb, Scale, ShieldCheck, Spline, Users, Waves, Workflow,
  Construction, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { about, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mikan is one team for engineering, BIM and procurement: seven engineering disciplines, 12 industries, with teams in India, Singapore and Ireland.",
};

const VALUE_ICONS: Record<string, LucideIcon> = {
  Crosshair, ShieldCheck, Scale, Lightbulb, Clock, Users,
};

/** The stages of a job, each with a picture: the same nine subjects as
 *  the client's own collage, remade at full resolution. */
type Stage = { label: string; image: string; w: number; h: number; Icon: LucideIcon };
const BEFORE: Stage[] = [
  { label: "Client Meetings", image: "client-meetings", w: 1200, h: 675, Icon: Users },
  { label: "Concept Design & FEED", image: "concept-feed", w: 1200, h: 675, Icon: Workflow },
  { label: "3D Modelling & BIM", image: "modelling-bim", w: 1200, h: 675, Icon: Box },
  { label: "Structural Detailing", image: "structural-detailing", w: 1200, h: 675, Icon: Construction },
];
const AFTER: Stage[] = [
  { label: "Clash Detection", image: "clash-detection", w: 1200, h: 465, Icon: Crosshair },
  { label: "Structural Calculations", image: "structural-calculations", w: 1200, h: 465, Icon: Calculator },
  { label: "Pipe Stress Analysis", image: "pipe-stress", w: 1200, h: 465, Icon: Spline },
  { label: "FEA & CFD Analysis", image: "fea-cfd", w: 1200, h: 465, Icon: Waves },
  { label: "Fabrication Drawings", image: "fabrication-drawings", w: 1200, h: 465, Icon: FileText },
];

export default function AboutPage() {
  return (
    <>
      {/* ================= Opening ================= */}
      <section className="bg-background pt-16 md:pt-24">
        <div className="container">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                About Mikan
              </span>
            </div>
            <h1 className="mt-6 font-display text-5xl font-700 uppercase leading-[0.98] text-foreground md:text-7xl xl:text-8xl">
              Precision in design.<br />
              <span className="text-brand-green">Excellence in delivery.</span>
            </h1>
            <div className="mt-10 grid gap-5 border-t border-border pt-9 lg:grid-cols-2 lg:gap-16">
              <h2 className="text-balance text-2xl font-bold leading-snug text-foreground md:text-3xl">
                One Team for Engineering, BIM and Procurement
              </h2>
              <p className="text-lg font-medium leading-[1.75] text-foreground">
                With Mikan, you have one point of contact from concept design to
                handover and beyond. Our in-house team works with your
                consultants and contractors to coordinate seven engineering
                disciplines.
              </p>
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

      <section className="container py-20 md:py-28">
        <Reveal>
          <p className="mx-auto max-w-5xl text-pretty text-center text-xl font-semibold leading-[1.65] text-foreground md:text-[1.75rem] md:leading-[1.55]">
            We provide engineering design, advanced analysis and outsourced
            detailing from concept through commissioning. Our teams prepare
            coordinated 3D models, calculations and drawings for fabrication and
            construction. After handover, we help operators investigate faults
            and plan maintenance and upgrades.
          </p>
        </Reveal>
      </section>

      {/* ================= One team, stage by stage ================= */}
      <section className="border-y border-border bg-secondary py-16 md:py-24">
        <div className="container">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr_1fr] xl:gap-6">
              <div className="order-1 flex flex-col lg:order-2">
                <h2 className="text-balance text-center font-display text-4xl font-700 uppercase leading-[1.05] text-foreground md:text-5xl">
                  One Mikan team for{" "}
                  <span className="text-brand-green">design and modelling</span>
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-center text-lg font-medium leading-relaxed text-foreground">
                  From concept to fabrication, we deliver integrated engineering
                  and modelling solutions for industrial facilities.
                </p>
                <div className="relative mt-8 aspect-square overflow-hidden lg:aspect-auto lg:flex-1">
                  <Image src="/about/one-team.jpg" alt="Two engineers at their screens, reviewing a 3D plant model and its fabrication drawing"
                    fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </div>
              </div>
              <StageColumn stages={BEFORE} className="order-2 lg:order-1" />
              <StageColumn stages={AFTER} className="order-3" />
            </div>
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
                  <h2 className="font-display text-3xl font-700 uppercase leading-none text-foreground md:text-4xl">
                    {label}
                  </h2>
                </div>
                <p className="mt-6 text-xl font-medium leading-[1.65] text-foreground">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Core values ================= */}
      <section className="border-t border-border bg-background py-20 md:py-28">
        <div className="container">
          <Reveal>
            <h2 className="font-display text-4xl font-700 uppercase leading-none text-foreground md:text-6xl">
              Our core values
            </h2>
          </Reveal>
          <ul className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => {
              const Icon = VALUE_ICONS[v.icon] ?? ShieldCheck;
              return (
                <li key={v.title} className="border-b border-r border-border">
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <div className="group h-full p-8 transition-colors duration-500 hover:bg-foreground md:p-10">
                      <Icon className="size-9 text-brand-green transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.75} />
                      <h3 className="mt-8 font-display text-3xl font-700 uppercase leading-none text-foreground transition-colors duration-500 group-hover:text-background">
                        {v.title}
                      </h3>
                      <p className="mt-4 text-lg font-medium leading-[1.65] text-foreground transition-colors duration-500 group-hover:text-background">
                        {v.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ================= Standards ================= */}
      <section className="border-t border-border bg-secondary py-16 md:py-20">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-700 uppercase leading-none text-foreground md:text-5xl">
              Standards we work with
            </h2>
            <Link href="/contact"
              className="group inline-flex items-center gap-2 border-b-2 border-brand-green pb-1 text-lg font-bold text-foreground transition-colors hover:text-brand-green">
              Ask about our standards
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <dl className="mt-12 grid gap-10 border-t-2 border-foreground pt-10 md:grid-cols-3">
            {about.standards.map((s) => (
              <div key={s.code}>
                <dt className="font-display text-5xl font-700 leading-none text-brand-green lg:text-6xl">{s.code}</dt>
                <dd className="mt-3 text-lg font-bold text-foreground">{s.name}</dd>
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
            <h2 className="font-display text-4xl font-700 uppercase leading-none md:text-6xl">
              Our global presence
            </h2>
            <p className="mt-7 max-w-2xl text-xl font-medium leading-[1.65]">
              Our teams in India, Singapore and Ireland support projects across
              Asia, Europe and the UAE.
            </p>
            <p className="mt-8 border-l-4 border-brand-green pl-5 text-xl font-bold">{site.tagline}</p>
          </Reveal>
          <div className="flex flex-col items-start gap-6 lg:items-end">
            <a href={`mailto:${site.salesEmail}`} className="text-xl font-bold transition-colors hover:text-brand-green">
              {site.salesEmail}
            </a>
            <Button asChild className="group h-16 rounded-none bg-brand-green px-10 text-lg font-semibold text-white hover:bg-brand-green/90">
              <Link href="/contact">
                Discuss your project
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
        <span className="font-display text-7xl font-700 leading-[0.85] md:text-8xl">{n}</span>
        <Icon className={`size-8 ${iconClass}`} strokeWidth={1.75} />
      </span>
      <span className="mt-6 flex items-end justify-between gap-3 text-base font-bold leading-tight md:text-lg">
        {label}
        <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function StageColumn({ stages, className }: { stages: Stage[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:flex-col ${className ?? ""}`}>
      {stages.map(({ label, image, w, h, Icon }) => (
        <li key={label} className="group flex flex-col overflow-hidden bg-foreground last:odd:col-span-2 lg:grow">
          <div className="relative grow overflow-hidden bg-white" style={{ aspectRatio: `${w} / ${h}` }}>
            <Image src={`/about/${image}.jpg`} alt="" fill
              sizes="(max-width:1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
          </div>
          <p className="flex items-center gap-3 px-3 py-3 text-[15px] font-bold leading-snug text-background sm:px-4 sm:text-base">
            <Icon className="hidden size-5 shrink-0 text-brand-green sm:block" />
            {label}
          </p>
        </li>
      ))}
    </ul>
  );
}

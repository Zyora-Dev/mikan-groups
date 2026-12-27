import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight, Building2, Container, DraftingCompass, Factory, Hammer, HardHat,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { QuoteDialog } from "@/components/quote-dialog";
import { Reveal } from "@/components/reveal";
import { ServiceDiagram } from "@/components/service-diagrams";
import { ServiceIndex } from "@/components/service-index";
import { ServicesNav } from "@/components/services-nav";
import {
  clientTypes, equipment, handoverSteps, services, specialisms,
} from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Engineering, BIM and procurement: consultancy, structural and temporary works design, process plant and piping, offshore, renewables, CFD and FEA.",
};

const ICONS: Record<string, LucideIcon> = {
  Building2, Factory, Hammer, Container, DraftingCompass, HardHat,
};

/** Clears the site header and the page menu when a link lands here. */
const ANCHOR = "scroll-mt-[153px] lg:scroll-mt-[202px]";
const H2 = "text-balance font-display text-3xl font-700 uppercase leading-[1.05] md:text-4xl";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="Mikan Engineering"
        title={<>Engineering, BIM<br />&amp; procurement</>}
        intro={
          <>
            <p>
              Mikan helps EPC contractors, plant owners and fabricators
              coordinate equipment, piping and steelwork in 3D before drawings
              reach the workshop.
            </p>
            <p className="text-base">
              Our in-house team covers seven engineering disciplines across 12
              industries. For new plants and upgrades, you have one contact for
              design, equipment supply and technical support through handover
              and maintenance.
            </p>
          </>
        }
        image="/services/hero.jpg"
      />

      <ServicesNav />

      {/* ================= All services ================= */}
      <section id="all-services" className={`container py-16 md:py-24 ${ANCHOR}`}>
        <h2 className={`${H2} mb-10 text-foreground`}>Our services</h2>
        <ServiceIndex />
        <p className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 bg-secondary px-6 py-5 text-base font-semibold text-foreground md:px-8">
          Share your project brief with our engineers.
          <a href={`mailto:${site.salesEmail}`} className="font-bold text-brand-green underline-offset-4 hover:underline">
            {site.salesEmail}
          </a>
        </p>
      </section>

      {/* ================= Who we work with ================= */}
      <section id="who-we-work-with" className={`border-y border-border bg-secondary ${ANCHOR}`}>
        <div className="container grid gap-12 py-16 md:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-60">
              <h2 className={`${H2} text-foreground`}>Who we work with</h2>
              <span className="mt-6 block h-1 w-14 bg-brand-green" />
              <p className="mt-6 text-base font-medium leading-[1.7] text-foreground">
                You can bring us a single design check, a fabrication package or
                a multidisciplinary project. We agree who supplies each item and
                which decisions your team needs to make first.
              </p>
              <QuoteDialog>
                <Button className="group mt-8 h-12 rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
                  Request a quote
                  <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </QuoteDialog>
            </div>
          </div>

          <ul className="grid gap-px bg-border sm:grid-cols-2">
            {clientTypes.map((c, i) => {
              const Icon = ICONS[c.icon] ?? Building2;
              return (
                <li key={c.title} className="bg-background">
                  <Reveal delay={(i % 2) * 90} className="h-full">
                    <div className="group relative h-full p-7 md:p-9">
                      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                      <span className="flex size-12 items-center justify-center bg-foreground text-white transition-colors duration-500 group-hover:bg-brand-green">
                        <Icon className="size-6" strokeWidth={1.75} />
                      </span>
                      <h3 className="mt-6 text-lg font-bold leading-snug text-foreground">{c.title}</h3>
                      <p className="mt-3 text-[15px] font-medium leading-[1.7] text-foreground">{c.body}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ================= The ten services ================= */}
      <div className="container space-y-16 py-16 md:space-y-24 md:py-24">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className="scroll-mt-[173px] lg:scroll-mt-[226px]">
            <Reveal>
              <div className="grid lg:min-h-[36rem] lg:grid-cols-12">
                <div className={`relative isolate flex min-h-[32rem] flex-col sm:min-h-[26rem] justify-end overflow-hidden bg-neutral-950 p-7 text-white md:p-10 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt="" fill sizes="(max-width:1024px) 100vw, 42vw"
                    className={`-z-20 object-cover ${s.focus}`} />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950 from-20% via-neutral-950/80 via-50% to-transparent to-90%" />
                  <p className="text-sm font-bold uppercase tracking-[0.14em]">Service {s.index}</p>
                  <h2 className={`${H2} mt-3`}>{s.title}</h2>
                  <span className="mt-5 block h-1 w-14 bg-brand-green" />
                  <p className="mt-5 text-base font-medium leading-[1.65]">{s.intro}</p>
                </div>

                <div className="flex flex-col border border-border p-7 md:p-10 lg:col-span-7 lg:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-foreground pb-5">
                    <h3 className="font-display text-2xl font-700 uppercase leading-none text-foreground">Our expertise</h3>
                    <Jump href={s.link.href}>{s.link.label}</Jump>
                  </div>
                  <dl className="grid flex-1 gap-x-10 sm:grid-cols-2">
                    {s.expertise.map((e, k) => (
                      <div key={e.title} className={`py-7 ${k ? "border-t border-border" : ""} ${k === 1 ? "sm:border-t-0" : ""} ${k > 1 ? "sm:pb-0" : ""}`}>
                        <dt className="text-base font-bold leading-snug text-foreground">{e.title}</dt>
                        <dd className="mt-2.5 text-[15px] font-medium leading-[1.7] text-foreground">{e.body}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </article>
        ))}
      </div>

      {/* ================= Equipment ================= */}
      <section id="equipment" className={`border-t border-border bg-secondary ${ANCHOR}`}>
        <div className="container py-16 md:py-24">
          <Intro title="Skids, tanks & mechanical equipment">
            We design bespoke equipment packages and coordinate the connections
            between the supplier, the fabrication workshop and the plant.
          </Intro>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {equipment.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="group flex h-full flex-col bg-background">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={e.image} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-700 group-hover:scale-x-100" />
                    </div>
                    <div className="p-6 md:p-7">
                      <h3 className="text-lg font-bold leading-snug text-foreground">{e.title}</h3>
                      <p className="mt-3 text-[15px] font-medium leading-[1.7] text-foreground">{e.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <div className="mt-6 grid bg-foreground text-background md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[22rem]">
                <Image src="/services/skid2.jpg" alt="3D model of a process skid with vessels, pumps and pipework on a steel frame"
                  fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-7 md:p-12">
                <h3 className="font-display text-3xl font-700 uppercase leading-none">Process skid</h3>
                <span className="mt-5 block h-1 w-14 bg-brand-green" />
                <p className="mt-6 max-w-md text-base font-medium leading-[1.7]">
                  We modelled the pipework and steel frame, checked pipe stresses
                  and structural loads, then prepared piping isometrics and
                  foundation details.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= Specialist engineering ================= */}
      <section id="specialist-engineering" className={`bg-neutral-950 text-white ${ANCHOR}`}>
        <div className="container py-16 md:py-24">
          <Intro title="Specialist engineering" dark>
            A closer look at three design decisions that affect how equipment is
            built, supported and operated.
          </Intro>
          <div className="mt-12 grid gap-12 md:gap-14 lg:grid-cols-3 lg:gap-8">
            {specialisms.map((x, i) => (
              <Reveal key={x.title} delay={i * 100} className="h-full">
                <div className="flex h-full flex-col">
                  <div className="border border-white/20 bg-white/[0.04] p-4 md:p-6 lg:p-4">
                    <ServiceDiagram name={x.diagram} />
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-700 uppercase leading-none">{x.title}</h3>
                  <dl className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-1">
                    {x.points.map((p) => (
                      <div key={p.title} className="border-t border-white/25 pt-5">
                        <dt className="text-base font-bold leading-snug">{p.title}</dt>
                        <dd className="mt-2.5 text-[15px] font-medium leading-[1.7]">{p.body}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Handover ================= */}
      <section id="handover" className={`container py-16 md:py-24 ${ANCHOR}`}>
        <Intro title="From design review to handover">
          We agree the design criteria, review dates and drawing status with your
          team at the start. Your engineers can see what has changed, who checked
          it and which revision to use.
        </Intro>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          {handoverSteps.map((h, i) => (
            <li key={h.title}>
              <Reveal delay={i * 100}>
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={h.image} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="relative mt-7 flex items-center" aria-hidden="true">
                  <span className="flex size-9 shrink-0 items-center justify-center bg-brand-green text-[15px] font-bold text-white">{i + 1}</span>
                  <span className={`h-0.5 flex-1 bg-brand-green ${i === 2 ? "" : "md:-mr-6 lg:-mr-8"}`} />
                </div>
                <h3 className="mt-6 text-lg font-bold leading-snug text-foreground">{h.title}</h3>
                <p className="mt-3 text-[15px] font-medium leading-[1.7] text-foreground">{h.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-6 border-t-2 border-foreground pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-700 uppercase leading-none text-foreground md:text-3xl">Discuss your project</h2>
            <p className="mt-4 max-w-2xl text-base font-medium leading-[1.7] text-foreground">
              Send a tender enquiry, a drawing or a site sketch and tell us when
              you need the first issue.
            </p>
          </div>
          <a href={`mailto:${site.salesEmail}`} className="shrink-0 border-b-2 border-brand-green pb-1 text-lg font-bold text-foreground transition-colors hover:text-brand-green">
            {site.salesEmail}
          </a>
        </div>
      </section>
    </>
  );
}

function Intro({ title, dark, children }: { title: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h2 className={`${H2} ${dark ? "text-white" : "text-foreground"}`}>{title}</h2>
      <p className={`text-base font-medium leading-[1.7] ${dark ? "text-white" : "text-foreground"}`}>{children}</p>
    </div>
  );
}

function Jump({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "group inline-flex items-center gap-2 text-[15px] font-bold text-brand-green underline-offset-4 hover:underline";
  const arrow = <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />;
  return href.startsWith("#")
    ? <a href={href} className={cls}>{children}{arrow}</a>
    : <Link href={href} className={cls}>{children}{arrow}</Link>;
}

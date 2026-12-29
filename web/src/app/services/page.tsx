import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Building2, Container, DraftingCompass, Factory, Hammer, HardHat, ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuoteDialog } from "@/components/quote-dialog";
import { Reveal } from "@/components/reveal";
import { ServiceIndex } from "@/components/service-index";
import { LoopVideo } from "@/components/loop-video";
import { ServicesNav } from "@/components/services-nav";
import {
  clients, equipment, services, servicesIntro, specialisms, type Service,
} from "@/lib/services";
import { consultation, site, talkLabel } from "@/lib/site";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Structural, Piping, BIM, FEA & CFD Services",
  description:
    "17 engineering services: structural design, steel detailing, BIM, piping and pipe stress, skids, FEA, CFD, HVAC, fire protection, lifting and temporary works.",
  path: "/services", image: "services",
});

const ICONS: Record<string, LucideIcon> = {
  Building2, Factory, Hammer, Container, DraftingCompass, HardHat,
};

/** Clears the site header and the page menu when a link lands here. */
const ANCHOR = "scroll-mt-[153px] lg:scroll-mt-[202px]";
const CARD_ANCHOR = "scroll-mt-[173px] lg:scroll-mt-[226px]";
const H2 = "text-balance font-display text-3xl font-700 uppercase leading-[1.05] md:text-4xl";

const byId = (id: string) => services.find((s) => s.id === id)!;
const mechanical = byId("mechanical-equipment-skid-design");
const specialist = byId("specialist-engineering");
const beforeEquipment = services.slice(0, services.indexOf(mechanical));
const afterSpecialist = services.slice(services.indexOf(specialist) + 1);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        vivid
        breadcrumb="Services"
        eyebrow="Mikan Engineering"
        title={<>Engineering, BIM<br />&amp; procurement</>}
        intro={servicesIntro.map((p, i) => <p key={p} className={i ? "text-base" : ""}>{p}</p>)}
        image="/services/hero.webp"
      />

      <ServicesNav />

      {/* ================= Who we work with ================= */}
      <section id="who-we-work-with" className={`border-b border-border bg-secondary ${ANCHOR}`}>
        <div className="container py-16 md:py-24">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className={`${H2} text-foreground`}>Who we work with</h2>
            <p className="text-base font-medium leading-[1.7] text-foreground">{clients.lead}</p>
          </div>

          <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {clients.groups.map((c, i) => {
              const Icon = ICONS[c.icon] ?? Building2;
              return (
                <li key={c.title} className="bg-background">
                  <Reveal delay={(i % 3) * 80} className="h-full">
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

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="flex gap-5 border-l-4 border-brand-green bg-background p-7 md:p-9">
              <ShieldCheck className="size-8 shrink-0 text-brand-green" strokeWidth={1.75} />
              <div>
                <h3 className="text-lg font-bold leading-snug text-foreground">{clients.checks.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.7] text-foreground">{clients.checks.body}</p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-6 bg-foreground p-7 text-white sm:flex-row sm:items-center md:p-9">
              <div>
                <h3 className="text-lg font-bold leading-snug">{clients.quote.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.7]">{clients.quote.body}</p>
              </div>
              <a href={mail(clients.quote.title)}
                className="shrink-0 self-start bg-brand-green px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-white hover:text-foreground sm:self-auto">
                {site.salesEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= All services ================= */}
      <section id="all-services" className={`container py-16 md:py-24 ${ANCHOR}`}>
        <h2 className={`${H2} mb-10 text-foreground`}>All services</h2>
        <ServiceIndex />
      </section>

      {/* ================= Services 1 to 12 ================= */}
      <div className="container space-y-16 pb-16 md:space-y-24 md:pb-24">
        {beforeEquipment.map((s, i) => <ServiceArticle key={s.id} s={s} flip={i % 2 === 1} />)}
      </div>

      {/* ================= 13: Mechanical equipment ================= */}
      <section id={mechanical.id} className={`border-t border-border bg-secondary ${ANCHOR}`}>
        <div className="container py-16 md:py-24">
          <Opening s={mechanical} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {equipment.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="group flex h-full flex-col bg-background">
                    <div className="relative aspect-[4/3] overflow-hidden bg-white">
                      <Image src={e.image} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                    </div>
                    <span className="block h-1 origin-left scale-x-[0.18] bg-brand-green transition-transform duration-700 group-hover:scale-x-100" />
                    <div className="p-6 md:p-7">
                      <h3 className="text-lg font-bold leading-snug text-foreground">{e.title}</h3>
                      <p className="mt-3 text-[15px] font-medium leading-[1.7] text-foreground">{e.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Work s={mechanical} className="mt-9 text-foreground hover:text-brand-green" />
        </div>
      </section>

      {/* ================= 14: Specialist engineering ================= */}
      <section id={specialist.id} className={`bg-foreground text-white ${ANCHOR}`}>
        <div className="container py-16 md:py-24">
          <Opening s={specialist} dark />
          <div className="mt-12 grid gap-12 md:gap-14 lg:grid-cols-3 lg:gap-8">
            {specialisms.map((x, i) => (
              <Reveal key={x.title} delay={i * 100} className="h-full">
                <div className="group flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-white">
                    <span className="absolute inset-[5%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Image src={x.image} alt={x.alt} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-contain" />
                    </span>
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
          <Work s={specialist} className="mt-12 text-white hover:text-brand-green" />
        </div>
      </section>

      {/* ================= 15 to 17 ================= */}
      <div className="container space-y-16 py-16 md:space-y-24 md:py-24">
        {afterSpecialist.map((s, i) => <ServiceArticle key={s.id} s={s} flip={i % 2 === 1} />)}

        {/* The client's offer for visitors who have no scope to price yet */}
        <Reveal>
          <section aria-labelledby="advice" className="grid gap-8 bg-[#112632] p-7 text-white md:p-12 lg:grid-cols-[7fr_4fr] lg:items-center lg:gap-16">
            <div>
              <h2 id="advice" className={H2}>{consultation.title}</h2>
              <p className="mt-4 text-lg font-bold leading-snug text-[#66eab0]">{consultation.offer}</p>
              <div className="mt-5 space-y-3 text-base font-medium leading-[1.7]">
                {consultation.body.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${site.salesEmail}`} className="flex h-12 items-center justify-center bg-[#007e55] px-6 text-[15px] font-bold transition-colors hover:bg-[#00945f]">Email our team</a>
              <QuoteDialog meeting>
                <button type="button" className="flex h-12 items-center justify-center border border-[#a1c8c2] px-6 text-[15px] font-bold transition-colors hover:bg-white hover:text-[#112632]">Request a call or meeting</button>
              </QuoteDialog>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}

const mail = (subject: string) => `mailto:${site.salesEmail}?subject=${encodeURIComponent(subject)}`;

/** Picture and introduction on one side, the four areas of expertise beside it. */
function ServiceArticle({ s, flip = false }: { s: Service; flip?: boolean }) {
  return (
    <article id={s.id} className={CARD_ANCHOR}>
      <Reveal>
        <div className="grid lg:min-h-[38rem] lg:grid-cols-12">
          <div className={`group flex flex-col border border-foreground bg-foreground text-white lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
            {s.video ? (
              <div className="relative aspect-[800/714] w-full overflow-hidden bg-white">
                <LoopVideo src={s.video} poster={s.video.replace(".mp4", "-poster.webp")}
                  label="3D stages of a tank access platform, mast base ring and temporary steel tower" />
              </div>
            ) : (
              <div className="relative aspect-[1200/860] w-full overflow-hidden bg-white lg:aspect-auto lg:min-h-[21rem] lg:flex-1">
                <Image src={s.wide} alt="" fill sizes="(max-width:1024px) 100vw, 42vw"
                  className={"object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"} />
              </div>
            )}
            <div className="relative grow border-t-4 border-brand-green p-7 md:p-9 lg:grow-0">
              <p className="text-sm font-bold uppercase tracking-[0.14em]">Service {s.index}</p>
              <h2 className={`${H2} mt-3`}>{s.title}</h2>
              <p className="mt-4 text-base font-medium leading-[1.65]">{s.intro}</p>
            </div>
          </div>

          <div className="flex flex-col border border-border bg-background p-7 md:p-10 lg:col-span-7 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-foreground pb-5">
              <h3 className="font-display text-2xl font-700 uppercase leading-none text-foreground">Our expertise</h3>
              {s.link?.label === talkLabel ? (
                <QuoteDialog>
                  <button type="button" className="group inline-flex items-center gap-2 text-[15px] font-bold text-brand-green underline-offset-4 hover:underline">
                    {s.link.label}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </QuoteDialog>
              ) : s.link ? (
                <a href={s.link.href === "mailto:" ? mail(s.title) : s.link.href}
                  className="group inline-flex items-center gap-2 text-[15px] font-bold text-brand-green underline-offset-4 hover:underline">
                  {s.link.label}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              ) : (
                <Work s={s} className="text-brand-green underline-offset-4 hover:underline" />
              )}
            </div>
            <dl className="grid flex-1 gap-x-10 sm:grid-cols-2">
              {s.expertise?.map((e, k) => (
                <div key={e.title} className={`py-7 ${k ? "border-t border-border" : ""} ${k === 1 ? "sm:border-t-0" : ""} ${k > 1 ? "sm:pb-0" : ""}`}>
                  <dt className="text-base font-bold leading-snug text-foreground">{e.title}</dt>
                  <dd className="mt-2.5 text-[15px] font-medium leading-[1.7] text-foreground">{e.body}</dd>
                </div>
              ))}
            </dl>
            {s.link && <Work s={s} className="mt-8 border-t border-border pt-6 text-foreground hover:text-brand-green" />}
          </div>
        </div>
      </Reveal>
    </article>
  );
}

/** Second link of every service: the projects behind it. */
function Work({ s, className }: { s: Service; className: string }) {
  return (
    <Link href={s.work.href} className={`group inline-flex items-center gap-2 text-[15px] font-bold transition-colors ${className}`}>
      {s.work.label}
      <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

function Opening({ s, dark }: { s: Service; dark?: boolean }) {
  const tone = dark ? "text-white" : "text-foreground";
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <p className={`text-sm font-bold uppercase tracking-[0.14em] ${tone}`}>Service {s.index}</p>
        <h2 className={`${H2} mt-3 ${tone}`}>{s.title}</h2>
      </div>
      <p className={`text-base font-medium leading-[1.7] ${tone}`}>{s.intro}</p>
    </div>
  );
}

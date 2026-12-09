import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { sectorGroups, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Oil and gas, refineries, data centres, renewables, offshore, water "
    + "treatment and more — the sectors Mikan Engineering delivers into.",
};

const total = sectorGroups.reduce((n, g) => n + g.sectors.length, 0);

export default function SectorsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Sectors"
        eyebrow="Where we work"
        title={<>Where our<br />drawings end up</>}
        intro={`From refineries and tank farms to data centres and offshore
          modules — ${total} sectors where our drawings are built.`}
        image="/media/industrial-plant.jpg"
      />

      {/* ---------- Groups ---------- */}
      {sectorGroups.map((group, i) => (
        <section
          key={group.title}
          className={i % 2 === 1 ? "border-b border-border bg-secondary/30" : "border-b border-border"}
        >
          <div className="container py-16 md:py-20">
            <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}>
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-foreground/15" />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-brand-green" />
                    <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-700 uppercase leading-tight tracking-wide text-foreground md:text-4xl">
                    {group.title}
                  </h2>

                  <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-foreground/75">
                    {group.blurb}
                  </p>

                  <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {group.sectors.map((s) => (
                      <li key={s} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-brand-green/10">
                          <Check className="size-3 text-brand-green" strokeWidth={3} />
                        </span>
                        <span className="text-base font-semibold leading-snug text-foreground">
                          {s}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* ---------- CTA ---------- */}
      <section className="bg-foreground py-20 text-background md:py-24">
        <div className="container text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-700 uppercase leading-tight tracking-wide md:text-4xl">
            Working in a sector not listed here?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-background/75">
            The codes change, the discipline doesn&apos;t. Send us the scope and
            we&apos;ll tell you honestly whether it&apos;s work we should take.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild className="group h-12 rounded-none bg-brand-green px-7 font-semibold text-white hover:bg-brand-green/90">
              <Link href="/contact">
                Talk to us
                <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline"
              className="h-12 rounded-none border-background/30 bg-transparent px-7 font-semibold text-background hover:bg-background/10 hover:text-background">
              <Link href="/services">See our services</Link>
            </Button>
          </div>
          <p className="mt-7 text-sm font-medium text-background/60">
            Or email{" "}
            <a href={`mailto:${site.salesEmail}`} className="font-bold text-brand-green hover:underline">
              {site.salesEmail}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye } from "lucide-react";
import { CoreValues } from "@/components/core-values";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { about } from "@/lib/site";

const PURPOSE = [
  { Icon: Eye, label: "Our vision", body: about.vision, image: "/services/process-plant.jpg", focus: "object-[50%_60%]" },
  { Icon: Compass, label: "Our mission", body: about.mission, image: "/about/client-meetings.jpg", focus: "object-[50%_30%]" },
];

/** Home page: vision and mission, then the core values. */
export function PurposeValues() {
  return (
    <div className="mt-20 md:mt-24">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {PURPOSE.map(({ Icon, label, body, image, focus }, i) => (
          <Reveal key={label} delay={i * 120} className="h-full">
            <article className="group flex h-full flex-col border border-border bg-background transition-shadow duration-500 hover:shadow-[0_28px_60px_-32px_rgba(21,30,40,0.5)]">
              <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
                <Image src={image} alt="" fill sizes="(max-width:768px) 100vw, 50vw"
                  className={`object-cover ${focus} transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`} />
              </div>
              <div className="relative flex-1 px-7 pb-9 pt-14 md:px-10 md:pb-11 md:pt-16">
                {/* Sits across the edge of the photo */}
                <span className="absolute left-7 top-0 flex size-16 -translate-y-1/2 items-center justify-center bg-brand-green text-white md:left-10 md:size-20">
                  <Icon className="size-8 md:size-9" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="font-display text-3xl font-700 uppercase leading-none text-foreground">{label}</h3>
                <p className="mt-4 text-base font-medium leading-[1.7] text-foreground">{body}</p>
              </div>
              <span className="block h-1 origin-left scale-x-[0.16] bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 md:mt-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Core values</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-700 uppercase leading-tight md:text-4xl">
              What we hold ourselves to
            </h3>
          </div>
          <Button asChild className="group h-12 self-start rounded-none bg-brand-green px-7 font-semibold text-white hover:bg-brand-green/90 md:self-auto">
            <Link href="/services">
              What we do
              <ArrowRight className="ml-2.5 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <Reveal delay={100} className="mt-10">
          <CoreValues />
        </Reveal>
      </div>
    </div>
  );
}

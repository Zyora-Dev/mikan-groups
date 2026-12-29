"use client";

import Image from "next/image";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/reveal";
import { certificates } from "@/lib/site";
import { cn } from "@/lib/utils";

type Certificate = (typeof certificates)[number];

/** Portrait certificates pair up beneath the first; a landscape one takes a
 *  full-width row of its own. */
export function CertificateGallery() {
  const [lead, ...others] = certificates;
  const rest = others.filter((c) => c.height >= c.width);
  const wide = others.filter((c) => c.width > c.height);

  return (
    <div className="space-y-8 lg:space-y-10">
      <Reveal>
        <article id={lead.id} className="grid border border-border bg-background lg:grid-cols-2">
          <Framed cert={lead} className="px-8 py-12 md:px-16 md:py-16" sizes="(min-width: 1024px) 420px, 80vw" priority />
          <div className="flex flex-col justify-center p-7 md:p-12 lg:p-14">
            <Details cert={lead} large />
          </div>
        </article>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {rest.map((c, i) => (
          <Reveal key={c.id} delay={i * 120} className="h-full">
            <article id={c.id} className="flex h-full flex-col border border-border bg-background">
              <Framed cert={c} className="h-[26rem] px-8 py-10 md:h-[32rem]" sizes="(min-width: 1024px) 340px, 70vw" />
              <div className="flex flex-1 flex-col p-7 md:p-10">
                <Details cert={c} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {wide.map((c) => (
        <Reveal key={c.id}>
          <article id={c.id} className="grid border border-border bg-background lg:grid-cols-2">
            <Framed cert={c} className="px-6 py-12 md:px-12 md:py-16" sizes="(min-width: 1024px) 560px, 90vw" />
            <div className="flex flex-col justify-center p-7 md:p-12 lg:p-14">
              <Details cert={c} />
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** The document on a quiet ground, like a framed print. Opens full size. */
function Framed({
  cert, className, sizes, priority = false,
}: { cert: Certificate; className?: string; sizes: string; priority?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`View the ${cert.title} certificate full size`}
        className={cn(
          "group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden bg-secondary",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green",
          className
        )}
      >
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          width={cert.width}
          height={cert.height}
          sizes={sizes}
          priority={priority}
          className="h-auto max-h-full w-auto max-w-full bg-white object-contain shadow-[0_18px_40px_-18px_rgba(21,30,40,0.45)] ring-1 ring-foreground/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
        />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-foreground px-3.5 py-2.5 text-sm font-semibold text-background transition-colors duration-300 group-hover:bg-brand-green">
          <Maximize2 className="size-4" /> View
        </span>
      </DialogTrigger>

      <DialogContent className={`${cert.width > cert.height ? "max-w-5xl" : "max-w-3xl"} block max-h-[94vh] w-[94vw] overflow-y-auto rounded-none border-0 p-0 sm:rounded-none [&>button]:right-3 [&>button]:top-3 [&>button]:z-10 [&>button]:bg-foreground [&>button]:p-2.5 [&>button]:text-background [&>button]:opacity-100`}>
        <DialogTitle className="sr-only">{cert.title}</DialogTitle>
        <DialogDescription className="sr-only">{cert.summary}</DialogDescription>
        <Image
          src={cert.image}
          alt={`${cert.title} certificate, full size`}
          width={cert.width}
          height={cert.height}
          sizes={cert.width > cert.height ? "(min-width: 1090px) 1024px, 94vw" : "(min-width: 800px) 768px, 94vw"}
          quality={90}
          className="h-auto w-full"
        />
      </DialogContent>
    </Dialog>
  );
}

function Details({ cert, large = false }: { cert: Certificate; large?: boolean }) {
  return (
    <>
      <p className="text-[15px] font-bold text-brand-green">{cert.subject}</p>
      {/* Not cn(): tailwind-merge reads font-display and font-700 as a clash
          and drops the typeface. */}
      <h2 className={`mt-3 text-balance font-display font-700 uppercase leading-[1.08] text-foreground ${
        large ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
      }`}>
        {cert.title}
      </h2>
      <p className="mt-4 max-w-prose text-[15px] font-medium leading-relaxed text-foreground">
        {cert.summary}
      </p>

      <dl className="mt-7 border-t border-border">
        {cert.facts.map((f) => (
          <div key={f.label} className="grid gap-x-6 gap-y-0.5 border-b border-border py-3 sm:grid-cols-[9rem_1fr]">
            <dt className="text-[15px] font-medium text-foreground/80">{f.label}</dt>
            <dd className="text-[15px] font-bold text-foreground">{f.value}</dd>
          </div>
        ))}
      </dl>

      {cert.verify && (
        <a href={cert.verify.href} target="_blank" rel="noopener noreferrer"
          className="group mt-7 inline-flex w-fit items-center gap-2 border-b-2 border-brand-green pb-1 text-[15px] font-bold text-foreground transition-colors hover:text-brand-green">
          {cert.verify.label}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </>
  );
}

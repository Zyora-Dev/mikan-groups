"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { process as steps } from "@/lib/site";
import { cn } from "@/lib/utils";

const PHOTOS = ["/media/s-consult.jpg", "/about/one-team.jpg", "/services/step-checks.jpg", "/services/step-handover.jpg"];

/** How we work. On desktop the picture stays put and changes with the step
 *  being read; on smaller screens every step carries its own picture. */
export function ProcessSteps() {
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.55, box = el.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, (line - box.top) / box.height));
      bar.current?.style.setProperty("transform", `scaleY(${done})`);
      let at = 0;
      [...el.children].forEach((c, i) => { if (c.getBoundingClientRect().top <= line) at = i; });
      setActive(at);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="process" className="scroll-mt-44 border-y border-border bg-background">
      <div className="grid lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <div className="sticky top-[146px] h-[calc(100vh-146px)] overflow-hidden bg-neutral-950">
            {PHOTOS.map((src, i) => (
              <Image key={src} src={src} alt="" fill sizes="(max-width:1023px) 1px, 50vw"
                className={cn(
                  "object-cover transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                )} />
            ))}
            <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-5 p-10 text-white" aria-hidden="true">
              <span className="flex size-20 shrink-0 items-center justify-center bg-brand-green font-display text-4xl font-700">
                {steps[active].step}
              </span>
              <span className="font-display text-3xl font-700 uppercase leading-none">{steps[active].title}</span>
            </div>
          </div>
        </div>

        <div className="px-5 py-16 md:px-12 md:py-24 lg:pb-[16vh] lg:pl-16 lg:pr-[max(2rem,calc((100vw-1360px)/2+2rem))]">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">How we work</p>
          <h2 className="mt-5 text-balance font-display text-4xl font-700 uppercase leading-[1.02] text-foreground md:text-5xl">
            A second engineer checks every drawing
          </h2>
          <p className="mt-6 max-w-lg text-base font-medium leading-[1.7] text-foreground">
            Before we issue a drawing, a second engineer checks it against the
            model and project requirements. We record the review, revisions and
            outstanding comments in the drawing register.
          </p>

          <div className="relative mt-12 lg:mt-[12vh]">
            <span className="absolute bottom-0 left-[1.4rem] top-0 hidden w-[3px] bg-border lg:block" />
            <span ref={bar} className="absolute bottom-0 left-[1.4rem] top-0 hidden w-[3px] origin-top scale-y-0 bg-brand-green lg:block" />
            <ol ref={list} className="space-y-12 lg:space-y-0">
              {steps.map((p, i) => (
                <li key={p.step} aria-current={i === active ? "step" : undefined} className="relative lg:min-h-[44vh] lg:pl-20 lg:last:min-h-0">
                  <div className="relative mb-6 aspect-[16/9] overflow-hidden bg-neutral-900 lg:hidden">
                    <Image src={PHOTOS[i]} alt="" fill sizes="(max-width:1023px) 100vw, 1px" className="object-cover" />
                    <span className="absolute bottom-0 left-0 flex size-14 items-center justify-center bg-brand-green font-display text-2xl font-700 text-white">{p.step}</span>
                  </div>
                  <span className={cn(
                    "absolute left-0 top-0 hidden size-12 items-center justify-center border-[3px] font-display text-xl font-700 transition-colors duration-500 lg:flex",
                    i <= active ? "border-brand-green bg-brand-green text-white" : "border-border bg-background text-foreground"
                  )}>
                    {Number(p.step)}
                  </span>
                  <h3 className={cn("text-xl transition-colors duration-500 lg:pt-2", i === active ? "lg:text-primary" : "text-foreground")}>
                    <span className="font-display font-700 uppercase">{p.title}</span>
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] font-medium leading-[1.7] text-foreground">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

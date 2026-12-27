"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Boxes, Cuboid, Cylinder, Rotate3d, Waypoints, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { mountSkid, SkidPart } from "@/lib/skid-scene";
import { cn } from "@/lib/utils";

const VIEWS: { part: SkidPart | null; label: string; Icon: LucideIcon }[] = [
  { part: null, label: "Complete skid", Icon: Cuboid },
  { part: "frame", label: "Steel frame", Icon: Boxes },
  { part: "equipment", label: "Equipment", Icon: Cylinder },
  { part: "piping", label: "Piping", Icon: Waypoints },
];

/** Home page: a skid visitors can turn. The still picture shows until the 3D
 *  code has loaded, and stays if the browser cannot draw 3D. */
export function SkidViewer() {
  const host = useRef<HTMLDivElement>(null);
  const model = useRef<ReturnType<typeof mountSkid> | null>(null);
  const [part, setPart] = useState<SkidPart | null>(null);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("@/lib/skid-scene")
        .then(({ mountSkid }) => {
          if (gone) return;
          model.current = mountSkid(el, { still: window.matchMedia("(prefers-reduced-motion: reduce)").matches });
          setReady(true);
        })
        .catch(() => { /* keep the picture */ });
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); model.current?.dispose(); model.current = null; };
  }, []);

  useEffect(() => { if (ready) model.current?.show(part); }, [part, ready]);

  return (
    <section id="skid-3d" className="scroll-mt-44 overflow-hidden border-t border-border bg-gradient-to-br from-[#e4ebf1] via-[#edf2f6] to-[#dbe5ed]">
      <div className="container grid gap-x-10 py-16 md:py-20 lg:grid-cols-[4fr_7fr] lg:grid-rows-2">
        <div className="lg:self-end">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-green" />
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Skid design</span>
          </div>
          <h2 className="mt-5 text-balance font-display text-4xl font-700 uppercase leading-[1.02] text-foreground md:text-5xl">
            See it in 3D<br />before it&apos;s built
          </h2>
          <p className="mt-6 text-base font-medium leading-[1.7] text-foreground">
            We build a complete 3D model of each onshore or offshore skid, check
            for clashes and design the frame and foundations.
          </p>
        </div>

        {/* Between the text and the buttons on phones, beside both on desktop */}
        <div className="relative -mx-5 mt-4 h-[21rem] sm:h-[30rem] lg:-mr-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:ml-0 lg:mt-0 lg:h-[36rem]">
          <Image src="/services/skid.jpg" alt="3D model of a process skid" fill sizes="(max-width:1024px) 100vw, 60vw"
            className={cn("object-contain mix-blend-multiply transition-opacity duration-700", ready && "opacity-0")} />
          <div ref={host} role="application" tabIndex={ready ? 0 : -1}
            aria-label="3D model of a process skid. Use the left and right arrow keys to turn it."
            onPointerDown={() => setTouched(true)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              setTouched(true);
              model.current?.turn(e.key === "ArrowLeft" ? -0.25 : 0.25);
            }}
            className={cn(
              "absolute inset-0 cursor-grab transition-opacity duration-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green active:cursor-grabbing",
              ready ? "opacity-100" : "opacity-0"
            )} />
          <p className={cn(
            "pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap bg-foreground px-4 py-2.5 text-sm font-semibold text-white transition-opacity duration-500",
            ready && !touched ? "opacity-100" : "opacity-0"
          )}>
            <Rotate3d className="size-5 text-brand-green" />
            Drag to turn the model
          </p>
        </div>

        <div className="mt-8 lg:self-start">
          {ready && (
            <div role="group" aria-label="Show part of the skid" className="mb-8 grid grid-cols-2 gap-2">
              {VIEWS.map(({ part: p, label, Icon }) => (
                <button key={label} type="button" aria-pressed={part === p} onClick={() => setPart(p)}
                  className={cn(
                    "flex items-center gap-3 border px-4 py-3.5 text-left text-[15px] font-bold leading-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green",
                    part === p ? "border-brand-green bg-brand-green text-white" : "border-foreground/15 bg-white text-foreground hover:border-brand-green"
                  )}>
                  <Icon className={cn("size-5 shrink-0", part === p ? "text-white" : "text-brand-green")} strokeWidth={1.75} />
                  {label}
                </button>
              ))}
            </div>
          )}

          <Button asChild className="group h-12 rounded-none bg-foreground px-7 text-[15px] font-semibold text-background hover:bg-brand-green hover:text-white">
            <Link href="/projects/skid-design">
              See our skid projects
              <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

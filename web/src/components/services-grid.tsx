"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel, CarouselContent, CarouselItem, type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { opening, services } from "@/lib/services";
import { cn } from "@/lib/utils";

type Service = (typeof services)[number];

/* ---------------- Card ---------------- */
function ServiceCard({ s }: { s: Service }) {
  return (
    <Link
      href={`/services#${s.id}`}
      className="group relative block aspect-[4/5] overflow-hidden bg-neutral-950 outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 sm:aspect-[5/6]"
    >
      <Image
        src={s.image}
        alt=""
        fill
        sizes="(max-width: 768px) 85vw, (max-width: 1280px) 45vw, 30vw"
        className={`object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-105`}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-neutral-950 from-25% via-neutral-950/85 via-45% to-transparent to-75%" />
      <span className="absolute left-0 top-0 flex size-14 items-center justify-center bg-brand-green text-lg font-bold tabular-nums text-white">
        {s.index}
      </span>
      <span className="absolute inset-x-0 bottom-0 block p-6 text-white md:p-7">
        <span className="block font-display text-2xl font-700 uppercase leading-tight">{s.title}</span>
        <span className="mt-3 block text-[15px] font-medium leading-[1.6]">{opening(s)}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold">
          View service
          <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-500 group-hover:scale-x-100" />
    </Link>
  );
}

/* ---------------- Section ---------------- */
export function ServicesGrid() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  // Cards showing at once, so the counter speaks of services, not slides.
  const perView = count ? services.length - count + 1 : 1;
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api]);

  /**
   * Desktop only: while the section is pinned in view, wheel events advance
   * the carousel instead of the page. Once the track reaches either end the
   * wheel is released so the page scrolls on normally.
   */
  useEffect(() => {
    if (!api) return;
    const el = pinRef.current;
    if (!el) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches || reduced.matches) return;

    let locked = false;      // cooldown between slide changes
    let accum = 0;           // accumulated wheel delta

    const onWheel = (e: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // engage once most of the section is on screen, in either direction
      const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      const engaged = visible > vh * 0.6;
      if (!engaged) return;

      const forward = e.deltaY > 0;
      const atEnd = forward ? !api.canScrollNext() : !api.canScrollPrev();
      if (atEnd) return; // let the page scroll away

      e.preventDefault();
      if (locked) return;

      accum += e.deltaY;
      if (Math.abs(accum) < 60) return; // ignore small trackpad jitter

      accum = 0;
      locked = true;
      if (forward) api.scrollNext();
      else api.scrollPrev();
      window.setTimeout(() => { locked = false; }, 520);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [api]);

  return (
    <section
      id="services"
      ref={pinRef}
      className="flex scroll-mt-44 flex-col justify-center overflow-hidden py-24 md:py-32 lg:min-h-screen"
    >
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
                What we do
              </span>
            </div>
            <h2 className="mt-5 text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-5xl">
              Engineering, BIM<br />&amp; procurement
            </h2>
          </div>

          <p className="border-l-2 border-brand-green pl-6 text-base leading-[1.7] text-foreground lg:self-center lg:text-lg">
            Mikan helps EPC contractors, plant owners and fabricators coordinate
            equipment, piping and steelwork in 3D before drawings reach the
            workshop.
          </p>
        </div>
      </div>

      <Carousel setApi={setApi} opts={{ align: "start", loop: false }} className="mt-12">
        <div className="container">
          <CarouselContent className="-ml-5">
            {services.map((s) => (
              <CarouselItem key={s.id} className="basis-[85%] pl-5 sm:basis-1/2 xl:basis-1/3">
                <ServiceCard s={s} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>

      <div className="container mt-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
          <div className="hidden items-center gap-2 lg:flex">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="py-2"
              >
                <span
                  className={cn(
                    "block h-0.5 transition-all duration-300",
                    i === current ? "w-10 bg-brand-green" : "w-5 bg-border hover:bg-foreground/35"
                  )}
                />
              </button>
            ))}
          </div>

          <Link href="/services" className="group order-last inline-flex w-full items-center gap-2 text-[15px] font-bold text-foreground transition-colors hover:text-brand-green sm:order-none sm:w-auto lg:hidden">
            View all services
            <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <div className="flex w-full items-center gap-3 sm:w-auto">
            <span className="hidden text-sm font-bold uppercase tracking-wide text-foreground/70 lg:inline">
              Scroll to browse
            </span>
            <span className="mr-auto text-[15px] font-bold tabular-nums text-foreground sm:mr-0">
              {perView > 1 ? `${current + 1}–${current + perView}` : current + 1} of {services.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollPrev()}
              disabled={!api?.canScrollPrev()}
              aria-label="Previous service"
              className="size-11 rounded-none"
            >
              <ArrowLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollNext()}
              disabled={!api?.canScrollNext()}
              aria-label="Next service"
              className="size-11 rounded-none"
            >
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

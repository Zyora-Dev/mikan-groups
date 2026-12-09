"use client";

import Image from "next/image";
import AutoScroll from "embla-carousel-auto-scroll";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { clientMarks } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Two rows scrolling in opposite directions. One long row of 17 marks
 *  reads as a ticker; two shorter rows moving against each other reads
 *  as a wall of clients, which is the point. */
const half = Math.ceil(clientMarks.length / 2);
const rows = [clientMarks.slice(0, half), clientMarks.slice(half)];

export function ClientMarquee() {
  return (
    <section className="overflow-hidden border-b border-border bg-background py-16 md:py-20">
      <div className="container">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-green" />
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
              Who we work with
            </span>
            <span className="h-px w-10 bg-brand-green" />
          </div>
          <h2 className="font-display text-3xl font-700 uppercase leading-tight tracking-wide text-foreground md:text-4xl">
            Trusted by operators<br className="hidden sm:block" /> and contractors worldwide
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-foreground/75">
            Contractors, fabricators, EPCs and plant operators across
            Asia-Pacific, Europe and the Middle East.
          </p>
        </div>
      </div>

      <div className="relative mt-12">
        {/* Fade the ends so marks enter and leave rather than being cut */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent md:w-32" />

        <div className="space-y-4">
          {rows.map((row, i) => (
            <Carousel
              key={i}
              opts={{ loop: true, align: "start", dragFree: true, watchDrag: false }}
              plugins={[
                AutoScroll({
                  speed: 0.6,
                  direction: i === 1 ? "backward" : "forward",
                  stopOnInteraction: false,
                  stopOnMouseEnter: true,
                }),
              ]}
            >
              <CarouselContent className="-ml-0">
                {[...row, ...row, ...row].map((c, j) => (
                  <CarouselItem
                    key={`${c.name}-${j}`}
                    className={cn(
                      "pl-0",
                      c.wide
                        ? "basis-1/2 sm:basis-1/3 lg:basis-1/5"
                        : "basis-1/3 sm:basis-1/4 lg:basis-[14%]"
                    )}
                  >
                    <div
                      className="group mx-2 flex h-24 items-center justify-center border border-border bg-white px-6 transition-all duration-300 hover:border-brand-green/40 hover:shadow-sm md:h-28 md:px-8"
                      title={c.name}
                    >
                      <Image
                        src={c.file}
                        alt={c.name}
                        width={200}
                        height={80}
                        className={cn(
                          "w-auto object-contain transition-all duration-500",
                          "max-h-11 md:max-h-12",
                          // Logos printed on a solid field have nothing to
                          // desaturate against, so they stay as supplied.
                          c.solid
                            ? "opacity-85 group-hover:opacity-100"
                            : "opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0"
                        )}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          ))}
        </div>
      </div>
    </section>
  );
}

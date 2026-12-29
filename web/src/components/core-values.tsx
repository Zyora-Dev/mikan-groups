"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Clock, Crosshair, HardHat, Lightbulb, Scale, ShieldCheck, Users, type LucideIcon,
} from "lucide-react";
import { about } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Crosshair, ShieldCheck, HardHat, Scale, Lightbulb, Clock, Users,
};

/** Photo per value, and the part of it to keep in a narrow panel. */
const PHOTOS: Record<string, string> = {
  Precision: "object-[62%_center]",
  Quality: "object-[68%_center]",
  Safety: "object-[58%_center]",
  Integrity: "object-[58%_center]",
  Innovation: "object-[48%_center]",
  Commitment: "object-[40%_center]",
  Partnership: "object-[38%_center]",
};

/**
 * One photo panel per value. On desktop they share one row and the active one
 * opens wide; below that every panel is a banner with its text showing,
 * since there is no hover on a phone.
 */
export function CoreValues() {
  const [active, setActive] = useState(0);

  return (
    <ul className="flex flex-col gap-3 lg:h-[36rem] lg:flex-row">
      {about.values.map((v, i) => {
        const Icon = ICONS[v.icon] ?? ShieldCheck;
        const on = i === active;
        return (
          <li
            key={v.title}
            className={cn(
              "relative min-h-[17rem] overflow-hidden bg-neutral-950 lg:min-h-0 lg:min-w-0 lg:basis-0",
              "lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
              on ? "lg:grow-[5.5]" : "lg:grow"
            )}
          >
            <button
              type="button"
              aria-expanded={on}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group absolute inset-0 block w-full cursor-default overflow-hidden text-left text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-green"
            >
              <Image
                src={`/about/values/${v.title.toLowerCase()}.jpg`}
                alt=""
                fill
                sizes="(max-width:1024px) 100vw, 720px"
                className={cn("object-cover", PHOTOS[v.title])}
              />
              <span className={cn(
                "absolute inset-0 bg-neutral-950/60 transition-opacity duration-700",
                on ? "lg:opacity-0" : "lg:opacity-100"
              )} />
              <span className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/55 to-transparent to-80%" />
              <span className={cn(
                "absolute inset-x-0 bottom-0 h-1.5 origin-left bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                on ? "lg:scale-x-100" : "lg:scale-x-0"
              )} />

              {/* Closed on desktop: the name runs up the panel */}
              <span aria-hidden="true" className={cn(
                "absolute inset-0 hidden flex-col items-center justify-between py-9 transition-opacity duration-300 lg:flex",
                on ? "opacity-0" : "opacity-100 delay-200"
              )}>
                <span className="flex size-12 items-center justify-center bg-brand-green">
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="rotate-180 whitespace-nowrap font-display text-3xl font-700 uppercase leading-none tracking-wide [writing-mode:vertical-rl]">
                  {v.title}
                </span>
              </span>

              {/* Open. Fixed width on desktop so lines don't reflow mid-move */}
              <span className={cn(
                "absolute bottom-0 left-0 block p-7 pb-9 md:p-9 lg:w-[28rem] lg:p-9 lg:pb-12 xl:w-[34rem] xl:p-10 xl:pb-12",
                "lg:transition-all lg:duration-500",
                on ? "lg:translate-y-0 lg:opacity-100 lg:delay-200" : "lg:translate-y-4 lg:opacity-0"
              )}>
                <span className="flex size-14 items-center justify-center bg-brand-green">
                  <Icon className="size-7" strokeWidth={1.75} />
                </span>
                <span className="mt-5 block font-display text-3xl font-700 uppercase leading-none md:text-4xl lg:text-5xl">
                  {v.title}
                </span>
                <span className="mt-4 block text-base font-medium leading-[1.6] md:text-lg">
                  {v.body}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

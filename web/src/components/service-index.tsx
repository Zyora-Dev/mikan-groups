"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

/** The ten services as a contents list. On desktop the photo beside it
 *  follows the row being pointed at. */
export function ServiceIndex() {
  const [on, setOn] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="relative hidden overflow-hidden bg-neutral-950 lg:block" aria-hidden="true">
        {services.map((s, i) => (
          <Image key={s.id} src={s.image} alt="" fill sizes="(max-width:1023px) 1px, 40vw"
            className={cn(
              "object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              s.focus,
              i === on ? "scale-100 opacity-100" : "scale-105 opacity-0"
            )} />
        ))}
        <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-transparent to-transparent" />
        <span className="absolute bottom-0 left-0 flex size-20 items-center justify-center bg-brand-green font-display text-4xl font-700 text-white">
          {services[on].index}
        </span>
      </div>

      <ol className="border-t-2 border-foreground">
        {services.map((s, i) => (
          <li key={s.id} className="border-b border-border">
            <a href={`#${s.id}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
              className="group relative flex items-center gap-5 py-4 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green lg:hover:pl-5">
              <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-green transition-transform duration-500 lg:group-hover:scale-y-100" />
              <span className="w-7 text-[15px] font-bold tabular-nums text-brand-green">{s.index}</span>
              <span className="font-display text-xl font-700 uppercase leading-tight text-foreground transition-colors group-hover:text-brand-green md:text-2xl">
                {s.title}
              </span>
              <span className="ml-auto flex size-10 shrink-0 items-center justify-center border border-foreground/25 text-foreground transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white">
                <ArrowDown className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

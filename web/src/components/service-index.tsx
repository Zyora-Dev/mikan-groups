"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { opening, services } from "@/lib/services";
import { cn } from "@/lib/utils";

/** The services as a contents list. On desktop the photo beside it
 *  follows the row being pointed at. */
export function ServiceIndex() {
  const [on, setOn] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-[6fr_7fr] lg:gap-14">
      <div className="hidden flex-col bg-foreground text-white lg:flex" aria-hidden="true">
        <div className="relative flex-1 overflow-hidden border border-b-0 border-border bg-white">
          {services.map((s, i) => (
            <Image key={s.id} src={s.wide} alt="" fill sizes="(max-width:1023px) 1px, 45vw"
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                i === on ? "scale-100 opacity-100" : "scale-105 opacity-0"
              )} />
          ))}
        </div>
        <div className="flex min-h-[10.5rem] gap-6 border-t-4 border-brand-green p-8">
          <span className="font-display text-5xl font-700 leading-none text-brand-green">{services[on].index}</span>
          <div key={on} className="duration-500 animate-in fade-in-0">
            <p className="font-display text-2xl font-700 uppercase leading-tight">{services[on].title}</p>
            <p className="mt-2.5 text-[15px] font-medium leading-[1.6]">{opening(services[on])}</p>
          </div>
        </div>
      </div>

      <ol className="border-t-2 border-foreground">
        {services.map((s, i) => (
          <li key={s.id} className="border-b border-border">
            <a href={`#${s.id}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
              className="group relative flex items-center gap-5 py-3 transition-[padding] lg:py-2 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green lg:hover:pl-5">
              <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-green transition-transform duration-500 lg:group-hover:scale-y-100" />
              <span className="w-7 shrink-0 text-[15px] font-bold tabular-nums text-brand-green">{s.index}</span>
              <span className="font-display text-xl font-700 uppercase leading-tight text-foreground transition-colors group-hover:text-brand-green">
                {s.title}
              </span>
              <span className="ml-auto flex size-9 shrink-0 items-center justify-center border border-foreground/25 text-foreground transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white">
                <ArrowDown className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

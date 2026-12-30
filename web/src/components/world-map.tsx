"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Positions on public/map/world.svg, which is 1200 by 520. */
const W = 1200, H = 520;
const OFFICES: Record<string, { at: [number, number]; name: string; side: "left" | "right" }> = {
  Ireland: { at: [520, 109], name: "Ireland", side: "left" },
  Singapore: { at: [983, 348], name: "Singapore", side: "right" },
  India: { at: [872, 319], name: "India", side: "left" },
  "United Arab Emirates": { at: [778, 250], name: "UAE", side: "left" },
};
/** Other places named in the client's project portfolio. */
const PROJECTS: { name: string; at: [number, number] }[] = [
  { name: "United States", at: [142, 182] },
  { name: "European Union", at: [596, 129] },
  { name: "Africa", at: [638, 341] },
];

/** A curve that bows upwards, from the engineering centre to a place. */
function arc([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.28;
  return `M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(8, (y1 + y2) / 2 - lift)} ${x2} ${y2}`;
}
const pos = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export function WorldMap() {
  const [on, setOn] = useState<string | null>(null);
  const home = OFFICES.India.at;
  const lines = [
    ...Object.entries(OFFICES).filter(([k]) => k !== "India").map(([k, o]) => ({ key: k, at: o.at })),
    ...PROJECTS.map((p) => ({ key: p.name, at: p.at })),
  ];

  return (
    <section id="offices" className="relative isolate scroll-mt-44 overflow-hidden bg-foreground text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_62%_38%,rgba(0,166,81,0.16),transparent)]" />
      <div className="container py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-balance font-display text-4xl font-700 uppercase leading-[1.02] md:text-5xl">Our global presence</h2>
          <div>
            <p className="border-l-2 border-brand-green pl-6 text-base font-medium leading-[1.7]">
              Our teams in Ireland, Singapore, the UAE and India support projects
              across Asia, Europe, the USA, the Middle East and Africa.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold">
              <li className="flex items-center gap-2.5"><span className="size-3.5 bg-brand-green" />Our offices</li>
              <li className="flex items-center gap-2.5"><span className="size-2.5 rounded-full bg-brand-orange" />Project locations</li>
            </ul>
          </div>
        </div>

        {/* On phones the map is enlarged and cropped to where the offices are. */}
        <div className="relative -mx-5 mt-10 overflow-hidden md:mx-0 md:overflow-visible">
          <div className="relative -ml-[50%] w-[165%] md:ml-0 md:w-full" style={{ aspectRatio: `${W}/${H}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- plain vector file */}
            <img src="/map/world.svg" alt="World map of Mikan offices and project locations" loading="lazy" className="absolute inset-0 size-full" />
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
              {lines.map((l, i) => {
                const d = arc(home, l.at), office = l.key in OFFICES;
                return (
                  <g key={l.key} className={cn(office ? "stroke-brand-green" : "stroke-brand-orange", "transition-opacity duration-300", on && on !== l.key && on !== "India" && "opacity-25")}>
                    <path d={d} strokeWidth="1.6" className="opacity-55" />
                    <path d={d} pathLength={100} strokeWidth="3" strokeLinecap="round" strokeDasharray="5 95" className="map-flow" style={{ animationDelay: `${i * -0.7}s` }} />
                  </g>
                );
              })}
            </svg>

            {PROJECTS.map((p) => (
              <span key={p.name} className="absolute" style={pos(p.at)}>
                <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange ring-4 ring-brand-orange/25" />
                <span className="absolute left-3.5 top-0 hidden -translate-y-1/2 whitespace-nowrap text-[13px] font-semibold md:block">{p.name}</span>
              </span>
            ))}
            {Object.entries(OFFICES).map(([k, o]) => (
              <span key={k} className="absolute z-10" style={pos(o.at)} onMouseEnter={() => setOn(k)} onMouseLeave={() => setOn(null)}>
                <span className={cn("absolute size-3.5 -translate-x-1/2 -translate-y-1/2 bg-brand-green transition-transform duration-300", on === k && "scale-150")} />
                <span className="map-pulse absolute -ml-[7px] -mt-[7px] size-3.5 bg-brand-green" />
                <span className={cn(
                  "absolute whitespace-nowrap px-2 py-1 text-[13px] font-bold leading-none transition-colors duration-300 md:px-2.5 md:py-1.5 md:text-sm",
                  o.side === "left"
                    ? "right-4 top-0 -translate-y-1/2"
                    : "left-0 top-4 -translate-x-1/2 md:left-4 md:top-0 md:-translate-y-1/2 md:translate-x-0",
                  on === k ? "bg-brand-green text-white" : "bg-white text-foreground"
                )}>
                  {o.name}
                </span>
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-px bg-white/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {site.offices.map((o, i) => (
            <li key={o.country} onMouseEnter={() => setOn(o.country)} onMouseLeave={() => setOn(null)}
              className={cn("bg-foreground transition-colors duration-300", on === o.country && "bg-[#1f2b39]")}>
              <Reveal delay={i * 80} className="h-full">
                <div className="relative flex h-full flex-col p-7">
                  <span className={cn("absolute inset-x-0 top-0 h-1 origin-left bg-brand-green transition-transform duration-500", on === o.country ? "scale-x-100" : "scale-x-0")} />
                  <MapPin className="size-6 text-brand-green" strokeWidth={1.75} />
                  <h3 className="mt-5 font-display text-2xl font-700 uppercase leading-none">{o.country}</h3>
                  <p className="mt-2.5 text-[15px] font-bold text-brand-green">{o.role}</p>
                  {o.lines.length > 0 && (
                    <address className="mt-4 text-[15px] font-medium not-italic leading-[1.6]">
                      {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                    </address>
                  )}
                  <a href={o.phone ? `tel:${o.phone.replace(/\s/g, "")}` : `mailto:${site.email}`}
                    className="mt-auto flex items-center gap-2.5 pt-6 text-[15px] font-bold transition-colors hover:text-brand-green">
                    {o.phone ? <Phone className="size-4 text-brand-green" /> : <Mail className="size-4 text-brand-green" />}
                    {o.phone || site.email}
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

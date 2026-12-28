"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft, ArrowRight, Box, Calculator, ClipboardCheck, Construction, FileText, Maximize2,
  Spline, Waves, Workflow, Wrench, type LucideIcon,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** The client's own pictures and captions, from "About_Comments.pptx".
 *  `card`: a heavier-line copy of a fine drawing. `fit`: show it whole. */
type Picture = {
  label: string; file: string; alt: string; w: number; h: number;
  Icon?: LucideIcon; card?: boolean; fit?: boolean; credit?: string;
};
const LEFT: Picture[] = [
  { label: "Design review", file: "design-review", w: 16, h: 9, Icon: ClipboardCheck, alt: "Plan view of pumps, pipe routes and equipment clearances." },
  { label: "Concept design & FEED", file: "concept-feed", w: 16, h: 9, Icon: Workflow, card: true, fit: true, alt: "Hydraulic network model showing pipe branches and flow paths." },
  { label: "3D modelling & BIM", file: "modelling-bim", w: 16, h: 9, Icon: Box, fit: true, alt: "Coordinated building model showing the plant and utility connections." },
  { label: "Structural detailing", file: "structural-detailing", w: 16, h: 9, Icon: Construction, alt: "Bolted steel connection between intersecting beams." },
];
const RIGHT: Picture[] = [
  { label: "MEP coordination", file: "mep-coordination", w: 2862, h: 1179, Icon: Wrench, alt: "Colour-coded pipes, valves and pump connections in a plant model." },
  { label: "Structural calculations", file: "structural-calculations", w: 2862, h: 1179, Icon: Calculator, card: true, fit: true, alt: "Structural analysis model showing loads on a steel platform at a semiconductor plant." },
  { label: "Pipe stress analysis", file: "pipe-stress", w: 2862, h: 1179, Icon: Spline, fit: true, alt: "Pipe stress model of a manifold with branch lines, bends and supports." },
  { label: "FEA & CFD studies", file: "fea-cfd", w: 2862, h: 1179, Icon: Waves, fit: true, alt: "Finite element analysis of a steel connection and a separate flow and temperature study of a buffer tank." },
  { label: "Structural steel drawings", file: "steel-drawings", w: 2862, h: 1179, Icon: FileText, card: true, fit: true, alt: "Steel access platform drawing showing framing, stairs, columns and individual member references." },
];
const CENTRE: Picture[] = [
  { label: "Design coordination", file: "office", w: 3, h: 2, alt: "Two colleagues review a cooling system model and a piping plan on adjacent monitors.", credit: "Office photograph by Invest Europe on Unsplash" },
  { label: "Cooling system model", file: "cooling-system", w: 2352, h: 1312, fit: true, alt: "3D model of cooling towers, pumps and colour-coded pipework." },
];
const ALL = [...LEFT, ...CENTRE, ...RIGHT];

export function AboutTeam() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(0);
  const current = ALL[on];
  const show = (p: Picture) => { setOn(ALL.indexOf(p)); setOpen(true); };
  const step = (n: number) => setOn((i) => (i + n + ALL.length) % ALL.length);

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1fr_2fr_1fr] xl:gap-6">
        <div className="order-1 flex flex-col lg:order-2">
          <h2 className="text-balance text-center font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-4xl">
            One team for all your <span className="text-brand-green">engineering needs</span>
          </h2>
          <div className="mx-auto mt-5 max-w-xl space-y-3 text-center text-base font-medium leading-[1.65] text-foreground">
            <p>
              From concept to handover, Mikan works with your suppliers,
              fabricators and installers to resolve clashes in 3D BIM models.
            </p>
            <p>
              We prepare engineering calculations, fabrication and construction
              drawings, and technical submissions for regulatory approval.
            </p>
          </div>
          <div className="mt-8 flex flex-1 flex-col gap-4">
            {CENTRE.map((p) => (
              <button key={p.file} type="button" onClick={() => show(p)} aria-label={`View full size: ${p.alt}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green lg:grow"
                style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                <Picture p={p} sizes="(max-width:1024px) 100vw, 50vw" />
                <Zoom />
              </button>
            ))}
          </div>
        </div>
        <Column pictures={LEFT} onPick={show} className="order-2 lg:order-1" />
        <Column pictures={RIGHT} onPick={show} className="order-3" />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="flex h-[94dvh] w-[96vw] max-w-none flex-col gap-0 rounded-none border-0 bg-white p-0 sm:rounded-none [&>button]:right-0 [&>button]:top-0 [&>button]:z-10 [&>button]:rounded-none [&>button]:bg-foreground [&>button]:p-3.5 [&>button]:text-background [&>button]:opacity-100 [&>button]:hover:bg-brand-green"
        >
          <div className="relative m-4 min-h-0 flex-1 md:m-8">
            <Image key={current.file} src={`/about/team/${current.file}.webp`} alt={current.alt} fill sizes="96vw" quality={90}
              className="object-contain" />
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4 border-t border-border pl-5">
            <div className="py-3">
              <DialogTitle className="text-[15px] font-bold leading-snug tracking-normal text-neutral-950">{current.label}</DialogTitle>
              <DialogDescription className="text-sm font-medium text-neutral-950">
                {current.alt}{current.credit && ` ${current.credit}.`}
              </DialogDescription>
            </div>
            <div className="flex self-stretch">
              {([["Previous picture", -1, ArrowLeft], ["Next picture", 1, ArrowRight]] as const).map(([label, n, Icon]) => (
                <button key={label} type="button" aria-label={label} onClick={() => step(n)}
                  className="flex w-14 items-center justify-center border-l border-border text-neutral-950 transition-colors hover:bg-brand-green hover:text-white">
                  <Icon className="size-5" />
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Column({ pictures, onPick, className }: {
  pictures: Picture[]; onPick: (p: Picture) => void; className?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:flex-col", className)}>
      {pictures.map((p) => (
        <li key={p.file} className="last:odd:col-span-2 lg:flex lg:grow">
          <button type="button" onClick={() => onPick(p)} aria-label={`${p.label}: view full size`}
            className="group flex h-full w-full cursor-zoom-in flex-col overflow-hidden bg-foreground text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green lg:h-auto">
            <span className="relative block w-full grow overflow-hidden bg-white" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
              <Picture p={p} sizes="(max-width:1024px) 50vw, 25vw" />
              <Zoom />
            </span>
            <span className="flex items-center gap-3 px-3 py-3 text-sm font-bold leading-snug text-background sm:px-4 sm:text-[15px]">
              {p.Icon && <p.Icon className="hidden size-5 shrink-0 text-brand-green sm:block" />}
              {p.label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Picture({ p, sizes }: { p: Picture; sizes: string }) {
  return (
    <span className={cn("absolute transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105", p.fit ? "inset-[4%]" : "inset-0")}>
      <Image src={`/about/team/${p.file}${p.card ? "-card" : ""}.webp`} alt="" fill sizes={sizes}
        className={p.fit ? "object-contain" : "object-cover"} />
    </span>
  );
}

function Zoom() {
  return (
    <span className="absolute bottom-0 right-0 flex size-9 items-center justify-center bg-brand-green text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
      <Maximize2 className="size-4" />
    </span>
  );
}

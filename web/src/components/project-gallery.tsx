"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { ProjectPicture } from "@/components/project-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProjectImage } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** All of a project's pictures: one large, the rest below, and a full-size
 *  view so dimensions and labels on the drawings can be read. */
export function ProjectGallery({ images, title, caption }: {
  images: ProjectImage[]; title: string; caption?: string;
}) {
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(false);
  const many = images.length > 1;
  const img = images[on];
  const text = img?.caption ?? caption;
  const step = (n: number) => setOn((i) => (i + n + images.length) % images.length);

  if (!img) {
    return <div className="relative aspect-[4/3] border border-border md:aspect-[16/11]"><ProjectPicture alt="" sizes="1px" /></div>;
  }

  return (
    <div>
      <figure>
        <button type="button" onClick={() => setOpen(true)} aria-label={`View full size: ${text ?? title}`}
          className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green md:aspect-[16/11]">
          <span key={img.src} className="absolute inset-0 duration-500 animate-in fade-in-0">
            <ProjectPicture image={img} alt={text ?? title} small={false} priority sizes="(max-width:1024px) 100vw, 66vw" />
          </span>
          <span className="absolute bottom-0 right-0 flex size-12 items-center justify-center bg-foreground text-white transition-colors duration-300 group-hover:bg-brand-green">
            <Maximize2 className="size-5" />
          </span>
        </button>

        {text && (
          <figcaption className="flex gap-3 pt-4 text-[15px] font-medium leading-snug text-foreground">
            <span className="mt-[0.6em] h-0.5 w-6 shrink-0 bg-brand-green" />
            {text}
          </figcaption>
        )}
      </figure>

      {many && (
        <ul className="mt-5 grid grid-cols-4 gap-3">
          {images.map((m, i) => (
            <li key={m.src}>
              <button type="button" onClick={() => setOn(i)} aria-label={`Picture ${i + 1} of ${images.length}`} aria-current={i === on || undefined}
                className={cn(
                  "group relative block aspect-[4/3] w-full overflow-hidden border-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green",
                  i === on ? "border-brand-green" : "border-border hover:border-foreground/40"
                )}>
                <ProjectPicture image={m} alt="" zoom sizes="200px" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onKeyDown={(e) => {
            if (many && e.key === "ArrowRight") step(1);
            if (many && e.key === "ArrowLeft") step(-1);
          }}
          className="flex h-[94dvh] w-[96vw] max-w-none flex-col gap-0 rounded-none border-0 bg-white p-0 sm:rounded-none [&>button]:right-0 [&>button]:top-0 [&>button]:z-10 [&>button]:rounded-none [&>button]:bg-foreground [&>button]:p-3.5 [&>button]:text-background [&>button]:opacity-100 [&>button]:hover:bg-brand-green"
        >
          <div className="relative m-4 min-h-0 flex-1 md:m-8">
            <Image key={img.src} src={img.src} alt={text ?? title} fill sizes="96vw" quality={90} className="object-contain" />
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4 border-t border-border pl-5">
            <div className="py-3">
              <DialogTitle className="text-[15px] font-bold leading-snug tracking-normal text-neutral-950">{title}</DialogTitle>
              <DialogDescription className="text-sm font-medium text-neutral-950">{text}</DialogDescription>
            </div>
            {many && (
              <div className="flex self-stretch">
                {([["Previous picture", -1, ArrowLeft], ["Next picture", 1, ArrowRight]] as const).map(([label, n, Icon]) => (
                  <button key={label} type="button" aria-label={label} onClick={() => step(n)}
                    className="flex w-14 items-center justify-center border-l border-border text-neutral-950 transition-colors hover:bg-brand-green hover:text-white">
                    <Icon className="size-5" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

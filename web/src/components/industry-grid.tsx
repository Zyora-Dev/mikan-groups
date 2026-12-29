"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle,
} from "@/components/ui/dialog";
import { QuoteDialog } from "@/components/quote-dialog";
import { Reveal } from "@/components/reveal";
import { industries, talkLabel } from "@/lib/site";

const COUNT = industries.length;
const no = (i: number) => String(i + 1).padStart(2, "0");

/** Twelve photo cards. Each opens a panel with the full text; the panel
 *  steps through all twelve, and /sectors#oil-gas opens one directly. */
export function IndustryGrid() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const i = industries.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i >= 0) setOpen(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function close() {
    setOpen(null);
    // Drop the hash, so the same link opens the panel again next time.
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + COUNT) % COUNT));

  const current = open === null ? null : industries[open];

  return (
    <>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
        {industries.map((s, i) => (
          <li key={s.id}>
            <Reveal delay={(i % 3) * 90} className="h-full">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Read more about ${s.name}`}
                className="group flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4"
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className={`object-cover ${s.focus} transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/25 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6">
                    <span className="flex h-9 w-11 shrink-0 items-center justify-center bg-brand-green font-display text-lg font-700 leading-none text-white">
                      {no(i)}
                    </span>
                    <span className="text-balance font-display text-2xl font-700 uppercase leading-[1.1] text-white">
                      {s.name}
                    </span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                </span>

                <span className="mt-5 block text-[15px] font-medium leading-[1.7] text-foreground">
                  {s.body[0]}
                </span>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-bold text-foreground transition-colors group-hover:text-brand-green">
                  Read more
                  <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onOpenChange={(o) => !o && close()}>
        <DialogContent
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget && (e.target as HTMLElement).closest("[data-panel]") === null) return;
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="block max-h-[92vh] w-[94vw] max-w-5xl overflow-y-auto rounded-none border-0 p-0 sm:rounded-none [&>button]:right-0 [&>button]:top-0 [&>button]:z-10 [&>button]:rounded-none [&>button]:bg-foreground [&>button]:p-3.5 [&>button]:text-background [&>button]:opacity-100 [&>button]:hover:bg-brand-green"
        >
          {current && open !== null && (
            <div data-panel className="grid md:min-h-[34rem] md:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950 md:aspect-auto">
                <Image
                  key={current.id}
                  src={current.image}
                  alt=""
                  fill
                  sizes="(max-width:768px) 94vw, 512px"
                  className={`object-cover ${current.focus} duration-500 animate-in fade-in-0`}
                />
              </div>

              <div className="flex flex-col p-7 md:p-11">
                <p className="text-sm font-bold tabular-nums text-brand-green">
                  {no(open)} / {COUNT}
                </p>
                {/* Styled on the inner span: DialogTitle merges classes and would
                    drop the heading typeface. */}
                <DialogTitle className="mt-4 pr-6 leading-none tracking-normal">
                  <span className="block font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-4xl">
                    {current.name}
                  </span>
                </DialogTitle>
                <span className="mt-6 block h-1 w-14 bg-brand-green" />
                <DialogDescription asChild>
                  <div className="mt-6 space-y-4 text-base font-medium leading-[1.7] text-foreground">
                    {current.body.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </DialogDescription>

                <div className="mt-auto flex items-center justify-between gap-4 pt-9">
                  <QuoteDialog>
                    <Button className="h-12 rounded-none bg-brand-green px-7 text-[15px] font-semibold text-white hover:bg-brand-green/90">
                      {talkLabel}
                    </Button>
                  </QuoteDialog>
                  <div className="flex">
                    <Step label="Previous industry" onClick={() => step(-1)}>
                      <ArrowLeft className="size-5" />
                    </Step>
                    <Step label="Next industry" onClick={() => step(1)}>
                      <ArrowRight className="size-5" />
                    </Step>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Step({
  label, onClick, children,
}: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}
      className="-ml-px flex size-12 items-center justify-center border border-foreground/30 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green">
      {children}
    </button>
  );
}

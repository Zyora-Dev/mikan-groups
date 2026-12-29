"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { QuoteDialog } from "@/components/quote-dialog";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { talkLabel } from "@/lib/site";

const LINKS = [{ id: "who-we-work-with", label: "Who we work with" }];
const IDS = ["all-services", ...LINKS.map((l) => l.id), ...services.map((s) => s.id)];

/** The page's own menu. It stays under the site header, so any service is
 *  one click away from anywhere on a long page. */
export function ServicesNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const root = useRef<HTMLElement>(null);

  // Which section is under the menu right now.
  useEffect(() => {
    const onScroll = () => {
      let best = "", top = -Infinity;
      for (const id of IDS) {
        const y = document.getElementById(id)?.getBoundingClientRect().top;
        if (y !== undefined && y <= 260 && y > top) { best = id; top = y; }
      }
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Glide to sections, whichever link on the page was used.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const a = t.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (id && IDS.includes(id) && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
        window.history.pushState(null, "", `#${id}`);
        setOpen(false);
      } else if (!root.current?.contains(t)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const inServices = active === "all-services" || services.some((s) => s.id === active);

  return (
    <nav ref={root} aria-label="Services page"
      className="sticky top-[97px] z-30 border-b border-border bg-background shadow-[0_10px_24px_-20px_rgba(21,30,40,0.5)] lg:top-[146px]">
      <div className="container flex h-14 items-stretch">
        <button type="button" onClick={() => setOpen((o) => !o)}
          aria-expanded={open} aria-controls="services-menu"
          className={cn(
            "flex shrink-0 items-center gap-1.5 px-3 sm:gap-2.5 text-sm max-[379px]:text-[13px] sm:text-[15px] font-bold text-white sm:px-5 transition-colors",
            open || inServices ? "bg-brand-green" : "bg-foreground hover:bg-brand-green"
          )}>
          All services
          <ChevronDown className={cn("size-4 max-[379px]:hidden transition-transform duration-300", open && "rotate-180")} />
        </button>

        <div className="flex min-w-0 flex-1 items-stretch gap-3 overflow-x-auto pl-3 sm:gap-6 sm:pl-6 [scrollbar-width:none] lg:gap-9 lg:pl-9 [&::-webkit-scrollbar]:hidden">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id || undefined}
              className={cn(
                "flex shrink-0 items-center border-b-[3px] border-t-[3px] border-t-transparent text-sm max-[379px]:text-[13px] sm:text-[15px] font-semibold text-foreground transition-colors hover:text-brand-green",
                active === l.id ? "border-b-brand-green" : "border-b-transparent"
              )}>
              {l.label}
            </a>
          ))}
          <QuoteDialog>
            <button type="button" className="group ml-auto flex shrink-0 items-center gap-2 sm:pr-1 text-sm max-[379px]:text-[13px] sm:text-[15px] font-semibold text-foreground transition-colors hover:text-brand-green">
              <span className="min-[430px]:hidden" aria-hidden="true">Talk</span>
              <span className="sr-only min-[430px]:not-sr-only">{talkLabel}</span>
              <ArrowRight className="hidden size-4 sm:block text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </QuoteDialog>
        </div>
      </div>

      <div id="services-menu" hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-11rem)] overflow-y-auto border-b border-border bg-background shadow-2xl shadow-foreground/15">
        <ul className="container grid gap-x-12 py-6 md:grid-flow-col md:grid-cols-2 md:grid-rows-9 xl:grid-cols-3 xl:grid-rows-6">
          {services.map((s) => (
            <li key={s.id} className="border-b border-border">
              <a href={`#${s.id}`} aria-current={active === s.id || undefined}
                className={cn(
                  "group flex items-center gap-4 py-3 text-[15px] font-semibold transition-colors hover:text-brand-green",
                  active === s.id ? "text-brand-green" : "text-foreground"
                )}>
                <span className="w-6 font-bold tabular-nums text-brand-green">{s.index}</span>
                {s.short ?? s.title}
                <ArrowRight className="ml-auto size-4 text-brand-green transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

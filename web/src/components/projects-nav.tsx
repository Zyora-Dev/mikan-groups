"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { slug: string; title: string; count: number };

/** Sticky menu of the project categories, on the index and every category. */
export function ProjectsNav({ items, current }: { items: Item[]; current?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  // Bring the current category into view along the strip.
  useEffect(() => {
    const s = strip.current, a = s?.querySelector<HTMLElement>("[aria-current]");
    if (s && a) s.scrollLeft = a.offsetLeft - s.offsetLeft - s.clientWidth / 2 + a.clientWidth / 2;
  }, [current]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggle = () => {
    const nav = root.current;
    // Opened low on the screen: bring the menu up so its list is visible.
    if (!open && nav && nav.getBoundingClientRect().top > window.innerHeight / 3) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      nav.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    }
    setOpen(!open);
  };

  return (
    <nav ref={root} aria-label="Project categories"
      className="sticky top-[97px] z-30 scroll-mt-[97px] border-b border-border bg-background shadow-[0_10px_24px_-20px_rgba(21,30,40,0.5)] lg:top-[146px] lg:scroll-mt-[146px]">
      <div className="container flex h-14 items-stretch">
        <button type="button" onClick={toggle}
          aria-expanded={open} aria-controls="projects-menu"
          className={cn(
            "flex shrink-0 items-center gap-2.5 px-5 text-[15px] font-bold text-white transition-colors",
            open ? "bg-brand-green" : "bg-foreground hover:bg-brand-green"
          )}>
          All categories
          <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </button>

        <div className="relative min-w-0 flex-1">
          <div ref={strip} className="flex h-full items-stretch gap-7 overflow-x-auto pl-6 pr-12 [scrollbar-width:none] lg:gap-9 lg:pl-9 [&::-webkit-scrollbar]:hidden">
            {items.map((c) => (
              <Link key={c.slug} href={`/projects/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center border-b-[3px] border-t-[3px] border-t-transparent text-[15px] font-semibold text-foreground transition-colors hover:text-brand-green",
                  current === c.slug ? "border-b-brand-green" : "border-b-transparent"
                )}>
                {c.title}
              </Link>
            ))}
          </div>
          <span className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-background to-transparent" />
          <span className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>

      <div id="projects-menu" hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-11rem)] overflow-y-auto border-b border-border bg-background shadow-2xl shadow-foreground/15">
        <ul className="container grid gap-x-12 py-6 sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-6">
          {items.map((c) => (
            <li key={c.slug} className="border-b border-border">
              <Link href={`/projects/${c.slug}`} onClick={() => setOpen(false)}
                aria-current={current === c.slug ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-4 py-3 text-[15px] font-semibold transition-colors hover:text-brand-green",
                  current === c.slug ? "text-brand-green" : "text-foreground"
                )}>
                {c.title}
                <span className="font-bold tabular-nums text-brand-green">{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

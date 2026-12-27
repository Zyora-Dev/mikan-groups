"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { slug: string; title: string; count: number };

/** Sticky menu of the project categories, on the index and every category.
 *  `expanded` starts with the full list open, as part of the page. */
export function ProjectsNav({ items, current, expanded = false }: {
  items: Item[]; current?: string; expanded?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [inline, setInline] = useState(expanded);
  const [inView, setInView] = useState(expanded);
  const list = useRef<HTMLDivElement>(null);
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

  // Once the open list has scrolled away, the button opens the drop-down.
  useEffect(() => {
    const el = list.current;
    if (!inline || !el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-202px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [inline]);

  const shown = open || (inline && inView);

  const toggle = () => {
    const nav = root.current;
    if (inline && inView && !open) return setInline(false);
    // Opened low on the screen: bring the menu up so its list is visible.
    if (!open && nav && nav.getBoundingClientRect().top > window.innerHeight / 3) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      nav.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    }
    setOpen(!open);
  };

  const links = items.map((c) => (
    <li key={c.slug} className="border-b border-border">
      <Link href={`/projects/${c.slug}`} onClick={() => setOpen(false)}
        aria-current={current === c.slug ? "page" : undefined}
        className={cn(
          "flex h-full items-center justify-between gap-4 py-3 text-[15px] font-semibold leading-snug transition-colors hover:text-brand-green",
          current === c.slug ? "text-brand-green" : "text-foreground"
        )}>
        {c.title}
        <span className="font-bold tabular-nums text-brand-green">{c.count}</span>
      </Link>
    </li>
  ));

  return (
    <>
    <nav ref={root} aria-label="Project categories"
      className="sticky top-[97px] z-30 scroll-mt-[97px] border-b border-border bg-background shadow-[0_10px_24px_-20px_rgba(21,30,40,0.5)] lg:top-[146px] lg:scroll-mt-[146px]">
      <div className="container flex h-14 items-stretch">
        <button type="button" onClick={toggle}
          aria-expanded={shown} aria-controls="projects-menu"
          className={cn(
            "flex shrink-0 items-center gap-2.5 px-5 text-[15px] font-bold text-white transition-colors",
            shown ? "bg-brand-green" : "bg-foreground hover:bg-brand-green"
          )}>
          All categories
          <ChevronDown className={cn("size-4 transition-transform duration-300", shown && "rotate-180")} />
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
          {links}
        </ul>
      </div>
    </nav>

    {inline && (
      <div ref={list} className="border-b border-border">
        <ul className="container grid grid-cols-2 gap-x-6 py-8 md:gap-x-12 lg:grid-flow-col lg:grid-cols-4 lg:grid-rows-4">
          {links}
        </ul>
      </div>
    )}
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Award, Building2, ChevronDown, Factory, HardHat, Layers, Mail, Users, type LucideIcon,
} from "lucide-react";
import { ProjectPicture } from "@/components/project-image";
import type { Menus } from "@/lib/menus";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Users, Layers, Building2, Factory, HardHat, Mail, Award,
};

/** Desktop menu. Services and Projects open a wide panel, which
 *  hangs from the bottom of the header's main bar. */
export function MainNav({ menus }: { menus: Menus }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  // Pictures load the first time the pointer or keyboard reaches the menu.
  const [warm, setWarm] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);

  /** Short waits, so crossing the header doesn't open or drop a menu. */
  const later = (to: string | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(to), ms);
  };
  const now = (to: string | null) => {
    window.clearTimeout(timer.current);
    setOpen(to);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      root.current?.querySelector<HTMLElement>('button[aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav ref={root} aria-label="Main" className="hidden items-center gap-1 self-stretch xl:flex"
      onPointerEnter={() => setWarm(true)}
      onFocus={() => setWarm(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && now(null)}>
      {nav.map((item) => {
        const Icon = ICONS[item.icon] ?? Layers;
        const menu = menus[item.href];
        const on = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const shown = open === item.href;
        const lit = on || shown;

        return (
          <div key={item.href} className="group flex h-full items-center"
            onPointerEnter={(e) => e.pointerType === "mouse" && later(menu ? item.href : null, open ? 60 : 130)}
            onPointerLeave={(e) => e.pointerType === "mouse" && later(null, 220)}>
            <div className={cn(
              "relative flex items-center text-sm font-semibold transition-colors duration-300",
              lit ? "text-foreground" : "text-foreground/70 hover:text-foreground"
            )}>
              <Link href={item.href} aria-current={on ? "page" : undefined}
                onClick={() => now(null)}
                className={cn("flex items-center overflow-hidden py-2.5 pl-3.5", menu ? "pr-1.5" : "pr-3.5")}>
                {/* icon slides in from the left */}
                <span className={cn(
                  "flex items-center overflow-hidden transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                  lit ? "w-[1.15rem] opacity-100" : "w-0 opacity-0 group-hover:w-[1.15rem] group-hover:opacity-100"
                )}>
                  <Icon className={cn(
                    "size-4 shrink-0 text-brand-green transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    lit ? "translate-x-0" : "-translate-x-2 group-hover:translate-x-0"
                  )} />
                </span>
                <span className={cn(
                  "transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                  lit ? "translate-x-1.5" : "group-hover:translate-x-1.5"
                )}>
                  {item.label}
                </span>
              </Link>

              {menu && (
                <button type="button" aria-label={`${item.label} menu`} aria-expanded={shown} aria-controls={`menu${item.href.replace("/", "-")}`}
                  onClick={() => now(shown ? null : item.href)}
                  className="flex h-9 w-7 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green">
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", shown && "rotate-180 text-brand-green")} />
                </button>
              )}

              {/* underline wipes left-to-right */}
              <span className={cn(
                "absolute inset-x-3.5 bottom-1 h-0.5 origin-left bg-brand-green transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                lit ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              )} />
            </div>

            {menu && (
              <MenuPanel id={`menu${item.href.replace("/", "-")}`} label={item.label} href={item.href}
                menu={menu} shown={shown} warm={warm} pathname={pathname} onPick={() => now(null)} />
            )}
          </div>
        );
      })}
    </nav>
  );
}

/** A quiet list with one large picture beside it, which follows the item
 *  being pointed at. */
function MenuPanel({ id, label, href, menu, shown, warm, pathname, onPick }: {
  id: string; label: string; href: string; menu: Menus[string];
  shown: boolean; warm: boolean; pathname: string; onPick: () => void;
}) {
  const here = menu.items.findIndex((m) => m.href === pathname);
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? Math.max(0, here);
  const item = menu.items[at];

  // Start from the current page again next time.
  useEffect(() => {
    if (shown) return;
    const t = window.setTimeout(() => setPicked(null), 300);
    return () => window.clearTimeout(t);
  }, [shown]);

  return (
    <>
      {/* Softens the page behind */}
      <span aria-hidden="true" className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 top-[146px] bg-neutral-950/45 transition-opacity duration-500",
        shown ? "opacity-100" : "opacity-0"
      )} />

      <div id={id} className={cn(
        "absolute inset-x-0 top-full bg-background shadow-[0_30px_50px_-30px_rgba(21,30,40,0.35)] transition-[opacity,transform,visibility] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        shown ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1.5 opacity-0"
      )}>
        <div className="container grid max-h-[calc(100dvh-9.5rem)] grid-cols-[minmax(0,1fr)_25rem] gap-16 overflow-y-auto py-10 2xl:gap-24">
          <div className="flex flex-col">
            <p className="font-display text-3xl font-700 uppercase leading-none text-foreground">{label}</p>
            <ul className="mt-6 grid grow auto-rows-fr grid-flow-col gap-x-12"
              style={{ gridTemplateRows: `repeat(${Math.ceil(menu.items.length / 2)}, minmax(0, 1fr))`, gridTemplateColumns: "1fr 1fr" }}>
              {menu.items.map((m, i) => (
                <li key={m.href} className="border-b border-border">
                  <Link href={m.href} onClick={onPick} aria-current={i === here ? "page" : undefined}
                    onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)}
                    className={cn(
                      "flex h-full items-center justify-between gap-4 py-2.5 text-[15px] font-medium leading-snug transition-[color,padding] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green",
                      i === at && picked !== null ? "pl-2 text-primary" : i === here ? "text-primary" : "text-foreground"
                    )}>
                    {m.title}
                    <ArrowRight className={cn(
                      "size-4 shrink-0 text-brand-green transition-[opacity,transform] duration-300",
                      i === at && picked !== null ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                    )} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={href} onClick={onPick}
              className="group/all mt-7 inline-flex w-fit items-center gap-2.5 text-[15px] font-bold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green">
              {menu.all}
              <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover/all:translate-x-1" />
            </Link>
          </div>

          <Link href={item.href} onClick={onPick} tabIndex={-1} aria-hidden="true" className="block">
            <span className="relative block aspect-[16/11] overflow-hidden bg-secondary">
              {warm && menu.items.map((m, i) => (
                <span key={m.href} className={cn(
                  "absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  i === at ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                )}>
                  {m.photo && <Image src={m.photo.src} alt="" fill sizes="400px" className={`object-cover ${m.photo.focus}`} />}
                  {m.model && <ProjectPicture image={m.model} alt="" sizes="400px" />}
                </span>
              ))}
            </span>
            {/* Room for the longest line, so the panel keeps its height */}
            <span key={item.href} className="block min-h-[9.5rem] pt-5 duration-500 animate-in fade-in-0">
              <span className="block font-display text-xl font-700 uppercase leading-tight text-foreground">{item.title}</span>
              <span className="mt-2 block text-[15px] font-medium leading-[1.6] text-foreground">{item.note}</span>
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}

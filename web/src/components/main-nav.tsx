"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Award, Building2, ChevronDown, Factory, HardHat, Layers, Mail, Users, type LucideIcon,
} from "lucide-react";
import { ProjectPicture } from "@/components/project-image";
import type { MenuItem, Menus } from "@/lib/menus";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Users, Layers, Building2, Factory, HardHat, Mail, Award,
};

/** Desktop menu. Services and Projects open a wide panel of pictures, which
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
                  <ChevronDown className={cn("size-4 text-brand-green transition-transform duration-300", shown && "rotate-180")} />
                </button>
              )}

              {/* underline wipes left-to-right */}
              <span className={cn(
                "absolute inset-x-3.5 bottom-1 h-0.5 origin-left bg-brand-green transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                lit ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              )} />
            </div>

            {menu && (
              <div id={`menu${item.href.replace("/", "-")}`}
                className={cn(
                  "absolute inset-x-0 top-full border-b border-border bg-background shadow-[0_40px_60px_-30px_rgba(21,30,40,0.45)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  shown ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
                )}>
                <div className="h-1 bg-brand-green" />
                <div className="container max-h-[calc(100dvh-10rem)] overflow-y-auto py-7">
                  <div className="flex items-center justify-between gap-6">
                    <p className="font-display text-2xl font-700 uppercase leading-none text-foreground">{item.label}</p>
                    <Link href={item.href} onClick={() => now(null)}
                      className="group/all inline-flex items-center gap-2 text-[15px] font-bold text-foreground transition-colors hover:text-brand-green">
                      {menu.all}
                      <ArrowRight className="size-4 text-brand-green transition-transform duration-300 group-hover/all:translate-x-1" />
                    </Link>
                  </div>
                  <ul className={cn("mt-5 grid", menu.items.length > 10 ? "grid-cols-8 gap-x-3 gap-y-4" : "grid-cols-5 gap-x-4 gap-y-5")}>
                    {menu.items.map((m) => (
                      <li key={m.href}>
                        <MenuCard item={m} warm={warm} current={pathname === m.href} onPick={() => now(null)} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function MenuCard({ item, warm, current, onPick }: {
  item: MenuItem; warm: boolean; current: boolean; onPick: () => void;
}) {
  return (
    <Link href={item.href} onClick={onPick} aria-current={current ? "page" : undefined}
      className="group/card block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2">
      <span className={cn("relative block overflow-hidden bg-secondary", item.photo ? "aspect-[16/9]" : "aspect-[4/3]")}>
        {warm && (
          <span className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-105">
            {item.photo && (
              <Image src={item.photo.src} alt="" fill sizes="250px" className={`object-cover ${item.photo.focus}`} />
            )}
            {item.model && <ProjectPicture image={item.model} alt="" sizes="160px" />}
          </span>
        )}
        <span className={cn(
          "absolute inset-x-0 bottom-0 h-1 origin-left bg-brand-green transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          current ? "scale-x-100" : "scale-x-0 group-hover/card:scale-x-100"
        )} />
      </span>
      <span className={cn(
        "mt-2.5 flex justify-between gap-2 text-sm font-bold leading-snug transition-colors group-hover/card:text-brand-green",
        current ? "text-brand-green" : "text-foreground"
      )}>
        {item.title}
        {item.count !== undefined && <span className="tabular-nums text-brand-green">{item.count}</span>}
      </span>
    </Link>
  );
}

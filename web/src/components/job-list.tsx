"use client";

import { useState } from "react";
import { Briefcase, Check, ChevronDown, Clock, MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { jobs } from "@/lib/site";
import { cn } from "@/lib/utils";

export function JobList({ onApply }: { onApply: (title: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="border-t-2 border-foreground">
      {jobs.map((j) => {
        const isOpen = open === j.id;
        return (
          <article
            key={j.id}
            id={j.id}
            className={cn(
              "group relative scroll-mt-44 border-b border-foreground/20 transition-colors duration-300",
              isOpen ? "bg-background" : "hover:bg-background"
            )}
          >
            <span className={cn(
              "absolute inset-y-0 left-0 w-1 origin-top bg-brand-green transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
            )} />
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : j.id)}
              aria-expanded={isOpen}
              className="grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-5 px-5 py-8 text-left md:px-8 lg:grid-cols-[1.25fr_1fr_auto] lg:gap-x-12 lg:py-10"
            >
              <span className="min-w-0">
                <span className="block text-sm font-bold text-brand-green">{j.discipline}</span>
                <span className="mt-1.5 block font-display text-2xl font-700 uppercase leading-tight text-foreground md:text-3xl">
                  {j.title}
                </span>
              </span>

              <span className="order-3 col-span-2 flex flex-wrap gap-x-7 gap-y-2.5 text-[15px] font-semibold text-foreground lg:order-none lg:col-span-1">
                <span className="flex items-center gap-2">
                  <MapPin className="size-4 text-brand-green" />{j.location}
                </span>
                <span className="flex items-center gap-2">
                  <Briefcase className="size-4 text-brand-green" />{j.type}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="size-4 text-brand-green" />{j.experience}
                </span>
              </span>

              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center border transition-all duration-500",
                  isOpen
                    ? "border-brand-green bg-brand-green text-white"
                    : "border-foreground/30 text-foreground group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white"
                )}
              >
                <Plus className={cn("size-5 transition-transform duration-500", isOpen && "rotate-45")} />
              </span>
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-10 md:px-8 md:pb-12">
                  <p className="max-w-3xl text-base font-medium leading-relaxed text-foreground">
                    {j.summary}
                  </p>
                  <div className="mt-9 grid gap-9 border-t border-border pt-9 md:grid-cols-2 lg:gap-16">
                    <div>
                      <h4 className="text-base font-bold text-foreground">
                        What you&apos;ll do
                      </h4>
                      <ul className="mt-4 grid gap-2.5">
                        {j.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-3 text-[15px] font-medium">
                            <Check className="mt-1 size-4 shrink-0 text-brand-green" strokeWidth={3} />
                            <span className="text-foreground">{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-foreground">
                        What we&apos;re looking for
                      </h4>
                      <ul className="mt-4 grid gap-2.5">
                        {j.requirements.map((r) => (
                          <li key={r} className="flex items-start gap-3 text-[15px] font-medium">
                            <Check className="mt-1 size-4 shrink-0 text-brand-green" strokeWidth={3} />
                            <span className="text-foreground">{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button
                    onClick={() => onApply(j.title)}
                    className="group mt-8 h-12 rounded-none bg-brand-green px-7 font-semibold text-white hover:bg-brand-green/90"
                  >
                    Apply for this role
                    <ChevronDown className="ml-2.5 size-4 transition-transform group-hover:translate-y-0.5" />
                  </Button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { ProjectPicture } from "@/components/project-image";
import { projectHref, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** `wide` puts the text beside the picture on large screens. */
export function ProjectCard({ p, wide = false, tag }: { p: Project; wide?: boolean; tag?: string }) {
  return (
    <Link
      href={projectHref(p)}
      className={cn(
        "group relative flex h-full flex-col border border-border bg-background transition-[border-color,box-shadow] duration-500 hover:border-foreground/25 hover:shadow-[0_24px_50px_-28px_rgba(21,30,40,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green",
        wide && "lg:flex-row"
      )}
    >
      <span className={cn("relative block shrink-0 overflow-hidden", wide ? "aspect-[4/3] lg:aspect-auto lg:min-h-[25rem] lg:w-[62%]" : "aspect-[4/3]")}>
        <ProjectPicture image={p.images[0]} alt={p.caption ?? p.title} zoom
          small={!wide}
          sizes={wide ? "(max-width:1024px) 100vw, 60vw" : "(max-width:768px) 100vw, (max-width:1024px) 50vw, 40vw"} />
        {p.video && (
          <span className="absolute bottom-0 left-0 flex items-center gap-2.5 bg-brand-green py-3 pl-3.5 pr-4 text-[15px] font-bold tabular-nums leading-none text-white">
            <Play className="size-4 fill-current" />
            {p.duration}
          </span>
        )}
      </span>

      <span className={cn("flex flex-1 flex-col p-6 md:p-7", wide && "lg:justify-center lg:p-12")}>
        {tag && <span className="mb-2 text-sm font-bold text-brand-green">{tag}</span>}
        {/* Plain string: cn() would drop the heading typeface. */}
        <span className={`text-balance font-display text-2xl font-700 uppercase leading-[1.1] text-foreground transition-colors duration-300 group-hover:text-brand-green ${wide ? "lg:text-3xl" : ""}`}>
          {p.title}
        </span>
        {wide && (
          <span className="mt-4 hidden text-base font-medium leading-[1.7] text-foreground lg:block">{p.description}</span>
        )}
        <span className={cn("flex items-end justify-between gap-4 pt-4", wide ? "mt-auto lg:mt-0 lg:pt-8" : "mt-auto")}>
          <span className="text-[15px] font-medium leading-snug text-foreground">
            {p.industry}
            {p.location && <span className="block">{p.location}</span>}
          </span>
          <span className="flex size-10 shrink-0 items-center justify-center border border-foreground/25 text-foreground transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white">
            <ArrowRight className="size-4" />
          </span>
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
    </Link>
  );
}

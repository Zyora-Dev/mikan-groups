import Image from "next/image";
import type { ProjectImage } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** A project's model, drawing or photo in one consistent frame. Models and
 *  drawings on white blend into the frame; photos and dark views fill it.
 *  The parent sets the size and must be `relative`. */
export function ProjectPicture({
  image, alt, sizes, small = true, zoom = false, priority = false,
}: {
  image?: ProjectImage; alt: string; sizes: string;
  small?: boolean; zoom?: boolean; priority?: boolean;
}) {
  if (!image) return <NoPicture />;
  return (
    <span className={cn("absolute inset-0 isolate overflow-hidden", image.full ? "bg-neutral-900" : "bg-secondary")}>
      <span className={cn(
        "absolute transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        // Blend here, not on the image: a zooming parent would isolate it.
        image.full ? "inset-0" : "inset-[7%] mix-blend-multiply",
        zoom && "group-hover:scale-[1.05]"
      )}>
        <Image
          src={(small && image.card) || image.src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={image.full ? "object-cover" : "object-contain"}
        />
      </span>
    </span>
  );
}

/** For projects without a picture we may publish: a drawn vessel wall. */
function NoPicture() {
  return (
    <span className="absolute inset-0 overflow-hidden bg-secondary" aria-hidden="true">
      <span className="absolute inset-0 bg-grid" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 size-full text-foreground" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M140 95v125M260 95v125M140 95c0-34 26-50 60-50s60 16 60 50M140 220c0 26 26 36 60 36s60-10 60-36" />
        <path d="M148 95v125M252 95v125M148 95c0-28 22-42 52-42s52 14 52 42M148 220c0 20 22 28 52 28s52-8 52-28" className="stroke-brand-green" />
        <path d="M132 95h136M132 137h136M132 178h136M132 220h136" strokeWidth="5" />
        <path d="M188 45V28h24v17M182 28h36M260 158h22M282 148v20" />
        <path d="M200 16v254" strokeWidth="1" strokeDasharray="14 5 3 5" className="stroke-brand-blue" />
      </svg>
    </span>
  );
}

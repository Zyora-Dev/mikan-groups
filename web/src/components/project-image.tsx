import Image from "next/image";
import type { ProjectImage } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** A project's model, drawing or photo in one consistent frame. Models and
 *  drawings on white blend into the frame; photos and dark views fill it.
 *  The parent sets the size and must be `relative`. */
export function ProjectPicture({
  image, alt, sizes, small = true, zoom = false, priority = false,
}: {
  image: ProjectImage; alt: string; sizes: string;
  small?: boolean; zoom?: boolean; priority?: boolean;
}) {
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

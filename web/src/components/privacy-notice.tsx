import { ChevronRight } from "lucide-react";
import { privacyNotice } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The small "Privacy notice" under every public form. Its text lives in
 *  one place, `privacyNotice` in lib/site.ts. */
export function PrivacyNotice({ className }: { className?: string }) {
  return (
    <details className={cn("group/pn text-sm font-medium text-foreground", className)}>
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#007754] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007754] [&::-webkit-details-marker]:hidden">
        <ChevronRight className="size-4 transition-transform duration-200 group-open/pn:rotate-90" />
        Privacy notice
      </summary>
      <p className="mt-2 leading-relaxed">{privacyNotice}</p>
    </details>
  );
}

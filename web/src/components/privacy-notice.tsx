import { cn } from "@/lib/utils";

/** The small link under every public form. A new tab, so nothing already
 *  typed in the form is lost. */
export function PrivacyNotice({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm font-medium text-foreground", className)}>
      <a href="/privacy-policy" target="_blank" rel="noopener"
        className="underline underline-offset-4 transition-colors hover:text-[#007754] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007754]">
        Privacy notice
      </a>
    </p>
  );
}

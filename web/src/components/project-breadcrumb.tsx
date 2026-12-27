import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Breadcrumb for the dark project banners. */
export function ProjectBreadcrumb({ trail, current }: {
  trail: { label: string; href: string }[]; current: string;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold uppercase tracking-wide text-white">
        {[{ label: "Home", href: "/" }, ...trail].map((t) => (
          <li key={t.href} className="flex items-center gap-2">
            <Link href={t.href} className="text-white/85 transition-colors hover:text-brand-green">{t.label}</Link>
            <ChevronRight className="size-3 text-white/50" />
          </li>
        ))}
        <li aria-current="page" className="text-brand-green">{current}</li>
      </ol>
    </nav>
  );
}

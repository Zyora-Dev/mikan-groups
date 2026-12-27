"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Menus } from "@/lib/menus";

/** The portal runs as a standalone app — no marketing header or footer. */
export function SiteChrome({ menus, children }: { menus: Menus; children: React.ReactNode }) {
  const pathname = usePathname();
  const bare =
    pathname?.startsWith("/portal") || pathname?.startsWith("/internal");

  if (bare) return <>{children}</>;

  return (
    <>
      <SiteHeader menus={menus} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

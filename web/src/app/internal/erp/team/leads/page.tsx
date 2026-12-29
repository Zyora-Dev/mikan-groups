import { Suspense } from "react";
import type { Metadata } from "next";
import { LeadsPanel } from "@/components/leads-panel";
import { TeamShell } from "@/components/team-shell";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false, nocache: true },
};

export default function LeadsPage() {
  return (
    <TeamShell>
      <Suspense><LeadsPanel /></Suspense>
    </TeamShell>
  );
}

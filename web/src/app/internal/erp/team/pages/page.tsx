import type { Metadata } from "next";
import { LegalEditor } from "@/components/legal-editor";
import { TeamShell } from "@/components/team-shell";

export const metadata: Metadata = {
  title: "Legal pages",
  robots: { index: false, follow: false, nocache: true },
};

export default function LegalPagesPage() {
  return (
    <TeamShell>
      <LegalEditor />
    </TeamShell>
  );
}

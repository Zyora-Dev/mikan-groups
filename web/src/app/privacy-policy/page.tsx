import { LegalPageView, legalMetadata } from "@/components/legal-page";

export const dynamic = "force-dynamic";
export const generateMetadata = () => legalMetadata("privacy-policy");

export default function Page() {
  return <LegalPageView slug="privacy-policy" />;
}

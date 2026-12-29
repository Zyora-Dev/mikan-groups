import { LegalPageView, legalMetadata } from "@/components/legal-page";

export const dynamic = "force-dynamic";
export const generateMetadata = () => legalMetadata("legal");

export default function Page() {
  return <LegalPageView slug="legal" />;
}

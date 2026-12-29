import { LegalPageView, legalMetadata } from "@/components/legal-page";

export const dynamic = "force-dynamic";
export const generateMetadata = () => legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalPageView slug="terms-and-conditions" />;
}

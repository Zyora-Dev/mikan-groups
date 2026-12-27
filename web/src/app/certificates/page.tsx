import type { Metadata } from "next";
import { CertificateGallery } from "@/components/certificate-gallery";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Mikan Engineering's certificates: ISO 9001 and ISO 14001 from Bureau Veritas, bizSAFE Level 3 in Singapore, and the WASH workplace assessment in India.",
};

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Certificates"
        eyebrow="Our certificates"
        title={<>Independently<br />assessed</>}
        intro="Quality, environment and workplace safety, checked by outside bodies in India and Singapore. Select any certificate to read it in full."
        image="/media/team-review.jpg"
      />

      <section className="bg-background">
        <div className="container py-16 md:py-24">
          <CertificateGallery />
        </div>
      </section>
    </>
  );
}

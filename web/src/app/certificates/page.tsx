import { CertificateGallery } from "@/components/certificate-gallery";
import { PageHero } from "@/components/page-hero";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "ISO 9001, ISO 14001 & bizSAFE Certificates",
  description:
    "See Mikan’s certificates: ISO 9001 and ISO 14001 by Bureau Veritas, bizSAFE Level 4 in Singapore, WASH, and Engineers Ireland Corporate Partner membership.",
  path: "/certificates", image: "certificates",
});

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Certificates"
        eyebrow="Our certificates"
        title={<>Independently<br />assessed</>}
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

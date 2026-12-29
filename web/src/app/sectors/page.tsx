import { IndustryGrid } from "@/components/industry-grid";
import { PageHero } from "@/components/page-hero";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Oil & Gas, Water & Data Centre Engineering",
  description:
    "Engineering design and detailing for 12 industries, including oil and gas, water and wastewater, pharmaceuticals, semiconductors, data centres and renewables.",
  path: "/sectors", image: "sectors",
});

export default function SectorsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Sectors"
        eyebrow="Where we work"
        title="Industries we serve"
        intro={
          <>
            <p>
              Mikan delivers multidisciplinary engineering, design and detailing
              services across 12 industry sectors, including power generation,
              oil and gas, petrochemicals, data centres, offshore facilities,
              pharmaceuticals, heavy industry and construction.
            </p>
            <p className="text-base">
              Our expertise covers both permanent structures and temporary
              works. We support our clients throughout the entire project
              lifecycle, from concept design and detailed engineering through
              fabrication, construction and project handover. Our commitment
              continues beyond handover, with ongoing technical assistance and
              engineering support.
            </p>
          </>
        }
        image="/media/industrial-plant.jpg"
      />

      <section className="container py-16 md:py-24">
        <IndustryGrid />
      </section>
    </>
  );
}

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CareersClient } from "@/components/careers-client";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Engineering Jobs in Tamil Nadu, India",
  description:
    "Engineering jobs at Mikan in Tamil Nadu, India: structural steel detailer, Revit MEP engineer, electrical and instrumentation engineer, document controller.",
  path: "/careers", image: "careers",
});

/** The client's recruitment text runs down the page in his own words and
 *  order: hero, how we hire, open roles, then the open application. */
export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Careers"
        eyebrow="Join us"
        title={<>Build your career with<br className="hidden md:block" /> Mikan Engineering</>}
        intro={
          <>
            <p>
              At Mikan Engineering, we&rsquo;re always looking for talented
              individuals who combine engineering expertise, creativity and
              imagination to develop practical and innovative solutions.
            </p>
            <div className="flex flex-wrap gap-3 pt-5">
              <Button asChild className="group h-14 rounded-none bg-brand-green px-8 text-base font-semibold text-white hover:bg-brand-green/90">
                <a href="#roles">
                  View open roles
                  <ArrowDown className="ml-3 size-4 transition-transform duration-300 group-hover:translate-y-1" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-14 rounded-none border-white/50 bg-transparent px-8 text-base font-semibold text-white hover:bg-white hover:text-foreground">
                <a href="#apply">Send your CV</a>
              </Button>
            </div>
          </>
        }
        image="/media/about-main.jpg"
      />

      {/* ---------- How we hire ---------- */}
      <section className="overflow-hidden bg-background">
        <div className="container grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative pb-16 pr-8 sm:pr-20 md:pb-24">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/5]">
                <Image src="/media/s-consult.jpg" alt="An engineer working on a drawing"
                  fill sizes="(max-width:1024px) 90vw, 560px" className="object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[58%] border-[10px] border-background">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/media/team-review.jpg" alt="An interview in progress"
                    fill sizes="(max-width:1024px) 55vw, 340px" className="object-cover" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">
                Why Mikan
              </span>
            </div>
            <h2 className="mt-5 text-balance font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-4xl">
              Learn the work,<br />not just the software
            </h2>
            <p className="mt-7 text-base font-medium leading-[1.75] text-foreground">
              Our recruitment process focuses on technical competence, practical
              knowledge and problem-solving abilities. Through
              engineering-focused interviews and technical assessments, we
              evaluate candidates based on their skills, capabilities and
              suitability for the role.
            </p>
            <p className="mt-8 border-l-4 border-brand-green pl-6 text-lg font-semibold leading-[1.6] text-foreground">
              We value individuals who are passionate about engineering,
              committed to quality and eager to learn, grow and take on new
              challenges.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Roles + application form ---------- */}
      <CareersClient />
    </>
  );
}

import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Contact: Ireland, Singapore, UAE & India",
  description:
    "Contact Mikan for structural, piping, BIM and process engineering. Offices in Ireland, Singapore, the UAE and India. Send your scope and talk to us.",
  path: "/contact", image: "contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title={<>Let&apos;s talk about<br />your project</>}
        intro="Tell us what you need, where the project is and when you need it. We’ll confirm the scope, identify any missing information and agree on a proposal with you."
        image="/media/steel-frame.jpg"
      />

      {/* ================= Contact cards ================= */}
      <section className="border-b border-border bg-secondary/30 py-16 md:py-20">
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Email */}
            <div className="flex flex-col border border-border bg-background p-8">
              <span className="flex size-14 items-center justify-center bg-brand-green">
                <Mail className="size-6 text-white" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-700 uppercase tracking-wide text-foreground">
                Email us
              </h2>
              <div className="mt-5 space-y-3">
                <a href={`mailto:${site.email}`}
                  className="block text-lg font-semibold text-foreground transition-colors hover:text-brand-green">
                  {site.email}
                </a>
                <a href={`mailto:${site.salesEmail}`}
                  className="block text-lg font-semibold text-foreground transition-colors hover:text-brand-green">
                  {site.salesEmail}
                </a>
                <a href={`mailto:${site.directEmail}`}
                  className="block text-lg font-semibold text-foreground transition-colors hover:text-brand-green">
                  {site.directEmail}
                </a>
              </div>
              <p className="mt-auto pt-6 text-base text-foreground/70">
                General enquiries and quotations.
              </p>
            </div>

            {/* Phone — every office, no exceptions */}
            <div className="flex flex-col border border-border bg-background p-8">
              <span className="flex size-14 items-center justify-center bg-brand-green">
                <Phone className="size-6 text-white" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-700 uppercase tracking-wide text-foreground">
                Call us
              </h2>
              <div className="mt-5 space-y-3">
                {site.phones.filter((p) => p.number).map((p) => (
                  <div key={p.number} className="flex items-baseline gap-3">
                    <span className="w-24 shrink-0 text-sm font-bold uppercase tracking-wide text-brand-green">
                      {p.country}
                    </span>
                    <a href={`tel:${p.number.replace(/[\s()]/g, "")}`}
                      className="text-lg font-semibold tabular-nums text-foreground transition-colors hover:text-brand-green">
                      {p.number}
                    </a>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-6 text-base text-foreground/70">
                Direct lines to our offices.
              </p>
            </div>

            {/* Hours */}
            <div className="flex flex-col border border-border bg-background p-8">
              <span className="flex size-14 items-center justify-center bg-brand-green">
                <Clock className="size-6 text-white" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-700 uppercase tracking-wide text-foreground">
                Working hours
              </h2>
              <div className="mt-5 space-y-3">
                <p className="text-lg font-semibold text-foreground">
                  Monday – Saturday
                </p>
                <p className="text-lg font-semibold tabular-nums text-foreground">
                  08:00 – 20:00
                </p>
              </div>
              <p className="mt-auto pt-6 text-sm font-semibold leading-relaxed text-foreground">
                We offer flexible working hours to accommodate your time zone and
                project requirements. Alternative working arrangements can be
                discussed and agreed in advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Offices ================= */}
      <section className="container py-16 md:py-20">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-brand-green" />
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-green">Our offices</span>
        </div>
        <h2 className="mt-5 font-display text-3xl font-700 uppercase leading-[1.05] text-foreground md:text-4xl">Four locations</h2>

        <ul id="offices" className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {site.offices.map((o) => {
            const emails: readonly string[] = "emails" in o ? o.emails : o.phone ? [] : [site.email, site.directEmail];
            return (
              <li key={o.country} className="bg-background p-6 lg:p-5 xl:p-7">
                <MapPin className="size-6 text-brand-green" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-2xl font-700 uppercase leading-none text-foreground lg:text-xl xl:text-2xl">{o.country}</h3>
                <p className="mt-2 text-sm font-bold leading-snug text-brand-green">{o.role}</p>
                <address className="mt-4 text-[15px] font-medium not-italic leading-relaxed text-foreground lg:text-sm xl:text-[15px]">
                  {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>

                <div className="mt-5 space-y-2.5 border-t border-border pt-5 text-[15px] font-semibold text-foreground lg:text-sm xl:text-[15px]">
                  {o.phone && (
                    <a href={`tel:${o.phone.replace(/[\s()]/g, "")}`} className="flex items-center gap-2.5 tabular-nums transition-colors hover:text-brand-green">
                      <Phone className="size-4 shrink-0 text-brand-green" /> {o.phone}
                    </a>
                  )}
                  {emails.map((m) => (
                    <a key={m} href={`mailto:${m}`} className="flex items-center gap-2.5 transition-colors hover:text-brand-green">
                      <Mail className="size-4 shrink-0 text-brand-green" /> <span className="min-w-0 break-words">{m}</span>
                    </a>
                  ))}
                  {o.uen && (
                    <p className="flex items-center gap-2.5 font-medium">
                      <Building2 className="size-4 shrink-0 text-brand-green" /> <span className="min-w-0 break-words">{o.uen}</span>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 bg-foreground px-6 py-4 text-background xl:px-7">
          <h3 className="text-[15px] font-bold">Certified to</h3>
          <ul className="flex flex-wrap gap-2">
            {["ISO 9001", "ISO 14001", "ISO 19650", "bizSAFE Level 4"].map((code) => (
              <li key={code} className="border border-background/25 px-3 py-1.5 text-sm font-bold">{code}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= Enquiry, the same panel as the popup ================= */}
      <section id="enquiry" className="scroll-mt-24 border-t border-border bg-secondary/40 lg:scroll-mt-36">
        <div className="container py-16 md:py-20">
          <div className="mx-auto max-w-[72rem]">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

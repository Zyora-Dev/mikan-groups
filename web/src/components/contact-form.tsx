"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { Button } from "@/components/ui/button";

/** The Contact page's form. Arriving from a project fills in the service and
 *  project, and from a project category the service alone. */
export function ContactForm() {
  return (
    <Suspense fallback={<Enquiry />}>
      <FromProject />
    </Suspense>
  );
}

function FromProject() {
  const q = useSearchParams();
  const service = q.get("service") ?? "", project = q.get("project") ?? "";
  return <Enquiry key={`${service}|${project}`} service={service} project={project} />;
}

function Enquiry({ service, project }: { service?: string; project?: string }) {
  const [done, setDone] = useState(false);
  const thanks = useRef<HTMLDivElement>(null);

  // The message is shorter than the form it replaces, so bring it into view.
  useEffect(() => {
    if (done) thanks.current?.scrollIntoView({ block: "center" });
  }, [done]);

  if (done) {
    return (
      <div ref={thanks} role="status" className="flex flex-col items-center gap-5 border border-border bg-white px-6 py-20 text-center text-[#112632]">
        <CheckCircle2 className="size-14 animate-pop text-brand-green" />
        <h2 className="text-2xl font-bold leading-tight">Thank you, we received it</h2>
        <p className="max-w-md text-base font-medium leading-relaxed">
          Our engineers will review your enquiry and reply to you by email.
        </p>
        <Button className="mt-2 h-12 rounded-none bg-[#00794e] px-8 font-semibold text-white hover:bg-[#00633f]" onClick={() => setDone(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <EnquiryPanel kind="contact" service={service} project={project} onDone={() => setDone(true)} className="border border-border"
      heading={<h2 className="mt-1.5 text-[1.75rem] font-bold leading-tight">Tell us about your project</h2>} />
  );
}

"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { FormTrap } from "@/components/form-trap";
import { PrivacyNotice } from "@/components/privacy-notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, submitLead } from "@/lib/api";

type Status = "idle" | "sending" | "sent";
type Errors = Partial<Record<"name" | "email" | "message" | "form", string>>;

/** Arriving from a project fills in the service and project, and from a
 *  project category the service alone. */
export function ContactForm() {
  return (
    <Suspense fallback={<EnquiryForm />}>
      <FromProject />
    </Suspense>
  );
}

function FromProject() {
  const q = useSearchParams();
  const service = q.get("service") ?? "", project = q.get("project") ?? "";
  return <EnquiryForm key={`${service}|${project}`} service={service} project={project} />;
}

function EnquiryForm({ service = "", project = "" }: { service?: string; project?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!email) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!message) next.message = "Tell us briefly what you need.";

    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      await submitLead("contact", fd);
      setStatus("sent");
    } catch (e) {
      setErrors({ form: e instanceof ApiError ? e.message : "We couldn't send this. Please try again." });
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-5 border border-brand-green/30 bg-brand-green/5 p-9">
        <CheckCircle2 className="size-10 text-brand-green" />
        <div>
          <h3 className="font-display text-2xl font-700 uppercase">Thank you, we received it</h3>
          <p className="mt-3 text-base font-medium leading-relaxed text-foreground">
            Our engineers will review your enquiry and reply to you by email.
          </p>
        </div>
        <Button
          variant="outline"
          className="h-11 rounded-none"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const about = (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field id="service" label="Service required">
        <Input id="service" name="service" defaultValue={service}
          className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
      </Field>
      <Field id="project" label="Project reference">
        <Input id="project" name="project" defaultValue={project}
          className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
      </Field>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <FormTrap />
      {/* From a project or category page these come first, so the choice is in view. */}
      {(project || service) && about}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          <Input id="name" name="name"
            className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
        </Field>
        <Field id="company" label="Company">
          <Input id="company" name="company"
            className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <Input id="email" name="email" type="email"
            className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
        </Field>
        <Field id="phone" label="Phone">
          <Input id="phone" name="phone" type="tel"
            className="h-14 rounded-none border-foreground/70 bg-background text-base font-medium" />
        </Field>
      </div>

      {!project && !service && about}

      <Field id="message" label="Project details" required error={errors.message}>
        <Textarea
          id="message"
          name="message"
          rows={6}
          className="resize-none rounded-none border-foreground/70 bg-background text-base font-medium"
        />
      </Field>
      <p className="text-[15px] font-medium leading-relaxed text-foreground">
        Do you have drawings or models to send? Tell us here, and we&apos;ll
        arrange a secure transfer after first contact.
      </p>

      {errors.form && <p role="alert" className="text-sm font-semibold text-destructive">{errors.form}</p>}

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <Button
          type="submit"
          disabled={status === "sending"}
          className="group h-14 rounded-none bg-brand-green px-8 text-base font-semibold text-white hover:bg-brand-green/90 disabled:opacity-70"
        >
          {status === "sending" ? (
            <>Sending <Loader2 className="ml-3 size-4 animate-spin" /></>
          ) : (
            <>Send enquiry <ArrowRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1" /></>
          )}
        </Button>
        <p className="text-sm font-medium leading-relaxed text-foreground/75">
          We reply within one business day.<br />Your details are never shared.
        </p>
      </div>

      <PrivacyNotice />
    </form>
  );
}

function Field({
  id, label, required, error, children,
}: {
  id: string; label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="space-y-2.5">
      <Label htmlFor={id} className="text-sm font-bold uppercase tracking-wide text-foreground">
        {label}
        {required && <span className="ml-1 text-brand-green">*</span>}
      </Label>
      {children}
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { ArrowRight, Loader2, Paperclip, X } from "lucide-react";
import { FormTrap } from "@/components/form-trap";
import { PrivacyNotice } from "@/components/privacy-notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, submitLead } from "@/lib/api";
import { consultation, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Layout, wording and colours follow the client's own design. */
const FIELD = "rounded-none border-[#b9c4c8] text-[15px] font-medium shadow-none transition-colors hover:border-[#7da69d] focus-visible:border-[#007754] focus-visible:ring-[#007754] md:text-[15px]";
const MAX_MB = 10;
const TYPES = /\.(pdf|jpe?g|png)$/i;
export const MEETING = "I'd like a phone call or online meeting.\nPreferred date: \nTime: \nTime zone: ";

const size = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** The consultation offer and the enquiry form, side by side. One component
 *  for the popup and the Contact page, so the two always match. */
export function EnquiryPanel({
  kind, heading, onDone, meeting = false, service = "", project = "", stickyHeading = false, className,
}: {
  /** Which form it is in the leads list, and the prefix of its field ids. */
  kind: "quote" | "contact";
  heading: React.ReactNode;
  onDone: () => void;
  meeting?: boolean; service?: string; project?: string;
  /** For the popup, where the form scrolls under the close button. */
  stickyHeading?: boolean;
  className?: string;
}) {
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const requirements = useRef<HTMLTextAreaElement>(null);

  function add(list: FileList | null) {
    setDragging(false);
    if (!list?.length || sending) return;
    const fresh = [...list].filter((f) => !files.some((o) => o.name === f.name && o.size === f.size));
    const next = [...files, ...fresh.filter((f) => TYPES.test(f.name))];
    if (next.length > 10) return setErr("Please attach up to 10 files.");
    if (next.reduce((n, f) => n + f.size, 0) > MAX_MB * 1024 * 1024) {
      return setErr(`The attachments must be under ${MAX_MB} MB in total.`);
    }
    setErr(fresh.every((f) => TYPES.test(f.name)) ? null : "Please attach PDF, JPG or PNG files only.");
    setFiles(next);
  }

  /** Saved with the enquiry like any other message, so it cannot be missed. */
  function askForMeeting() {
    const box = requirements.current;
    if (!box) return;
    if (!box.value.includes("Preferred date:")) {
      box.value = box.value.trim() ? `${box.value.trim()}\n\n${MEETING}` : MEETING;
      box.rows = Math.min(8, box.value.split("\n").length + 1);
    }
    const at = box.value.indexOf("Preferred date: ") + "Preferred date: ".length;
    box.focus();
    box.setSelectionRange(at, at);
    box.scrollIntoView({ block: "center" });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (!get("name") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) {
      setErr("Please add your name and a valid email address.");
      return;
    }
    files.forEach((f) => fd.append("attachments", f));
    setErr(null);
    setSending(true);
    try {
      await submitLead(kind, fd);
      onDone();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : "We couldn't send this. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div data-files={files.length}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false); }}
      onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}
      className={cn("grid bg-white text-[#112632] md:grid-cols-[2fr_3fr]", className)}>
      {/* ---------- Enquiry form ---------- */}
      <div className="px-6 pb-7 sm:px-10 sm:pb-8 md:order-2">
        <div className={cn("-mx-1 bg-white px-1 pb-4 pt-6 sm:pt-8", stickyHeading && "sticky top-0 z-[5]")}>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007754]">Mikan Engineering</p>
          {heading}
        </div>

        <form onSubmit={submit} noValidate className="grid gap-x-5 gap-y-[1.125rem] sm:grid-cols-2">
          <FormTrap />
          {/* Carried over from the project or category page, and editable. */}
          {(service || project) && (
            <>
              <Row id={`${kind}-service`} label="Service required">
                <Input id={`${kind}-service`} name="service" defaultValue={service} className={cn(FIELD, "h-11 px-3.5")} />
              </Row>
              <Row id={`${kind}-project`} label="Project reference">
                <Input id={`${kind}-project`} name="project" defaultValue={project} className={cn(FIELD, "h-11 px-3.5")} />
              </Row>
            </>
          )}
          <Row id={`${kind}-company`} label="Company name">
            <Input id={`${kind}-company`} name="company" autoComplete="organization" className={cn(FIELD, "h-11 px-3.5")} />
          </Row>
          <Row id={`${kind}-name`} label="Your name">
            <Input id={`${kind}-name`} name="name" autoComplete="name" className={cn(FIELD, "h-11 px-3.5")} />
          </Row>
          <Row id={`${kind}-phone`} label="Mobile number">
            <Input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="Include country code" className={cn(FIELD, "h-11 px-3.5")} />
          </Row>
          <Row id={`${kind}-email`} label="Email address">
            <Input id={`${kind}-email`} name="email" type="email" autoComplete="email" className={cn(FIELD, "h-11 px-3.5")} />
          </Row>
          <div className="sm:col-span-2">
            <Row id={`${kind}-requirements`} label="Your requirements">
              <Textarea ref={requirements} id={`${kind}-requirements`} name="message" rows={meeting ? 5 : 3} defaultValue={meeting ? MEETING : undefined} placeholder="Briefly tell us what you need and when."
                className={cn(FIELD, "min-h-0 resize-none px-3.5 py-2.5")} />
            </Row>
          </div>

          <div className="sm:col-span-2">
            <p id={`${kind}-files`} className="text-sm font-bold leading-none">
              Attachments <span className="font-medium text-[#4c616e]">(optional)</span>
            </p>
            <label className={cn(
              "mt-2 flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 border border-dashed px-3.5 py-3 transition-colors focus-within:ring-2 focus-within:ring-[#007754]",
              dragging ? "border-[#007754] bg-[#d9f2e7]" : "border-[#7da69d] bg-[#f4faf8] hover:bg-[#e8f5f0]"
            )}>
              <span className="flex items-center gap-2.5 text-sm font-bold text-[#007754]">
                <Paperclip className="size-4 shrink-0" /> Choose files or drop them here
              </span>
              <span className="text-[13px] font-medium text-[#4c616e] sm:ml-auto">PDF, JPG or PNG · {MAX_MB} MB total</span>
              <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" aria-labelledby={`${kind}-files`} className="sr-only"
                onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
            </label>
            {files.length > 0 && (
              <ul className="mt-2 divide-y divide-[#c4d5d5] border border-[#c4d5d5]">
                {files.map((f) => (
                  <li key={f.name + f.size} className="flex items-center gap-3 pl-3.5 text-sm font-semibold">
                    <span className="min-w-0 flex-1 truncate">{f.name}</span>
                    <span className="shrink-0 font-medium text-[#4c616e]">{size(f.size)}</span>
                    <button type="button" aria-label={`Remove ${f.name}`} disabled={sending}
                      onClick={() => { setFiles((l) => l.filter((x) => x !== f)); setErr(null); }}
                      className="flex size-10 shrink-0 items-center justify-center transition-colors hover:text-destructive">
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {err && <p role="alert" className="text-sm font-semibold text-destructive sm:col-span-2">{err}</p>}

          <Button type="submit" disabled={sending}
            className="group mt-0.5 h-12 w-full rounded-none bg-[#00794e] text-[15px] font-bold text-white hover:bg-[#00633f] sm:col-span-2">
            {sending ? "Sending" : "Send enquiry"}
            {sending
              ? <Loader2 className="ml-2.5 size-4 animate-spin" />
              : <ArrowRight className="ml-2.5 size-4 transition-transform duration-300 group-hover:translate-x-1" />}
          </Button>
        </form>

        <p className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-sm font-medium">
          Prefer email?
          {[site.salesEmail, site.directEmail].map((m) => (
            <a key={m} href={`mailto:${m}`} className="font-bold text-[#007754] underline-offset-4 hover:underline">{m}</a>
          ))}
        </p>
        <PrivacyNotice className="mt-2.5 text-center text-[#4c616e]" />
      </div>

      {/* ---------- Initial consultation ---------- */}
      <div className="flex flex-col justify-center bg-[#112632] p-6 text-white sm:p-10 md:order-1">
        <h3 className="text-balance text-[1.75rem] font-bold leading-[1.2]">{consultation.title}</h3>
        <p className="mt-3 text-[15px] font-bold leading-snug text-[#66eab0]">{consultation.offer}</p>
        <div className="mt-6 space-y-4 text-[15px] font-medium leading-[1.7]">
          {consultation.body.map((p) => <p key={p}>{p}</p>)}
        </div>
        <a href={`mailto:${site.salesEmail}`}
          className="mt-8 flex h-12 items-center justify-center bg-[#007e55] text-[15px] font-bold text-white transition-colors hover:bg-[#00945f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          Email our team
        </a>
        <button type="button" onClick={askForMeeting}
          className="mt-3 flex h-12 items-center justify-center border border-[#a1c8c2] text-[15px] font-bold text-white transition-colors hover:bg-white hover:text-[#112632] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          Request a call or meeting
        </button>
      </div>
    </div>
  );
}

function Row({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="block text-sm font-bold leading-none text-[#112632]">{label}</Label>
      {children}
    </div>
  );
}

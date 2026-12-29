"use client";

import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import { FormTrap } from "@/components/form-trap";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, submitLead } from "@/lib/api";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Layout, wording and colours follow the client's own design of this popup. */
const FIELD = "h-11 rounded-none border-[#a9b5b9] text-base font-medium";
const MAX_MB = 10;
const TYPES = /\.(pdf|jpe?g|png)$/i;
const MEETING = "I'd like a phone call or online meeting.\nPreferred date: \nTime: \nTime zone: ";

const size = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** The one popup behind every "Talk to us" button. Clicking beside it does
 *  nothing, so a half-written enquiry is not lost by accident. */
export function QuoteDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const requirements = useRef<HTMLTextAreaElement>(null);

  function reset() {
    setDone(false);
    setErr(null);
    setFiles([]);
  }

  /** True once the visitor has typed or attached anything. */
  const started = () =>
    files.length > 0 ||
    [...(form.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type=file]), textarea") ?? [])]
      .some((f) => f.value.trim());

  function add(list: FileList | null) {
    setDragging(false);
    if (!list?.length || done || sending) return;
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
      await submitLead("quote", fd);
      setDone(true);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : "We couldn't send this. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) window.setTimeout(reset, 300); }}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => { if (!done && started()) e.preventDefault(); }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false); }}
        onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}
        className={cn(
          "block w-[calc(100vw-1.5rem)] overflow-hidden rounded-none border-0 p-0 text-[#112632] sm:rounded-none",
          "[&>button]:right-2 [&>button]:top-2 [&>button]:z-10 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-none [&>button]:bg-white [&>button]:text-[#112632] [&>button]:opacity-100 [&>button]:hover:bg-secondary [&>button>svg]:size-6",
          done ? "max-w-xl" : "max-w-[64.5rem]"
        )}>
        {done ? (
          <div className="flex flex-col items-center gap-5 px-6 py-14 text-center sm:px-10">
            <CheckCircle2 className="size-14 animate-pop text-brand-green" />
            <DialogTitle className="text-2xl font-bold leading-tight tracking-normal">Thank you, we received it</DialogTitle>
            <DialogDescription className="max-w-md text-base font-medium leading-relaxed text-[#112632]">
              Our engineers will review your enquiry and reply to you by email.
            </DialogDescription>
            <Button className="mt-2 h-12 rounded-none bg-[#00794e] px-8 font-semibold text-white hover:bg-[#00633f]" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <div className="grid max-h-[94dvh] overflow-y-auto md:grid-cols-[2fr_3fr]">
            {/* ---------- Quotation form ---------- */}
            <div className="p-6 sm:p-8 md:order-2">
              <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#007754]">Mikan Engineering</p>
              <DialogTitle className="mt-1 pr-10 text-[1.75rem] font-bold leading-tight tracking-normal">How can we help?</DialogTitle>
              <DialogDescription className="sr-only">Send Mikan an enquiry</DialogDescription>

              <form ref={form} onSubmit={submit} noValidate className="mt-4 grid gap-x-4 gap-y-3.5 sm:grid-cols-2">
                <FormTrap />
                <Row id="quote-company" label="Company name">
                  <Input id="quote-company" name="company" autoComplete="organization" className={FIELD} />
                </Row>
                <Row id="quote-name" label="Your name">
                  <Input id="quote-name" name="name" autoComplete="name" className={FIELD} />
                </Row>
                <Row id="quote-phone" label="Mobile number">
                  <Input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include country code" className={FIELD} />
                </Row>
                <Row id="quote-email" label="Email address">
                  <Input id="quote-email" name="email" type="email" autoComplete="email" className={FIELD} />
                </Row>
                <div className="sm:col-span-2">
                  <Row id="quote-requirements" label="Your requirements">
                    <Textarea ref={requirements} id="quote-requirements" name="message" rows={2} placeholder="Briefly tell us what you need and when."
                      className="min-h-[4.25rem] resize-y rounded-none border-[#a9b5b9] text-base font-medium" />
                  </Row>
                </div>

                <div className="sm:col-span-2">
                  <p id="quote-files" className="text-[15px] font-bold leading-none">
                    Attachments <span className="text-sm font-medium text-[#4c616e]">(optional)</span>
                  </p>
                  <label className={cn(
                    "mt-2 flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 border border-dashed px-3.5 py-3 transition-colors focus-within:ring-2 focus-within:ring-[#007754]",
                    dragging ? "border-[#007754] bg-[#d9f2e7]" : "border-[#7da69d] bg-[#f4faf8] hover:bg-[#e8f5f0]"
                  )}>
                    <span className="flex items-center gap-2.5 text-[15px] font-bold text-[#007754]">
                      <Paperclip className="size-4 shrink-0" /> Choose files or drop them here
                    </span>
                    <span className="text-sm font-medium text-[#4c616e] sm:ml-auto">PDF, JPG or PNG · {MAX_MB} MB total</span>
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" aria-labelledby="quote-files" className="sr-only"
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
                  <p className="mt-2 text-sm font-medium leading-snug text-[#4c616e]">
                    For CAD files, 3D models or confidential documents, ask us for a secure transfer link.
                  </p>
                </div>

                {err && <p role="alert" className="text-sm font-semibold text-destructive sm:col-span-2">{err}</p>}

                <Button type="submit" disabled={sending}
                  className="group h-12 w-full rounded-none bg-[#00794e] text-base font-bold text-white hover:bg-[#00633f] sm:col-span-2">
                  {sending ? "Sending" : "Send enquiry"}
                  {sending
                    ? <Loader2 className="ml-2.5 size-4 animate-spin" />
                    : <ArrowRight className="ml-2.5 size-4 transition-transform duration-300 group-hover:translate-x-1" />}
                </Button>
              </form>

              <p className="mt-3.5 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-sm font-medium">
                Prefer email?
                {[site.salesEmail, site.directEmail].map((m) => (
                  <a key={m} href={`mailto:${m}`} className="font-bold text-[#007754] underline-offset-4 hover:underline">{m}</a>
                ))}
              </p>
            </div>

            {/* ---------- Initial consultation ---------- */}
            <div className="flex flex-col justify-center bg-[#112632] p-6 text-white sm:p-8 md:order-1">
              <h3 className="text-[1.75rem] font-bold leading-[1.25] md:text-[2rem]">Looking for engineering advice?</h3>
              <p className="mt-3 text-base font-bold leading-snug text-[#66eab0]">Start with a free initial consultation.</p>
              <p className="mt-5 text-[15px] font-medium leading-[1.65]">
                Tell us what you’re planning and what you need to decide before
                you proceed. We’ll review your enquiry, identify any missing
                information and suggest the next steps.
              </p>
              <p className="mt-4 text-[15px] font-medium leading-[1.65]">
                We can reply by email or arrange a phone call or online meeting.
                If you’d like to talk, share your preferred date, time and time
                zone. We’ll confirm by email.
              </p>
              <a href={`mailto:${site.salesEmail}`}
                className="mt-7 flex h-11 items-center justify-center bg-[#007e55] text-[15px] font-bold text-white transition-colors hover:bg-[#00945f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Email our team
              </a>
              <button type="button" onClick={askForMeeting}
                className="mt-3 flex h-11 items-center justify-center border border-[#a1c8c2] text-[15px] font-bold text-white transition-colors hover:bg-white hover:text-[#112632] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Request a call or meeting
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="block text-[15px] font-bold leading-none text-[#112632]">{label}</Label>
      {children}
    </div>
  );
}

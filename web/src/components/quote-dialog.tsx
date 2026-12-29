"use client";

import { useState } from "react";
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

const FIELD = "h-12 rounded-none border-foreground/40 text-base font-medium";

const MAX_MB = 10;
const TYPES = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png", ".dwg", ".dxf", ".zip"];

/** The one short enquiry form behind every "Request a quote" button. */
export function QuoteDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  function reset() {
    setDone(false);
    setErr(null);
    setFile(null);
  }

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = ""; // so the same file can be chosen again
    if (!f) return;
    if (!TYPES.some((t) => f.name.toLowerCase().endsWith(t))) {
      setErr("Attach a PDF, Word, Excel, image, DWG, DXF or ZIP file.");
    } else if (f.size > MAX_MB * 1024 * 1024) {
      setErr(`The attachment must be under ${MAX_MB} MB.`);
    } else {
      setErr(null);
      setFile(f);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (!get("name") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) {
      setErr("Please add your name and a valid email address.");
      return;
    }
    if (file) fd.set("attachment", file);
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

      <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto rounded-none p-6 sm:max-w-2xl sm:rounded-none sm:p-9">
        {done ? (
          <div className="flex flex-col items-center gap-5 py-6 text-center">
            <CheckCircle2 className="size-14 animate-pop text-brand-green" />
            <DialogTitle className="text-2xl font-bold leading-tight tracking-normal">Thank you, we received it</DialogTitle>
            <DialogDescription className="max-w-md text-base font-medium leading-relaxed text-foreground">
              Our engineers will review your enquiry and reply to you by email.
            </DialogDescription>
            <Button className="mt-2 h-12 rounded-none bg-brand-green px-8 font-semibold text-white hover:bg-brand-green/90" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-brand-green">Mikan Engineering</p>
            <DialogTitle className="mt-2 text-3xl font-bold leading-tight tracking-normal text-foreground">How can we help?</DialogTitle>
            <DialogDescription className="sr-only">Send Mikan an enquiry</DialogDescription>

            <form onSubmit={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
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
                  <Textarea id="quote-requirements" name="message" rows={4} placeholder="Briefly tell us what you need."
                    className="resize-none rounded-none border-foreground/40 text-base font-medium" />
                </Row>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <p id="quote-file-label" className="text-[15px] font-bold leading-none text-foreground">Attachment</p>
                <div className="relative flex min-h-12 items-center gap-3 border border-foreground/40 pl-3.5 focus-within:ring-2 focus-within:ring-brand-green">
                  <Paperclip className="size-4 shrink-0 text-brand-green" />
                  <label className="min-w-0 flex-1 cursor-pointer py-3 text-base font-medium leading-snug text-foreground">
                    <span className={file ? "block truncate font-semibold" : "font-bold text-brand-green"}>{file ? file.name : "Choose a file"}</span>
                    <input type="file" accept={TYPES.join(",")} onChange={pick} aria-labelledby="quote-file-label" aria-describedby="quote-file-hint" className="sr-only" />
                  </label>
                  {file && (
                    <button type="button" onClick={() => setFile(null)} aria-label={`Remove ${file.name}`}
                      className="flex size-12 shrink-0 items-center justify-center text-foreground transition-colors hover:text-destructive">
                      <X className="size-4" />
                    </button>
                  )}
                </div>
                <p id="quote-file-hint" className="text-sm font-medium leading-snug text-foreground/80">
                  PDF, Word, Excel, image, DWG, DXF or ZIP, up to {MAX_MB} MB
                </p>
              </div>

              {err && <p role="alert" className="text-sm font-semibold text-destructive sm:col-span-2">{err}</p>}

              <Button type="submit" disabled={sending}
                className="group h-13 w-full rounded-none bg-brand-green text-base font-semibold text-white hover:bg-brand-green/90 sm:col-span-2">
                Send enquiry
                {sending
                  ? <Loader2 className="ml-2.5 size-4 animate-spin" />
                  : <ArrowRight className="ml-2.5 size-4 transition-transform duration-300 group-hover:translate-x-1" />}
              </Button>
            </form>

            <p className="mt-5 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-sm font-medium text-foreground">
              Prefer email?
              {[site.salesEmail, site.directEmail].map((m) => (
                <a key={m} href={`mailto:${m}`} className="font-bold text-brand-green underline-offset-4 hover:underline">{m}</a>
              ))}
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[15px] font-bold text-foreground">{label}</Label>
      {children}
    </div>
  );
}

"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

const FIELD = "h-12 rounded-none border-foreground/40 text-base font-medium";

/** The one short enquiry form behind every "Request a quote" button. */
export function QuoteDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  function reset() {
    setDone(false);
    setErr(null);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const name = get("name"), email = get("email");
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Please add your name and a valid email address.");
      return;
    }
    setErr(null);
    setSending(true);
    const body = [
      `Company name: ${get("company") || "—"}`,
      `Name: ${name}`,
      `Mobile number: ${get("phone") || "—"}`,
      `Email address: ${email}`,
      "",
      "Requirements:",
      get("requirements") || "—",
    ].join("\n");
    // Handed to the visitor's own mail app, as before.
    window.setTimeout(() => {
      window.location.href =
        `mailto:${site.salesEmail}?subject=${encodeURIComponent(`Quote request — ${name}`)}&body=${encodeURIComponent(body)}`;
      setSending(false);
      setDone(true);
    }, 500);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) window.setTimeout(reset, 300); }}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto rounded-none p-6 sm:max-w-2xl sm:rounded-none sm:p-9">
        {done ? (
          <div className="flex flex-col items-center gap-5 py-6 text-center">
            <CheckCircle2 className="size-14 animate-pop text-brand-green" />
            <DialogTitle className="text-2xl font-bold leading-tight tracking-normal">Your request is ready</DialogTitle>
            <DialogDescription className="max-w-md text-base font-medium leading-relaxed text-foreground">
              We&apos;ve opened a pre-filled email to <span className="font-bold">{site.salesEmail}</span>. Please send it from your mail app.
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
                  <Textarea id="quote-requirements" name="requirements" rows={4} placeholder="Briefly tell us what you need."
                    className="resize-none rounded-none border-foreground/40 text-base font-medium" />
                </Row>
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

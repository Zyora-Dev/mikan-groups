"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";

const FIELD = "rounded-lg border-white/15 bg-neutral-950 text-sm font-medium text-white placeholder:text-white/40";

/** Subject and message. Asks for an address too unless `to` is given. */
export function EmailCompose({ to, subject = "", disabled, send, onDone }: {
  to?: string; subject?: string; disabled?: boolean;
  send: (to: string, subject: string, message: string) => Promise<unknown>;
  onDone?: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, fd = new FormData(form);
    const address = to ?? String(fd.get("to"));
    setBusy(true);
    setResult(null);
    try {
      await send(address, String(fd.get("subject")), String(fd.get("message")));
      form.reset();
      setResult({ ok: true, text: `Sent to ${address}.` });
    } catch (err) {
      setResult({ ok: false, text: err instanceof ApiError ? err.message : "Could not send." });
    } finally {
      setBusy(false);
      onDone?.();
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3">
      {!to && <Input name="to" type="email" required aria-label="To" placeholder="To" className={cn(FIELD, "h-11")} />}
      <Input name="subject" required maxLength={200} defaultValue={subject} aria-label="Subject" placeholder="Subject" className={cn(FIELD, "h-11")} />
      <Textarea name="message" required maxLength={8000} rows={6} aria-label="Message" placeholder="Message" className={cn(FIELD, "p-3 md:text-sm")} />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy || disabled}
          className="h-11 rounded-lg bg-brand-green px-6 font-semibold text-white hover:bg-brand-green/90">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <><Send className="mr-2 size-4" /> Send email</>}
        </Button>
        {disabled && <p className="text-xs font-medium text-white/55">Switch email on first.</p>}
        {result && (
          <p role="status" className={cn("text-sm font-semibold", result.ok ? "text-brand-green" : "text-brand-ember")}>{result.text}</p>
        )}
      </div>
    </form>
  );
}

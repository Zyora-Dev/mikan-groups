"use client";

import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { EnquiryPanel, MEETING } from "@/components/enquiry-panel";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** The one popup behind every "Talk to our team" button. Clicking beside it does
 *  nothing, so a half-written enquiry is not lost by accident. `meeting`
 *  opens it with the lines for asking for a call already in place. */
export function QuoteDialog({ children, meeting = false }: { children: React.ReactNode; meeting?: boolean }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const content = useRef<HTMLDivElement>(null);

  /** True once the visitor has typed or attached anything. */
  const started = () =>
    !!content.current?.querySelector('[data-files]:not([data-files="0"])') ||
    [...(content.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type=file]), textarea") ?? [])]
      .some((f) => f.value.trim() && f.value !== MEETING);

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) window.setTimeout(() => setDone(false), 300); }}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent ref={content}
        onInteractOutside={(e) => e.preventDefault()}
        // Start calm: no field is lit up before the visitor chooses one.
        onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus(); }}
        onEscapeKeyDown={(e) => { if (!done && started()) e.preventDefault(); }}
        className={cn(
          "block w-[calc(100vw-1.5rem)] overflow-hidden rounded-none border-0 p-0 text-[#112632] shadow-2xl focus:outline-none sm:rounded-none",
          "[&>button]:right-3 [&>button]:top-3 [&>button]:z-10 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-none [&>button]:bg-white [&>button]:text-[#112632] [&>button]:opacity-100 [&>button]:hover:bg-secondary [&>button>svg]:size-5",
          done ? "max-w-xl" : "max-w-[67.5rem]"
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
          <EnquiryPanel kind="quote" meeting={meeting} onDone={() => setDone(true)} stickyHeading className="max-h-[94dvh] overflow-y-auto"
            heading={
              <>
                <DialogTitle className="mt-1.5 pr-10 text-[1.75rem] font-bold leading-tight tracking-normal">How can we help?</DialogTitle>
                <DialogDescription className="sr-only">Send Mikan an enquiry</DialogDescription>
              </>
            } />
        )}
      </DialogContent>
    </Dialog>
  );
}

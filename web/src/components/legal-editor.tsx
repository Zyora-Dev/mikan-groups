"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ExternalLink, Heading2, Heading3, List, Loader2 } from "lucide-react";
import { LegalText } from "@/components/legal-text";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, type LegalPage, api } from "@/lib/api";
import { formatDateTime } from "@/lib/project-ui";
import { legalPages } from "@/lib/site";
import { cn } from "@/lib/utils";

const TOOLS = [
  { label: "Heading", mark: "# ", Icon: Heading2 },
  { label: "Small heading", mark: "## ", Icon: Heading3 },
  { label: "Bullet list", mark: "- ", Icon: List },
];

export function LegalEditor() {
  const [slug, setSlug] = useState<string>(legalPages[0].slug);
  const [saved, setSaved] = useState<Record<string, LegalPage>>({});
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    Promise.all(legalPages.map((p) => api.pages.get(p.slug)))
      .then((rows) => {
        setSaved(Object.fromEntries(rows.map((r) => [r.slug, r])));
        setDraft(Object.fromEntries(rows.map((r) => [r.slug, r.content])));
      })
      .catch(() => setNote({ ok: false, text: "Could not load the pages. Refresh to try again." }));
  }, []);

  const page = saved[slug], text = draft[slug] ?? "";
  const changed = (s: string) => !!saved[s] && draft[s].trim() !== saved[s].content;
  const anyChanged = legalPages.some((p) => changed(p.slug));

  // Closing the tab must not throw away unpublished text without asking.
  useEffect(() => {
    if (!anyChanged) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [anyChanged]);

  /** Marks every selected line, or clears the mark if they all have it. */
  function apply(mark: string) {
    const el = box.current;
    if (!el) return;
    const from = el.selectionStart ? text.lastIndexOf("\n", el.selectionStart - 1) + 1 : 0;
    const end = text.indexOf("\n", el.selectionEnd);
    const to = end < 0 ? text.length : end;
    const lines = text.slice(from, to).split("\n");
    const has = lines.every((l) => !l.trim() || l.startsWith(mark));
    const next = lines
      .map((l) => (l.trim() || lines.length === 1 ? (has && l.trim() ? "" : mark) + l.replace(/^(##?|-)\s+/, "") : l))
      .join("\n");
    // Update the box at once, so the selection is put back on the right lines
    // and never lands on top of a newer one.
    flushSync(() => setDraft((d) => ({ ...d, [slug]: text.slice(0, from) + next + text.slice(to) })));
    setNote(null);
    el.focus();
    el.setSelectionRange(from, from + next.length);
  }

  async function publish() {
    setBusy(true);
    setNote(null);
    try {
      const row = await api.pages.save(slug, text);
      setSaved((s) => ({ ...s, [slug]: row }));
      setDraft((d) => ({ ...d, [slug]: row.content }));
      setNote({ ok: true, text: row.content ? "Published on the website." : "Text removed. The website now says the page will be published soon." });
    } catch (e) {
      setNote({ ok: false, text: e instanceof ApiError ? e.message : "Could not publish. Your text is still here." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-700 uppercase leading-none text-white">Legal pages</h1>
        <p className="mt-2.5 text-sm font-medium text-white/60">Paste the text, then publish. The website updates straight away.</p>
      </header>

      <div className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-white/10" role="tablist">
        {legalPages.map((p) => (
          <button key={p.slug} role="tab" aria-selected={slug === p.slug} onClick={() => { setSlug(p.slug); setNote(null); }}
            className={cn("shrink-0 whitespace-nowrap border-b-2 px-3 py-3 text-sm font-bold transition-colors sm:px-4",
              slug === p.slug ? "border-brand-green text-white" : "border-transparent text-white/60 hover:text-white")}>
            {p.title}
            {changed(p.slug) && <span className="ml-2 text-brand-orange">(not published)</span>}
          </button>
        ))}
      </div>

      {!page ? (
        note ? <p role="alert" className="text-sm font-semibold text-brand-ember">{note.text}</p>
             : <div className="h-96 animate-pulse rounded-xl bg-neutral-900" />
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-2">
            <section className="min-w-0">
              <div className="flex flex-wrap gap-2">
                {TOOLS.map(({ label, mark, Icon }) => (
                  <button key={mark} type="button" onClick={() => apply(mark)}
                    className="flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm font-semibold text-white transition-colors hover:border-brand-green">
                    <Icon className="size-4 text-brand-green" /> {label}
                  </button>
                ))}
              </div>
              <Textarea ref={box} value={text} maxLength={60000} aria-label={`${page.title} text`}
                onChange={(e) => { setDraft((d) => ({ ...d, [slug]: e.target.value })); setNote(null); }}
                placeholder="Paste the text here. Leave an empty line between paragraphs."
                className="mt-3 h-[34rem] resize-y rounded-lg border-white/15 bg-neutral-900 p-4 text-[15px] font-medium leading-relaxed text-white placeholder:text-white/50 md:text-[15px]" />
              <p className="mt-2 text-xs font-medium text-white/60">Select a line and use the buttons above to make it a heading or a list. Web and email addresses become links.</p>
            </section>

            <section className="min-w-0">
              <h2 className="flex h-10 items-center text-sm font-bold text-white">How it will look</h2>
              <div className="mt-3 h-[34rem] overflow-y-auto rounded-lg bg-white p-6 text-neutral-950 sm:p-8">
                {text.trim() ? <LegalText content={text} /> : <p className="text-sm font-medium">Nothing written yet.</p>}
              </div>
            </section>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5">
            <Button onClick={publish} disabled={busy || !changed(slug)} className="h-11 rounded-lg bg-brand-green px-7 font-semibold text-white hover:bg-brand-green/90">
              {busy ? <Loader2 className="size-4 animate-spin" /> : "Publish"}
            </Button>
            <a href={`/${slug}`} target="_blank" rel="noopener" className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand-green">
              View on the website <ExternalLink className="size-4" />
            </a>
            {note ? (
              <p role="status" className={cn("text-sm font-semibold", note.ok ? "text-brand-green" : "text-brand-ember")}>{note.text}</p>
            ) : page.updated_at && <p className="text-sm font-medium text-white/60">Last published {formatDateTime(page.updated_at)}</p>}
          </div>
        </>
      )}
    </div>
  );
}

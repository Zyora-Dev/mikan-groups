"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle, ArrowRightLeft, Download, FileText, Inbox, Loader2, Mail, Phone, Search, StickyNote, Trash2,
} from "lucide-react";
import { EmailCompose } from "@/components/email-compose";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, type Assignable, type LeadDetail, type LeadList, type LeadSummary, api } from "@/lib/api";
import { fileSize, formatDateTime, relativeTime } from "@/lib/project-ui";
import { cn } from "@/lib/utils";

const ENQUIRY = ["new", "contacted", "quoted", "won", "lost", "spam"];
const CAREER = ["new", "shortlisted", "interviewed", "hired", "rejected", "spam"];
const TONE: Record<string, string> = {
  new: "border-brand-orange/40 bg-brand-orange/10 text-brand-orange",
  contacted: "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan",
  shortlisted: "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan",
  quoted: "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan",
  interviewed: "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan",
  won: "border-brand-green/40 bg-brand-green/10 text-brand-green",
  hired: "border-brand-green/40 bg-brand-green/10 text-brand-green",
};
const KIND = { quote: "Quote", contact: "Contact", career: "Application" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const CARD = "rounded-xl border border-white/10 bg-neutral-900";
const SELECT = "h-11 w-full rounded-lg border border-white/15 bg-neutral-950 px-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green";

function Status({ value }: { value: string }) {
  return (
    <span className={cn("inline-block rounded-md border px-2 py-0.5 text-xs font-bold", TONE[value] ?? "border-white/20 bg-white/[0.06] text-white/70")}>
      {cap(value)}
    </span>
  );
}

export function LeadsPanel() {
  const router = useRouter();
  const openId = useSearchParams().get("lead");
  const [careers, setCareers] = useState(false);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [data, setData] = useState<LeadList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [people, setPeople] = useState<Assignable[]>([]);

  useEffect(() => {
    const t = window.setTimeout(() => setTerm(search), 300);
    return () => window.clearTimeout(t);
  }, [search]);

  const load = useCallback(async (offset = 0) => {
    try {
      const next = await api.leads.list({ careers, status, search: term, offset });
      setData((old) => (offset && old ? { ...next, items: [...old.items, ...next.items] } : next));
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not load the leads.");
    }
  }, [careers, status, term]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => { api.team.assignable().then(setPeople).catch(() => {}); }, []);

  const nameOf = (id: string | null) => people.find((p) => p.id === id)?.full_name;
  const open = (id: string | null) =>
    router.replace(id ? `/internal/erp/team/leads?lead=${id}` : "/internal/erp/team/leads", { scroll: false });
  const states = careers ? CAREER : ENQUIRY;
  const all = data ? states.filter((s) => s !== "spam").reduce((n, s) => n + (data.counts[s] ?? 0), 0) : 0;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-700 uppercase leading-none text-white">Leads</h1>
          <p className="mt-2.5 text-sm font-medium text-white/60">Everything sent from the website forms.</p>
        </div>
        <Button asChild variant="outline" className="h-11 rounded-lg border-white/20 bg-transparent px-5 font-semibold text-white hover:bg-white/10 hover:text-white">
          <a href={api.leads.exportUrl({ careers, status, search: term })}><Download className="mr-2 size-4" /> Export to Excel</a>
        </Button>
      </header>

      <div className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-white/10" role="tablist">
        {([[false, "Enquiries", data?.new_enquiries], [true, "Job applications", data?.new_applications]] as const).map(([tab, label, fresh]) => (
          <button key={label} role="tab" aria-selected={careers === tab}
            onClick={() => { if (careers !== tab) { setCareers(tab); setStatus(""); setData(null); } }}
            className={cn("flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 py-3 text-sm sm:px-4 font-bold transition-colors",
              careers === tab ? "border-brand-green text-white" : "border-transparent text-white/55 hover:text-white")}>
            {label}
            {!!fresh && <span className="rounded-full bg-brand-orange px-2 py-0.5 text-xs tabular-nums text-neutral-950">{fresh} new</span>}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[15rem] flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/45" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search leads"
            placeholder="Search name, company, email or project"
            className="h-11 rounded-lg border-white/15 bg-neutral-900 pl-10 text-sm font-medium text-white placeholder:text-white/45" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["", ...states].map((s) => (
            <button key={s} onClick={() => setStatus(s)} aria-pressed={status === s}
              className={cn("rounded-lg border px-3 py-2 text-xs font-bold tabular-nums transition-colors",
                status === s ? "border-brand-green bg-brand-green text-white" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white")}>
              {s ? cap(s) : "All"} {data ? (s ? data.counts[s] ?? 0 : all) : ""}
            </button>
          ))}
        </div>
      </div>

      {error && <p role="alert" className="text-sm font-semibold text-brand-ember">{error}</p>}

      {!data ? (!error && <div className={cn(CARD, "h-64 animate-pulse")} />) : data.items.length === 0 ? (
        <div className={cn(CARD, "px-6 py-16 text-center")}>
          <Inbox className="mx-auto size-8 text-white/30" />
          <p className="mt-4 text-sm font-semibold text-white/65">
            {term || status ? "No leads match." : careers ? "No applications yet." : "No enquiries yet."}
          </p>
        </div>
      ) : (
        <>
          <ul className={cn(CARD, "divide-y divide-white/[0.07] overflow-hidden")}>
            {data.items.map((l) => <Row key={l.id} l={l} person={nameOf(l.assigned_to_id)} onOpen={() => open(l.id)} />)}
          </ul>
          {data.items.length < data.total && (
            <Button variant="outline" onClick={() => load(data.items.length)}
              className="h-11 rounded-lg border-white/20 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white">
              Show more ({data.total - data.items.length})
            </Button>
          )}
        </>
      )}

      <Sheet open={!!openId} onOpenChange={(o) => !o && open(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto border-white/10 bg-neutral-950 p-0 text-white sm:max-w-xl">
          {openId && <Detail key={openId} id={openId} people={people} onChange={() => load()} onDeleted={() => { open(null); void load(); }} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function Row({ l, person, onOpen }: { l: LeadSummary; person?: string; onOpen: () => void }) {
  return (
    <li>
      <button onClick={onOpen}
        className="grid w-full gap-x-5 gap-y-2 px-5 py-4 text-left transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.06] focus-visible:outline-none md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_7rem_8rem] md:items-center">
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-white">{l.name}</span>
          <span className="mt-0.5 block truncate text-xs font-medium text-white/60">{l.company || l.email}</span>
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-white/85">{l.role ?? l.project_ref ?? l.service ?? "General enquiry"}</span>
          <span className="mt-0.5 block truncate text-xs font-medium text-white/60">
            {KIND[l.kind]}{person && `, with ${person}`}
          </span>
        </span>
        <span><Status value={l.status} /></span>
        <span className="flex items-center gap-2 text-xs font-medium text-white/60 md:justify-end">
          {l.alert_error && <AlertCircle className="size-3.5 text-brand-ember" aria-label="Alert email not sent" />}
          {relativeTime(l.created_at)}
        </span>
      </button>
    </li>
  );
}

const NOTE_ICON = { note: StickyNote, status: ArrowRightLeft, email: Mail };

function Detail({ id, people, onChange, onDeleted }: {
  id: string; people: Assignable[]; onChange: () => void; onDeleted: () => void;
}) {
  const [l, setL] = useState<LeadDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [sure, setSure] = useState(false);

  useEffect(() => {
    api.leads.get(id).then(setL).catch((e) => setError(e instanceof ApiError ? e.message : "Could not load this lead."));
  }, [id]);

  async function run(work: () => Promise<LeadDetail | void>) {
    setBusy(true);
    setError(null);
    try {
      const next = await work();
      if (next) { setL(next); onChange(); }
      return true;
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  if (!l) {
    return (
      <div className="p-8">
        <SheetTitle className="text-white">Lead</SheetTitle>
        <SheetDescription className="mt-3 text-white/70">{error ?? "Loading…"}</SheetDescription>
      </div>
    );
  }

  const career = l.kind === "career";
  const downloads = [
    ...(l.cv_filename ? [{ url: api.leads.cvUrl(l.id), name: l.cv_filename, size: l.cv_size }] : []),
    ...l.files.map((f) => ({ url: api.leads.fileUrl(l.id, f.id), name: f.filename, size: f.size as number | null })),
  ];
  const facts = [
    ["Company", l.company], ["Service", l.service], ["Project", l.project_ref], ["Role", l.role],
    ["Experience", l.experience], ["Notice period", l.notice_period], ["Sent from", l.page],
  ].filter((f): f is [string, string] => !!f[1]);

  return (
    <div className="space-y-7 p-6 sm:p-8">
      <header className="pr-8">
        <div className="flex items-center gap-3">
          <Status value={l.status} />
          <span className="text-xs font-semibold text-white/60">{KIND[l.kind]}, {formatDateTime(l.created_at)}</span>
        </div>
        <SheetTitle className="mt-3 break-words text-2xl font-bold text-white">{l.name}</SheetTitle>
        <SheetDescription asChild>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-white">
            <a href={`mailto:${l.email}`} className="flex items-center gap-2 break-all hover:text-brand-green"><Mail className="size-4 shrink-0 text-brand-green" />{l.email}</a>
            {l.phone && <a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 hover:text-brand-green"><Phone className="size-4 text-brand-green" />{l.phone}</a>}
          </div>
        </SheetDescription>
      </header>

      {error && <p role="alert" className="text-sm font-semibold text-brand-ember">{error}</p>}
      {l.alert_error && (
        <p className="flex gap-2.5 rounded-lg border border-brand-ember/30 bg-brand-ember/[0.07] px-4 py-3 text-sm font-medium text-white/85">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-brand-ember" />
          <span className="min-w-0 break-words">The office was not emailed about this lead: {l.alert_error}</span>
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2 text-xs font-bold text-white/70">
          Status
          <select value={l.status} disabled={busy} onChange={(e) => run(() => api.leads.update(l.id, { status: e.target.value }))} className={SELECT}>
            {(career ? CAREER : ENQUIRY).map((s) => <option key={s} value={s}>{cap(s)}</option>)}
          </select>
        </label>
        <label className="block space-y-2 text-xs font-bold text-white/70">
          Person in charge
          <select value={l.assigned_to_id ?? ""} disabled={busy} onChange={(e) => run(() => api.leads.update(l.id, { assigned_to_id: e.target.value || null }))} className={SELECT}>
            <option value="">Nobody yet</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.full_name}</option>)}
          </select>
        </label>
      </div>

      {facts.length > 0 && (
        <dl className="border-t border-white/10">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-white/10 py-2.5 text-sm">
              <dt className="font-medium text-white/60">{k}</dt><dd className="break-words font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      {l.message && (
        <section>
          <h3 className="text-sm font-bold text-white">{career ? "Cover letter" : "Message"}</h3>
          <p className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-neutral-900 p-4 text-[15px] font-medium leading-relaxed text-white/90">{l.message}</p>
        </section>
      )}

      {downloads.map((d) => (
        <a key={d.url} href={d.url} className="flex items-center gap-3 rounded-lg border border-white/15 p-4 text-sm font-bold text-white transition-colors hover:border-brand-green">
          <FileText className="size-5 shrink-0 text-brand-green" />
          <span className="min-w-0 flex-1 truncate">{d.name}</span>
          <span className="text-xs font-medium text-white/60">{fileSize(d.size)}</span>
          <Download className="size-4" />
        </a>
      ))}

      <section className="border-t border-white/10 pt-6">
        <h3 className="text-sm font-bold text-white">Reply to {l.name}</h3>
        <EmailCompose to={l.email} subject={career ? `Your application: ${l.role ?? "Mikan"}` : `Your enquiry${l.project_ref ? `: ${l.project_ref}` : " to Mikan"}`}
          send={async (_, subject, message) => { setL(await api.leads.reply(l.id, subject, message)); onChange(); }} />
      </section>

      <section className="border-t border-white/10 pt-6">
        <h3 className="text-sm font-bold text-white">Notes and history</h3>
        <form className="mt-4 space-y-3" onSubmit={async (e) => { e.preventDefault(); if (note.trim() && await run(() => api.leads.note(l.id, note))) setNote(""); }}>
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={4000} aria-label="Add a note" placeholder="Add a note for the team"
            className="rounded-lg border-white/15 bg-neutral-900 p-3 text-sm font-medium text-white placeholder:text-white/45 md:text-sm" />
          <Button type="submit" variant="outline" disabled={busy || !note.trim()} className="h-10 rounded-lg border-white/20 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white">
            {busy ? <Loader2 className="size-4 animate-spin" /> : "Save note"}
          </Button>
        </form>
        <ul className="mt-5 space-y-4">
          {l.notes.map((n) => {
            const Icon = NOTE_ICON[n.kind] ?? StickyNote;
            return (
              <li key={n.id} className="flex gap-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-brand-green" />
                <div className="min-w-0">
                  <p className="whitespace-pre-wrap break-words text-sm font-medium text-white/90">{n.body}</p>
                  <p className="mt-1 text-xs font-medium text-white/55">{n.kind === "email" && "Emailed by "}{n.author_name}, {formatDateTime(n.created_at)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="border-t border-white/10 pt-5">
        {sure ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold text-white">Delete this lead{downloads.length > 0 && (career ? " and the CV" : " and its files")} for good?</p>
            <Button disabled={busy} onClick={() => run(async () => { await api.leads.remove(l.id); onDeleted(); })} className="h-10 rounded-lg bg-brand-ember font-semibold text-white hover:bg-brand-ember/90">Delete</Button>
            <Button variant="ghost" onClick={() => setSure(false)} className="h-10 rounded-lg font-semibold text-white hover:bg-white/10 hover:text-white">Keep</Button>
          </div>
        ) : (
          <button onClick={() => setSure(true)} className="flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-brand-ember"><Trash2 className="size-4" /> Delete lead</button>
        )}
      </footer>
    </div>
  );
}

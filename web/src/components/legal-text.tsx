import { Fragment } from "react";

const LINK = /(https?:\/\/[^\s<>()]+[^\s<>().,;:!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function Line({ text }: { text: string }) {
  return text.split(LINK).map((part, i) =>
    i % 2 === 0 ? part : (
      <a key={i} href={part.startsWith("http") ? part : `mailto:${part}`}
        className="break-words font-semibold text-brand-green underline underline-offset-4">{part}</a>
    ));
}

/** Text written in the admin. "# " starts a heading, "## " a smaller one and
 *  "- " a list item; a blank line starts a new paragraph. */
export function LegalText({ content }: { content: string }) {
  const blocks: { kind: "h2" | "h3" | "ul" | "p"; lines: string[] }[] = [];
  let open = false;
  for (const raw of content.split("\n")) {
    const line = raw.trim();
    if (!line) { open = false; continue; }
    const kind = line.startsWith("## ") ? "h3" : line.startsWith("# ") ? "h2" : /^[-•]\s/.test(line) ? "ul" : "p";
    const text = kind === "p" ? line : line.replace(/^(##?|[-•])\s+/, "");
    const last = blocks[blocks.length - 1];
    if (open && last?.kind === kind && (kind === "ul" || kind === "p")) last.lines.push(text);
    else blocks.push({ kind, lines: [text] });
    open = true;
  }

  return (
    <div className="space-y-5 text-base font-medium leading-[1.75]">
      {blocks.map((b, i) => {
        if (b.kind === "h2") return <h2 key={i} className="pt-6 text-2xl font-bold leading-snug first:pt-0"><Line text={b.lines[0]} /></h2>;
        if (b.kind === "h3") return <h3 key={i} className="pt-2 text-lg font-bold leading-snug"><Line text={b.lines[0]} /></h3>;
        if (b.kind === "ul") return (
          <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand-green">
            {b.lines.map((l, k) => <li key={k}><Line text={l} /></li>)}
          </ul>
        );
        return <p key={i}>{b.lines.map((l, k) => <Fragment key={k}>{k > 0 && <br />}<Line text={l} /></Fragment>)}</p>;
      })}
    </div>
  );
}

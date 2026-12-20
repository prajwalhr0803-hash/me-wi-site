"use client";

// Fallback for the mailto: not every visitor has a mail app registered, so
// the address and the draft can also be copied in one click. If the browser
// denies the clipboard, the text is shown for a manual copy instead.
import { useRef, useState } from "react";
import { CONTACT_DRAFT, CONTACT_EMAIL } from "@/const/contact";

type Copied = "address" | "draft" | null;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers: select a hidden field and use the legacy command.
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  }
}

export function EmailActions() {
  const [copied, setCopied] = useState<Copied>(null);
  const [manual, setManual] = useState<Copied>(null);
  const timer = useRef<number | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  async function copy(text: string, what: Exclude<Copied, null>) {
    const ok = await copyText(text);
    setCopied(ok ? what : null);
    setManual(ok ? null : what);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2200);
    if (!ok) {
      window.setTimeout(() => {
        field.current?.focus();
        field.current?.select();
      }, 0);
    }
  }

  const action =
    "text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground";

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
      <button type="button" className={action} onClick={() => copy(CONTACT_EMAIL, "address")}>
        Copy address
      </button>
      <button type="button" className={action} onClick={() => copy(CONTACT_DRAFT, "draft")}>
        Copy draft
      </button>
      <span role="status" aria-live="polite" className="data text-primary">
        {copied === "address" ? "Address copied" : copied === "draft" ? "Draft copied" : ""}
      </span>
      {manual && (
        <span className="flex w-full flex-col gap-1.5">
          <span className="data text-muted-foreground uppercase">
            Clipboard blocked · copy the {manual} by hand
          </span>
          <textarea
            ref={field}
            readOnly
            rows={manual === "draft" ? 5 : 1}
            value={manual === "draft" ? CONTACT_DRAFT : CONTACT_EMAIL}
            onFocus={(event) => event.currentTarget.select()}
            className="w-full max-w-[34rem] resize-none border border-border bg-card p-2 font-mono text-xs leading-relaxed text-foreground"
          />
        </span>
      )}
    </div>
  );
}

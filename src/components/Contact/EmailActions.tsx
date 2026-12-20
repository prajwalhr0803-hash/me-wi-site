"use client";

// The mailto only opens when a mail app is registered, so the address can
// also be copied. The action sits at the end of the address's own rule, like
// a ledger cell, and falls back to a selected field when the clipboard is
// blocked.
import { useRef, useState } from "react";
import { Copy } from "lucide-react";
import { CONTACT_EMAIL } from "@/const/contact";

type State = "idle" | "copied" | "manual";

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
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    const ok = await copyText(CONTACT_EMAIL);
    setState(ok ? "copied" : "manual");
    if (timer.current) window.clearTimeout(timer.current);
    if (ok) timer.current = window.setTimeout(() => setState("idle"), 2200);
    if (!ok) {
      window.setTimeout(() => {
        field.current?.focus();
        field.current?.select();
      }, 0);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="group inline-flex items-baseline gap-2 text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase transition-colors hover:text-foreground"
      >
        <Copy
          aria-hidden="true"
          className="size-3.5 self-center transition-colors group-hover:text-primary"
        />
        Copy
      </button>
      <span role="status" aria-live="polite" className="data text-primary">
        {state === "copied" ? "Copied" : ""}
      </span>
      {state === "manual" && (
        <span className="flex basis-full flex-col gap-1.5">
          <span className="data text-muted-foreground uppercase">
            Clipboard blocked · copy the address by hand
          </span>
          <textarea
            ref={field}
            readOnly
            rows={1}
            value={CONTACT_EMAIL}
            onFocus={(event) => event.currentTarget.select()}
            className="w-full max-w-[24rem] resize-none border border-border bg-card p-2 font-mono text-xs leading-relaxed text-foreground"
          />
        </span>
      )}
    </>
  );
}

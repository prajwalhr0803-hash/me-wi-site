"use client";

// The address line. The mailto is attempted, but the address is copied first
// so the click still does something when no mail app is registered; a toast
// says so.
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/const/contact";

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

export function EmailLine() {
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<number | null>(null);

  async function copyAddress() {
    const ok = await copyText(CONTACT_EMAIL);
    if (!ok) return;
    setToast(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(false), 4000);
  }

  return (
    <>
      <div className="relative mt-12 border-b border-border pb-4 max-md:text-center">
        <a
          href={CONTACT_MAILTO}
          onClick={async (event) => {
            event.preventDefault();
            await copyAddress();
            // Hand off after the copy, while the page still has focus.
            window.location.href = CONTACT_MAILTO;
          }}
          className="group inline-flex min-h-11 max-w-full items-center gap-4 font-mono text-[clamp(0.95rem,2.4vw,1.9rem)] tracking-[-0.02em] break-all transition-colors duration-200 hover:text-primary max-md:justify-center"
        >
          {CONTACT_EMAIL}
          <ArrowUpRight
            aria-hidden="true"
            className="size-[0.8em] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-16 z-[60] max-w-[min(26rem,calc(100vw-2rem))] rounded-[2px] bg-success px-4 py-3 text-success-foreground shadow-[0_20px_50px_-20px_rgb(19_21_25/0.55)] motion-safe:animate-[toast-in_0.45s_cubic-bezier(0.16,1,0.3,1)] max-md:right-1/2 max-md:translate-x-1/2"
        >
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-success-indicator"
            />
            Email copied
          </p>
          <p className="mt-1.5 font-serif text-[0.9375rem] italic leading-snug text-success-muted text-pretty">
            Would love to get in touch with you soon!!
          </p>
        </div>
      )}
    </>
  );
}

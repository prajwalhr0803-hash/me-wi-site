"use client";

// Fixed bottom rail: availability, section index, scroll progress.
// Progress is written straight to the DOM from the shared scroll loop;
// only the active section goes through state, and only when it changes.
import { useEffect, useRef, useState } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { SECTIONS } from "@/const/sections";

export function StatusRail() {
  const barRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("top");

  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    if (pctRef.current) {
      const next = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
      if (pctRef.current.textContent !== next) pctRef.current.textContent = next;
    }
  });

  useEffect(() => {
    const targets = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/85 backdrop-blur-md">
      <div className="shell flex h-9 items-center justify-between gap-4 font-mono text-[0.625rem] tracking-[0.14em] uppercase">
        <span className="flex items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          Open to new roles
        </span>
        <nav aria-label="Sections" className="hidden items-center gap-5 md:flex">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={
                active === id
                  ? "text-foreground"
                  : "text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {label}
            </a>
          ))}
        </nav>
        <span className="flex items-center gap-3 text-muted-foreground">
          <span ref={pctRef} className="w-9 text-right text-foreground tabular-nums">
            00%
          </span>
          <span aria-hidden="true" className="relative block h-px w-16 bg-border sm:w-24">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-primary"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
        </span>
      </div>
    </div>
  );
}

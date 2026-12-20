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
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-secondary/90 backdrop-blur-md">
      <div className="shell flex h-10 items-center justify-between gap-4">
        <span className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase [text-box:trim-both_cap_alphabetic]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          Open to new roles
        </span>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {SECTIONS.map(({ id, label }) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className={`group flex min-h-6 items-center gap-1.5 px-1.5 text-xs tracking-[0.08em] uppercase transition-colors [text-box:trim-both_cap_alphabetic] ${
                  current
                    ? "font-semibold text-primary"
                    : "font-medium text-foreground hover:text-primary"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 border transition-colors ${
                    current
                      ? "border-primary bg-primary"
                      : "border-foreground/40 group-hover:border-primary"
                  }`}
                />
                {label}
              </a>
            );
          })}
        </nav>

        <span className="flex items-center gap-2.5">
          <span
            ref={pctRef}
            className="w-9 text-right font-mono text-xs text-foreground tabular-nums"
          >
            00%
          </span>
          <span aria-hidden="true" className="relative block h-[3px] w-16 bg-foreground/15 sm:w-24">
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

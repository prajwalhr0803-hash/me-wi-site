"use client";

// Floating pill navbar: availability, section index, scroll progress.
// The walking cat rides the pill's top edge from left to right with page
// progress (the travelling-cat signature, attached to the nav itself).
// Progress and the cat are written straight to the DOM from the shared
// scroll loop; only the active section goes through state, when it changes.
import { useEffect, useRef, useState } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import { SECTIONS } from "@/const/sections";
import "./StatusRail.css";

export function StatusRail() {
  const pillRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLSpanElement>(null);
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
    const pill = pillRef.current;
    const cat = catRef.current;
    if (pill && cat) {
      const travel = Math.max(0, pill.offsetWidth - cat.offsetWidth - 16);
      cat.style.transform = `translate3d(${(8 + p * travel).toFixed(1)}px, 0, 0)`;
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
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <div
        ref={pillRef}
        className="pointer-events-auto relative flex items-center gap-1 rounded-full border border-background/10 bg-foreground p-1.5 text-background shadow-[0_16px_40px_-12px_rgb(19_21_25/0.35)]"
      >
        <span
          aria-hidden="true"
          ref={catRef}
          className="rail-cat absolute -top-[25px] left-0 will-change-transform"
        >
          <PixelCat
            src="/cats/walk.png"
            frames={8}
            aspectRatio="28/16"
            className="pixel-cat-walk w-11"
          />
        </span>

        <span className="flex items-center gap-2 px-2.5 font-mono text-[11px] tracking-[0.08em] whitespace-nowrap uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#7d8cff]" />
          <span className="max-sm:hidden">Open to roles</span>
        </span>

        <span aria-hidden="true" className="h-4 w-px bg-background/20" />

        <nav aria-label="Sections" className="hidden items-center gap-0.5 md:flex">
          {SECTIONS.map(({ id, label }) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className={`flex min-h-8 items-center rounded-full px-3 text-[11px] tracking-[0.08em] uppercase transition-colors ${
                  current
                    ? "bg-background font-semibold text-foreground"
                    : "text-background/70 hover:text-background"
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <span aria-hidden="true" className="hidden h-4 w-px bg-background/20 md:block" />

        <span className="flex items-center gap-2.5 px-2.5">
          <span
            ref={pctRef}
            className="w-9 text-right font-mono text-[11px] tabular-nums"
          >
            00%
          </span>
          <span aria-hidden="true" className="relative block h-[3px] w-12 overflow-hidden rounded-full bg-background/20 sm:w-20">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-[#7d8cff]"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
        </span>
      </div>
    </div>
  );
}

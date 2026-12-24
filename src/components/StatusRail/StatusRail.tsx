"use client";

// Desktop uses a floating progress rail; mobile keeps the same destinations
// in a side menu so the content stays clear.
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import { SECTIONS } from "@/const/sections";
import "./StatusRail.css";

export function StatusRail() {
  const pillRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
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

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (menuOpen && !menu.open) menu.showModal();
    if (!menuOpen && menu.open) menu.close();
  }, [menuOpen]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 hidden justify-center px-3 md:flex">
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

          <nav aria-label="Sections" className="flex items-center gap-0.5">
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
        </div>
      </div>

      <button
        type="button"
        aria-label="Open section menu"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-controls="mobile-section-menu"
        onClick={() => setMenuOpen(true)}
        className={`fixed right-4 bottom-4 z-50 flex size-11 items-center justify-center rounded-full bg-foreground text-background shadow-[0_16px_40px_-12px_rgb(19_21_25/0.35)] transition-colors hover:bg-foreground/90 md:hidden ${
          menuOpen ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={menuRef}
        id="mobile-section-menu"
        aria-labelledby="mobile-section-title"
        className="mobile-section-menu"
        onCancel={() => setMenuOpen(false)}
        onClose={() => setMenuOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setMenuOpen(false);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="relative flex min-h-16 items-center justify-center border-b border-border px-5">
          <h2 id="mobile-section-title" className="eyebrow text-primary">
            Sections
          </h2>
          <button
            type="button"
            aria-label="Close section menu"
            onClick={() => setMenuOpen(false)}
            className="absolute right-2 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <nav aria-label="Sections" className="grid gap-1 p-4 text-center">
          {SECTIONS.map(({ id, label }) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center justify-center rounded-[4px] px-4 text-sm uppercase tracking-[0.08em] transition-colors ${
                  current
                    ? "bg-muted font-semibold text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </dialog>
    </>
  );
}

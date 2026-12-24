"use client";

// The chronology as a vertical timeline. The rail inks itself down the list
// and each stop lights as the reading line reaches it; all steps stay on the
// page, readable without JavaScript.
import { useRef } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { PATH_STOPS } from "@/const/path";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import "./Path.css";

export function Path() {
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const litRef = useRef<boolean[]>([]);

  useScrollFrame(() => {
    const dots = dotRefs.current;
    // Read every rect first, then write.
    const rects = dots.map((dot) => dot?.getBoundingClientRect() ?? null);
    const vh = window.innerHeight;
    const front = vh * 0.5; // the reading line
    if (rects.every((rect) => !rect || rect.bottom < 0 || rect.top > vh)) return;

    rects.forEach((rect, i) => {
      if (!rect) return;
      const lit = rect.top <= front;
      if (lit !== litRef.current[i]) {
        litRef.current[i] = lit;
        dots[i]?.classList.toggle("is-lit", lit);
      }
      const fill = fillRefs.current[i];
      if (!fill) return;
      const next = rects[i + 1];
      const k = next
        ? Math.min(1, Math.max(0, (front - rect.top) / Math.max(1, next.top - rect.top)))
        : lit
          ? 1
          : 0;
      fill.style.transform = `scaleY(${k.toFixed(4)})`;
    });
  });

  return (
    <section id="path" className="ground-sheet relative py-24 md:py-32">
      <div className="shell relative">
        <span aria-hidden="true" className="ghost-num top-10 right-0">
          04
        </span>
        <div className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="eyebrow text-primary">04 / The path</p>
          <p className="eyebrow text-muted-foreground">2021 → now · 04 stops</p>
        </div>

        <h2
          data-reveal
          className="relative mt-12 max-w-[20ch] font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1] font-normal tracking-[-0.02em] text-balance"
        >
          Every stop taught the next <em>layer</em>.
        </h2>

        <ol className="path-list relative mt-14 max-w-[58rem] md:mt-16">
          {PATH_STOPS.map((stop, i) => (
            <li
              key={stop.title}
              className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5 md:grid-cols-[8rem_1.25rem_minmax(0,1fr)] md:gap-x-8"
            >
              <div className="relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1">
                {i < PATH_STOPS.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-[10px] bottom-0 w-px bg-border"
                    />
                    <span
                      aria-hidden="true"
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      className="absolute top-[10px] bottom-0 w-px origin-top bg-primary"
                      style={{ transform: "scaleY(0)" }}
                    />
                  </>
                )}
                <span
                  aria-hidden="true"
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  className="path-dot relative mt-1 size-2.5 rounded-full border border-foreground/50 bg-background"
                />
              </div>

              <p className="data col-start-2 pt-0.5 text-muted-foreground uppercase md:col-start-1 md:row-start-1 md:pt-1.5 md:text-right">
                {stop.period}
              </p>

              <div className="col-start-2 row-start-2 pb-14 md:col-start-3 md:row-start-1 md:pb-16">
                <h3 className="font-serif text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.12] font-normal tracking-[-0.01em]">
                  {stop.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-primary">{stop.org}</p>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-pretty text-muted-foreground">
                  {stop.body}
                </p>
                {i === PATH_STOPS.length - 1 && (
                  <PixelCat
                    src="/cats/idle.png"
                    frames={10}
                    aspectRatio="23/16"
                    className="pixel-cat-idle mt-5 w-16"
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

"use client";

// The page's main scroll moment: a pinned four-story stack. Scrolling
// descends from the interface down to delivery. One frame callback moves
// the track; discrete changes only touch the readout and the gauge.
import { useRef } from "react";
import { Badge } from "@prajwalraopersonal/my-ui/ui/badge";
import {
  ScrollScene,
  ScrollSceneStage,
  useScrollProgress,
} from "@/components/ui/scroll-scene";
import { ParallaxLayer, ParallaxLayers } from "@/components/ui/parallax-layers";
import { clamp, smoothstep } from "@/lib/scroll-math";
import { STACK_LAYERS } from "@/const/stack";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import { useScrollState } from "@/components/ui/scroll-state";
import "./Stack.css";

const LAST = STACK_LAYERS.length - 1;

function StackSkeleton() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center pointer-events-none">
      <div className="shell flex items-baseline justify-between gap-6 pt-5">
        <div className="stack-skeleton h-4 w-24" />
        <div className="stack-skeleton h-4 w-32" />
      </div>

      <div className="mt-20 max-w-[56rem]">
        <div className="stack-skeleton h-[5rem] w-full md:w-[22rem]" />
        <div className="mt-8 stack-skeleton h-6 w-full md:w-[18rem]" />
        <div className="mt-4 stack-skeleton h-5 w-full md:w-[14rem]" />
        <div className="mt-4 stack-skeleton h-5 w-full md:w-[10rem]" />
      </div>

      <div className="mt-10 flex flex-wrap gap-1.5 md:justify-end">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="stack-skeleton h-7 w-[7rem] rounded-full" />
        ))}
      </div>
    </div>
  );
}

function StackStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const gaugeRef = useRef<HTMLOListElement>(null);
  const current = useRef(-1);
  const { isProgrammaticScrolling } = useScrollState();

  useScrollProgress((progress) => {
    // Skip the panel animation while a programmatic scroll is in flight; the
    // skeleton covers the stack so the rapid cross-fades never show.
    if (isProgrammaticScrolling) return;

    // Hold on each layer, cross-fade quickly between them: t is 0..LAST,
    // each unit spends 18% of its length held at either end.
    const t = progress * LAST;
    const step = Math.min(LAST - 1, Math.floor(t));
    const eased = step + smoothstep(clamp((t - step - 0.18) / 0.64));
    const pos = Math.min(LAST, eased);

    for (let i = 0; i <= LAST; i++) {
      const local = pos - i;
      const panel = panelRefs.current[i];
      if (panel) {
        // The leaving layer fades out first, the arriving one fades in after,
        // so two paragraphs are never legible on top of each other.
        const op =
          local >= 0
            ? 1 - smoothstep(clamp(local / 0.45))
            : smoothstep(clamp((local + 0.75) / 0.5));
        panel.style.opacity = op.toFixed(3);
      }
      const name = nameRefs.current[i];
      if (name) name.style.transform = `translate3d(0, ${(local * -12).toFixed(2)}vh, 0)`;
    }

    const active = Math.round(pos);
    if (active !== current.current) {
      current.current = active;
      if (readoutRef.current) {
        readoutRef.current.textContent = `${STACK_LAYERS[active].index} / 04 · ${STACK_LAYERS[active].name}`;
      }
      gaugeRef.current?.querySelectorAll("li").forEach((li, i) => {
        li.classList.toggle("is-active", i === active);
      });
    }
  });

  return (
    <>
      <ParallaxLayers aria-hidden="true" className="pointer-events-none">
        <ParallaxLayer depth={0.16} distance={12} className="stack-grid" />
      </ParallaxLayers>

      {isProgrammaticScrolling ? (
        <StackSkeleton />
      ) : (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background from-45% to-transparent"
            />
            <div className="relative shell flex items-baseline justify-between gap-6 pt-5">
              <p className="eyebrow text-primary">02 / The stack</p>
              <p className="eyebrow text-muted-foreground">
                <span ref={readoutRef} className="tabular-nums">
                  01 / 04 · Interface
                </span>
              </p>
            </div>
          </div>

          <div ref={trackRef} className="absolute inset-0">
            {STACK_LAYERS.map((layer, i) => (
              <article
                key={layer.name}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                aria-labelledby={`stack-${i}`}
                className="absolute inset-0 flex flex-col justify-center will-change-[opacity]"
              >
                <div className="shell">
                  <p className="eyebrow flex items-center gap-3 text-muted-foreground">
                    <span className="text-primary">{layer.index}</span>
                    <span aria-hidden="true" className="h-px w-10 bg-border" />
                    Layer
                  </p>
                  <h2
                    id={`stack-${i}`}
                    className="mt-5 font-serif text-[clamp(3.4rem,10.5vw,9.5rem)] leading-[0.9] font-normal tracking-[-0.02em]"
                  >
                    <span
                      ref={(el) => {
                        nameRefs.current[i] = el;
                      }}
                      className="block will-change-transform italic"
                    >
                      {layer.name}
                    </span>
                  </h2>
                  <div className="mt-8 grid max-w-[56rem] gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-12">
                    <div>
                      <p className="text-[clamp(1.05rem,1.4vw,1.3rem)] leading-[1.55] text-pretty">
                        {layer.line}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {layer.proof}
                      </p>
                    </div>
                    <ul
                      aria-label={`Tools for ${layer.name}`}
                      className="flex flex-wrap content-start gap-1.5 md:justify-self-end md:justify-end"
                    >
                      {layer.tools.map((tool) => (
                        <li key={tool}>
                          <Badge
                            variant="outline"
                            className="h-auto rounded-full border-transparent bg-[var(--paper-0)] px-2.5 py-1 font-mono text-xs leading-none tracking-[0.06em] text-[var(--ink-1)] uppercase"
                          >
                            {tool}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ol
            ref={gaugeRef}
            aria-hidden="true"
            className="stack-gauge absolute top-1/2 right-[max(1.5rem,calc((100vw-1240px)/2))] hidden -translate-y-1/2 flex-col gap-4 lg:flex"
          >
            {STACK_LAYERS.map((layer) => (
              <li key={layer.name} className="flex items-center justify-end gap-3">
                <span className="font-mono text-xs tracking-[0.16em] uppercase">
                  {layer.name}
                </span>
                <span className="bar" />
              </li>
            ))}
          </ol>

          <div
            aria-hidden="true"
            className="absolute bottom-16 left-[max(1.5rem,calc((100vw-1240px)/2))] hidden md:block"
          >
            <PixelCat
              src="/cats/idle.png"
              frames={10}
              aspectRatio="23/16"
              className="pixel-cat-idle w-24"
            />
          </div>
        </>
      )}
    </>
  );
}

export function Stack() {
  return (
    <ScrollScene id="stack" aria-label="The stack, layer by layer" length={3.4}>
      <ScrollSceneStage className="ground-night">
        <StackStage />
      </ScrollSceneStage>
    </ScrollScene>
  );
}

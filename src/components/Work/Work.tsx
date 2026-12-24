"use client";

// Sideways reel of the selected work. The pinned stage slides the track
// with scroll; the card nearest the focus line is sharp and full size.
import { useRef } from "react";
import {
  ScrollScene,
  ScrollSceneStage,
  useScrollProgress,
} from "@/components/ui/scroll-scene";
import { PROJECTS } from "@/const/projects";
import { ProjectMark } from "@/components/Work/ProjectMark";
import "./Work.css";

const FOCUS = 0.58; // focus line as a fraction of the viewport width

function WorkReel() {
  const trackRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useScrollProgress((progress) => {
    if (window.innerWidth < 768 || window.innerHeight <= 740) return;

    const track = trackRef.current;
    if (!track) return;
    const vw = window.innerWidth;
    const k = Math.min(1, Math.max(0, (progress - 0.02) / 0.96));

    // offsetLeft is the untransformed layout position, stable while the track moves.
    const travel = Math.max(0, track.offsetLeft + track.scrollWidth - vw * 0.92);
    track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;
    if (barRef.current) barRef.current.style.transform = `scaleX(${k})`;

    const rects = cardRefs.current.map((card) => card?.getBoundingClientRect());
    let nearest = 0;
    let best = Infinity;
    rects.forEach((rect, i) => {
      const card = cardRefs.current[i];
      if (!rect || !card) return;
      const off = (rect.left + rect.width / 2 - vw * FOCUS) / vw;
      const a = Math.min(1, Math.abs(off) * 1.6);
      card.style.opacity = String(1 - a * 0.5);
      card.style.transform = `scale(${(1 - a * 0.06).toFixed(4)})`;
      if (Math.abs(off) < best) {
        best = Math.abs(off);
        nearest = i;
      }
    });
    if (countRef.current) {
      const next = String(nearest + 1).padStart(2, "0");
      if (countRef.current.textContent !== next) countRef.current.textContent = next;
    }
  });

  return (
    <>
      <div className="shell relative">
        <span aria-hidden="true" className="ghost-num -top-16 right-0 max-md:hidden">
          03
        </span>
        <div className="relative flex items-end justify-between gap-6 border-b border-border pb-5 max-md:flex-col max-md:items-center max-md:text-center">
          <div>
            <p className="eyebrow text-primary">03 / Selected work</p>
            <h2 className="mt-4 max-w-[20ch] font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1] font-normal tracking-[-0.02em] text-balance max-md:mx-auto">
              What shipped, and what&rsquo;s still <em>learning</em>.
            </h2>
          </div>
          <div
            aria-hidden="true"
            className="eyebrow flex shrink-0 items-center gap-4 text-muted-foreground max-sm:hidden"
          >
            <span>
              <span ref={countRef} className="text-foreground">
                01
              </span>{" "}
              / 03
            </span>
            <span className="relative block h-px w-20 bg-border">
              <span
                ref={barRef}
                className="absolute inset-0 origin-left bg-primary"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          </div>
        </div>
      </div>

      <ol ref={trackRef} className="work-track mt-10 flex gap-5 will-change-transform">
        {PROJECTS.map((project, i) => (
          <li
            key={project.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="w-[clamp(19rem,40vw,34rem)] shrink-0 origin-bottom"
          >
            <article className="flex h-full min-h-[27rem] flex-col overflow-hidden rounded-[4px] border border-border bg-card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(19_21_25/0.35)] md:p-7">
              <div className="relative -mx-6 -mt-6 mb-6 flex h-40 items-center justify-center overflow-hidden border-b border-border bg-[var(--paper-2)] md:-mx-7 md:-mt-7 md:h-44">
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 right-4 -translate-y-1/2 font-serif text-7xl italic text-foreground/10 select-none"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ProjectMark kind={project.mark} className="w-44 text-foreground/60" />
              </div>
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs tracking-[0.04em] uppercase max-md:flex-col max-md:items-center max-md:gap-1">
                <span className="whitespace-nowrap text-primary">
                  {String(i + 1).padStart(2, "0")} / {project.category}
                </span>
                <span className="text-right text-muted-foreground">{project.period}</span>
              </div>
              <h3 className="mt-6 font-serif text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.05] font-normal tracking-[-0.01em] text-balance max-md:text-center">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-[1.6] text-pretty text-muted-foreground max-md:text-base max-md:text-center">
                {project.summary}
              </p>
              <p className="mt-5 border-l-2 border-primary pl-3.5 text-[0.8125rem] leading-[1.6] text-pretty text-foreground/90 max-md:border-l-0 max-md:border-t-2 max-md:pt-3.5 max-md:pl-0 max-md:text-center max-md:text-[0.9375rem]">
                {project.highlights.join(" ")}
              </p>
              <div className="mt-auto pt-6">
                <p className="text-xs leading-[1.6] text-muted-foreground max-md:text-center">
                  {project.technologies.join(" · ")}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Work() {
  return (
    <ScrollScene
      id="work"
      aria-label="Selected work"
      className="work-scene"
      length={2.2}
    >
      <ScrollSceneStage className="work-stage flex flex-col justify-center overflow-clip pt-32">
        <WorkReel />
      </ScrollSceneStage>
    </ScrollScene>
  );
}

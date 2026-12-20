"use client";

// The path here, inked by the scroll: four legs from the classroom to the
// agent build, a rider on the active leg, a stop counter that tracks it.
import { ScrollScene, ScrollSceneStage } from "@/components/ui/scroll-scene";
import { DrawPath, type DrawPathLeg } from "@/components/ui/draw-path";
import "./Path.css";

const LEGS: DrawPathLeg[] = [
  {
    d: "M60 480 C 160 470, 240 500, 340 450",
    title: "B.E. Information Science",
    body: "Acharya Institute of Technology · 2021–2025 · GPA 8.6 / 10",
    value: 1,
  },
  {
    d: "M340 450 C 420 415, 470 470, 560 420",
    title: "Software Engineering Intern",
    body: "Maplelabs Solutions · Jun–Oct 2025 · analytics dashboard, geospatial SaaS",
    value: 1,
  },
  {
    d: "M560 420 C 660 360, 700 430, 830 330",
    title: "Associate Software Engineer",
    body: "Maplelabs Solutions · Nov 2025–now · mortgage platform, 10+ features",
    value: 1,
  },
  {
    d: "M830 330 C 950 250, 1000 250, 1120 130",
    title: "GEM Network Gym",
    body: "Independent · 2026–now · LLM + RL for network troubleshooting",
    value: 1,
  },
];

export function Path() {
  return (
    <ScrollScene id="path" aria-label="Education and experience, in order" length={2.6}>
      <ScrollSceneStage className="ground-sheet flex flex-col">
        <div className="shell pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="eyebrow text-primary">04 / The path</p>
            <p className="eyebrow text-muted-foreground">2021 → now · 04 stops</p>
          </div>
          <h2 className="mt-10 max-w-[20ch] font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1] font-normal tracking-[-0.02em] text-balance">
            Every stop taught the next layer.
          </h2>
        </div>
        <div className="shell mt-4 flex min-h-0 flex-1 items-center pb-10">
          <DrawPath
            legs={LEGS}
            viewBox="0 0 1200 600"
            window={[0.05, 0.92]}
            label="The path from Acharya Institute through Maplelabs to the GEM Network Gym, drawn in four legs."
            valueFormat={(value) => `Stops reached ${String(value).padStart(2, "0")} / 04`}
            svgClassName="max-h-[52svh]"
            className="w-full [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-normal [&_h3+p]:text-sm [&_h3+p]:text-muted-foreground [&_svg>g:last-child]:text-primary"
          />
        </div>
      </ScrollSceneStage>
    </ScrollScene>
  );
}

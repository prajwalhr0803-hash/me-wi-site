import { ArrowDown } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/ui/button";
import { LocalTime } from "@/components/Hero/LocalTime";
import { HERO } from "@/const/hero";
import "./Hero.css";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-svh flex-col">
      <div className="shell pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 border-b border-border pb-4">
          <p className="flex items-baseline gap-2.5">
            <span
              aria-hidden="true"
              className="size-1.5 translate-y-[-0.15em] bg-primary"
            />
            <span className="font-serif text-[1.4rem] leading-none tracking-[-0.01em]">
              {HERO.name}
            </span>
          </p>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase [text-box:trim-both_cap_alphabetic] max-sm:flex-nowrap max-sm:text-[0.6rem] max-sm:whitespace-nowrap">
            <span>Portfolio · {HERO.year}</span>
            <span aria-hidden="true" className="text-muted-foreground/50">
              /
            </span>
            <LocalTime />
            <span aria-hidden="true" className="text-muted-foreground/50">
              /
            </span>
            <span>{HERO.place}</span>
          </p>
        </div>
      </div>

      <div className="shell grid flex-1 items-center gap-x-12 gap-y-10 pt-[5vh] pb-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="hero-in flex max-w-[60rem] flex-col items-start gap-7">
          <p className="eyebrow flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            {HERO.role}
          </p>
          <h1 className="font-serif text-[clamp(2.7rem,11vw,7rem)] leading-[0.93] font-normal tracking-[-0.025em] lg:text-[clamp(3rem,7vw,7rem)]">
            <span className="block">I build software</span>
            <span className="block">
              from <em>interface</em> to
            </span>
            <span className="block">infrastructure.</span>
          </h1>
          <p className="max-w-[36rem] text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-pretty text-muted-foreground">
            {HERO.intro}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button
              nativeButton={false}
              render={<a href="#work" />}
              className="h-11 rounded-full bg-foreground px-6 text-sm font-semibold tracking-[0.02em] text-background shadow-none transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              See selected work
              <ArrowDown aria-hidden="true" className="size-4" />
            </Button>
            <a href="#stack" className="group eyebrow inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-10 bg-primary transition-[width] duration-300 group-hover:w-14"
              />
              Scroll to descend
            </a>
          </div>
        </div>

        <figure className="hero-photo relative w-40 shrink-0 justify-self-start sm:w-[min(52vw,14rem)] md:w-[clamp(15rem,24vw,22rem)] md:justify-self-end">
          <span
            aria-hidden="true"
            className="absolute -top-10 -left-10 z-0 hidden font-serif text-[8rem] leading-none italic text-foreground/10 select-none sm:block md:-left-16 md:text-[9.5rem]"
          >
            rao
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 border border-foreground/30 max-sm:hidden"
          />
          <span className="relative block aspect-[3/4] w-full overflow-hidden border border-foreground/20">
            <img
              alt="Portrait of Prajwal H Rao"
              loading="eager"
              width="960"
              height="1280"
              decoding="async"
              className="block h-full w-full object-cover mix-blend-multiply contrast-[1.02] saturate-[0.92] [transform:scale(1.38)] [transform-origin:50%_76%]"
              src="/logo.png"
            />
          </span>
          <figcaption className="data relative mt-3 flex items-baseline justify-between gap-4 border-t border-border bg-background pt-2 text-muted-foreground uppercase">
            <span>
              Bengaluru · {HERO.year}
            </span>
            <span className="text-primary">{HERO.availability}</span>
          </figcaption>
        </figure>
      </div>

      <div className="shell pb-28">
        <p className="data flex flex-wrap gap-x-6 gap-y-1.5 border-t border-border pt-4 text-muted-foreground uppercase">
          <span>Maplelabs — shipping since 2025</span>
          <span aria-hidden="true" className="text-primary">
            ·
          </span>
          <span>AWS Certified Developer Associate</span>
          <span aria-hidden="true" className="text-primary">
            ·
          </span>
          <span>React · TypeScript · Node · Agents</span>
        </p>
      </div>
    </section>
  );
}

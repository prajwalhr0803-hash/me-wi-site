import { PixelCat } from "@/components/PixelCat/PixelCat";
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
            <span className="font-serif text-[1.25rem] leading-none tracking-[-0.01em]">
              {HERO.name}
            </span>
          </p>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase [text-box:trim-both_cap_alphabetic]">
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

      <div className="shell grid flex-1 items-end gap-x-10 gap-y-12 pt-12 pb-14 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="hero-in flex max-w-[58rem] flex-col items-start gap-7">
          <p className="eyebrow flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            {HERO.role}
          </p>
          <h1 className="max-w-[14ch] font-serif text-[clamp(3rem,8vw,7.2rem)] leading-[0.95] font-normal tracking-[-0.02em] text-balance">
            I build software from <em>interface</em> to infrastructure.
          </h1>
          <p className="max-w-[62ch] text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-pretty text-muted-foreground">
            {HERO.intro}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href="#stack" className="group eyebrow inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-10 bg-primary transition-[width] duration-300 group-hover:w-14"
              />
              Scroll to descend
            </a>
            <PixelCat
              src="/cats/walk.png"
              frames={8}
              aspectRatio="28/16"
              className="pixel-cat-walk w-14 sm:w-16"
            />
          </div>
        </div>

        <figure className="hero-photo relative w-[min(72vw,19rem)] shrink-0 justify-self-start md:mb-1 md:w-[clamp(15rem,27vw,23rem)] md:self-center md:justify-self-end">
          <img
            alt="Portrait of Prajwal H Rao"
            loading="eager"
            width="960"
            height="1280"
            decoding="async"
            className="block aspect-[3/4] w-full object-cover object-top mix-blend-multiply contrast-[1.02] saturate-[0.92]"
            src="/logo.png"
          />
          <figcaption className="data mt-2 border-t border-border pt-2 text-muted-foreground uppercase">
            Bengaluru · {HERO.year}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

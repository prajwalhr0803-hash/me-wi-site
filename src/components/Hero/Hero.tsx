"use client";

// Badge uses a hook. This section needs a client boundary.
import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import { Button } from "@prajwalraopersonal/my-ui/button";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import "./Hero.css";
import { HERO_LAYERS } from "@/const/hero";

export function Hero() {
  return (
    <div className="section-band">
      <section
        id="home"
        className="site-container grid items-center gap-12 py-[clamp(3.5rem,7vw,5.5rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]"
      >
        <div className="hero-in max-w-[46rem]">
          <Badge variant="outline" className="mb-6 border-primary/40 text-primary">
            <MapPin data-icon="inline-start" />
            Bengaluru, India
          </Badge>
          <h1 className="max-w-[11ch] text-[clamp(3.2rem,7.8vw,6rem)] leading-[0.99] font-semibold tracking-[-0.04em] text-balance">
            I build software from interface to infrastructure.
          </h1>
          <p className="mt-6 max-w-[42rem] text-[clamp(1.125rem,1.8vw,1.375rem)] leading-relaxed text-pretty text-muted-foreground">
            Software engineer in Bengaluru working across React and TypeScript interfaces, backend APIs, cloud tooling, agent development, and AI integration.
          </p>
          <p className="mt-5 text-[0.92rem] font-medium text-primary">
            Open to new opportunities
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-12 px-6 text-base" nativeButton={false} render={<a href="#projects" />}>
              View selected work
              <ArrowRight data-icon="inline-end" />
            </Button>
            <div className="flex items-center">
              <Button size="lg" variant="outline" className="h-12 px-6 text-base" nativeButton={false} render={<a href="#contact" />}>
                Contact me
              </Button>
              <PixelCat
                src="/cats/walk.png"
                frames={8}
                frameWidth={85}
                aspectRatio="28/16"
                className="pixel-cat-walk -ml-2 w-20"
              />
            </div>
          </div>
        </div>
        <div className="grid gap-7">
          <figure className="relative h-[clamp(21rem,36vw,30rem)] overflow-hidden">
            <div className="absolute top-1/2 left-1/2 aspect-square w-[min(82%,25rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" aria-hidden="true" />
            <img
              alt="Portrait of Prajwal H Rao"
              loading="eager"
              width="960"
              height="1280"
              decoding="async"
              className="relative z-10 h-full w-full object-contain object-bottom"
              sizes="(max-width: 760px) 72vw, 36vw"
              src="/logo.png"
            />
          </figure>
          <aside aria-label="Areas of software development">
            <p className="mb-4 text-[0.92rem] text-muted-foreground">
              How I work across a product
            </p>
            <ol className="border-t border-border">
              {HERO_LAYERS.map(([name, stack]) => (
                <li key={name} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-border py-3">
                  <span className="font-semibold">{name}</span>
                  <span className="text-sm text-muted-foreground">{stack}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}

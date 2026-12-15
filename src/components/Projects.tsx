"use client";

// Selected work. Line tabs switch real panels per filter.
import { useState } from "react";
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@prajwalraopersonal/my-ui/tabs";
import { PROJECTS, PROJECT_FILTERS } from "@/const/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { PixelCat } from "@/components/PixelCat";

export function Projects() {
  const [filter, setFilter] = useState("all");
  const featured = PROJECTS.find((p) => p.category === "Agent development");
  const products = PROJECTS.filter((p) => p.category === "Product UI");

  function renderResults(mode: string) {
    return (
      <div className="flex flex-col gap-10">
        {mode !== "product" && featured && (
          <article className="grid gap-6 border-t-2 border-primary pt-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-12">
            <div className="flex flex-col items-start gap-4">
              <Badge>{featured.category}</Badge>
              <h2 className="text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-4xl">
                {featured.title}
              </h2>
              <p className="text-sm text-muted-foreground tabular-nums">{featured.period}</p>
              <p className="max-w-[34rem] text-lg leading-relaxed text-pretty text-muted-foreground">
                {featured.summary}
              </p>
            </div>
            <ul className="flex list-disc flex-col gap-3 self-center pl-5 text-[1.05rem] leading-relaxed marker:text-primary">
              {featured.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 border-t border-border pt-5 md:col-span-2">
              {featured.technologies.map((tech) => (
                <Badge key={tech} className="bg-black text-white">
                  {tech}
                </Badge>
              ))}
            </div>
          </article>
        )}

        {mode !== "agent" && (
          <div className="flex flex-col">
            {products.map((project) => (
              <article
                key={project.title}
                className="grid gap-3 border-b border-border py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-x-12"
              >
                <div>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className="mt-1 block text-sm text-muted-foreground">{project.period}</span>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>
                  <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground">{project.technologies.join(" / ")}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="section-band">
      <section className="site-container py-[clamp(3.5rem,7vw,5.5rem)]" id="projects">
        <SectionHeading
          title="Interfaces shipped. Agents explored."
          intro="Client work stays at the product level; the independent build shows how I connect models, tools, and software."
        />

        <Tabs
          value={filter}
          onValueChange={(value) => {
            if (value) setFilter(value);
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <TabsList aria-label="Filter projects">
              {PROJECT_FILTERS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value} className="px-4 text-base">
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            <PixelCat
              src="/cats/idle.png"
              frames={10}
              frameWidth={68}
              aspectRatio="23/16"
              className="pixel-cat-idle -ml-1 w-16"
            />
          </div>
          {PROJECT_FILTERS.map(({ value }) => (
            <TabsContent key={value} value={value} className="mt-10">
              {renderResults(value)}
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

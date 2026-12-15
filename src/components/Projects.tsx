"use client";

// Selected work. ToggleGroup filters featured and product lists.
import { useState } from "react";
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@prajwalraopersonal/my-ui/card";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@prajwalraopersonal/my-ui/toggle-group";
import { PROJECTS, PROJECT_FILTERS } from "@/const/projects";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  // ToggleGroup keeps one active filter. Empty selection keeps prior filter.
  const [filter, setFilter] = useState<string[]>(["all"]);
  const active = filter[0] ?? "all";
  const featured = PROJECTS.find((p) => p.category === "Agent development");
  const products = PROJECTS.filter((p) => p.category === "Product UI");
  const showFeatured = active !== "product" && featured !== undefined;
  const showProducts = active !== "agent";

  return (
    <div className="section-band">
      <section className="site-container py-[clamp(4.5rem,9vw,7.5rem)]" id="projects">
        <SectionHeading
          title="Interfaces shipped. Agents explored."
          intro="Client work stays at the product level; the independent build shows how I connect models, tools, and software."
        />

        <ToggleGroup
          variant="outline"
          value={filter}
          onValueChange={(value) => {
            if (value.length > 0) setFilter(value);
          }}
          aria-label="Filter projects"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map(({ value, label }) => (
            <ToggleGroupItem key={value} value={value}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div aria-live="polite" className="mt-10 flex flex-col gap-10">
          {showFeatured && featured && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">
                  <h2>{featured.title}</h2>
                </CardTitle>
                <CardDescription>{featured.period}</CardDescription>
                <CardAction>
                  <Badge>{featured.category}</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="leading-relaxed text-pretty text-muted-foreground">
                  {featured.summary}
                </p>
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
                  {featured.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          )}

          {showProducts && (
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
      </section>
    </div>
  );
}

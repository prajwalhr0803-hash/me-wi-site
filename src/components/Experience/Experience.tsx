"use client";

// Badge uses a hook. This section needs a client boundary.
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import { JOBS } from "@/const/experience";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

export function Experience() {
  return (
    <div className="section-band-alt">
      <section id="experience" className="site-container py-[clamp(3.5rem,7vw,5.5rem)]">
        <SectionHeading
          title="Building software with product teams."
          intro="Production UI, API integrations, and repeatable delivery at Maplelabs Solutions."
        />
        <div className="border-t border-border">
          {JOBS.map((job) => (
            <article
              key={job.title}
              className="grid gap-2 border-b border-border py-8 md:grid-cols-[minmax(10rem,0.55fr)_minmax(0,1.45fr)] md:gap-x-16"
            >
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <h3 className="text-[1.45rem] leading-snug font-semibold tracking-[-0.03em] md:col-start-2">
                {job.title}
              </h3>
              <p className="font-medium text-primary md:col-start-2">{job.company}</p>
              <p className="max-w-[42rem] leading-relaxed text-pretty text-muted-foreground md:col-start-2">
                {job.summary}
              </p>
              <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed md:col-start-2">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div aria-label="Technologies used" className="mt-2 flex flex-wrap gap-2 md:col-start-2">
                {job.technologies.map((tech) => (
                  <Badge key={tech} className="bg-black text-white">
                    {tech}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

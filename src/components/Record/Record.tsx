import { Download } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@prajwalraopersonal/my-ui/ui/accordion";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import { CERTIFICATIONS } from "@/const/education";
import { GITHUB_URL, LINKEDIN_URL } from "@/const/contact";
import { JOBS } from "@/const/experience";

export function Record() {
  return (
    <section id="record" className="relative py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="eyebrow text-primary">05 / Record</p>
          <p className="eyebrow text-muted-foreground">The file so far</p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="flex flex-col items-start gap-8 lg:sticky lg:top-10 lg:self-start">
            <h2 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.98] font-normal tracking-[-0.02em]">
              The short version.
            </h2>
            <p className="max-w-[30rem] text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.55] text-pretty">
              I build useful software across the stack: clear interfaces, dependable API
              integrations, and backend workflows that are straightforward to maintain.
            </p>
            <p className="max-w-[30rem] leading-relaxed text-muted-foreground">
              Outside client work I am developing a Python agent framework that connects local
              language models to tools, runs them in a simulated environment, and records the
              results. The focus is practical model integration and reliable agent behavior.
            </p>
            <div className="flex items-center gap-2">
              <PixelCat
                src="/cats/licking.png"
                frames={5}
                aspectRatio="15/18"
                className="pixel-cat-licking -mb-1 w-9 sm:w-10"
              />
              <Button
                nativeButton={false}
                className="h-10 rounded-[2px] bg-foreground px-4 text-[0.6875rem] font-semibold tracking-[0.14em] text-background uppercase hover:bg-primary hover:text-primary-foreground"
                render={<a href="/Prajwal_H_Rao_Resume.pdf" download />}
              >
                <Download data-icon="inline-start" />
                Resume, PDF
              </Button>
            </div>
            <div className="data flex flex-wrap gap-x-6 gap-y-1 text-muted-foreground uppercase">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div>
            <ol className="border-t border-border">
              {JOBS.map((job) => (
                <li
                  key={job.title + job.period}
                  className="grid gap-2 border-b border-border py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
                >
                  <p className="data pt-1.5 text-muted-foreground uppercase">{job.period}</p>
                  <div>
                    <h3 className="text-lg leading-snug font-medium">{job.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {job.company} · {job.location}
                    </p>
                    <p className="mt-3 max-w-[46rem] text-sm leading-relaxed text-pretty">
                      {job.summary} {job.highlights.join(" ")}
                    </p>
                  </div>
                </li>
              ))}
              <li className="grid gap-2 border-b border-border py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
                <p className="data pt-1.5 text-muted-foreground uppercase">2021 – 2025</p>
                <div>
                  <h3 className="text-lg leading-snug font-medium">
                    B.E. Information Science and Engineering
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Acharya Institute of Technology · Bengaluru
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Graduated with a GPA of 8.6 / 10, then went straight into building software
                    with a product team.
                  </p>
                </div>
              </li>
              <li className="grid gap-2 border-b border-border py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
                <p className="data pt-1.5 text-muted-foreground uppercase">2026 – now</p>
                <div>
                  <h3 className="text-lg leading-snug font-medium">
                    GEM Network Gym for LLM fine-tuning
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Independent build · Python, LLMs, RL, ContainerLab
                  </p>
                  <p className="mt-3 max-w-[46rem] text-sm leading-relaxed text-pretty">
                    An agentic training loop that parses a broken network, generates a fix, deploys
                    it, scores the result, and exports the run as SFT/RLHF data.
                  </p>
                </div>
              </li>
            </ol>

            <Accordion className="border-b border-border" defaultValue={[]}>
              <AccordionItem value="certifications">
                <AccordionTrigger className="items-baseline py-5 hover:no-underline">
                  <span className="eyebrow text-muted-foreground">Certifications</span>
                  <span className="data mr-4 ml-auto text-muted-foreground uppercase">
                    04 items
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ol className="grid gap-x-8 gap-y-2 pb-4 sm:grid-cols-2">
                    {CERTIFICATIONS.map((item, i) => (
                      <li key={item} className="flex gap-3 text-sm leading-snug">
                        <span className="data shrink-0 pt-0.5 text-primary">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

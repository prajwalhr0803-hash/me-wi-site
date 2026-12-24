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

export function Record() {
  return (
    <section id="record" className="relative py-24 md:py-32">
      <div className="shell relative">
        <span aria-hidden="true" className="ghost-num ghost-num--sm -right-2 bottom-2">
          05
        </span>
        <div className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="eyebrow text-primary">05 / Record</p>
          <p className="eyebrow text-muted-foreground">The file so far</p>
        </div>

        <div className="relative mt-14 grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="flex flex-col items-start gap-8">
            <h2
              data-reveal
              className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.98] font-normal tracking-[-0.02em]"
            >
              The short <em>version</em>.
            </h2>
          </div>

          <div className="flex flex-col gap-10">
            <p className="max-w-[34rem] text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.55] text-pretty">
              I build useful software across the stack: clear interfaces, dependable API
              integrations, and backend workflows that are straightforward to maintain.
            </p>
            <p className="max-w-[34rem] leading-relaxed text-muted-foreground">
              Outside client work I am developing a Python agent framework that connects local
              language models to tools, runs them in a simulated environment, and records the
              results. The focus is practical model integration and reliable agent behavior.
            </p>
            <dl
              data-reveal
              className="grid max-w-[34rem] grid-cols-3 gap-4 border-t border-border pt-5"
            >
              <div>
                <dt className="sr-only">Shipping at Maplelabs since</dt>
                <dd className="font-serif text-3xl leading-none">2025</dd>
                <p className="data mt-2 text-muted-foreground uppercase">
                  Shipping at Maplelabs
                </p>
              </div>
              <div>
                <dt className="sr-only">AWS certification</dt>
                <dd className="font-serif text-3xl leading-none">AWS</dd>
                <p className="data mt-2 text-muted-foreground uppercase">
                  Developer Associate, DVA-C02
                </p>
              </div>
              <div>
                <dt className="sr-only">Degree GPA</dt>
                <dd className="font-serif text-3xl leading-none">8.6<span className="text-lg text-muted-foreground">/10</span></dd>
                <p className="data mt-2 text-muted-foreground uppercase">B.E. ISE GPA</p>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-end gap-2">
                <PixelCat
                  src="/cats/licking.png"
                  frames={5}
                  aspectRatio="15/18"
                  className="pixel-cat-licking -mb-1 w-11 sm:w-12"
                />
                <Button
                  nativeButton={false}
                  className="h-10 rounded-[2px] bg-foreground px-4 text-xs font-semibold tracking-[0.14em] text-background uppercase hover:bg-primary hover:text-primary-foreground"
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
            <Accordion className="border-y border-border" defaultValue={[]}>
              <AccordionItem value="certifications" className="border-b-0">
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

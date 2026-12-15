import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@prajwalraopersonal/my-ui/accordion";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { CERTIFICATIONS } from "@/const/education";

export function Education() {
  return (
    <div className="section-band">
      <section id="education" className="site-container py-[clamp(3.5rem,7vw,5.5rem)]">
        <SectionHeading title="Education and continued practice." />
        <div className="flex flex-col justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-xl font-semibold">B.E. in Information Science and Engineering</h3>
            <p className="mt-1 text-muted-foreground">Acharya Institute of Technology</p>
          </div>
          <div className="flex flex-col gap-1 text-sm text-muted-foreground tabular-nums sm:text-right">
            <span>2021 – 2025</span>
            <span>Bengaluru, India</span>
            <span>GPA 8.6 / 10</span>
          </div>
        </div>
        <Accordion defaultValue={[]}>
          <AccordionItem value="certifications">
            <AccordionTrigger className="bg-muted px-4 py-4 text-base font-semibold hover:bg-muted/70 hover:no-underline">Certifications and training</AccordionTrigger>
            <AccordionContent>
              <ul className="flex list-disc flex-col gap-2 px-6 py-3 text-base leading-relaxed">
                {CERTIFICATIONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}

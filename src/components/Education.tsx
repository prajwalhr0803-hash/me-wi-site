import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@prajwalraopersonal/my-ui/accordion";
import { SectionHeading } from "@/components/SectionHeading";
import { CERTIFICATIONS } from "@/const/education";

export function Education() {
  return (
    <div className="section-band">
      <section id="education" className="site-container py-[clamp(4.5rem,9vw,7.5rem)]">
        <SectionHeading title="Education and continued practice." />
        <div className="flex flex-col justify-between gap-4 border-y border-border py-6 sm:flex-row sm:items-start">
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
          <AccordionItem value="certifications" className="border-b border-border">
            <AccordionTrigger className="font-semibold">Certifications and training</AccordionTrigger>
            <AccordionContent>
              <ul className="flex list-disc flex-col gap-2 py-2 pl-5 leading-relaxed">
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

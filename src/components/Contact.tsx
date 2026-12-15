import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/button";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  return (
    <div className="section-band-alt">
      <section
        id="contact"
        className="site-container grid items-end gap-12 py-[clamp(4.5rem,9vw,7.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.7fr)] lg:gap-24"
      >
        <SectionHeading
          title="Have a project or role in mind?"
          intro="I’m open to conversations about product engineering, full-stack work, and practical agent development."
        />
        <div className="flex flex-col items-start gap-4">
          <Button
            variant="link"
            size="lg"
            className="h-auto px-0 text-[clamp(1.15rem,2vw,1.6rem)] font-medium text-primary"
            nativeButton={false}
            render={<a href="mailto:prajwalhr0803@gmail.com" />}
          >
            <Mail data-icon="inline-start" />
            prajwalhr0803@gmail.com
          </Button>
          <Button variant="outline" nativeButton={false} render={<a href="tel:+917022265891" />}>
            <Phone data-icon="inline-start" />
            +91 70222 65891
          </Button>
          <nav aria-label="Social profiles" className="mt-2 flex gap-1">
            <Button
              variant="ghost"
              nativeButton={false}
              render={<a href="https://github.com/prajwalhr0803-hash" target="_blank" rel="noreferrer" />}
            >
              GitHub
              <ArrowUpRight data-icon="inline-end" />
            </Button>
            <Button
              variant="ghost"
              nativeButton={false}
              render={<a href="https://linkedin.com/in/prajwal-h-rao-a5849825a" target="_blank" rel="noreferrer" />}
            >
              LinkedIn
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </nav>
        </div>
      </section>
    </div>
  );
}

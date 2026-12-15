import { Mail, Phone } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/button";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/const/contact";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons/SocialIcons";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

export function Contact() {
  return (
    <div className="section-band-alt">
      <section
        id="contact"
        className="site-container grid items-center gap-12 py-[clamp(3.5rem,7vw,5.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.85fr)] lg:gap-16"
      >
        <SectionHeading
          title="Have a project or role in mind?"
          intro="I’m open to conversations about product engineering, full-stack work, and practical agent development."
        />
        <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-7">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-primary [&_svg]:size-5"
            >
              <Mail />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-sm text-muted-foreground">Email</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-lg leading-snug font-semibold break-all text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-primary [&_svg]:size-5"
            >
              <Phone />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-sm text-muted-foreground">Phone</span>
              <a
                href="tel:+917022265891"
                className="text-base font-medium text-foreground hover:text-primary"
              >
                +91 70222 65891
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              className="h-11 flex-1 border-transparent bg-[#181717] text-white hover:bg-[#181717]/85"
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
            >
              <GithubIcon data-icon="inline-start" />
              GitHub
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 flex-1 border-transparent bg-[#0a66c2] text-white hover:bg-[#0a66c2]/85"
              nativeButton={false}
              render={<a href={LINKEDIN_URL} target="_blank" rel="noreferrer" />}
            >
              <LinkedinIcon data-icon="inline-start" />
              LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

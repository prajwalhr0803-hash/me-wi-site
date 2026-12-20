import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_MAILTO, GITHUB_URL, LINKEDIN_URL } from "@/const/contact";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons/SocialIcons";
import { EmailActions } from "@/components/Contact/EmailActions";

export function Contact() {
  return (
    <section id="contact" className="relative pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="eyebrow text-primary">06 / Contact</p>
          <p className="eyebrow text-muted-foreground">Open to roles and projects</p>
        </div>

        <h2 className="mt-12 max-w-[18ch] font-serif text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] font-normal tracking-[-0.02em] text-balance">
          Have a project or role in mind?
        </h2>

        <div className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-b border-border pb-4">
          <a
            href={CONTACT_MAILTO}
            className="group flex min-w-0 items-center gap-4 font-mono text-[clamp(0.95rem,2.4vw,1.9rem)] tracking-[-0.02em] break-all transition-colors duration-200 hover:text-primary"
          >
            {CONTACT_EMAIL}
            <ArrowUpRight
              aria-hidden="true"
              className="size-[0.8em] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
          <EmailActions />
        </div>

        <div className="eyebrow mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-muted-foreground">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-3.5" />
            LinkedIn
          </a>
          <a href="tel:+917022265891" className="transition-colors hover:text-foreground">
            +91 70222 65891
          </a>
          <span>Bengaluru, India</span>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/const/contact";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons/SocialIcons";
import { EmailLine } from "@/components/Contact/EmailLine";

export function Contact() {
  return (
    <section id="contact" className="relative pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="shell relative">
        <span aria-hidden="true" className="ghost-num top-6 right-0">
          06
        </span>
        <div className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="eyebrow text-primary">06 / Contact</p>
          <p className="eyebrow text-muted-foreground">Open to roles and projects</p>
        </div>

        <h2
          data-reveal
          className="relative mt-12 max-w-[18ch] font-serif text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] font-normal tracking-[-0.02em] text-balance"
        >
          Have a project or role in <em>mind</em>?
        </h2>

        <EmailLine />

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

"use client";

// Badge uses a hook. This section needs a client boundary.
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import { TOOLKIT_GROUPS } from "@/const/toolkit";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

export function Toolkit() {
  return (
    <div className="section-band-alt">
      <section id="toolkit" className="site-container py-[clamp(3.5rem,7vw,5.5rem)]">
        <SectionHeading
          title="The tools I use to build and ship."
          intro="A practical mix of interface work, backend development, operations, and agent integration."
        />
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {TOOLKIT_GROUPS.map((group) => (
            <article key={group.title} className="border-t border-border pt-6">
              <h3 className="text-[1.3rem] font-semibold text-primary">{group.title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{group.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge className="bg-black text-white">{item}</Badge>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

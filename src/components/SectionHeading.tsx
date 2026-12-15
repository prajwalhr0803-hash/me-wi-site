import type { SectionHeadingProps } from "@/types/sectionHeading/types";

/**
 * Shared section heading.
 * Title carries hierarchy. Optional intro supports the title.
 */
export function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex max-w-3xl flex-col gap-4">
      <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-balance">
        {title}
      </h2>
      {intro ? (
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

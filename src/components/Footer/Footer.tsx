import { ArrowUp } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border pb-16">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 py-2 text-sm text-muted-foreground max-md:flex-col max-md:justify-center max-md:text-center">
          <div className="inline-flex overflow-hidden rounded-[4px] border border-border">
            <img alt="" loading="lazy" width="120" height="90" decoding="async" className="block h-auto w-20" src="/footer-logo.gif" />
          </div>
          <Button
            size="sm"
            variant="link"
            nativeButton={false}
            className="min-h-11 px-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase hover:text-primary"
            render={<a href="#top" />}
          >
            <ArrowUp data-icon="inline-start" />
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}

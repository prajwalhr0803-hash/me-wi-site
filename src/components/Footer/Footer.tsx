import { ArrowUp } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border pb-16">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted-foreground">
          <div className="inline-flex overflow-hidden rounded-[4px] border border-border">
            <img alt="" loading="lazy" width="120" height="90" decoding="async" className="block h-auto w-28" src="/footer-logo.gif" />
          </div>
          <span>Built in Bengaluru</span>
          <Button
            size="sm"
            variant="link"
            nativeButton={false}
            className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase hover:text-primary"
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

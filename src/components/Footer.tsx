import { ArrowUp } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/button";
import { Separator } from "@prajwalraopersonal/my-ui/separator";

export function Footer() {
  return (
    <footer>
      <div className="site-container">
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted-foreground">
          <div className="inline-flex">
            <img alt="" loading="lazy" width="120" height="90" decoding="async" className="block h-auto w-[5.5rem]" src="/footer-logo.gif" />
          </div>
          <span>Built in Bengaluru</span>
          <Button size="sm" variant="link" nativeButton={false} render={<a href="#main-content" />}>
            <ArrowUp data-icon="inline-start" />
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { Menu } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@prajwalraopersonal/my-ui/sheet";
import { NAV_LINKS } from "@/const/navbar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="site-container grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <div />
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(([label, href]) => (
            <Button key={href} variant="ghost" nativeButton={false} render={<a href={href} />}>
              {label}
            </Button>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            className="hidden md:inline-flex"
            nativeButton={false}
            render={<a href="#contact" />}
          >
            Get in touch
          </Button>
          <Sheet>
            <SheetTrigger
              render={<Button variant="outline" className="min-h-11 min-w-11 md:hidden" />}
            >
              <Menu data-icon="inline-start" />
              Menu
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-4">
                {NAV_LINKS.map(([label, href]) => (
                  <SheetClose
                    key={href}
                    render={<a href={href} />}
                    className="rounded-lg px-3 py-3 text-lg font-medium transition-colors hover:bg-muted focus-visible:bg-muted"
                  >
                    {label}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

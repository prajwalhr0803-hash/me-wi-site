"use client";

// Badge uses a hook. This section needs a client boundary.
import { Badge } from "@prajwalraopersonal/my-ui/badge";
import { TECH_TICKER_ITEMS } from "@/const/techTicker";
import "./TechTicker.css";

export function TechTicker() {
  return (
    <div className="section-band-alt">
      <section id="technology-areas" aria-label="Technology areas" className="ticker border-y border-border">
        <ul className="sr-only">
          {TECH_TICKER_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="ticker-viewport py-4" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex flex-none items-center gap-3 pr-3">
                {TECH_TICKER_ITEMS.map((item) => (
                  <li key={item}>
                    <Badge variant="outline" className="border-white/70 bg-white/55 text-foreground backdrop-blur-sm">{item}</Badge>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

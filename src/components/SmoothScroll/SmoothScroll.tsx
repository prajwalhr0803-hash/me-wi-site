"use client";

// Lenis smoothing, advanced from the library's single scroll frame loop.
// Off under prefers-reduced-motion, per the house rule.
import { useEffect } from "react";
import Lenis from "lenis";
import { onScrollFrame } from "@/hooks/use-scroll-frame";
import { setProgrammaticScrolling } from "@/lib/programmatic-scroll";

const PROGRAMMATIC_SCROLL_DURATION = 0.8;

export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    const off = onScrollFrame((time) => lenis.raf(time));

    // In-page links glide instead of jumping.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      const target = hash && hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;
      event.preventDefault();
      // Flag a programmatic scroll so the pinned stack skips its rapid
      // panel cross-fades during the glide. Cleared after the scroll
      // duration plus a safety margin (setTimeout is the primary mechanism
      // because Lenis may not fire scroll events during programmatic scrollTo,
      // which previously left the flag stuck and the stack frozen at Delivery).
      setProgrammaticScrolling(true);
      lenis.scrollTo(target as HTMLElement, {
        duration: PROGRAMMATIC_SCROLL_DURATION,
      });
      setTimeout(() => {
        setProgrammaticScrolling(false);
        // Tell the stack to reset its readout/gauge so it re-syncs on
        // the next user scroll instead of showing a stale layer.
        window.dispatchEvent(new Event("stack-resync"));
      }, PROGRAMMATIC_SCROLL_DURATION * 1000);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      off();
      lenis.destroy();
    };
  }, []);

  return null;
}

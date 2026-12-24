"use client";

// Lenis smoothing, advanced from the library's single scroll frame loop.
// Off under prefers-reduced-motion, per the house rule.
import { useEffect } from "react";
import Lenis from "lenis";
import { onScrollFrame } from "@/hooks/use-scroll-frame";
import { setProgrammaticScrolling } from "@/lib/programmatic-scroll";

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
      // panel cross-fades during the glide. Cleared after scrolling settles.
      setProgrammaticScrolling(true);
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    // Clear the flag once Lenis finishes the programmatic glide so the
    // stack resumes its normal scroll-driven animation.
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    const settle = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => setProgrammaticScrolling(false), 150);
    };
    lenis.on("scroll", settle);

    return () => {
      lenis.off("scroll", settle);
      if (settleTimer) clearTimeout(settleTimer);
      document.removeEventListener("click", onClick);
      off();
      lenis.destroy();
    };
  }, []);

  return null;
}

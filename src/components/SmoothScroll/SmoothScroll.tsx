"use client";

// Lenis smoothing, advanced from the library's single scroll frame loop.
// Off under prefers-reduced-motion, per the house rule.
import { useEffect } from "react";
import Lenis from "lenis";
import { onScrollFrame } from "@/hooks/use-scroll-frame";
import { useScrollState } from "@/components/ui/scroll-state";

export function SmoothScroll() {
  const { startProgrammaticScroll, stopProgrammaticScroll } = useScrollState();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    const off = onScrollFrame((time) => lenis.raf(time));

    // When the page is scrolled programmatically (back-to-top / bottom nav /
    // "see selected work"), the pinned stack's panels cross-fade rapidly and
    // look jittery. Flag it so the stack can render a skeleton instead.
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    const settle = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(stopProgrammaticScroll, 120);
    };

    lenis.on("scroll", settle);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      const target = hash && hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;
      event.preventDefault();
      startProgrammaticScroll();
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      lenis.off("scroll", settle);
      document.removeEventListener("click", onClick);
      off();
      lenis.destroy();
    };
  }, [startProgrammaticScroll, stopProgrammaticScroll]);

  return null;
}

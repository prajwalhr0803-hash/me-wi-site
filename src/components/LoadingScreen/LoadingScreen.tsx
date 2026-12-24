"use client";

import { useEffect, useRef, useState } from "react";
import { Progress } from "@prajwalraopersonal/my-ui/ui/progress";
import {
  isProgrammaticScrolling,
  setProgrammaticScrolling,
  subscribeProgrammaticScroll,
} from "@/lib/programmatic-scroll";

/**
 * Full-screen loading mask shown on initial page load and during
 * programmatic scrolls (back-to-top / bottom nav / "see selected work").
 *
 * On refresh the page paints at the top first, then the browser restores
 * scroll position — a jittery twitch. This overlay covers the viewport so
 * nothing twitches into view. It also appears during client-side scroll
 * transitions so the stack's pinned section doesn't flash mid-scroll.
 *
 * Notes:
 * - The hide timeout is never cleared in cleanup, so React StrictMode
 *   double-mounting can't prevent the exit from firing.
 * - `window.__lsShown` is lost on refresh (so the mask shows on refresh)
 *   but survives client navigation (so it doesn't re-appear on nav).
 */
export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const timeoutScheduled = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    setIsExiting(false);
    setProgress(0);
    setIsVisible(true);
  };

  const hide = () => {
    setIsExiting(true);
    hideTimer.current = setTimeout(() => setIsVisible(false), 500);
  };

  useEffect(() => {
    let iv: ReturnType<typeof setInterval>;
    let visibleTimer: ReturnType<typeof setTimeout>;
    let unsub: (() => void) | null = null;

    if ((window as any).__lsShown) {
      // Not first mount: only subscribe to programmatic scroll events.
      unsub = subscribeProgrammaticScroll((scrolling) => {
        if (scrolling) show();
        else hide();
      });
      return () => {
        unsub && unsub();
      };
    }

    // First mount: initial load display.
    (window as any).__lsShown = true;
    timeoutScheduled.current = true;

    const start = Date.now();
    const VISIBLE = 700; // ms the mask stays fully visible while progress fills
    const FADE = 500; // ms fade-out transition

    iv = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(Math.round((elapsed / VISIBLE) * 92), 92));
    }, 30);

    visibleTimer = setTimeout(() => {
      clearInterval(iv);
      setIsExiting(true);
      hideTimer.current = setTimeout(() => setIsVisible(false), FADE);
    }, VISIBLE);

    // Also subscribe to programmatic scroll events after initial load.
    unsub = subscribeProgrammaticScroll((scrolling) => {
      if (scrolling) {
        if (visibleTimer) clearTimeout(visibleTimer);
        clearInterval(iv);
        show();
      } else {
        hide();
      }
    });

    return () => {
      unsub && unsub();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-4 transition-opacity duration-[500ms] ${
        isExiting ? "opacity-0" : ""
      }`}
      aria-hidden="true"
    >
      <Progress value={progress} className="w-[20rem] h-1" />
      <span className="text-muted-foreground text-xs tracking-[0.16em] uppercase">
        Loading
      </span>
    </div>
  );
}

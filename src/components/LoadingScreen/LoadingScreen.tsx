"use client";

import { useEffect, useRef, useState } from "react";
import { Progress } from "@prajwalraopersonal/my-ui/ui/progress";

/**
 * Full-screen loading mask shown only on the initial page load.
 *
 * On refresh the page paints at the top first, then the browser restores
 * scroll position (and Lenis takes over), which flashes the visitor to the
 * top and back to their section — a jittery twitch. This overlay covers the
 * viewport during that window so nothing twitches into view. It hides once
 * scroll position has settled, and never re-appears on client navigations.
 *
 * Notes:
 * - The hide timeout is never cleared in cleanup, so React StrictMode
 *   double-mounting can't prevent the exit from firing.
 * - `window.__lsShown` is lost on refresh (so the mask shows on refresh)
 *   but survives client navigation (so it doesn't re-appear).
 * - `timeoutScheduled` distinguishes StrictMode re-mount (let first mount's
 *   timeout handle exit) from real navigation remount (hide immediately).
 * - The element stays mounted during the 1000ms fade-out so the exit
 *   transition actually plays instead of disappearing abruptly.
 */
export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const timeoutScheduled = useRef(false);

  useEffect(() => {
    if ((window as any).__lsShown) {
      // StrictMode second mount: first mount's timeout is already scheduled,
      // so keep the mask visible and let it exit on its own.
      // Real navigation remount: timeoutScheduled is false, so hide now.
      if (!timeoutScheduled.current) {
        setIsVisible(false);
      }
      return;
    }
    (window as any).__lsShown = true;
    timeoutScheduled.current = true;

    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(p + 4, 92);
      setProgress(p);
    }, 70);

    // 2000 ms so the mask is clearly visible on load and long enough for
    // scroll restoration + Lenis to settle before it fades out.
    const t = setTimeout(() => {
      clearInterval(iv);
      setIsExiting(true);
      setTimeout(() => setIsVisible(false), 1000);
    }, 2000);

    return () => {
      // Don't clear the timeout: StrictMode cleanup would prevent exit.
      // Don't hide: StrictMode remount needs to stay visible.
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-4 transition-opacity duration-1000 ${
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

"use client";

import { useEffect, useState } from "react";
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
 *   double-mounting can't prevent it from firing.
 * - `window.__lsShown` guards against re-showing after the first mount.
 */
export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if ((window as any).__lsShown) {
      setIsLoading(false);
      return;
    }
    (window as any).__lsShown = true;

    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(p + 4, 92);
      setProgress(p);
    }, 70);

    // 1400 ms so the mask is visible on load and long enough for scroll
    // restoration + Lenis to settle before it fades out.
    const t = setTimeout(() => {
      clearInterval(iv);
      setIsLoading(false);
    }, 1400);

    return () => {
      // Intentionally do NOT clear the hide timeout: StrictMode cleanup
      // would otherwise clear it and leave the screen stuck at loading.
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-4 transition-opacity duration-700 ease-out"
      aria-hidden="true"
    >
      <Progress value={progress} className="w-[20rem] h-1" />
      <span className="text-muted-foreground text-xs tracking-[0.16em] uppercase">
        Loading
      </span>
    </div>
  );
}

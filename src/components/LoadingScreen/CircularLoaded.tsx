"use client";

import { cn } from "cn";

/**
 * Circular loaded indicator used during programmatic scrolls
 * (back-to-top / bottom navbar / "see selected work"). Spins instead of
 * filling left-to-right like the bar loader used on initial page load.
 */
export function CircularLoaded({ className }: { className?: string }) {
  return (
    <div
      data-slot="circular-loaded"
      className={cn("relative w-12 h-12", className)}
    >
      <svg
        className="w-full h-full animate-spin"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" strokeOpacity="0.2" />
        <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 12a8 8 0 018-8V4a8 8 0 018 8h4" />
      </svg>
    </div>
  );
}

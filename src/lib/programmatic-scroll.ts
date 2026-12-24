// Shared flag for programmatic Lenis scrolls (back-to-top / bottom nav /
// "show selected work"). Mutable so SmoothScroll can set/clear it without
// triggering React re-renders — that avoids the double-click bug where
// re-running the useEffect removed/re-added the click listener.
// Stack reads the flag directly each frame to skip its panel cross-fades.
let active = false;

export function setProgrammaticScrolling(v: boolean) {
  active = v;
}

export function isProgrammaticScrolling() {
  return active;
}

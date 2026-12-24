// Shared flag for programmatic Lenis scrolls (back-to-top / bottom nav /
// "show selected work"). Mutable so SmoothScroll can set/clear it without
// triggering React re-renders — that avoids the double-click bug where
// re-running the useEffect removed/re-added the click listener.
// Stack reads the flag directly each frame to skip its panel cross-fades.
// LoadingScreen subscribes to show itself during scroll transitions.
let active = false;
const subs = new Set<(v: boolean) => void>();

export function setProgrammaticScrolling(v: boolean) {
  if (active === v) return;
  active = v;
  subs.forEach((fn) => fn(v));
}

export function isProgrammaticScrolling() {
  return active;
}

export function subscribeProgrammaticScroll(fn: (v: boolean) => void) {
  subs.add(fn);
  return () => subs.delete(fn);
}

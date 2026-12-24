"use client";

/**
 * Tracks whether a programmatic Lenis scroll (back-to-top / bottom-nav /
 * "see selected work") is in progress. Surfaces can consume this to swap in
 * a skeleton instead of their rapid scroll-driven animation, which looks
 * jittery when the page jumps.
 */
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";

interface ScrollState {
  isProgrammaticScrolling: boolean;
  startProgrammaticScroll: () => void;
  stopProgrammaticScroll: () => void;
}

const ScrollStateContext = createContext<ScrollState | null>(null);

export function ScrollStateProvider({ children }: { children: ReactNode }) {
  const [isProgrammaticScrolling, setIsProgrammaticScrolling] = useState(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSettle = () => {
    if (settleTimer.current) {
      clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
  };

  const startProgrammaticScroll = () => {
    clearSettle();
    setIsProgrammaticScrolling(true);
  };

  const stopProgrammaticScroll = () => {
    clearSettle();
    settleTimer.current = setTimeout(() => setIsProgrammaticScrolling(false), 120);
  };

  // Safety net: never leave the skeleton stuck on.
  useEffect(() => clearSettle, []);

  return (
    <ScrollStateContext.Provider value={{ isProgrammaticScrolling, startProgrammaticScroll, stopProgrammaticScroll }}>
      {children}
    </ScrollStateContext.Provider>
  );
}

export function useScrollState() {
  const ctx = useContext(ScrollStateContext);
  if (!ctx) {
    throw new Error("useScrollState must be used within a <ScrollStateProvider />");
  }
  return ctx;
}

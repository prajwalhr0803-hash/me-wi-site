"use client";

// The page's travelling cat. It walks the top edge of the fixed status rail
// from left to right as the visitor scrolls the whole page — the Honey Bee
// flight path, translated to a pixel cat. Transform-only writes on the
// shared scroll frame loop; hidden under prefers-reduced-motion (CSS).
import { useRef } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { PixelCat } from "@/components/PixelCat/PixelCat";
import "./ScrollCat.css";

export function ScrollCat() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const travel = Math.max(0, window.innerWidth - el.offsetWidth - 20);
    el.style.transform = `translate3d(${(p * travel).toFixed(1)}px, 0, 0)`;
  });

  return (
    <div ref={ref} aria-hidden="true" className="scroll-cat">
      <PixelCat
        src="/cats/walk.png"
        frames={8}
        aspectRatio="28/16"
        className="pixel-cat-walk w-11 sm:w-14"
      />
    </div>
  );
}

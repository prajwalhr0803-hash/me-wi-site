"use client";

// Fixed progress bar under the navbar. Value follows page scroll.
// Label stays hidden. Scroll position signals orientation only.
import { useEffect, useState } from "react";
import { Progress } from "@prajwalraopersonal/my-ui/progress";
import "./ScrollProgress.css";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <Progress value={progress} aria-label="Page scroll progress" className="scroll-progress" />;
}

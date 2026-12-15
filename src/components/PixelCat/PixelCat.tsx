import type { CSSProperties } from "react";
import type { PixelCatProps } from "@/types/pixelCat/types";
import "./PixelCat.css";

/**
 * Decorative animated pixel cat from a sprite strip.
 * Strip frames sit side by side. CSS steps move the background
 * by exact frame widths in pixels, so frames never misalign.
 * Assets: Pet Cats Pack by LuizMelo, CC0 (itch.io/pet-cat-pack).
 */
export function PixelCat({
  src,
  frames,
  frameWidth,
  aspectRatio,
  className,
}: PixelCatProps) {
  return (
    <span
      aria-hidden="true"
      className={`pixel-cat ${className ?? ""}`}
      style={
        {
          backgroundImage: `url("${src}")`,
          aspectRatio,
          "--cat-frames": frames,
          "--cat-frame-w": `${frameWidth}px`,
        } as CSSProperties
      }
    />
  );
}

import type { CSSProperties } from "react";
import type { PixelCatProps } from "@/types/pixelCat/types";
import "./PixelCat.css";

/**
 * Decorative animated pixel cat from a sprite strip.
 * Outer span sets display width. Inner span steps the background
 * by container width, so frames align at every rendered size.
 * Assets: Pet Cats Pack by LuizMelo, CC0 (itch.io/pet-cat-pack).
 */
export function PixelCat({ src, frames, aspectRatio, className }: PixelCatProps) {
  return (
    <span
      aria-hidden="true"
      className={`@container block ${className ?? ""}`}
      style={{ aspectRatio }}
    >
      <span
        className="pixel-cat block size-full"
        style={
          {
            backgroundImage: `url("${src}")`,
            "--cat-frames": frames,
          } as CSSProperties
        }
      />
    </span>
  );
}

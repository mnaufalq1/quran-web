
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

interface MushafPaperTextureProps {
  enabled?: boolean;
  intensity?: number;
  className?: string;
}

export function MushafPaperTexture({
  enabled = true,
  intensity = 12,
  className,
}: MushafPaperTextureProps) {
  if (!enabled || intensity <= 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "mushaf-paper-texture",
        className
      )}
      style={
        {
          "--mushaf-texture-opacity":
            intensity / 100,
        } as CSSProperties
      }
    />
  );
}

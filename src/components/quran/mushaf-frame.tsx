import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { MushafOrnament } from "./mushaf-ornament";

interface MushafFrameProps {
  children: ReactNode;
  className?: string;
  ornamentEnabled?: boolean;
}

export function MushafFrame({
  children,
  className,
  ornamentEnabled = true,
}: MushafFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full bg-[var(--mushaf-paper)]",
        "p-2 sm:p-3 lg:p-4",
        className,
      )}
    >
      {/* Outer Border */}
      <div className="relative border-2 border-[var(--mushaf-border)] p-1">
        {/* Gold Border */}
        <div className="relative border border-[var(--mushaf-gold)] p-1">
          {/* Inner Border */}
          <div className="relative border border-[var(--mushaf-border)] p-3 sm:p-4 lg:p-6">
            {/* Corner Ornaments */}
            {ornamentEnabled && (
              <>
                <MushafOrnament position="top-left" />
                <MushafOrnament position="top-right" />
                <MushafOrnament position="bottom-left" />
                <MushafOrnament position="bottom-right" />
              </>
            )}

            {/* Quran Content */}
            <div className="relative z-10">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

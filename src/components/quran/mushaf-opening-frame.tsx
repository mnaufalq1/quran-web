import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { MushafOrnament } from "./mushaf-ornament";

interface MushafOpeningFrameProps {
  children: ReactNode;
  className?: string;
  ornamentEnabled?: boolean;
}

export function MushafOpeningFrame({
  children,
  className,
  ornamentEnabled = true,
}: MushafOpeningFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full bg-[var(--mushaf-paper)]",
        "p-2 sm:p-3 lg:p-4",
        className,
      )}
    >
      {/* Outer Decorative Border */}
      <div
        className={cn(
          "relative border-[3px] border-double",
          "border-[var(--mushaf-border)] p-1.5",
        )}
      >
        {/* Gold Border */}
        <div className="relative border-2 border-[var(--mushaf-gold)] p-1">
          {/* Inner Border */}
          <div
            className={cn(
              "relative border border-[var(--mushaf-border)]",
              "p-3 sm:p-4 lg:p-5",
            )}
          >
            {/* Opening Ornaments */}
            {ornamentEnabled && (
              <>
                <MushafOrnament
                  position="top-left"
                  className="size-10 md:size-14"
                />

                <MushafOrnament
                  position="top-right"
                  className="size-10 md:size-14"
                />

                <MushafOrnament
                  position="bottom-left"
                  className="size-10 md:size-14"
                />

                <MushafOrnament
                  position="bottom-right"
                  className="size-10 md:size-14"
                />
              </>
            )}

            {/* Quran Image */}
            <div className="relative z-10">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

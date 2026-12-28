
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { MushafSpine } from "./mushaf-spine";

interface MushafBookProps {
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
  showSpine?: boolean;
  spineEnabled?: boolean;
  shadowEnabled?: boolean;
}

export function MushafBook({
  children,
  overlay,
  className,
  showSpine = true,
  spineEnabled = true,
  shadowEnabled = true,
}: MushafBookProps) {
  return (
    <div
      data-shadow={shadowEnabled ? "on" : "off"}
      className={cn("mushaf-book-shell", className)}
    >
      {/* Left Page Edges */}
      <span
        aria-hidden="true"
        className="mushaf-book-edge mushaf-book-edge--left"
      />

      {/* Right Page Edges */}
      <span
        aria-hidden="true"
        className="mushaf-book-edge mushaf-book-edge--right"
      />

      {/* Book Pages */}
      <div className="mushaf-book-content">
        {children}
      </div>

      {/* Center Spine */}
      {showSpine && spineEnabled && <MushafSpine />}

      {/* Page Flip Animation Layer */}
      {overlay}
    </div>
  );
}

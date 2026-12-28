
import { cn } from "@/lib/utils";

interface MushafOrnamentProps {
  position:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";
  className?: string;
}

const positions = {
  "top-left": "left-0 top-0",
  "top-right": "right-0 top-0 rotate-90",
  "bottom-left": "bottom-0 left-0 -rotate-90",
  "bottom-right": "bottom-0 right-0 rotate-180",
};

export function MushafOrnament({
  position,
  className,
}: MushafOrnamentProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute size-8 md:size-12",
        positions[position],
        className
      )}
    >
      {/* Outer Ornament */}
      <path
        d="M4 76 V4 H76"
        stroke="var(--mushaf-border)"
        strokeWidth="3"
      />

      {/* Inner Ornament */}
      <path
        d="M12 64 V12 H64"
        stroke="var(--mushaf-gold)"
        strokeWidth="2"
      />

      {/* Decorative Curves */}
      <path
        d="M16 56 Q16 16 56 16 Q32 32 16 56Z"
        fill="var(--mushaf-border)"
      />

      <path
        d="M20 44 Q20 20 44 20 Q28 28 20 44Z"
        fill="var(--mushaf-gold)"
      />

      {/* Geometric Flower */}
      <path
        d="M28 12 L33 23 L44 28 L33 33
           L28 44 L23 33 L12 28 L23 23 Z"
        fill="var(--mushaf-paper)"
        stroke="var(--mushaf-gold)"
        strokeWidth="1.5"
      />

      <circle
        cx="28"
        cy="28"
        r="5"
        fill="var(--mushaf-border)"
      />
    </svg>
  );
}

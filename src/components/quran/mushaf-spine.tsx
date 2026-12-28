
import { cn } from "@/lib/utils";

interface MushafSpineProps {
  className?: string;
}

export function MushafSpine({
  className,
}: MushafSpineProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mushaf-book-spine",
        className
      )}
    >
      <span className="mushaf-book-spine__highlight" />
      <span className="mushaf-book-spine__shadow" />
    </div>
  );
}

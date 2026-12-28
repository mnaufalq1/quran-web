
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageNavigationProps {
  direction: "next" | "prev";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function PageNavigation({
  direction,
  onClick,
  disabled = false,
  className,
}: PageNavigationProps) {
  const isNext = direction === "next";

  const Icon = isNext
    ? ChevronLeft
    : ChevronRight;

  const label = isNext
    ? "Halaman berikutnya"
    : "Halaman sebelumnya";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "size-9 shrink-0 rounded-full md:size-12",
        "bg-background shadow-sm",
        "transition-all duration-200",
        "hover:border-[var(--quran-primary)]",
        "hover:bg-[var(--quran-primary)]",
        "hover:text-white",
        "active:scale-95",
        "disabled:opacity-30",
        className
      )}
    >
      <Icon className="size-5 md:size-6" />
    </Button>
  );
}

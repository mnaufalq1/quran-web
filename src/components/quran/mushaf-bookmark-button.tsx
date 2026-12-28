
"use client";

import { Bookmark } from "lucide-react";

import { cn } from "@/lib/utils";

interface MushafBookmarkButtonProps {
  page: number;
  bookmarked: boolean;
  onToggle: (page: number) => void;
  disabled?: boolean;
  className?: string;
}

export function MushafBookmarkButton({
  page,
  bookmarked,
  onToggle,
  disabled = false,
  className,
}: MushafBookmarkButtonProps) {
  const label = bookmarked
    ? `Hapus bookmark halaman ${page}`
    : `Simpan bookmark halaman ${page}`;

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={bookmarked}
      disabled={disabled}
      onClick={() => onToggle(page)}
      className={cn(
        "inline-flex size-8 items-center",
        "justify-center rounded-md",
        "cursor-pointer transition-colors",
        "hover:bg-black/5",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-[var(--mushaf-gold)]",
        "disabled:pointer-events-none",
        "disabled:opacity-50",
        bookmarked
          ? "text-[var(--mushaf-gold)]"
          : "text-[var(--mushaf-border)]",
        className,
      )}
    >
      <Bookmark
        size={18}
        strokeWidth={1.7}
        fill={
          bookmarked
            ? "currentColor"
            : "none"
        }
      />
    </button>
  );
}

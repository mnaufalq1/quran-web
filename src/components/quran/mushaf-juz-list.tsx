
"use client";

import {
  BookOpen,
  ChevronRight,
  SearchX,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { Juz } from "@/data/juz";

interface MushafJuzListProps {
  juzList: Juz[];
  currentJuzIds: number[];
  onSelect: (juz: Juz) => void;
  disabled?: boolean;
}

export function MushafJuzList({
  juzList,
  currentJuzIds,
  onSelect,
  disabled = false,
}: MushafJuzListProps) {
  if (juzList.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <SearchX className="size-8 text-muted-foreground" />

        <p className="text-sm text-muted-foreground">
          Juz tidak ditemukan.
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-96 space-y-1 overflow-y-auto pr-1">
      {juzList.map((juz) => {
        const isCurrent =
          currentJuzIds.includes(juz.id);

        return (
          <button
            key={juz.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(juz)}
            className={cn(
              "flex w-full items-center gap-3",
              "rounded-lg border border-transparent",
              "p-3 text-left transition-colors",
              "hover:bg-muted",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-ring",
              "disabled:opacity-50",
              isCurrent &&
                "border-primary/20 bg-primary/5",
            )}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border">
              <BookOpen className="size-4 text-primary" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {juz.name}
              </p>

              <p className="text-xs text-muted-foreground">
                Halaman {juz.startPage} –{" "}
                {juz.endPage}
              </p>
            </div>

            <ChevronRight className="size-4 text-muted-foreground" />
          </button>
        );
      })}
    </div>
  );
}

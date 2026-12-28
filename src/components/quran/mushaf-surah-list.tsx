
"use client";

import { BookOpen, SearchX } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Surah } from "@/data/surahs";

interface MushafSurahListProps {
  surahs: Surah[];
  currentSurahIds: number[];
  onSelect: (surah: Surah) => void;
  disabled?: boolean;
}

export function MushafSurahList({
  surahs,
  currentSurahIds,
  onSelect,
  disabled = false,
}: MushafSurahListProps) {
  if (surahs.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <SearchX className="size-8 text-muted-foreground" />

        <div>
          <p className="text-sm font-medium">
            Surah tidak ditemukan
          </p>

          <p className="text-xs text-muted-foreground">
            Coba gunakan kata kunci lain.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-h-96 space-y-1 overflow-y-auto pr-1">
      {surahs.map((surah) => {
        const isCurrent =
          currentSurahIds.includes(surah.id);

        return (
          <button
            key={surah.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(surah)}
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
            {/* Surah Number */}
            <div
              className={cn(
                "flex size-10 shrink-0",
                "items-center justify-center",
                "rounded-lg border text-sm",
                isCurrent
                  ? "border-primary/30 text-primary"
                  : "text-muted-foreground",
              )}
            >
              {surah.id}
            </div>

            {/* Latin Name */}
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {surah.name}
              </p>

              <p className="text-xs text-muted-foreground">
                {surah.revelation} ·{" "}
                {surah.totalAyahs} ayat
              </p>
            </div>

            {/* Arabic Name */}
            <div className="shrink-0 text-right">
              <p
                lang="ar"
                dir="rtl"
                className="text-lg font-medium text-primary"
              >
                {surah.arabicName}
              </p>

              <p className="text-xs text-muted-foreground">
                Hal. {surah.startPage}
              </p>
            </div>

            {isCurrent && (
              <BookOpen
                aria-label="Surah pada halaman aktif"
                className="size-4 shrink-0 text-primary"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

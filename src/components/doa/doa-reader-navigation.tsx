"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Keyboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface DoaReaderNavigationProps {
  currentIndex: number;
  totalItems: number;

  canGoNext: boolean;
  canGoPrev: boolean;

  onNext: () => void;
  onPrev: () => void;
  onGoTo: (index: number) => void;
}

export function DoaReaderNavigation({
  currentIndex,
  totalItems,
  canGoNext,
  canGoPrev,
  onNext,
  onPrev,
  onGoTo,
}: DoaReaderNavigationProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-2 rounded-xl border bg-card p-3">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            disabled={!canGoPrev}
            onClick={() => onGoTo(0)}
            aria-label="Bacaan pertama"
            className="hidden sm:inline-flex"
          >
            <ChevronsLeft className="size-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            disabled={!canGoPrev}
            onClick={onPrev}
            aria-label="Bacaan sebelumnya"
          >
            <ChevronLeft className="size-4" />
          </Button>
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold">
            {currentIndex + 1} / {totalItems}
          </p>

          <p className="text-xs text-muted-foreground">Bacaan</p>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            disabled={!canGoNext}
            onClick={onNext}
            aria-label="Bacaan selanjutnya"
          >
            <ChevronRight className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={!canGoNext}
            onClick={() => onGoTo(totalItems - 1)}
            aria-label="Bacaan terakhir"
            className="hidden sm:inline-flex"
          >
            <ChevronsRight className="size-4" />
          </Button>
        </div>
      </div>
      <div className="hidden items-center justify-center gap-3 pt-2 text-xs text-muted-foreground md:flex">
        <Keyboard className="size-3.5" />

        <span>Navigasi keyboard:</span>

        <div className="flex items-center gap-1">
          <kbd className="rounded border bg-muted px-1.5 py-0.5">←</kbd>

          <kbd className="rounded border bg-muted px-1.5 py-0.5">→</kbd>
        </div>

        <span>Berpindah bacaan</span>
      </div>
    </>
  );
}

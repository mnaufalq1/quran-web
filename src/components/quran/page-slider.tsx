"use client";

import { useState } from "react";

import { Slider } from "@/components/ui/slider";

import type { ReadingMode } from "@/hooks/use-mushaf-reader";

interface PageSliderProps {
  currentPage: number;
  totalPages: number;
  readingMode: ReadingMode;
  onPageChange: (page: number) => void;
}

export function PageSlider({
  currentPage,
  totalPages,
  readingMode,
  onPageChange,
}: PageSliderProps) {
const [previewPage, setPreviewPage] = useState<{
  value: number;
  page: number;
  mode: ReadingMode;
} | null>(null);

  const isDouble = readingMode === "double";

  const step = isDouble ? 2 : 1;

  const maxPage = isDouble ? totalPages - 1 : totalPages;

  const activePage =
    previewPage?.page === currentPage && previewPage?.mode === readingMode
      ? previewPage.value
      : currentPage;

  const endPage = isDouble ? Math.min(activePage + 1, totalPages) : activePage;

  const pageLabel = isDouble ? `${activePage} – ${endPage}` : `${activePage}`;

  const progress = (endPage / totalPages) * 100;

  const handleValueChange = (value: number[]) => {
    setPreviewPage({
        value: value[0],
        page: currentPage,
        mode: readingMode,
    });
  };

  const handleValueCommit = (value: number[]) => {
    onPageChange(value[0]);
    setPreviewPage(null);
  };

  return (
    <div className="space-y-4 rounded-xl border bg-background p-4">
      {/* Slider Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">Posisi membaca</span>

        <span className="text-sm tabular-nums text-muted-foreground">
          {progress.toFixed(1)}%
        </span>
      </div>

      {/* Current Page */}
      <div className="text-center text-sm font-medium tabular-nums">
        Halaman {pageLabel}
        <span className="text-muted-foreground">
          {" / "}
          {totalPages}
        </span>
      </div>

      {/* Page Slider */}
      <Slider
        dir="ltr"
        min={1}
        max={maxPage}
        step={step}
        value={[activePage]}
        onValueChange={handleValueChange}
        onValueCommit={handleValueCommit}
        aria-label="Pilih halaman Al-Qur'an"
        className="w-full cursor-pointer"
      />

      {/* Slider Labels */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Halaman 1</span>
        <span>Halaman {totalPages}</span>
      </div>

      {/* Instructions */}
      <p className="text-center text-xs text-muted-foreground">
        Geser slider untuk menuju halaman tertentu.
      </p>
    </div>
  );
}

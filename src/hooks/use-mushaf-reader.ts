
"use client";

import { useState, useCallback } from "react";
import { TOTAL_QURAN_PAGES } from "@/lib/constants";

export type ReadingMode = "single" | "double";

export function useMushafReader() {
  const [currentPage, setCurrentPage] =
    useState(1);

  const [readingMode, setReadingMode] =
    useState<ReadingMode>("double");

  const step =
    readingMode === "double" ? 2 : 1;

  const lastPage =
    readingMode === "double"
      ? TOTAL_QURAN_PAGES - 1
      : TOTAL_QURAN_PAGES;

  // Normalize page number
  const normalizePage = useCallback(
    (page: number, mode: ReadingMode) => {
      if (!Number.isFinite(page)) return 1;

      const validPage = Math.max(
        1,
        Math.min(
          TOTAL_QURAN_PAGES,
          Math.trunc(page),
        ),
      );

      if (mode === "double") {
        return validPage % 2 === 0
          ? validPage - 1
          : validPage;
      }

      return validPage;
    },
    [],
  );

  // Next page
  const nextPage = useCallback(() => {
    setCurrentPage((prev) =>
      Math.min(prev + step, lastPage),
    );
  }, [step, lastPage]);

  // Previous page
  const prevPage = useCallback(() => {
    setCurrentPage((prev) =>
      Math.max(prev - step, 1),
    );
  }, [step]);

  // Go to specific page
  const goToPage = useCallback(
    (page: number) => {
      setCurrentPage(
        normalizePage(page, readingMode),
      );
    },
    [normalizePage, readingMode],
  );

  // First page
  const goToFirstPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  // Last page
  const goToLastPage = useCallback(() => {
    setCurrentPage(lastPage);
  }, [lastPage]);

  // Change reading mode
  const changeReadingMode = useCallback(
    (mode: ReadingMode) => {
      setReadingMode(mode);

      setCurrentPage((prev) =>
        normalizePage(prev, mode),
      );
    },
    [normalizePage],
  );

  // Restore page and mode together
  const restoreReadingPosition = useCallback(
    (page: number, mode: ReadingMode) => {
      setReadingMode(mode);

      setCurrentPage(
        normalizePage(page, mode),
      );
    },
    [normalizePage],
  );

  const visiblePages =
    readingMode === "double"
      ? [currentPage, currentPage + 1]
      : [currentPage];

  const canGoNext =
    currentPage < lastPage;

  const canGoPrev =
    currentPage > 1;

  return {
    currentPage,
    readingMode,
    visiblePages,
    totalPages: TOTAL_QURAN_PAGES,
    canGoNext,
    canGoPrev,
    nextPage,
    prevPage,
    goToPage,
    goToFirstPage,
    goToLastPage,
    changeReadingMode,
    restoreReadingPosition,
  };
}

"use client";

import {
  BookOpen,
  BookOpenText,
  ChevronsLeft,
  ChevronsRight,
  Bookmark,
  Maximize,
  Settings,
  List,
  Minimize,
  Focus,
} from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import type { ReadingMode } from "@/hooks/use-mushaf-reader";

interface ReaderToolbarProps {
  currentPage: number;
  totalPages: number;
  readingMode: ReadingMode;

  canGoNext: boolean;
  canGoPrev: boolean;

  onGoToPage: (page: number) => void;
  onReadingModeChange: (mode: ReadingMode) => void;
  onFirstPage: () => void;
  onLastPage: () => void;

  onBookmark?: () => void;
  onFullscreen?: () => void;
  onSettings?: () => void;

  bookmarkCount?: number;
  bookmarkOpen?: boolean;
  onNavigation?: () => void;
  navigationOpen?: boolean;
  isFullscreen?: boolean;
  fullscreenDisabled?: boolean;
  onFocusMode?: () => void;
  isFocusMode?: boolean;
  focusModeDisabled?: boolean;
}

export function ReaderToolbar({
  currentPage,
  totalPages,
  readingMode,
  canGoNext,
  canGoPrev,
  onGoToPage,
  onReadingModeChange,
  onFirstPage,
  onLastPage,
  onBookmark,
  onFullscreen,
  onSettings,
  bookmarkCount = 0,
  bookmarkOpen = false,
  onNavigation,
  navigationOpen = false,
  isFullscreen = false,
  fullscreenDisabled = false,
  onFocusMode,
  isFocusMode = false,
  focusModeDisabled = false,
}: ReaderToolbarProps) {
  const [pageInput, setPageInput] = useState<{
    value: string;
    page: number;
    mode: ReadingMode;
  } | null>(null);

  const inputValue =
    pageInput?.page === currentPage && pageInput?.mode === readingMode
      ? pageInput.value
      : String(currentPage);

  const targetPage = Number(inputValue);

  const isValidPage =
    inputValue.trim() !== "" &&
    Number.isInteger(targetPage) &&
    targetPage >= 1 &&
    targetPage <= totalPages;

  const handleGoToPage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValidPage) return;

    onGoToPage(targetPage);
    setPageInput(null);
  };

  return (
    <div
      role="group"
      aria-label="Kontrol pembaca Al-Qur'an"
      className="space-y-3 rounded-xl border bg-background p-3"
    >
      {/* Main Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Page Input */}
        <form
          onSubmit={handleGoToPage}
          className="flex flex-wrap items-center gap-2"
        >
          <label htmlFor="mushaf-page-input" className="text-sm font-medium">
            Halaman
          </label>

          <Input
            id="mushaf-page-input"
            type="number"
            min={1}
            max={totalPages}
            step={1}
            value={inputValue}
            onChange={(event) =>
              setPageInput({
                value: event.target.value,
                page: currentPage,
                mode: readingMode,
              })
            }
            onBlur={() => {
              if (inputValue.trim() === "") {
                setPageInput(null);
              }
            }}
            aria-invalid={!isValidPage}
            className="h-9 w-20 text-center"
          />

          <span className="text-sm text-muted-foreground">/ {totalPages}</span>

          <Button
            type="submit"
            variant="outline"
            size="sm"
            disabled={!isValidPage}
          >
            Buka
          </Button>
        </form>

        {/* Reading Mode */}
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant={readingMode === "single" ? "default" : "outline"}
            size="sm"
            aria-pressed={readingMode === "single"}
            onClick={() => onReadingModeChange("single")}
          >
            <BookOpenText className="size-4" />1 Halaman
          </Button>

          <Button
            type="button"
            variant={readingMode === "double" ? "default" : "outline"}
            size="sm"
            aria-pressed={readingMode === "double"}
            onClick={() => onReadingModeChange("double")}
          >
            <BookOpen className="size-4" />2 Halaman
          </Button>
        </div>
      </div>

      <Separator />

      {/* Additional Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Last & First Page */}
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onLastPage}
            disabled={!canGoNext}
          >
            <ChevronsLeft className="size-4" />
            Akhir
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onFirstPage}
            disabled={!canGoPrev}
          >
            <ChevronsRight className="size-4" />
            Awal
          </Button>
        </div>

        {/* Reader Actions */}
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant={navigationOpen ? "secondary" : "ghost"}
            size="icon"
            onClick={onNavigation}
            disabled={!onNavigation}
            aria-label="Navigasi surah dan juz"
            aria-expanded={navigationOpen}
            aria-controls={
              navigationOpen ? "mushaf-navigation-panel" : undefined
            }
            title="Navigasi surah dan juz"
          >
            <List className="size-4" />
          </Button>

          <Button
            type="button"
            variant={bookmarkOpen ? "secondary" : "ghost"}
            size="icon"
            onClick={onBookmark}
            disabled={!onBookmark}
            aria-label={`Daftar bookmark (${bookmarkCount} halaman)`}
            aria-expanded={bookmarkOpen}
            aria-controls={bookmarkOpen ? "mushaf-bookmark-panel" : undefined}
            title={`Bookmark (${bookmarkCount})`}
            className="relative"
          >
            <Bookmark
              className="size-4"
              fill={bookmarkOpen ? "currentColor" : "none"}
            />

            {bookmarkCount > 0 && (
              <span
                aria-hidden="true"
                className="
        absolute -right-1 -top-1
        flex h-4 min-w-4
        items-center justify-center
        rounded-full bg-primary px-1
        text-[9px] font-medium
        text-primary-foreground
      "
              >
                {bookmarkCount > 99 ? "99+" : bookmarkCount}
              </span>
            )}
          </Button>

          <Button
            type="button"
            variant={isFullscreen ? "secondary" : "ghost"}
            size="icon"
            onClick={onFullscreen}
            disabled={!onFullscreen || fullscreenDisabled}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? "Keluar fullscreen" : "Masuk fullscreen"}
            title={
              isFullscreen ? "Keluar fullscreen (F / Esc)" : "Fullscreen (F)"
            }
          >
            {isFullscreen ? (
              <Minimize className="size-4" />
            ) : (
              <Maximize className="size-4" />
            )}
          </Button>

          <Button
            type="button"
            variant={isFocusMode ? "secondary" : "ghost"}
            size="icon"
            onClick={onFocusMode}
            disabled={!onFocusMode || focusModeDisabled}
            aria-pressed={isFocusMode}
            aria-label={
              isFocusMode ? "Keluar mode fokus" : "Aktifkan mode fokus"
            }
            title="Mode Fokus (G)"
          >
            <Focus className="size-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onSettings}
            disabled={!onSettings}
            aria-label="Pengaturan mushaf"
            title="Pengaturan mushaf"
          >
            <Settings className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

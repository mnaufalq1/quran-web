"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { X } from "lucide-react";

import { MushafPage } from "@/components/quran/mushaf-page";
import { PageNavigation } from "@/components/quran/page-navigation";
import { ReaderToolbar } from "@/components/quran/reader-toolbar";
import { PageSlider } from "@/components/quran/page-slider";
import { MushafThemeSelector } from "@/components/quran/mushaf-theme-selector";
import { MushafBookmarkList } from "@/components/quran/mushaf-bookmark-list";

import { useMushafReader, type ReadingMode } from "@/hooks/use-mushaf-reader";

import { useKeyboardNavigation } from "@/hooks/use-keyboard-navigation";
import { useMushafTheme } from "@/hooks/use-mushaf-theme";
import { useMushafBookmarks } from "@/hooks/use-mushaf-bookmarks";

import { usePageFlip, type FlipDirection } from "@/hooks/use-page-flip";

import { MushafBook } from "./mushaf-book";
import { MushafPageFlip } from "./mushaf-page-flip";

import { cn } from "@/lib/utils";

import { useMushafLastRead } from "@/hooks/use-mushaf-last-read";

import { useMushafNavigation } from "@/hooks/use-mushaf-navigation";

import { MushafNavigation } from "@/components/quran/mushaf-navigation";

import { MushafReadingInfo } from "@/components/quran/mushaf-reading-info";
import { useMushafFullscreen } from "@/hooks/use-mushaf-fullscreen";
import { useMushafFocus } from "@/hooks/use-mushaf-focus";

import { MushafFocusControls } from "@/components/quran/mushaf-focus-controls";

export function MushafReader() {
  // Reader
  const {
    currentPage,
    readingMode,
    visiblePages,
    totalPages,
    canGoNext,
    canGoPrev,
    nextPage,
    prevPage,
    goToPage,
    goToFirstPage,
    goToLastPage,
    changeReadingMode,
    restoreReadingPosition,
  } = useMushafReader();

  // Theme
  const {
    settings: mushafSettings,
    themeStyle,
    updateSettings,
    resetSettings,
  } = useMushafTheme();

  // Page Flip
  const { flip, startFlip, isFlipLocked, isFlipping } = usePageFlip(
    mushafSettings.flipEnabled,
  );

  // Bookmarks
  const {
    bookmarks,
    bookmarkCount,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
  } = useMushafBookmarks();

  const [bookmarkOpen, setBookmarkOpen] = useState(false);

  const isDouble = readingMode === "double";

  // Last Read
  const {
    hydrated: lastReadHydrated,
    getLastRead,
    saveLastRead,
  } = useMushafLastRead();

  const initializedRef = useRef(false);

  const previousPositionRef = useRef<{
    page: number;
    readingMode: ReadingMode;
  } | null>(null);

  // Surah & Juz Navigation
  const {
    isOpen: navigationOpen,
    activeTab: navigationTab,
    query: navigationQuery,
    setQuery: setNavigationQuery,
    filteredSurahs,
    filteredJuz,
    currentSurahs,
    currentJuz,
    changeTab: changeNavigationTab,
    closeNavigation,
    toggleNavigation,
  } = useMushafNavigation(visiblePages);

  // Fullscreen Reading
  const {
    fullscreenRef,
    isFullscreen,
    isFallbackFullscreen,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  } = useMushafFullscreen({
    enabled: !isFlipping && !bookmarkOpen && !navigationOpen,
  });

  // Focus Mode
  const { isFocusMode, exitFocusMode, toggleFocusMode } = useMushafFocus({
    enabled: !isFlipping && !bookmarkOpen && !navigationOpen,
    isFullscreen,
    enterFullscreen,
  });

  // Restore saved reading position
  useEffect(() => {
    if (!lastReadHydrated) return;
    if (initializedRef.current) return;

    const saved = getLastRead();

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const mode = saved?.readingMode ?? (isMobile ? "single" : "double");

    const page = saved?.page ?? 1;

    previousPositionRef.current = {
      page,
      readingMode: mode,
    };

    initializedRef.current = true;

    restoreReadingPosition(page, mode);
  }, [lastReadHydrated, getLastRead, restoreReadingPosition]);

  // Automatically save reading position
  useEffect(() => {
    if (!lastReadHydrated) return;
    if (!initializedRef.current) return;
    if (isFlipping) return;

    const previous = previousPositionRef.current;

    if (
      previous?.page === currentPage &&
      previous?.readingMode === readingMode
    ) {
      return;
    }

    previousPositionRef.current = {
      page: currentPage,
      readingMode,
    };

    saveLastRead(currentPage, readingMode);
  }, [currentPage, readingMode, isFlipping, lastReadHydrated, saveLastRead]);

  useEffect(() => {
    if (isFullscreen) return;

    // Defer until the current render is committed.
    const frame = window.requestAnimationFrame(() => {
      exitFocusMode();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isFullscreen, exitFocusMode]);

  // Animated Navigation
  const handleFlip = useCallback(
    (direction: FlipDirection) => {
      if (isFlipLocked()) return;

      const isNext = direction === "next";

      if (isNext && !canGoNext) return;
      if (!isNext && !canGoPrev) return;

      const step = isDouble ? 2 : 1;

      const targetPage = isNext ? currentPage + step : currentPage - step;

      const fromPages = isDouble
        ? [currentPage, currentPage + 1]
        : [currentPage];

      const toPages = isDouble ? [targetPage, targetPage + 1] : [targetPage];

      startFlip(fromPages, toPages, direction, isNext ? nextPage : prevPage);
    },
    [
      currentPage,
      isDouble,
      canGoNext,
      canGoPrev,
      isFlipLocked,
      startFlip,
      nextPage,
      prevPage,
    ],
  );

  const handleNextPage = useCallback(() => {
    handleFlip("next");
  }, [handleFlip]);

  const handlePrevPage = useCallback(() => {
    handleFlip("previous");
  }, [handleFlip]);

  // Direct Navigation
  const handleGoToPage = useCallback(
    (page: number) => {
      if (isFlipLocked()) return;

      goToPage(page);
    },
    [goToPage, isFlipLocked],
  );

  const handleFirstPage = useCallback(() => {
    if (isFlipLocked()) return;

    goToFirstPage();
  }, [goToFirstPage, isFlipLocked]);

  const handleLastPage = useCallback(() => {
    if (isFlipLocked()) return;

    goToLastPage();
  }, [goToLastPage, isFlipLocked]);

  const handleReadingModeChange = useCallback(
    (mode: ReadingMode) => {
      if (isFlipLocked()) return;

      changeReadingMode(mode);
    },
    [changeReadingMode, isFlipLocked],
  );

  // Bookmark Handlers
  const handleToggleBookmark = useCallback(
    (page: number) => {
      if (isFlipLocked()) return;

      toggleBookmark(page);
    },
    [toggleBookmark, isFlipLocked],
  );

  const handleOpenBookmark = useCallback(
    (page: number) => {
      if (isFlipLocked()) return;

      goToPage(page);
      setBookmarkOpen(false);
    },
    [goToPage, isFlipLocked],
  );

  const handleRemoveBookmark = useCallback(
    (page: number) => {
      if (isFlipLocked()) return;

      removeBookmark(page);
    },
    [removeBookmark, isFlipLocked],
  );

  const handleToggleNavigation = useCallback(() => {
    if (isFlipLocked()) return;

    setBookmarkOpen(false);
    toggleNavigation();
  }, [isFlipLocked, toggleNavigation]);

  const handleToggleBookmarkPanel = useCallback(() => {
    closeNavigation();
    setBookmarkOpen((prev) => !prev);
  }, [closeNavigation]);

  const handleSelectNavigationPage = useCallback(
    (page: number) => {
      if (isFlipLocked()) return;

      goToPage(page);
      closeNavigation();
      setBookmarkOpen(false);
    },
    [goToPage, isFlipLocked, closeNavigation],
  );

  const handleToggleFullscreen = useCallback(() => {
    if (isFlipLocked()) return;

    if (isFullscreen) {
      exitFocusMode();
    }

    void toggleFullscreen();
  }, [isFlipLocked, isFullscreen, exitFocusMode, toggleFullscreen]);

  const handleToggleFocusMode = useCallback(() => {
    if (isFlipLocked()) return;

    setBookmarkOpen(false);
    closeNavigation();

    void toggleFocusMode();
  }, [isFlipLocked, closeNavigation, toggleFocusMode]);

  const handleExitFocusMode = useCallback(() => {
    if (isFlipLocked()) return;

    exitFocusMode();
  }, [isFlipLocked, exitFocusMode]);

  const handleExitFullscreen = useCallback(() => {
    if (isFlipLocked()) return;

    exitFocusMode();

    void exitFullscreen();
  }, [isFlipLocked, exitFocusMode, exitFullscreen]);

  // Close bookmark panel using Escape
  useEffect(() => {
    if (!bookmarkOpen && !navigationOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setBookmarkOpen(false);
      closeNavigation();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [bookmarkOpen, navigationOpen, closeNavigation]);

  // Keyboard Navigation
  useKeyboardNavigation({
    onNext: handleNextPage,
    onPrev: handlePrevPage,
    onFirst: handleFirstPage,
    onLast: handleLastPage,
    enabled: !bookmarkOpen && !navigationOpen,
  });

  // Animated Pages
  const displayedPages = flip
    ? isDouble
      ? flip.direction === "next"
        ? [flip.fromPages[0], flip.toPages[1]]
        : [flip.toPages[0], flip.fromPages[1]]
      : flip.toPages
    : visiblePages;

  const pageLabel = isDouble
    ? `${currentPage} – ${currentPage + 1}`
    : `${currentPage}`;

  const nextDisabled = !canGoNext || isFlipping;

  const prevDisabled = !canGoPrev || isFlipping;

  const pageEffects = {
    ornamentEnabled: mushafSettings.ornamentEnabled,

    textureEnabled: mushafSettings.textureEnabled,

    textureIntensity: mushafSettings.textureIntensity,
  };

  return (
    <section
      ref={fullscreenRef}
      aria-label="Pembaca Al-Qur'an"
      data-fullscreen={isFullscreen ? "on" : "off"}
      data-fullscreen-fallback={isFallbackFullscreen ? "on" : "off"}
      data-focus-mode={isFocusMode ? "on" : "off"}
      data-reading-mode={readingMode}
      className="mushaf-reader-root space-y-4"
    >
      <div className="mushaf-theme-root space-y-4" style={themeStyle}>
        {/* Reader Toolbar */}

        {!isFocusMode && (
          <ReaderToolbar
            currentPage={currentPage}
            totalPages={totalPages}
            readingMode={readingMode}
            canGoNext={!nextDisabled}
            canGoPrev={!prevDisabled}
            onGoToPage={handleGoToPage}
            onReadingModeChange={handleReadingModeChange}
            onFirstPage={handleFirstPage}
            onLastPage={handleLastPage}
            onBookmark={handleToggleBookmarkPanel}
            bookmarkCount={bookmarkCount}
            bookmarkOpen={bookmarkOpen}
            onNavigation={handleToggleNavigation}
            navigationOpen={navigationOpen}
            onFullscreen={handleToggleFullscreen}
            isFullscreen={isFullscreen}
            fullscreenDisabled={isFlipping}
            onFocusMode={handleToggleFocusMode}
            isFocusMode={isFocusMode}
            focusModeDisabled={isFlipping}
          />
        )}

        {isFocusMode && (
          <MushafFocusControls
            onExitFocus={handleExitFocusMode}
            onExitFullscreen={handleExitFullscreen}
            disabled={isFlipping}
          />
        )}

        {/* Surah & Juz Navigation */}
        {navigationOpen && !isFocusMode && (
          <MushafNavigation
            activeTab={navigationTab}
            query={navigationQuery}
            surahs={filteredSurahs}
            juzList={filteredJuz}
            currentSurahIds={currentSurahs.map((surah) => surah.id)}
            currentJuzIds={currentJuz.map((juz) => juz.id)}
            onTabChange={changeNavigationTab}
            onQueryChange={setNavigationQuery}
            onSelectPage={handleSelectNavigationPage}
            onClose={closeNavigation}
            disabled={isFlipping}
          />
        )}


        {/* Bookmark Panel */}
        {bookmarkOpen && !isFocusMode && (
          <div
            id="mushaf-bookmark-panel"
            role="region"
            aria-label="Daftar bookmark"
            className="
              relative rounded-xl border
              bg-background p-4 shadow-sm
              animate-in fade-in-0
              slide-in-from-top-2 duration-200
            "
          >
            <button
              type="button"
              onClick={() => setBookmarkOpen(false)}
              aria-label="Tutup bookmark"
              title="Tutup bookmark"
              className="
                absolute right-3 top-3
                rounded-md p-2
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
              "
            >
              <X className="size-4" />
            </button>

            <MushafBookmarkList
              bookmarks={bookmarks}
              onOpen={handleOpenBookmark}
              onRemove={handleRemoveBookmark}
              disabled={isFlipping}
            />
          </div>
        )}

        {/* Mushaf Theme Settings */}
        {!isFocusMode && (
          <div className="flex justify-end">
            <MushafThemeSelector
              settings={mushafSettings}
              onSettingsChange={updateSettings}
              onReset={resetSettings}
            />
          </div>
        )}

        {/* Reading Information */}
        {!isFocusMode && (
          <MushafReadingInfo
            surahs={currentSurahs}
            juzList={currentJuz}
            visiblePages={visiblePages}
          />
        )}

        {/* Mushaf Reading Area */}
        <div
          aria-busy={isFlipping}
          className="mushaf-reading-area rounded-xl border bg-muted/40 p-2 md:p-6"
        >
          <div className="mushaf-reading-layout mx-auto flex max-w-6xl items-center justify-center gap-2 md:gap-4">
            {/* Left Navigation */}
            <PageNavigation
              direction="next"
              onClick={handleNextPage}
              disabled={nextDisabled}
              className="hidden md:inline-flex"
            />

            {/* Mushaf Book */}
            <MushafBook
              showSpine={isDouble}
              spineEnabled={mushafSettings.spineEnabled}
              shadowEnabled={mushafSettings.shadowEnabled}
              className={cn(
                "mushaf-reading-book w-full",
                isDouble ? "max-w-4xl" : "max-w-md",
              )}
              overlay={
                flip ? (
                  <MushafPageFlip
                    fromPages={flip.fromPages}
                    toPages={flip.toPages}
                    direction={flip.direction}
                    readingMode={readingMode}
                    shadowEnabled={mushafSettings.shadowEnabled}
                    {...pageEffects}
                  />
                ) : null
              }
            >
              <div
                dir="rtl"
                className="
                  relative flex w-full
                  min-w-0 overflow-hidden
                "
              >
                {displayedPages.map((page, index) => (
                  <MushafPage
                    key={page}
                    page={page}
                    className={isDouble ? "w-1/2" : "w-full"}
                    priority={index === 0 || isFlipping}
                    bookmarked={isBookmarked(page)}
                    onToggleBookmark={
                      isFlipping || isFocusMode
                        ? undefined
                        : handleToggleBookmark
                    }
                    {...pageEffects}
                  />
                ))}
              </div>
            </MushafBook>

            {/* Right Navigation */}
            <PageNavigation
              direction="prev"
              onClick={handlePrevPage}
              disabled={prevDisabled}
              className="hidden md:inline-flex"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="mt-4 flex items-center justify-between md:hidden">
          <PageNavigation
            direction="next"
            onClick={handleNextPage}
            disabled={nextDisabled}
          />

          <span className="text-sm text-muted-foreground">
            {pageLabel} / {totalPages}
          </span>

          <PageNavigation
            direction="prev"
            onClick={handlePrevPage}
            disabled={prevDisabled}
          />
        </div>
      </div>

      {/* Page Information */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="text-center text-sm text-muted-foreground"
      >
        Halaman {pageLabel} dari {totalPages}
      </div>

      {/* Page Slider */}

      {!isFocusMode && (
        <div
          inert={isFlipping}
          className={cn(
            "transition-opacity",
            isFlipping && "pointer-events-none opacity-60",
          )}
        >
          <PageSlider
            currentPage={currentPage}
            totalPages={totalPages}
            readingMode={readingMode}
            onPageChange={handleGoToPage}
          />
        </div>
      )}

      {/* Keyboard Instructions */}
      <div className="hidden flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground md:flex">
        {!isFocusMode && (
          <p className="hidden text-center text-xs text-muted-foreground md:block">
            Gunakan ← dan → untuk berpindah halaman, Home / End untuk halaman
            awal dan akhir, F untuk fullscreen, serta G untuk mode fokus.
          </p>
        )}
      </div>
    </section>
  );
}

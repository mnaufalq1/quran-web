"use client";

import { useState } from "react";

import { useDoaReaderSettings } from "@/hooks/use-doa-reader-settings";
import { useDoaKeyboardNavigation } from "@/hooks/use-doa-keyboard-navigation";

import type { Doa } from "@/types/doa";

export function useDoaReader(items: Doa[]) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const { settings, updateSettings, resetSettings } = useDoaReaderSettings();

  const totalItems = items.length;

  const currentItem = items[currentIndex];

  const canGoNext = currentIndex < totalItems - 1;

  const canGoPrev = currentIndex > 0;

  const progress = totalItems > 0 ? ((currentIndex + 1) / totalItems) * 100 : 0;

  function goNext() {
    if (canGoNext) {
      goTo(currentIndex + 1);
    }
  }

  function goPrev() {
    if (canGoPrev) {
      goTo(currentIndex - 1);
    }
  }

  useDoaKeyboardNavigation({
    enabled: totalItems > 1,

    canGoNext,
    canGoPrev,

    onNext: goNext,
    onPrev: goPrev,

    onFirst: () => goTo(0),
    onLast: () => goTo(totalItems - 1),
  });

  function goTo(index: number) {
    if (!Number.isInteger(index) || index < 0 || index >= totalItems) {
      return;
    }

    setCurrentIndex(index);
  }

  return {
    currentIndex,
    currentItem,
    totalItems,
    progress,

    canGoNext,
    canGoPrev,

    settings,

    goNext,
    goPrev,
    goTo,

    updateSettings,
    resetSettings,
  };
}

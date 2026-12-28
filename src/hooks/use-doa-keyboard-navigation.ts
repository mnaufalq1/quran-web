"use client";

import { useEffect } from "react";

interface DoaKeyboardNavigationOptions {
  enabled?: boolean;

  canGoNext: boolean;
  canGoPrev: boolean;

  onNext: () => void;
  onPrev: () => void;
  onFirst: () => void;
  onLast: () => void;
}

export function useDoaKeyboardNavigation({
  enabled = true,

  canGoNext,
  canGoPrev,

  onNext,
  onPrev,
  onFirst,
  onLast,
}: DoaKeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      const target = event.target;

      // Jangan mengganggu input dan pengaturan reader.
      if (
        target instanceof Element &&
        target.closest(
          [
            "input",
            "textarea",
            "select",
            "button",
            "[contenteditable]:not([contenteditable='false'])",
            "[role='slider']",
            "[role='combobox']",
            "[role='listbox']",
            "[role='dialog']",
            "[role='menu']",
            "[role='switch']",
          ].join(",")
        )
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
          event.preventDefault();

          if (canGoNext) {
            onNext();
          }
          break;

        case "ArrowLeft":
          event.preventDefault();

          if (canGoPrev) {
            onPrev();
          }
          break;

        case "Home":
          event.preventDefault();
          onFirst();
          break;

        case "End":
          event.preventDefault();
          onLast();
          break;
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    enabled,
    canGoNext,
    canGoPrev,
    onNext,
    onPrev,
    onFirst,
    onLast,
  ]);
}
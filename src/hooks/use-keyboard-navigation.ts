
"use client";

import { useEffect } from "react";

interface UseKeyboardNavigationProps {
  onNext: () => void;
  onPrev: () => void;
  onFirst?: () => void;
  onLast?: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  onNext,
  onPrev,
  onFirst,
  onLast,
  enabled = true,
}: UseKeyboardNavigationProps) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Abaikan shortcut browser dan input IME
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey ||
        event.isComposing
      ) {
        return;
      }

      // Jangan mengganggu pengguna saat mengetik
      const target = event.target;

      if (target instanceof HTMLElement) {
        if (
          target.isContentEditable ||
          target.closest(
            "input, textarea, select, [role='textbox'], [role='slider'], [role='combobox'], [role='menu'], [role='listbox'], [role='dialog'], [role='alertdialog']"
          )
        ) {
          return;
        }
      }

      // Jangan berpindah halaman saat tombol ditahan
      if (event.repeat) return;

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          onNext();
          break;

        case "ArrowRight":
          event.preventDefault();
          onPrev();
          break;

        case "Home":
          if (onFirst) {
            event.preventDefault();
            onFirst();
          }
          break;

        case "End":
          if (onLast) {
            event.preventDefault();
            onLast();
          }
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onNext, onPrev, onFirst, onLast, enabled]);
}

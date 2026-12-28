
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

interface UseMushafFocusOptions {
  enabled?: boolean;
  isFullscreen: boolean;
  enterFullscreen: () => Promise<void>;
}

export function useMushafFocus({
  enabled = true,
  isFullscreen,
  enterFullscreen,
}: UseMushafFocusOptions) {
  const [focusRequested, setFocusRequested] =
    useState(false);

  const isFocusMode =
    focusRequested && isFullscreen;

  // Enter focus mode
  const enterFocusMode = useCallback(async () => {
    if (!enabled) return;

    setFocusRequested(true);

    if (!isFullscreen) {
      await enterFullscreen();
    }
  }, [
    enabled,
    isFullscreen,
    enterFullscreen,
  ]);

  // Exit focus mode
  const exitFocusMode = useCallback(() => {
    setFocusRequested(false);
  }, []);

  // Toggle focus mode
  const toggleFocusMode = useCallback(async () => {
    if (isFocusMode) {
      exitFocusMode();
    } else {
      await enterFocusMode();
    }
  }, [
    isFocusMode,
    enterFocusMode,
    exitFocusMode,
  ]);

  // Reset focus when native fullscreen exits
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setFocusRequested(false);
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange,
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange,
      );
    };
  }, []);

  // Keyboard shortcut
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.repeat || event.isComposing) return;

      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      const target = event.target;

      if (target instanceof HTMLElement) {
        if (
          target.isContentEditable ||
          target.closest(
            [
              "input",
              "textarea",
              "select",
              "[contenteditable]",
              "[role='textbox']",
              "[role='slider']",
              "[role='combobox']",
              "[role='dialog']",
              "[role='menu']",
              "[role='listbox']",
            ].join(","),
          )
        ) {
          return;
        }
      }

      if (event.key.toLowerCase() === "g") {
        event.preventDefault();

        void toggleFocusMode();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    enabled,
    toggleFocusMode,
  ]);

  return {
    isFocusMode,
    enterFocusMode,
    exitFocusMode,
    toggleFocusMode,
  };
}

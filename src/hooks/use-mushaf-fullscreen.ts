
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface UseMushafFullscreenOptions {
  enabled?: boolean;
}

export function useMushafFullscreen({
  enabled = true,
}: UseMushafFullscreenOptions = {}) {
  const fullscreenRef = useRef<HTMLElement>(null);

  const [isNativeFullscreen, setIsNativeFullscreen] =
    useState(false);

  const [isFallbackFullscreen, setIsFallbackFullscreen] =
    useState(false);

  const pendingRef = useRef(false);

  const isFullscreen =
    isNativeFullscreen || isFallbackFullscreen;

  // Enter fullscreen
  const enterFullscreen = useCallback(async () => {
    const element = fullscreenRef.current;

    if (!element || pendingRef.current) return;

    if (document.fullscreenElement === element) return;

    pendingRef.current = true;

    try {
      if (
        document.fullscreenEnabled &&
        typeof element.requestFullscreen === "function"
      ) {
        await element.requestFullscreen();

        setIsNativeFullscreen(
          document.fullscreenElement === element,
        );

        setIsFallbackFullscreen(false);
      } else {
        setIsFallbackFullscreen(true);
      }
    } catch {
      // Fallback when native fullscreen is unavailable
      setIsFallbackFullscreen(true);
    } finally {
      pendingRef.current = false;
    }
  }, []);

  // Exit fullscreen
  const exitFullscreen = useCallback(async () => {
    if (pendingRef.current) return;

    pendingRef.current = true;

    try {
      if (
        document.fullscreenElement ===
        fullscreenRef.current
      ) {
        await document.exitFullscreen();
      }

      setIsFallbackFullscreen(false);
    } catch (error) {
      console.warn(
        "Unable to exit fullscreen:",
        error,
      );
    } finally {
      pendingRef.current = false;
    }
  }, []);

  // Toggle fullscreen
  const toggleFullscreen = useCallback(async () => {
    if (isFullscreen) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  }, [
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
  ]);

  // Synchronize native fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      const active =
        document.fullscreenElement ===
        fullscreenRef.current;

      setIsNativeFullscreen(active);

      if (active) {
        setIsFallbackFullscreen(false);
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

  // Lock background scrolling in fallback mode
  useEffect(() => {
    if (!isFallbackFullscreen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isFallbackFullscreen]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.repeat || event.isComposing) return;

      // Escape for CSS fallback
      if (
        event.key === "Escape" &&
        isFallbackFullscreen
      ) {
        event.preventDefault();
        void exitFullscreen();
        return;
      }

      if (!enabled) return;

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
              "[contenteditable='true']",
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

      if (event.key.toLowerCase() === "f") {
        event.preventDefault();

        void toggleFullscreen();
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
    isFallbackFullscreen,
    exitFullscreen,
    toggleFullscreen,
  ]);

  return {
    fullscreenRef,
    isFullscreen,
    isNativeFullscreen,
    isFallbackFullscreen,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };
}

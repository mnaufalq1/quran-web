
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export const PAGE_FLIP_DURATION = 650;

export type FlipDirection = "next" | "previous";

export interface PageFlipState {
  fromPages: number[];
  toPages: number[];
  direction: FlipDirection;
}

export function usePageFlip(enabled = true) {
  const [flip, setFlip] =
    useState<PageFlipState | null>(null);

  const timerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  const flippingRef = useRef(false);

  const startFlip = useCallback(
    (
      fromPages: number[],
      toPages: number[],
      direction: FlipDirection,
      onComplete: () => void,
    ) => {
      if (flippingRef.current) return;

      if (
        fromPages.length === toPages.length &&
        fromPages.every(
          (page, index) => page === toPages[index],
        )
      ) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!enabled || reducedMotion) {
        onComplete();
        return;
      }

      flippingRef.current = true;

      setFlip({
        fromPages: [...fromPages],
        toPages: [...toPages],
        direction,
      });

      timerRef.current = setTimeout(() => {
        onComplete();

        setFlip(null);

        flippingRef.current = false;
        timerRef.current = null;
      }, PAGE_FLIP_DURATION);
    },
    [enabled],
  );

  // Check navigation lock
  const isFlipLocked = useCallback(() => {
    return flippingRef.current;
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      flippingRef.current = false;
    };
  }, []);

  return {
    flip,
    startFlip,
    isFlipLocked,
    isFlipping: flip !== null,
  };
}


import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { MushafPage } from "./mushaf-page";

import {
  PAGE_FLIP_DURATION,
  type FlipDirection,
} from "@/hooks/use-page-flip";

import type { ReadingMode } from "@/hooks/use-mushaf-reader";

interface MushafPageFlipProps {
  fromPages: number[];
  toPages: number[];
  direction: FlipDirection;
  readingMode: ReadingMode;
  ornamentEnabled?: boolean;
  textureEnabled?: boolean;
  textureIntensity?: number;
  shadowEnabled?: boolean;
}

export function MushafPageFlip({
  fromPages,
  toPages,
  direction,
  readingMode,
  ornamentEnabled = true,
  textureEnabled = true,
  textureIntensity = 12,
  shadowEnabled = true,
}: MushafPageFlipProps) {
  const isDouble = readingMode === "double";
  const isNext = direction === "next";

  const frontPage = isDouble
    ? isNext
      ? fromPages[1]
      : fromPages[0]
    : fromPages[0];

  const backPage = isDouble
    ? isNext
      ? toPages[0]
      : toPages[1]
    : toPages[0];

  if (
    frontPage === undefined ||
    backPage === undefined
  ) {
    return null;
  }

  const pageProps = {
    ornamentEnabled,
    textureEnabled,
    textureIntensity,
    priority: true,
  };

  return (
    <div
      aria-hidden="true"
      data-shadow={shadowEnabled ? "on" : "off"}
      className="mushaf-flip-container"
      style={
        {
          "--mushaf-flip-duration":
            `${PAGE_FLIP_DURATION}ms`,
        } as CSSProperties
      }
    >
      <div
        className={cn(
          "mushaf-flip-sheet",
          isDouble
            ? "mushaf-flip-sheet--double"
            : "mushaf-flip-sheet--single",
          isNext
            ? "mushaf-flip-sheet--next"
            : "mushaf-flip-sheet--previous",
        )}
      >
        {/* Front Side */}
        <div className="mushaf-flip-face mushaf-flip-face--front">
          <MushafPage
            page={frontPage}
            className="h-full w-full"
            {...pageProps}
          />
        </div>

        {/* Back Side - Double Page Only */}
        {isDouble && (
          <div className="mushaf-flip-face mushaf-flip-face--back">
            <MushafPage
              page={backPage}
              className="h-full w-full"
              {...pageProps}
            />
          </div>
        )}
      </div>
    </div>
  );
}


import Image from "next/image";

import { cn } from "@/lib/utils";
import { getMushafPage, toArabicNumber } from "@/lib/mushaf";

import { MushafFrame } from "./mushaf-frame";
import { MushafOpeningFrame } from "./mushaf-opening-frame";
import { MushafPaperTexture } from "./mushaf-paper-texture";
import { MushafBookmarkButton } from "./mushaf-bookmark-button";

interface MushafPageProps {
  page: number;
  className?: string;
  priority?: boolean;

  ornamentEnabled?: boolean;
  textureEnabled?: boolean;
  textureIntensity?: number;

  // Bookmark
  bookmarked?: boolean;
  bookmarkDisabled?: boolean;
  onToggleBookmark?: (page: number) => void;
}

export function MushafPage({
  page,
  className,
  priority = false,

  ornamentEnabled = true,
  textureEnabled = true,
  textureIntensity = 12,

  bookmarked = false,
  bookmarkDisabled = false,
  onToggleBookmark,
}: MushafPageProps) {
  const isOpeningPage = page === 1 || page === 2;

  const PageFrame = isOpeningPage
    ? MushafOpeningFrame
    : MushafFrame;

  return (
    <div
      className={cn(
        "relative flex w-full flex-col overflow-hidden",
        "bg-[var(--mushaf-paper)]",
        className,
      )}
    >
      {/* Mushaf Frame */}
      <PageFrame ornamentEnabled={ornamentEnabled}>
        <div className="relative isolate aspect-[3/4] w-full">
          <Image
            src={getMushafPage(page)}
            alt={`Al-Qur'an halaman ${toArabicNumber(page)}`}
            fill
            priority={priority}
            sizes="(max-width: 767px) 100vw, 50vw"
            className="select-none object-contain"
            draggable={false}
          />

          {/* Paper Texture */}
          <MushafPaperTexture
            enabled={textureEnabled}
            intensity={textureIntensity}
          />
        </div>
      </PageFrame>

      {/* Page Footer */}
      <div className="relative flex items-center justify-center gap-2 py-3">
        {/* Arabic Page Number */}
        <span className="h-px w-5 bg-[var(--mushaf-gold)]" />

        <span
          lang="ar"
          dir="rtl"
          className="text-sm font-medium text-[var(--mushaf-border)]"
        >
          {toArabicNumber(page)}
        </span>

        <span className="h-px w-5 bg-[var(--mushaf-gold)]" />

        {/* Bookmark Button */}
        {onToggleBookmark && (
          <MushafBookmarkButton
            page={page}
            bookmarked={bookmarked}
            disabled={bookmarkDisabled}
            onToggle={onToggleBookmark}
            className="
              absolute right-2 top-1/2
              -translate-y-1/2
            "
          />
        )}
      </div>
    </div>
  );
}

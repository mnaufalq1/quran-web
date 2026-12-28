
import { BookOpen, Layers } from "lucide-react";

import type { Surah } from "@/data/surahs";
import type { Juz } from "@/data/juz";

interface MushafReadingInfoProps {
  surahs: Surah[];
  juzList: Juz[];
  visiblePages: number[];
}

export function MushafReadingInfo({
  surahs,
  juzList,
  visiblePages,
}: MushafReadingInfoProps) {
  const surahLabel =
    surahs.map((surah) => surah.name).join(" · ");

  const juzLabel =
    juzList.map((juz) => juz.name).join(" · ");

  const pageLabel = visiblePages.join(" – ");

  return (
    <div
      className="
        flex flex-wrap items-center
        justify-between gap-3
        rounded-lg border bg-background
        px-4 py-3
      "
    >
      {/* Surah Information */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <BookOpen className="size-4 shrink-0 text-primary" />

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            Surah terkait halaman
          </p>

          <p className="text-sm font-medium">
            {surahLabel || "-"}
          </p>
        </div>
      </div>

      {/* Juz Information */}
      <div className="flex items-center gap-2">
        <Layers className="size-4 text-primary" />

        <div>
          <p className="text-xs text-muted-foreground">
            Juz
          </p>

          <p className="text-sm font-medium">
            {juzLabel || "-"}
          </p>
        </div>
      </div>

      {/* Page Information */}
      <div>
        <p className="text-xs text-muted-foreground">
          Halaman
        </p>

        <p className="text-sm font-medium">
          {pageLabel}
        </p>
      </div>
    </div>
  );
}

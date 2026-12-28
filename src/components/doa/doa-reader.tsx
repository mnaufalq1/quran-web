"use client";

import { BookOpen } from "lucide-react";

import { Progress } from "@/components/ui/progress";

import { useDoaReader } from "@/hooks/use-doa-reader";

import { DoaReaderToolbar } from "./doa-reader-toolbar";
import { DoaReadingCard } from "./doa-reading-card";
import { DoaReaderNavigation } from "./doa-reader-navigation";
import {
  useDoaKeyboardNavigation,
} from "@/hooks/use-doa-keyboard-navigation";

import type { Doa } from "@/types/doa";

interface DoaReaderProps {
  title: string;
  items: Doa[];
  backHref: "/dzikir" | "/doa";
}

export function DoaReader({
  title,
  items,
  backHref,
}: DoaReaderProps) {
  const reader = useDoaReader(items);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">

      <DoaReaderToolbar
        title={title}
        backHref={backHref}
        settings={reader.settings}
        onSettingsChange={reader.updateSettings}
        onResetSettings={reader.resetSettings}
      />

      {!reader.currentItem ? (
        <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center">
          <BookOpen className="size-10 text-muted-foreground" />

          <h2 className="font-semibold">
            Bacaan belum tersedia
          </h2>

          <p className="text-sm text-muted-foreground">
            Tidak ada bacaan dalam kategori ini.
          </p>
        </div>
      ) : (
        <>
          {/* Reading Position */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Posisi bacaan {reader.currentIndex + 1} dari{" "}
                {reader.totalItems}
              </span>

              <span className="font-medium">
                {Math.round(reader.progress)}%
              </span>
            </div>

            <Progress value={reader.progress} />
          </div>

          {/* Reading Card */}
          <DoaReadingCard
            doa={reader.currentItem}
            index={reader.currentIndex}
            settings={reader.settings}
          />

          {/* Reader Navigation */}
          <DoaReaderNavigation
            currentIndex={reader.currentIndex}
            totalItems={reader.totalItems}
            canGoNext={reader.canGoNext}
            canGoPrev={reader.canGoPrev}
            onNext={reader.goNext}
            onPrev={reader.goPrev}
            onGoTo={reader.goTo}
          />
        </>
      )}
    </div>
  );
}
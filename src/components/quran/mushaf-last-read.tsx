
"use client";

import {
  BookOpen,
  History,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { TOTAL_QURAN_PAGES } from "@/lib/constants";

import type {
  MushafLastRead as LastReadData,
} from "@/lib/mushaf-last-read";

interface MushafLastReadProps {
  lastRead: LastReadData | null;
  onContinue: (data: LastReadData) => void;
  onClear: () => void;
  disabled?: boolean;
}

export function MushafLastRead({
  lastRead,
  onContinue,
  onClear,
  disabled = false,
}: MushafLastReadProps) {
  if (!lastRead) {
    return (
      <div className="rounded-xl border bg-background p-4">
        <div className="flex items-center gap-3">
          <History className="size-5 text-muted-foreground" />

          <div>
            <p className="text-sm font-medium">
              Belum ada riwayat membaca
            </p>

            <p className="text-xs text-muted-foreground">
              Posisi membaca akan tersimpan otomatis.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isDouble =
    lastRead.readingMode === "double";

  const pageLabel = isDouble
    ? `${lastRead.page} – ${lastRead.page + 1}`
    : String(lastRead.page);

  const progress =
    (lastRead.page / TOTAL_QURAN_PAGES) * 100;

  const formattedDate =
    new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(lastRead.updatedAt));

  return (
    <div className="space-y-4 rounded-xl border bg-background p-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <History className="size-4 text-muted-foreground" />

          <h3 className="text-sm font-semibold">
            Terakhir Dibaca
          </h3>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={onClear}
          aria-label="Hapus riwayat membaca"
          title="Hapus riwayat membaca"
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>

      {/* Reading Information */}
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <BookOpen className="size-6" />
        </div>

        <div className="min-w-0">
          <p className="font-semibold">
            Halaman {pageLabel}
          </p>

          <p className="text-xs text-muted-foreground">
            Mode {isDouble ? "2" : "1"} halaman
          </p>

          <p className="text-xs text-muted-foreground">
            {formattedDate}
          </p>
        </div>
      </div>

      {/* Reading Position */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Posisi dalam mushaf</span>

          <span>
            {lastRead.page} / {TOTAL_QURAN_PAGES}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Posisi dalam mushaf"
          aria-valuemin={0}
          aria-valuemax={TOTAL_QURAN_PAGES}
          aria-valuenow={lastRead.page}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      {/* Continue Reading */}
      <Button
        type="button"
        disabled={disabled}
        onClick={() => onContinue(lastRead)}
        className="w-full"
      >
        <BookOpen className="size-4" />
        Lanjutkan membaca
      </Button>
    </div>
  );
}

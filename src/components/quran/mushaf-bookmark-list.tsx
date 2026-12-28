
"use client";

import {
  Bookmark,
  BookOpen,
  Trash2,
} from "lucide-react";

import type {
  MushafBookmark,
} from "@/lib/mushaf-bookmarks";

interface MushafBookmarkListProps {
  bookmarks: MushafBookmark[];
  onOpen: (page: number) => void;
  onRemove: (page: number) => void;
  disabled?: boolean;
}

export function MushafBookmarkList({
  bookmarks,
  onOpen,
  onRemove,
  disabled = false,
}: MushafBookmarkListProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">
          Bookmark Saya
        </h3>

        <p className="text-xs text-muted-foreground">
          {bookmarks.length} halaman tersimpan
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <Bookmark
            size={32}
            strokeWidth={1.3}
            className="text-muted-foreground"
          />

          <div>
            <p className="text-sm font-medium">
              Belum ada bookmark
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Simpan halaman untuk membacanya kembali.
            </p>
          </div>
        </div>
      ) : (
        <div className="max-h-80 space-y-2 overflow-y-auto">
          {bookmarks.map((bookmark) => (
            <div
              key={bookmark.id}
              className="flex items-center gap-3 rounded-lg border p-3"
            >
              <Bookmark
                size={18}
                className="shrink-0 text-[var(--mushaf-gold)]"
                fill="currentColor"
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">
                  Halaman {bookmark.page}
                </p>

                <p className="text-xs text-muted-foreground">
                  {new Intl.DateTimeFormat("id-ID", {
                    dateStyle: "medium",
                  }).format(
                    new Date(bookmark.createdAt),
                  )}
                </p>
              </div>

              <button
                type="button"
                disabled={disabled}
                onClick={() => onOpen(bookmark.page)}
                aria-label={`Buka halaman ${bookmark.page}`}
                title="Buka halaman"
                className="rounded-md p-2 hover:bg-muted disabled:opacity-50"
              >
                <BookOpen size={16} />
              </button>

              <button
                type="button"
                disabled={disabled}
                onClick={() => onRemove(bookmark.page)}
                aria-label={`Hapus bookmark halaman ${bookmark.page}`}
                title="Hapus bookmark"
                className="rounded-md p-2 text-destructive hover:bg-destructive/10 disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { Bookmark, BookOpen, ExternalLink, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useMushafBookmarks } from "@/hooks/use-mushaf-bookmarks";

function formatBookmarkDate(isoDate: string) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function BookmarkView() {
  const { bookmarks, bookmarkCount, removeBookmark, clearBookmarks } =
    useMushafBookmarks();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Bookmark</h1>
          <p className="text-sm text-muted-foreground">
            {bookmarkCount > 0
              ? `${bookmarkCount} halaman Al-Qur'an tersimpan.`
              : "Daftar halaman Al-Qur'an yang Anda tandai."}
          </p>
        </div>

        {bookmarkCount > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearBookmarks}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Hapus Semua
          </Button>
        )}
      </div>

      {bookmarkCount === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Bookmark className="mb-3 h-10 w-10 text-muted-foreground/60" />
            <p className="text-base font-medium">Belum ada bookmark</p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Tandai halaman saat membaca Al-Qur&apos;an agar mudah ditemukan
              kembali di sini.
            </p>
            <Button className="mt-5" asChild>
              <Link href="/quran">
                <BookOpen className="mr-2 h-4 w-4" />
                Baca Al-Qur&apos;an
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {bookmarks.map((bookmark) => (
            <Card key={bookmark.id}>
              <CardHeader className="flex flex-row items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--quran-primary)]/10 text-[var(--quran-primary)]">
                    <Bookmark className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      Halaman {bookmark.page}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Disimpan pada {formatBookmarkDate(bookmark.createdAt)}
                    </CardDescription>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={`/quran?page=${bookmark.page}`}>
                      <ExternalLink className="mr-1.5 h-4 w-4" />
                      Buka
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Hapus bookmark halaman ${bookmark.page}`}
                    onClick={() => removeBookmark(bookmark.page)}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


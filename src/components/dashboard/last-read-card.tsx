"use client";

import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";

import { useMushafLastRead } from "@/hooks/use-mushaf-last-read";
import { TOTAL_QURAN_PAGES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function formatUpdatedAt(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function DashboardLastReadCard() {
  const { lastRead, hydrated } = useMushafLastRead();

  const currentPage = lastRead?.page ?? 0;
  const progressPercent = Math.min(
    100,
    Math.round((currentPage / TOTAL_QURAN_PAGES) * 100)
  );

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <BookOpen className="h-5 w-5 text-primary" />
          Terakhir Baca Al-Qur&apos;an
        </CardTitle>
        <CardDescription>
          Progress khatam dan halaman terakhir yang Anda baca
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {!hydrated ? (
          <div className="space-y-3">
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded" />
          </div>
        ) : lastRead ? (
          <>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 px-4 py-3">
              <div>
                <p className="text-xs text-muted-foreground">Halaman Terakhir</p>
                <p className="text-xl font-bold">
                  Halaman {lastRead.page}
                </p>
                <p className="text-xs text-muted-foreground">
                  Mode{" "}
                  {lastRead.readingMode === "double"
                    ? "2 Halaman"
                    : "1 Halaman"}{" "}
                  • {formatUpdatedAt(lastRead.updatedAt)}
                </p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-primary">
                  {progressPercent}%
                </span>
                <p className="text-xs text-muted-foreground">Khatam</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress Mushaf</span>
                <span>
                  {currentPage} / {TOTAL_QURAN_PAGES} halaman
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-dashed p-4 text-center">
            <p className="text-sm font-medium">Belum ada riwayat baca</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Mulai membaca Al-Qur&apos;an untuk melacak halaman terakhir dan
              progress khatam Anda.
            </p>
          </div>
        )}

        <div className="pt-1">
          <Button className="w-full" size="sm" asChild>
            <Link href="/quran">
              {lastRead ? "Lanjut Baca Al-Qur'an" : "Mulai Baca Al-Qur'an"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

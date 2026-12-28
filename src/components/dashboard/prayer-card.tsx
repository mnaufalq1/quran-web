"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, MapPin, RefreshCw, ArrowRight } from "lucide-react";

import { usePrayerTimes } from "@/hooks/use-prayer-times";
import type { PrayerTimings } from "@/lib/prayer-times";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const PRAYER_ITEMS: { key: keyof PrayerTimings; label: string }[] = [
  { key: "Fajr", label: "Subuh" },
  { key: "Dhuhr", label: "Dzuhur" },
  { key: "Asr", label: "Ashar" },
  { key: "Maghrib", label: "Maghrib" },
  { key: "Isha", label: "Isya" },
];

function formatCountdown(diffSeconds: number): string {
  const hours = Math.floor(diffSeconds / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getNextPrayer(timings: PrayerTimings | null, now: Date) {
  if (!timings) return null;

  const currentSeconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  for (const item of PRAYER_ITEMS) {
    const timeStr = timings[item.key]?.split(" ")[0];
    if (!timeStr) continue;

    const [h, m] = timeStr.split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) continue;

    const targetSeconds = h * 3600 + m * 60;
    if (targetSeconds > currentSeconds) {
      return {
        key: item.key,
        label: item.label,
        time: timeStr,
        countdown: formatCountdown(targetSeconds - currentSeconds),
      };
    }
  }

  const fajrStr = timings.Fajr?.split(" ")[0];
  if (fajrStr) {
    const [h, m] = fajrStr.split(":").map(Number);
    const targetSeconds = h * 3600 + m * 60;
    const remaining = 24 * 3600 - currentSeconds + targetSeconds;
    return {
      key: "Fajr" as keyof PrayerTimings,
      label: "Subuh",
      time: fajrStr,
      countdown: formatCountdown(remaining),
    };
  }

  return null;
}

export function DashboardPrayerCard() {
  const { timings, hijriDate, loading, error, refresh } = usePrayerTimes();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const initTimer = setTimeout(() => setNow(new Date()), 0);
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, []);

  const nextPrayer = now ? getNextPrayer(timings, now) : null;

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5 text-primary" />
              Jadwal Adzan Hari Ini
            </CardTitle>
            <CardDescription className="mt-1 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span>Yogyakarta</span>
              {hijriDate && (
                <>
                  <span>•</span>
                  <span>
                    {hijriDate.day} {hijriDate.month.en} {hijriDate.year} H
                  </span>
                </>
              )}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => void refresh()}
            aria-label="Muat ulang jadwal sholat"
            disabled={loading}
          >
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading ? (
          <div className="space-y-2.5">
            <Skeleton className="h-14 w-full rounded-lg" />
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            <p>{error}</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => void refresh()}
            >
              Coba Lagi
            </Button>
          </div>
        ) : (
          <>
            {nextPrayer && (
              <div className="flex items-center justify-between rounded-lg border bg-primary/5 px-4 py-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Sholat Berikutnya
                  </p>
                  <p className="text-base font-semibold">
                    {nextPrayer.label}{" "}
                    <span className="text-sm font-normal text-muted-foreground">
                      ({nextPrayer.time})
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Menuju adzan</p>
                  <p className="font-mono text-lg font-bold text-primary">
                    {nextPrayer.countdown}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-5 gap-2">
              {PRAYER_ITEMS.map((item) => {
                const time = timings?.[item.key]?.split(" ")[0] ?? "--:--";
                const isNext = nextPrayer?.key === item.key;

                return (
                  <div
                    key={item.key}
                    className={cn(
                      "flex flex-col items-center justify-center rounded-lg border p-2 text-center transition-colors",
                      isNext
                        ? "border-primary bg-primary/10 text-primary"
                        : "bg-card"
                    )}
                  >
                    <span className="text-xs text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="mt-0.5 font-mono text-sm font-semibold">
                      {time}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div className="pt-1">
          <Button variant="outline" size="sm" className="w-full" asChild>
            <Link href="/jadwal-sholat">
              Lihat Jadwal Lengkap
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


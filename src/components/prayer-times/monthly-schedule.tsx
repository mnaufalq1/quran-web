"use client";

import { useEffect, useState } from "react";
import { CalendarDays, AlertCircle } from "lucide-react";
import {
  getMonthlyPrayerTimings,
  type CalendarType,
  type MonthlyPrayerDay,
  type PrayerLocation,
} from "@/lib/prayer-times";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

const GREGORIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const HIJRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabiul Awal",
  "Rabiul Akhir",
  "Jumadil Awal",
  "Jumadil Akhir",
  "Rajab",
  "Syaban",
  "Ramadhan",
  "Syawal",
  "Dzulqadah",
  "Dzulhijjah",
];

function cleanTime(timeStr: string): string {
  return timeStr.split(" ")[0];
}

interface MonthlyScheduleProps {
  location: PrayerLocation;
  locationLabel: string;
}

export function MonthlySchedule({
  location,
  locationLabel,
}: MonthlyScheduleProps) {
  const [calendarType, setCalendarType] = useState<CalendarType>("gregorian");
  const [year, setYear] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [todayStr, setTodayStr] = useState<string>("");
  const [days, setDays] = useState<MonthlyPrayerDay[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const yyyy = now.getFullYear();
      setTodayStr(`${dd}-${mm}-${yyyy}`);
      setYear(yyyy);
      setMonth(now.getMonth() + 1);
    });
  }, []);

  const handleCalendarTypeChange = (type: CalendarType) => {
    setCalendarType(type);
    if (type === "hijri") {
      // Approximate current Hijri year/month or default to 1448 / 1 if not yet known
      if (days.length > 0) {
        const sample = days.find((d) => d.date.gregorian.date === todayStr) ?? days[0];
        setYear(Number(sample.date.hijri.year));
        setMonth(sample.date.hijri.month.number);
      } else {
        setYear(1448);
        setMonth(1);
      }
    } else {
      const now = new Date();
      setYear(now.getFullYear());
      setMonth(now.getMonth() + 1);
    }
  };

  useEffect(() => {
    if (year === null || month === null) return;
    let active = true;

    const loadMonthly = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getMonthlyPrayerTimings(
          { latitude: location.latitude, longitude: location.longitude },
          { calendarType, year, month }
        );
        if (active) {
          setDays(res.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil jadwal sholat bulanan."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadMonthly();
    return () => {
      active = false;
    };
  }, [location.latitude, location.longitude, calendarType, year, month]);

  const monthOptions =
    calendarType === "hijri" ? HIJRI_MONTHS : GREGORIAN_MONTHS;

  const yearOptions =
    year !== null
      ? [year - 1, year, year + 1]
      : [];

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarDays className="h-5 w-5 text-primary" />
              Jadwal Sholat Bulanan
            </CardTitle>
            <CardDescription>
              Jadwal adzan sebulan penuh untuk {locationLabel}
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md border p-0.5">
              <Button
                variant={calendarType === "gregorian" ? "default" : "ghost"}
                size="sm"
                onClick={() => handleCalendarTypeChange("gregorian")}
                type="button"
                className="h-7 px-3 text-xs"
              >
                Masehi
              </Button>
              <Button
                variant={calendarType === "hijri" ? "default" : "ghost"}
                size="sm"
                onClick={() => handleCalendarTypeChange("hijri")}
                type="button"
                className="h-7 px-3 text-xs"
              >
                Hijriah
              </Button>
            </div>

            {month !== null && (
              <Select
                value={String(month)}
                onValueChange={(val) => setMonth(Number(val))}
              >
                <SelectTrigger className="h-8 w-[140px] text-xs">
                  <SelectValue placeholder="Bulan" />
                </SelectTrigger>
                <SelectContent>
                  {monthOptions.map((name, idx) => (
                    <SelectItem key={name} value={String(idx + 1)}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {year !== null && (
              <Select
                value={String(year)}
                onValueChange={(val) => setYear(Number(val))}
              >
                <SelectTrigger className="h-8 w-[90px] text-xs">
                  <SelectValue placeholder="Tahun" />
                </SelectTrigger>
                <SelectContent>
                  {yearOptions.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-full" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <p className="text-sm text-muted-foreground">{error}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b text-xs text-muted-foreground">
                  <th className="py-2 pr-3 font-medium">Tanggal</th>
                  <th className="px-2 py-2 font-medium">Subuh</th>
                  <th className="px-2 py-2 font-medium">Terbit</th>
                  <th className="px-2 py-2 font-medium">Dzuhur</th>
                  <th className="px-2 py-2 font-medium">Ashar</th>
                  <th className="px-2 py-2 font-medium">Maghrib</th>
                  <th className="pl-2 py-2 font-medium">Isya</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {days.map((day) => {
                  const isToday = day.date.gregorian.date === todayStr;
                  return (
                    <tr
                      key={day.date.gregorian.date}
                      className={
                        isToday
                          ? "bg-primary/10 font-medium text-primary"
                          : "hover:bg-muted/40"
                      }
                    >
                      <td className="py-2.5 pr-3 whitespace-nowrap">
                        <div className="font-medium">
                          {calendarType === "hijri"
                            ? `${day.date.hijri.day} ${day.date.hijri.month.en} ${day.date.hijri.year}`
                            : `${day.date.gregorian.day} ${day.date.gregorian.month.en} ${day.date.gregorian.year}`}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {calendarType === "hijri"
                            ? day.date.readable
                            : `${day.date.hijri.day} ${day.date.hijri.month.en} ${day.date.hijri.year} H`}
                        </div>
                      </td>
                      <td className="px-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Fajr)}
                      </td>
                      <td className="px-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Sunrise)}
                      </td>
                      <td className="px-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Dhuhr)}
                      </td>
                      <td className="px-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Asr)}
                      </td>
                      <td className="px-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Maghrib)}
                      </td>
                      <td className="pl-2 py-2.5 font-mono text-xs sm:text-sm">
                        {cleanTime(day.timings.Isha)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


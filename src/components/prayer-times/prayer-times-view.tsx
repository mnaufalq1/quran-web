"use client";

import { useEffect, useState } from "react";
import {
  Clock,
  Compass,
  MapPin,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  AlertCircle,
  Bell,
  BellOff,
} from "lucide-react";
import { usePrayerTimes } from "@/hooks/use-prayer-times";
import { usePrayerNotifications } from "@/hooks/use-prayer-notifications";
import { MonthlySchedule } from "@/components/prayer-times/monthly-schedule";
import type { PrayerLocation, PrayerTimings } from "@/lib/prayer-times";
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

interface CityPreset {
  id: string;
  name: string;
  location: PrayerLocation;
}

const CITY_PRESETS: CityPreset[] = [
  { id: "yogyakarta", name: "Yogyakarta", location: { latitude: -7.7956, longitude: 110.3695 } },
  { id: "jakarta", name: "Jakarta", location: { latitude: -6.2088, longitude: 106.8456 } },
  { id: "bandung", name: "Bandung", location: { latitude: -6.9175, longitude: 107.6191 } },
  { id: "surabaya", name: "Surabaya", location: { latitude: -7.2575, longitude: 112.7521 } },
  { id: "semarang", name: "Semarang", location: { latitude: -6.9667, longitude: 110.4167 } },
  { id: "medan", name: "Medan", location: { latitude: 3.5952, longitude: 98.6722 } },
  { id: "makassar", name: "Makassar", location: { latitude: -5.1477, longitude: 119.4327 } },
  { id: "denpasar", name: "Denpasar", location: { latitude: -8.6705, longitude: 115.2126 } },
];

const PRAYER_ITEMS: {
  key: keyof PrayerTimings;
  label: string;
  icon: typeof Sun;
}[] = [
  { key: "Fajr", label: "Subuh", icon: Sunrise },
  { key: "Sunrise", label: "Terbit", icon: Sun },
  { key: "Dhuhr", label: "Dzuhur", icon: Sun },
  { key: "Asr", label: "Ashar", icon: Sun },
  { key: "Maghrib", label: "Maghrib", icon: Sunset },
  { key: "Isha", label: "Isya", icon: Moon },
];

function parseTimeToMinutes(timeStr: string): number {
  const clean = timeStr.split(" ")[0];
  const [hours, minutes] = clean.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatCountdown(diffSeconds: number): string {
  const hrs = Math.floor(diffSeconds / 3600);
  const mins = Math.floor((diffSeconds % 3600) / 60);
  const secs = diffSeconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

function getNextPrayer(timings: PrayerTimings | null, now: Date) {
  if (!timings) return null;

  const currentSeconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  const scheduleOrder: (keyof PrayerTimings)[] = [
    "Fajr",
    "Dhuhr",
    "Asr",
    "Maghrib",
    "Isha",
  ];

  for (const key of scheduleOrder) {
    const targetSeconds = parseTimeToMinutes(timings[key]) * 60;
    if (targetSeconds > currentSeconds) {
      const item = PRAYER_ITEMS.find((p) => p.key === key)!;
      return {
        key,
        label: item.label,
        time: timings[key].split(" ")[0],
        countdown: formatCountdown(targetSeconds - currentSeconds),
      };
    }
  }

  // Wrap around to tomorrow's Fajr
  const fajrSeconds = parseTimeToMinutes(timings.Fajr) * 60;
  const remaining = 24 * 3600 - currentSeconds + fajrSeconds;
  return {
    key: "Fajr" as keyof PrayerTimings,
    label: "Subuh",
    time: timings.Fajr.split(" ")[0],
    countdown: formatCountdown(remaining),
  };
}

export function PrayerTimesView() {
  const [selectedCity, setSelectedCity] = useState<string>("yogyakarta");
  const [location, setLocation] = useState<PrayerLocation>(
    CITY_PRESETS[0].location
  );
  const [locationLabel, setLocationLabel] = useState<string>("Yogyakarta");
  const [geoError, setGeoError] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  const { timings, hijriDate, meta, loading, error, refresh } =
    usePrayerTimes(location);
  const {
    supported: notificationSupported,
    enabled: notificationEnabled,
    permission: notificationPermission,
    toggleNotifications,
    sendTestNotification,
  } = usePrayerNotifications(timings, locationLabel);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setNow(new Date());
    }, 0);
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, []);

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId);
    setGeoError(null);
    const preset = CITY_PRESETS.find((c) => c.id === cityId);
    if (preset) {
      setLocation(preset.location);
      setLocationLabel(preset.name);
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("Browser Anda tidak mendukung geolokasi.");
      return;
    }

    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedCity("custom");
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setLocationLabel("Lokasi Saat Ini");
      },
      () => {
        setGeoError("Tidak dapat mengakses lokasi. Pastikan izin lokasi aktif.");
      }
    );
  };

  const nextPrayer = now ? getNextPrayer(timings, now) : null;

  const formattedDate = now
    ? new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now)
    : "";

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Select value={selectedCity} onValueChange={handleCityChange}>
            <SelectTrigger className="w-[180px]">
              <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Pilih Kota" />
            </SelectTrigger>
            <SelectContent>
              {CITY_PRESETS.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  {city.name}
                </SelectItem>
              ))}
              {selectedCity === "custom" && (
                <SelectItem value="custom">Lokasi Saat Ini</SelectItem>
              )}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            onClick={handleUseMyLocation}
            type="button"
          >
            <Compass className="mr-2 h-4 w-4" />
            Lokasi Saya
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {notificationSupported && (
            <>
              <Button
                variant={notificationEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => void toggleNotifications()}
                type="button"
              >
                {notificationEnabled ? (
                  <Bell className="mr-2 h-4 w-4" />
                ) : (
                  <BellOff className="mr-2 h-4 w-4" />
                )}
                {notificationEnabled ? "Notifikasi Aktif" : "Aktifkan Notifikasi"}
              </Button>
              {notificationEnabled && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={sendTestNotification}
                  type="button"
                >
                  Tes Notifikasi
                </Button>
              )}
            </>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => void refresh()}
            disabled={loading}
            type="button"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Perbarui
          </Button>
        </div>
      </div>

      {notificationPermission === "denied" && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-600 dark:text-amber-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            Izin notifikasi browser diblokir. Aktifkan izin notifikasi di pengaturan browser Anda untuk menerima pengingat waktu sholat.
          </span>
        </div>
      )}

      {geoError && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{geoError}</span>
        </div>
      )}

      {/* Next Prayer Banner */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">{locationLabel}</CardTitle>
              <CardDescription>
                {formattedDate}
                {hijriDate &&
                  ` • ${hijriDate.day} ${hijriDate.month.en} ${hijriDate.year} H`}
              </CardDescription>
            </div>
            {meta && (
              <span className="text-xs text-muted-foreground">
                {meta.method.name} ({meta.timezone})
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-12 w-56" />
          ) : nextPrayer ? (
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Menuju{" "}
                  <strong className="font-semibold text-foreground">
                    {nextPrayer.label}
                  </strong>{" "}
                  ({nextPrayer.time})
                </span>
              </div>
              <div className="font-mono text-3xl font-bold tracking-tight text-primary">
                {nextPrayer.countdown}
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Error State */}
      {error && !loading && (
        <Card className="border-destructive/40">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button variant="outline" size="sm" onClick={() => void refresh()}>
              Coba Lagi
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Prayer Times Grid */}
      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRAYER_ITEMS.map((item) => (
            <Card key={item.key}>
              <CardContent className="space-y-2 p-4">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-7 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : timings ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRAYER_ITEMS.map((item) => {
            const Icon = item.icon;
            const isNext = nextPrayer?.key === item.key;
            const timeValue = timings[item.key].split(" ")[0];

            return (
              <Card
                key={item.key}
                className={
                  isNext
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "transition-colors hover:bg-muted/40"
                }
              >
                <CardContent className="flex flex-col gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-medium ${
                        isNext ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isNext ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <div className="font-mono text-2xl font-bold tracking-tight">
                    {timeValue}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : null}

      <MonthlySchedule location={location} locationLabel={locationLabel} />
    </div>
  );
}


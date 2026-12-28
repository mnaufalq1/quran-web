
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getPrayerTimings,
  type PrayerApiResponse,
  type PrayerLocation,
} from "@/lib/prayer-times";

const DEFAULT_LOCATION: PrayerLocation = {
  latitude: -7.7956,
  longitude: 110.3695,
};

export function usePrayerTimes(
  location: PrayerLocation = DEFAULT_LOCATION
) {
  const [data, setData] = useState<PrayerApiResponse["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { latitude, longitude } = location;

  const fetchPrayerTimes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getPrayerTimings({ latitude, longitude });

      setData(result.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengambil jadwal sholat."
      );
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const result = await getPrayerTimings({ latitude, longitude });

        if (active) {
          setData(result.data);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil jadwal sholat."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadData();

    return () => {
      active = false;
    };
  }, [latitude, longitude]);

  return {
    timings: data?.timings ?? null,
    hijriDate: data?.date.hijri ?? null,
    meta: data?.meta ?? null,
    loading,
    error,
    refresh: fetchPrayerTimes,
  };
}

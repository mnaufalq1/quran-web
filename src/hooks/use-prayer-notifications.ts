"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PrayerTimings } from "@/lib/prayer-times";

const STORAGE_KEY = "quranweb_prayer_notifications_enabled";

const PRAYER_LABELS: Record<keyof Omit<PrayerTimings, "Sunrise">, string> = {
  Fajr: "Subuh",
  Dhuhr: "Dzuhur",
  Asr: "Ashar",
  Maghrib: "Maghrib",
  Isha: "Isya",
};

function playChime() {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch {
    // Ignore audio errors if autoplay policy blocks it
  }
}

export function usePrayerNotifications(
  timings: PrayerTimings | null,
  locationLabel: string
) {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const lastNotifiedRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    queueMicrotask(() => {
      setSupported(true);
      setPermission(Notification.permission);
      const saved = localStorage.getItem(STORAGE_KEY) === "true";
      if (saved && Notification.permission === "granted") {
        setEnabled(true);
      }
    });
  }, []);

  const toggleNotifications = useCallback(async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      return;
    }

    if (enabled) {
      setEnabled(false);
      localStorage.setItem(STORAGE_KEY, "false");
      return;
    }

    let currentPerm = Notification.permission;
    if (currentPerm === "default") {
      currentPerm = await Notification.requestPermission();
      setPermission(currentPerm);
    }

    if (currentPerm === "granted") {
      setEnabled(true);
      localStorage.setItem(STORAGE_KEY, "true");
    } else {
      setEnabled(false);
      localStorage.setItem(STORAGE_KEY, "false");
    }
  }, [enabled]);

  const sendTestNotification = useCallback(() => {
    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      Notification.permission !== "granted"
    ) {
      return;
    }

    new Notification("Tes Notifikasi Jadwal Sholat", {
      body: `Notifikasi waktu sholat untuk ${locationLabel} aktif.`,
      icon: "/favicon.ico",
    });
    playChime();
  }, [locationLabel]);

  useEffect(() => {
    if (!enabled || !timings || permission !== "granted") return;

    const checkPrayerTime = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const currentHHMM = `${hh}:${mm}`;
      const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

      const keys = Object.keys(PRAYER_LABELS) as (keyof typeof PRAYER_LABELS)[];
      for (const key of keys) {
        const prayerTime = timings[key].split(" ")[0];
        if (prayerTime === currentHHMM) {
          const notifyId = `${todayKey}:${key}`;
          if (lastNotifiedRef.current !== notifyId) {
            lastNotifiedRef.current = notifyId;
            const label = PRAYER_LABELS[key];
            new Notification(`Waktu Sholat ${label}`, {
              body: `Telah masuk waktu sholat ${label} (${prayerTime}) untuk ${locationLabel}.`,
              icon: "/favicon.ico",
            });
            playChime();
          }
          break;
        }
      }
    };

    checkPrayerTime();
    const interval = setInterval(checkPrayerTime, 15000);
    return () => clearInterval(interval);
  }, [enabled, timings, permission, locationLabel]);

  return {
    supported,
    enabled,
    permission,
    toggleNotifications,
    sendTestNotification,
  };
}


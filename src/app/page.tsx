"use client";

import { useEffect, useState } from "react";
import { DashboardPrayerCard } from "@/components/dashboard/prayer-card";
import { DashboardLastReadCard } from "@/components/dashboard/last-read-card";
import { DashboardQuickActions } from "@/components/dashboard/quick-actions";

export default function Home() {
  const [todayFormatted, setTodayFormatted] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setTodayFormatted(
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date())
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Selamat datang di QuranWeb
        </h1>
        <p className="text-sm text-muted-foreground">{todayFormatted}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardPrayerCard />
        <DashboardLastReadCard />
      </div>

      <DashboardQuickActions />
    </div>
  );
}

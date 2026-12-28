import type { Metadata } from "next";
import { PrayerTimesView } from "@/components/prayer-times/prayer-times-view";

export const metadata: Metadata = {
  title: "Jadwal Sholat | QuranWeb",
  description: "Jadwal waktu sholat harian berdasarkan lokasi menggunakan Aladhan API.",
};

export default function JadwalSholatPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Jadwal Sholat</h1>
        <p className="text-muted-foreground">
          Waktu sholat harian dan hitung mundur menuju waktu sholat berikutnya.
        </p>
      </div>

      <PrayerTimesView />
    </div>
  );
}


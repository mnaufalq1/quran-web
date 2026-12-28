
import type { Metadata } from "next";

import { MushafReader } from "@/components/quran/mushaf-reader";

export const metadata: Metadata = {
  title: "Al-Qur'an",
  description:
    "Baca Al-Qur'an dengan tampilan Mushaf Madinah digital di QuranWeb.",
};

export default function QuranPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Al-Qur&apos;an
        </h1>

        <p className="text-sm text-muted-foreground">
          Baca Al-Qur&apos;an dengan tampilan Mushaf Madinah.
        </p>
      </div>

      {/* Mushaf Reader */}
      <MushafReader />
    </div>
  );
}

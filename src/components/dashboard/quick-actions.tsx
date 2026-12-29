"use client";

import Link from "next/link";
import { BookOpen, Clock, BookOpenText } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardQuickActions() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Akses Cepat</CardTitle>
        <CardDescription>
          Buka fitur utama QuranWeb dengan cepat
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Button
          variant="secondary"
          className="h-auto justify-start px-5 py-4 text-base"
          asChild
        >
          <Link href="/quran">
            <BookOpen className="mr-3 h-5 w-5 shrink-0" />
            Baca Al-Qur&apos;an
          </Link>
        </Button>
        <Button
          variant="secondary"
          className="h-auto justify-start px-5 py-4 text-base"
          asChild
        >
          <Link href="/jadwal-sholat">
            <Clock className="mr-3 h-5 w-5 shrink-0" />
            Jadwal Sholat &amp; Lokasi
          </Link>
        </Button>
        <Button
          variant="secondary"
          className="h-auto justify-start px-5 py-4 text-base"
          asChild
        >
          <Link href="/dzikir">
            <BookOpenText className="mr-3 h-5 w-5 shrink-0" />
            Dzikir
          </Link>
        </Button>
        <Button
          variant="secondary"
          className="h-auto justify-start px-5 py-4 text-base"
          asChild
        >
          <Link href="/doa">
            <BookOpenText className="mr-3 h-5 w-5 shrink-0" />
            Doa
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}


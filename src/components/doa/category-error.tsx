"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CategoryErrorProps {
  reset: () => void;
}

export function CategoryError({
  reset,
}: CategoryErrorProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="size-7 text-destructive" />
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-semibold">
          Gagal memuat kategori
        </h2>

        <p className="text-sm text-muted-foreground">
          Terjadi kesalahan saat mengambil data.
          Silakan coba kembali.
        </p>
      </div>

      <Button onClick={reset} variant="outline">
        <RefreshCw className="mr-2 size-4" />
        Coba lagi
      </Button>
    </div>
  );
}
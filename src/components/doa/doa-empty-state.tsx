import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DoaEmptyStateProps {
  onReset: () => void;
}

export function DoaEmptyState({
  onReset,
}: DoaEmptyStateProps) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-6 text-center">

      <div className="flex size-16 items-center justify-center rounded-full bg-muted">
        <SearchX className="size-8 text-muted-foreground" />
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">
          Doa tidak ditemukan
        </h3>

        <p className="text-sm text-muted-foreground">
          Coba gunakan kata kunci atau kategori yang berbeda.
        </p>
      </div>

      <Button
        variant="outline"
        onClick={onReset}
      >
        Reset pencarian
      </Button>

    </div>
  );
}
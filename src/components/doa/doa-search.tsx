"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface DoaSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function DoaSearch({
  value,
  onChange,
}: DoaSearchProps) {
  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        type="search"
        value={value}
        aria-label="Cari doa"
        placeholder="Cari judul atau terjemahan doa..."
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="h-12 pl-10 pr-12 [&::-webkit-search-cancel-button]:hidden"
      />

      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Hapus pencarian"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 size-8 -translate-y-1/2"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}

"use client";

import {
  BookOpen,
  List,
  Search,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import { MushafSurahList } from "./mushaf-surah-list";
import { MushafJuzList } from "./mushaf-juz-list";

import type { Surah } from "@/data/surahs";
import type { Juz } from "@/data/juz";
import type { NavigationTab } from "@/hooks/use-mushaf-navigation";

interface MushafNavigationProps {
  activeTab: NavigationTab;
  query: string;
  surahs: Surah[];
  juzList: Juz[];

  currentSurahIds: number[];
  currentJuzIds: number[];

  onTabChange: (tab: NavigationTab) => void;
  onQueryChange: (query: string) => void;
  onSelectPage: (page: number) => void;
  onClose: () => void;

  disabled?: boolean;
}

export function MushafNavigation({
  activeTab,
  query,
  surahs,
  juzList,
  currentSurahIds,
  currentJuzIds,
  onTabChange,
  onQueryChange,
  onSelectPage,
  onClose,
  disabled = false,
}: MushafNavigationProps) {
  return (
    <div
      id="mushaf-navigation-panel"
      role="region"
      aria-label="Navigasi surah dan juz"
      className="space-y-4 rounded-xl border bg-background p-4 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="size-5 text-primary" />

          <div>
            <h3 className="font-semibold">
              Navigasi Al-Qur&apos;an
            </h3>

            <p className="text-xs text-muted-foreground">
              Pilih surah atau juz
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Tutup navigasi"
        >
          <X className="size-4" />
        </Button>
      </div>

      {/* Navigation Tabs */}
      <div
        role="group"
        aria-label="Jenis navigasi"
        className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
      >
        <Button
          type="button"
          variant={
            activeTab === "surah"
              ? "default"
              : "ghost"
          }
          aria-pressed={activeTab === "surah"}
          onClick={() => onTabChange("surah")}
        >
          <List className="size-4" />
          Surah
        </Button>

        <Button
          type="button"
          variant={
            activeTab === "juz"
              ? "default"
              : "ghost"
          }
          aria-pressed={activeTab === "juz"}
          onClick={() => onTabChange("juz")}
        >
          <BookOpen className="size-4" />
          Juz
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          type="search"
          value={query}
          onChange={(event) =>
            onQueryChange(event.target.value)
          }
          placeholder={
            activeTab === "surah"
              ? "Cari nama atau nomor surah..."
              : "Cari nomor juz..."
          }
          aria-label={
            activeTab === "surah"
              ? "Cari surah"
              : "Cari juz"
          }
          className="pl-9"
        />
      </div>

      {/* Result Count */}
      <p
        aria-live="polite"
        className="text-xs text-muted-foreground"
      >
        {activeTab === "surah"
          ? `${surahs.length} surah`
          : `${juzList.length} juz`}
      </p>

      <Separator />

      {/* Navigation Content */}
      {activeTab === "surah" ? (
        <MushafSurahList
          surahs={surahs}
          currentSurahIds={currentSurahIds}
          onSelect={(surah) =>
            onSelectPage(surah.startPage)
          }
          disabled={disabled}
        />
      ) : (
        <MushafJuzList
          juzList={juzList}
          currentJuzIds={currentJuzIds}
          onSelect={(juz) =>
            onSelectPage(juz.startPage)
          }
          disabled={disabled}
        />
      )}
    </div>
  );
}


"use client";

import Link from "next/link";
import {
  BookOpen,
  PanelLeft,
  Search,
  Settings,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenSearch?: () => void;
}

export function Navbar({
  onToggleSidebar,
  onOpenSearch,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">

        {/* Left Section */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            aria-label="Buka atau tutup sidebar"
          >
            <PanelLeft className="h-5 w-5" />
          </Button>

          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <BookOpen className="h-6 w-6 text-[var(--quran-primary)]" />

            <span className="text-xl font-bold tracking-tight text-[var(--quran-primary)]">
              QuranWeb
            </span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 md:gap-2">

          {/* Desktop Search */}
          <Button
            variant="outline"
            onClick={onOpenSearch}
            disabled={!onOpenSearch}
            className="hidden w-56 justify-start gap-2 text-muted-foreground md:flex lg:w-64"
          >
            <Search className="h-4 w-4" />
            <span>Cari surah, juz...</span>
          </Button>

          {/* Mobile Search */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSearch}
            disabled={!onOpenSearch}
            aria-label="Pencarian"
            className="md:hidden"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Settings */}
          <Button
            variant="ghost"
            size="icon"
            asChild
          >
            <Link
              href="/settings"
              aria-label="Pengaturan"
            >
              <Settings className="h-5 w-5" />
            </Link>
          </Button>

        </div>
      </div>
    </header>
  );
}

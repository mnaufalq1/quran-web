"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  House,
  Clock,
  Bookmark,
  Settings,
  Sun,
  BookOpenText,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

const navigation = [
  { title: "Beranda", href: "/", icon: House },
  { title: "Al-Qur'an", href: "/quran", icon: BookOpen },
  { title: "Jadwal Sholat", href: "/jadwal-sholat", icon: Clock },
  { title: "Bookmark", href: "/bookmark", icon: Bookmark },
  { title: "Dzikir", href: "/dzikir", icon: Sun },
  { title: "Doa", href: "/doa", icon: BookOpenText },
];

interface MobileNavProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ isOpen, onOpenChange }: MobileNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return (
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
    );
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72 p-0 sm:max-w-72">
        <SheetHeader className="border-b p-5">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold text-[var(--quran-primary)]">
            <BookOpen className="h-6 w-6" />
            QuranWeb
          </SheetTitle>

          <SheetDescription>
            Al-Qur&apos;an dan pendamping ibadah harian.
          </SheetDescription>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
          <nav className="flex-1 space-y-1">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Menu Utama
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[var(--quran-primary)]/10 text-[var(--quran-primary)]"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {item.title}
                </Link>
              );
            })}

            <Separator className="my-4" />

            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Lainnya
            </p>

            <Link
              href="/settings"
              onClick={() => onOpenChange(false)}
              aria-current={isActive("/settings") ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive("/settings")
                  ? "bg-[var(--quran-primary)]/10 text-[var(--quran-primary)]"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Settings className="h-5 w-5 shrink-0" />
              Pengaturan
            </Link>
          </nav>

          <div className="mt-auto pt-4">
            <Separator className="mb-4" />

            <div className="px-3">
              <p className="text-sm font-semibold">QuranWeb</p>

              <p className="mt-1 text-xs text-muted-foreground">Versi 0.1.0</p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

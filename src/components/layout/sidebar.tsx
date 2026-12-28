
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  BookOpen,
  Clock,
  Bookmark,
  Settings,
  Sun,
  BookOpenText,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const navigation = [
  {
    title: "Beranda",
    href: "/",
    icon: House,
  },
  {
    title: "Al-Qur'an",
    href: "/quran",
    icon: BookOpen,
  },
  {
    title: "Jadwal Sholat",
    href: "/jadwal-sholat",
    icon: Clock,
  },
  {
    title: "Bookmark",
    href: "/bookmark",
    icon: Bookmark,
  },
  {
  title: "Dzikir",
  href: "/dzikir",
  icon: Sun,
},
{
  title: "Doa",
  href: "/doa",
  icon: BookOpenText,
},
];

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return (
      pathname === href ||
      (href !== "/" && pathname.startsWith(`${href}/`))
    );
  };

  return (
    <aside
      className={cn(
        "sticky top-16 hidden h-[calc(100dvh-4rem)] shrink-0 overflow-hidden border-r bg-background transition-[width] duration-300 md:block",
        isOpen ? "w-60" : "w-0 border-r-0"
      )}
    >
      <div
        className="flex h-full w-60 flex-col p-4"
        inert={!isOpen}
      >
        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto">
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
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--quran-primary)]/10 text-[var(--quran-primary)]"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}

          <Separator className="my-4" />

          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lainnya
          </p>

          <Link
            href="/settings"
            aria-current={
              isActive("/settings") ? "page" : undefined
            }
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive("/settings")
                ? "bg-[var(--quran-primary)]/10 text-[var(--quran-primary)]"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Settings className="h-5 w-5 shrink-0" />
            Pengaturan
          </Link>
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto">
          <Separator className="mb-4" />

          <div className="px-3">
            <p className="text-sm font-semibold">
              QuranWeb
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Versi 0.1.0
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

import {
  Sunrise,
  Sunset,
  Clock,
  BookOpenText,
  Heart,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface CategoryConfig {
  icon: LucideIcon;
  description: string;
  iconClassName: string;
  backgroundClassName: string;
}

export const doaCategoryConfig: Record<
  string,
  CategoryConfig
> = {
  "dzikir-pagi": {
    icon: Sunrise,
    description:
      "Awali hari dengan mengingat Allah melalui bacaan dzikir pagi.",
    iconClassName: "text-amber-600 dark:text-amber-400",
    backgroundClassName: "bg-amber-500/10",
  },

  "dzikir-petang": {
    icon: Sunset,
    description:
      "Lengkapi harimu dengan bacaan dzikir petang.",
    iconClassName: "text-orange-600 dark:text-orange-400",
    backgroundClassName: "bg-orange-500/10",
  },

  "dzikir-setelah-shalat": {
    icon: Clock,
    description:
      "Kumpulan bacaan dzikir setelah melaksanakan sholat fardhu.",
    iconClassName: "text-emerald-600 dark:text-emerald-400",
    backgroundClassName: "bg-emerald-500/10",
  },

  "doa-harian": {
    icon: BookOpenText,
    description:
      "Kumpulan doa untuk menemani aktivitas sehari-hari.",
    iconClassName: "text-blue-600 dark:text-blue-400",
    backgroundClassName: "bg-blue-500/10",
  },

  "doa-pilihan": {
    icon: Heart,
    description:
      "Kumpulan doa pilihan untuk berbagai kebutuhan.",
    iconClassName: "text-rose-600 dark:text-rose-400",
    backgroundClassName: "bg-rose-500/10",
  },
};

export const defaultCategoryConfig: CategoryConfig = {
  icon: BookOpenText,
  description: "Jelajahi kumpulan bacaan dalam kategori ini.",
  iconClassName: "text-primary",
  backgroundClassName: "bg-primary/10",
};
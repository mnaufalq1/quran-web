import { BookOpen } from "lucide-react";

import { CategoryCard } from "./category-card";

import type { DoaCategory } from "@/types/doa";

interface CategoryGridProps {
  categories: DoaCategory[];
  basePath: "/dzikir" | "/doa";
}

export function CategoryGrid({
  categories,
  basePath,
}: CategoryGridProps) {
  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center">
        <BookOpen className="size-10 text-muted-foreground" />

        <h3 className="font-semibold">
          Kategori belum tersedia
        </h3>

        <p className="text-sm text-muted-foreground">
          Belum ada kategori bacaan yang dapat ditampilkan.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <CategoryCard
          key={category.slug}
          category={category}
          basePath={basePath}
        />
      ))}
    </div>
  );
}
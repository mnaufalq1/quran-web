import type { Metadata } from "next";

import { Sun } from "lucide-react";

import { doaService } from "@/services/doa-service";

import { PageHeader } from "@/components/doa/page-header";
import { CategoryGrid } from "@/components/doa/category-grid";

export const metadata: Metadata = {
  title: "Dzikir | QuranWeb",
  description:
    "Kumpulan dzikir pagi, petang, dan setelah sholat.",
};

export default async function DzikirPage() {
  const response = await doaService.getCategories();

  const categories = response.data.filter(
    (category) => category.slug.startsWith("dzikir")
  );

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6 md:px-6 md:py-8">
      <PageHeader
        title="Dzikir"
        description="Ingatlah Allah dalam setiap waktu dan aktivitasmu."
        icon={Sun}
      />

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">
            Kategori Dzikir
          </h2>

          <p className="text-sm text-muted-foreground">
            Pilih kategori dzikir yang ingin kamu baca.
          </p>
        </div>

        <CategoryGrid
          categories={categories}
          basePath="/dzikir"
        />
      </section>
    </main>
  );
}
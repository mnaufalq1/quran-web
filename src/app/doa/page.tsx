import type { Metadata } from "next";

import { BookOpenText } from "lucide-react";

import { doaService } from "@/services/doa-service";

import { PageHeader } from "@/components/doa/page-header";
import { DoaExplorer } from "@/components/doa/doa-explorer";

export const metadata: Metadata = {
  title: "Doa Harian | QuranWeb",
  description:
    "Temukan kumpulan doa harian dan doa pilihan untuk berbagai aktivitas.",
};

export default async function DoaPage() {
  const items = await doaService.getAllDoa();

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-6 md:px-6 md:py-8">

      <PageHeader
        title="Doa Harian"
        description="Temukan doa untuk menemani setiap aktivitasmu."
        icon={BookOpenText}
      />

      <DoaExplorer items={items} />

    </main>
  );
}
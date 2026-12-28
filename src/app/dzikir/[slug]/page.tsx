import { notFound } from "next/navigation";

import { doaService } from "@/services/doa-service";

import { AhmadSanusiApiError } from "@/lib/ahmad-sanusi";

import { DoaReader } from "@/components/doa/doa-reader";

interface DzikirDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DzikirDetailPage({
  params,
}: DzikirDetailPageProps) {
  const { slug } = await params;

  if (!slug.startsWith("dzikir")) {
    notFound();
  }

  const data = await doaService
    .getAllByCategory(slug)
    .catch((error: unknown) => {
      if (
        error instanceof AhmadSanusiApiError &&
        error.status === 404
      ) {
        notFound();
      }

      throw error;
    });

  return (
    <main className="w-full px-4 py-6 md:px-6 md:py-8">
      <DoaReader
        key={slug}
        title={data.kategori.nama}
        items={data.doa}
        backHref="/dzikir"
      />
    </main>
  );
}
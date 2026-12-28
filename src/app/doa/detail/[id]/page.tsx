import { notFound } from "next/navigation";

import { doaService } from "@/services/doa-service";

import {
  AhmadSanusiApiError,
} from "@/lib/ahmad-sanusi";

import { DoaDetail } from "@/components/doa/doa-detail";

interface DoaDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DoaDetailPage({
  params,
}: DoaDetailPageProps) {
  const { id } = await params;

  const response = await doaService
    .getById(id)
    .catch((error: unknown) => {
      if (
        error instanceof AhmadSanusiApiError &&
        error.status === 404
      ) {
        notFound();
      }

      throw error;
    });

  const doa = response.data;

  if (!doa || typeof doa.judul !== "string") {
    throw new Error(
      "Format respons detail doa tidak sesuai"
    );
  }

  return (
    <main className="w-full px-4 py-6 md:px-6 md:py-8">
      <DoaDetail
        key={id}
        doa={doa}
      />
    </main>
  );
}
import { NextResponse } from "next/server";

import { doaService } from "@/services/doa-service";
import { AhmadSanusiApiError } from "@/lib/ahmad-sanusi";

export async function GET() {
  try {
    const data = await doaService.getCategories();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch doa categories:", error);

    const status =
      error instanceof AhmadSanusiApiError
        ? error.status === 429
          ? 429
          : 502
        : 500;

    return NextResponse.json(
      {
        status: "error",
        message: "Gagal mengambil kategori doa",
      },
      { status }
    );
  }
}
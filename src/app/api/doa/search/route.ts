import { NextRequest, NextResponse } from "next/server";

import { doaService } from "@/services/doa-service";
import { AhmadSanusiApiError } from "@/lib/ahmad-sanusi";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams
    .get("q")
    ?.trim();

  if (!query || query.length < 2 || query.length > 100) {
    return NextResponse.json(
      {
        status: "error",
        message: "Kata kunci harus terdiri dari 2–100 karakter",
      },
      { status: 400 }
    );
  }

  try {
    const data = await doaService.search(query);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to search doa:", error);

    const status =
      error instanceof AhmadSanusiApiError
        ? error.status === 429
          ? 429
          : 502
        : 500;

    return NextResponse.json(
      {
        status: "error",
        message: "Gagal mencari doa",
      },
      { status }
    );
  }
}
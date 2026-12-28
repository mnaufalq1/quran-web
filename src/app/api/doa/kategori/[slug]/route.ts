import { NextResponse } from "next/server";

import { doaService } from "@/services/doa-service";
import { AhmadSanusiApiError } from "@/lib/ahmad-sanusi";

interface RouteContext {
  params: Promise<{
    slug: string;
  }>;
}

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    const data = await doaService.getByCategory(slug);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch doa by category:", error);

    const status =
      error instanceof AhmadSanusiApiError
        ? [404, 429].includes(error.status)
          ? error.status
          : 502
        : 500;

    return NextResponse.json(
      {
        status: "error",
        message: "Gagal mengambil daftar doa",
      },
      { status }
    );
  }
}
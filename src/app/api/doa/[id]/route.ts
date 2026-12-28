import { NextResponse } from "next/server";

import { doaService } from "@/services/doa-service";
import { AhmadSanusiApiError } from "@/lib/ahmad-sanusi";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const data = await doaService.getById(id);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch doa detail:", error);

    const status =
      error instanceof AhmadSanusiApiError
        ? [404, 429].includes(error.status)
          ? error.status
          : 502
        : 500;

    return NextResponse.json(
      {
        status: "error",
        message: "Gagal mengambil detail doa",
      },
      { status }
    );
  }
}
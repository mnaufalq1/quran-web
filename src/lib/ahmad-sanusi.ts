import "server-only";

const BASE_URL = "https://api.ahmadsanusi.com/v1";

export class AhmadSanusiApiError extends Error {
  constructor(public readonly status: number) {
    super(`Ahmad Sanusi API error: ${status}`);
    this.name = "AhmadSanusiApiError";
  }
}

export async function ahmadSanusiFetch<T>(
  endpoint: string
): Promise<T> {
  const apiKey = process.env.AHMAD_SANUSI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "AHMAD_SANUSI_API_KEY is not configured"
    );
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      "X-API-Key": apiKey,
      Accept: "application/json",
    },
    next: {
      revalidate: 86400,
    },
  });

  if (!response.ok) {
    throw new AhmadSanusiApiError(response.status);
  }

  return response.json() as Promise<T>;
}
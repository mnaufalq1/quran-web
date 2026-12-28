import "server-only";

import { ahmadSanusiFetch } from "@/lib/ahmad-sanusi";

import type {
  DoaCategoriesResponse,
  DoaByCategoryResponse,
  DoaListItem,
  DoaDetailResponse,
} from "@/types/doa";

async function getByCategory(slug: string, page = 1, limit = 20) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  return ahmadSanusiFetch<DoaByCategoryResponse>(
    `/doa/kategori/${encodeURIComponent(slug)}?${params}`,
  );
}

export const doaService = {
  getCategories() {
    return ahmadSanusiFetch<DoaCategoriesResponse>("/doa/kategori");
  },

  getByCategory,

  async getAllByCategory(slug: string) {
    const first = await getByCategory(slug);

    const items = [...first.data.doa];
    const total = first.data.total;

    let page = 2;

    while (items.length < total) {
      const response = await getByCategory(slug, page);

      const nextItems = response.data.doa;

      if (nextItems.length === 0) {
        throw new Error("Data kategori tidak lengkap");
      }

      items.push(...nextItems);
      page++;
    }

    return {
      ...first.data,
      doa: items,
    };
  },

  getById(id: string | number) {
    return ahmadSanusiFetch<DoaDetailResponse>(
      `/doa/${encodeURIComponent(String(id))}`,
    );
  },

  search(query: string) {
    const params = new URLSearchParams({
      q: query,
    });

    return ahmadSanusiFetch<unknown>(`/doa/search?${params}`);
  },

  async getAllDoa(): Promise<DoaListItem[]> {
    const response = await doaService.getCategories();

    const categories = response.data.filter(
      (category) => !category.slug.startsWith("dzikir"),
    );

    const results = await Promise.all(
      categories.map(async (category) => {
        const data = await doaService.getAllByCategory(category.slug);

        return data.doa.map((doa) => ({
          ...doa,
          categoryName: category.nama,
          categorySlug: category.slug,
        }));
      }),
    );

    return results.flat();
  },
};

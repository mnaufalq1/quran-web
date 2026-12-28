
import { SURAHS } from "@/data/surahs";
import { JUZ_LIST } from "@/data/juz";
import { TOTAL_QURAN_PAGES } from "@/lib/constants";

export function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
}

export function searchSurahs(query: string) {
  const normalized = normalizeSearch(query);

  if (!normalized) return SURAHS;

  return SURAHS.filter((surah) => {
    const values = [
      surah.name,
      surah.arabicName,
      String(surah.id),
    ];

    return values.some((value) =>
      normalizeSearch(value).includes(normalized),
    );
  });
}

export function searchJuz(query: string) {
  const normalized = normalizeSearch(query);

  if (!normalized) return JUZ_LIST;

  return JUZ_LIST.filter((juz) =>
    normalizeSearch(juz.name).includes(normalized),
  );
}

export function getSurahById(id: number) {
  return SURAHS.find((surah) => surah.id === id);
}

export function getJuzById(id: number) {
  return JUZ_LIST.find((juz) => juz.id === id);
}

export function getSurahsByPage(page: number) {
  if (
    !Number.isInteger(page) ||
    page < 1 ||
    page > TOTAL_QURAN_PAGES
  ) {
    return [];
  }

  return SURAHS.filter((surah, index) => {
    const nextSurah = SURAHS[index + 1];

    const endPage =
      nextSurah?.startPage ?? TOTAL_QURAN_PAGES;

    return (
      page >= surah.startPage &&
      page <= endPage
    );
  });
}

export function getJuzByPage(page: number) {
  return JUZ_LIST.find(
    (juz) =>
      page >= juz.startPage &&
      page <= juz.endPage,
  );
}

export function getSurahsByPages(pages: number[]) {
  const ids = new Set(
    pages.flatMap((page) =>
      getSurahsByPage(page).map((surah) => surah.id),
    ),
  );

  return SURAHS.filter((surah) => ids.has(surah.id));
}

export function getJuzByPages(pages: number[]) {
  return JUZ_LIST.filter((juz) =>
    pages.some(
      (page) =>
        page >= juz.startPage &&
        page <= juz.endPage,
    ),
  );
}

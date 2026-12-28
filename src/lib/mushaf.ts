import { TOTAL_QURAN_PAGES } from "./constants";

export function getMushafPage(page: number): string {
  if (
    !Number.isInteger(page) ||
    page < 1 ||
    page > TOTAL_QURAN_PAGES
  ) {
    throw new Error("Nomor halaman tidak valid.");
  }

  return `/mushaf/${String(page).padStart(3, "0")}.webp`;
}

export function toArabicNumber(number: number): string {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

  return String(number).replace(
    /[0-9]/g,
    (digit) => arabicDigits[Number(digit)]
  );
}
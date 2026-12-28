import type { ArabicFont } from "@/config/arabic-fonts";

export interface DoaApiResponse<T> {
  status: string;
  data: T;
}

export interface DoaCategory {
  nama: string;
  slug: string;
}

export interface Doa {
  id?: number | string;
  judul: string;

  arab?: string | null;
  latin?: string | null;
  terjemah?: string | null;

  sumber?: string | null;
  fawaid?: string | null;

  catatan?: string | null;
  repetition?: number | null;
}

export interface DoaByCategory {
  kategori: DoaCategory;
  total: number;
  doa: Doa[];
}

export interface DoaReaderSettings {
  arabicFontSize: number;
  showLatin: boolean;
  showTranslation: boolean;
  showSource: boolean;
  showBenefits: boolean;
}

export type DoaCategoriesResponse =
  DoaApiResponse<DoaCategory[]>;

export type DoaByCategoryResponse =
  DoaApiResponse<DoaByCategory>;

  export interface DoaListItem extends Doa {
  categoryName: string;
  categorySlug: string;
}

export type DoaDetailResponse =
  DoaApiResponse<Doa>;

  export interface DoaReaderSettings {
  arabicFont: ArabicFont;
  arabicFontSize: number;
  arabicLineHeight: number;
  arabicTextAlign: "right" | "center";

  showLatin: boolean;
  showTranslation: boolean;
  showSource: boolean;
  showBenefits: boolean;
}

export interface DoaReadingNote {
  catatan?: string;
  repetition?: number;
  sumber?: string;
}
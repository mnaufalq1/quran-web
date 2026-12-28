import type { DoaReaderSettings } from "@/types/doa";

export const DEFAULT_DOA_READER_SETTINGS: DoaReaderSettings = {
  arabicFont: "amiri",
  arabicFontSize: 32,
  arabicLineHeight: 2.2,
  arabicTextAlign: "right",

  showLatin: true,
  showTranslation: true,
  showSource: true,
  showBenefits: true,
};
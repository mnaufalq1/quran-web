export const ARABIC_FONTS = [
  {
    id: "amiri",
    name: "Amiri",
    description: "Naskh klasik",
    fontFamily: "var(--font-amiri), serif",
  },
  {
    id: "noto-naskh",
    name: "Noto Naskh Arabic",
    description: "Tradisional dan nyaman",
    fontFamily: "var(--font-noto-naskh), serif",
  },
  {
    id: "scheherazade",
    name: "Scheherazade New",
    description: "Gaya tulisan Arab klasik",
    fontFamily: "var(--font-scheherazade), serif",
  },
  {
    id: "noto-sans",
    name: "Noto Sans Arabic",
    description: "Modern dan minimalis",
    fontFamily:
      "var(--font-noto-sans-arabic), sans-serif",
  },
  {
    id: "markazi",
    name: "Markazi Text",
    description: "Ringkas dan elegan",
    fontFamily: "var(--font-markazi), serif",
  },
] as const;

export type ArabicFont =
  (typeof ARABIC_FONTS)[number]["id"];

export function getArabicFont(id: ArabicFont) {
  return (
    ARABIC_FONTS.find((font) => font.id === id) ??
    ARABIC_FONTS[0]
  );
}
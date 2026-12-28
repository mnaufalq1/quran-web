import {
  Amiri,
  Noto_Naskh_Arabic,
  Scheherazade_New,
  Noto_Sans_Arabic,
  Markazi_Text,
} from "next/font/google";

export const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

export const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-naskh",
  display: "swap",
  preload: false,
});

export const scheherazadeNew = Scheherazade_New({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-scheherazade",
  display: "swap",
  preload: false,
});

export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-sans-arabic",
  display: "swap",
  preload: false,
});

export const markaziText = Markazi_Text({
  subsets: ["arabic"],
  variable: "--font-markazi",
  display: "swap",
  preload: false,
});

export const arabicFontVariables = [
  amiri.variable,
  notoNaskhArabic.variable,
  scheherazadeNew.variable,
  notoSansArabic.variable,
  markaziText.variable,
].join(" ");
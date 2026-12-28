
export const MUSHAF_THEMES = [
  {
    id: "classic-emerald",
    name: "Classic Emerald",
    description: "Hijau zamrud klasik dengan aksen emas.",
    paper: "#FAF5E9",
    paperEdge: "#E6DBC1",
    border: "#145544",
    gold: "#B89A56",
    ink: "#25251F",
    cover: "#D9C9A6",
  },
  {
    id: "royal-blue",
    name: "Royal Blue",
    description: "Biru tua yang elegan dengan aksen emas.",
    paper: "#F8F4E8",
    paperEdge: "#E2D9C4",
    border: "#1E3A5F",
    gold: "#C5A059",
    ink: "#25251F",
    cover: "#C7D0DC",
  },
  {
    id: "royal-gold",
    name: "Royal Gold",
    description: "Nuansa emas dan krem yang mewah.",
    paper: "#F5E8CE",
    paperEdge: "#E5D1A9",
    border: "#9C7634",
    gold: "#C9A54E",
    ink: "#30271B",
    cover: "#C9A86A",
  },
  {
    id: "minimal-ivory",
    name: "Minimal Ivory",
    description: "Desain minimalis dengan ornamen sederhana.",
    paper: "#FAF9F2",
    paperEdge: "#EAE8DC",
    border: "#A5A294",
    gold: "#C9C6B9",
    ink: "#25251F",
    cover: "#D8D5C8",
  },
  {
    id: "vintage-parchment",
    name: "Vintage Parchment",
    description: "Nuansa kertas klasik dan sepia.",
    paper: "#EBDDBE",
    paperEdge: "#D5C29B",
    border: "#795B36",
    gold: "#B2925D",
    ink: "#3D3020",
    cover: "#AA8B60",
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Aksen hijau gelap untuk membaca malam.",
    paper: "#F4EDDF",
    paperEdge: "#26372E",
    border: "#537C65",
    gold: "#C5A76A",
    ink: "#25251F",
    cover: "#15251D",
  },
] as const;

export type MushafThemeId =
  (typeof MUSHAF_THEMES)[number]["id"];

export type MushafTheme =
  (typeof MUSHAF_THEMES)[number];

export const DEFAULT_MUSHAF_THEME: MushafThemeId =
  "classic-emerald";

export function getMushafTheme(
  id: MushafThemeId
): MushafTheme {
  return (
    MUSHAF_THEMES.find((theme) => theme.id === id) ??
    MUSHAF_THEMES[0]
  );
}

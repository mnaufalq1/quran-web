
import { TOTAL_QURAN_PAGES } from "@/lib/constants";

export interface Juz {
  id: number;
  name: string;
  startPage: number;
  endPage: number;
}

const JUZ_START_PAGES = [
  1, 22, 42, 62, 82,
  102, 121, 142, 162, 182,
  201, 222, 242, 262, 282,
  302, 322, 342, 362, 382,
  402, 422, 442, 462, 482,
  502, 522, 542, 562, 582,
];

export const JUZ_LIST: Juz[] =
  JUZ_START_PAGES.map((startPage, index) => ({
    id: index + 1,
    name: `Juz ${index + 1}`,
    startPage,
    endPage:
      index === JUZ_START_PAGES.length - 1
        ? TOTAL_QURAN_PAGES
        : JUZ_START_PAGES[index + 1] - 1,
  }));

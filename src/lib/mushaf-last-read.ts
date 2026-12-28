
import type { ReadingMode } from "@/hooks/use-mushaf-reader";

export interface MushafLastRead {
  page: number;
  readingMode: ReadingMode;
  updatedAt: string;
}

export const MUSHAF_LAST_READ_STORAGE_KEY =
  "quranweb-mushaf-last-read";

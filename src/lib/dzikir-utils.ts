import type {
  Doa,
  DoaReadingNote,
} from "@/types/doa";

import {
  DOA_READING_NOTES,
} from "@/data/doa-reading-notes";

export function getDzikirId(
  doa: Doa,
  index: number
): string {
  if (doa.id !== undefined && doa.id !== null) {
    return `doa-${doa.id}`;
  }

  return `index-${index}-${doa.judul}`;
}

function validateRepetition(
  value: unknown
): number | null {
  if (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value > 0
  ) {
    return value;
  }

  return null;
}

export function getDoaReadingNote(
  doa: Doa
): DoaReadingNote {
  const localNote =
    doa.id !== undefined && doa.id !== null
      ? DOA_READING_NOTES[String(doa.id)]
      : undefined;

  return {
    catatan:
      localNote?.catatan ??
      doa.catatan?.trim() ??
      undefined,

    repetition:
      validateRepetition(localNote?.repetition) ??
      validateRepetition(doa.repetition) ??
      undefined,

    sumber: localNote?.sumber,
  };
}

export function getDzikirTarget(
  doa: Doa
): number | null {
  const note = getDoaReadingNote(doa);

  return note.repetition ?? null;
}
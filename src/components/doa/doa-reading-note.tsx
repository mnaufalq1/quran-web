import {
  Info,
  Repeat2,
  BookOpenText,
} from "lucide-react";

import {
  getDoaReadingNote,
} from "@/lib/dzikir-utils";

import type { Doa } from "@/types/doa";

interface DoaReadingNoteProps {
  doa: Doa;
}

export function DoaReadingNote({
  doa,
}: DoaReadingNoteProps) {
  const note = getDoaReadingNote(doa);

  const hasNote = Boolean(note.catatan);

  const hasRepetition =
    note.repetition !== undefined;

  if (!hasNote && !hasRepetition) {
    return null;
  }

  return (
    <div className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4">

      <div className="flex items-center gap-2">
        <Info className="size-4 shrink-0 text-primary" />

        <h3 className="text-sm font-semibold">
          Petunjuk Bacaan
        </h3>
      </div>

      {hasRepetition && (
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <Repeat2 className="size-4 shrink-0" />

          <span>
            Dibaca {note.repetition} kali
          </span>
        </div>
      )}

      {hasNote && (
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
          {note.catatan}
        </p>
      )}

      {note.sumber && (
        <div className="flex items-start gap-2 border-t border-primary/10 pt-3">
          <BookOpenText className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />

          <p className="text-xs text-muted-foreground">
            {note.sumber}
          </p>
        </div>
      )}

    </div>
  );
}
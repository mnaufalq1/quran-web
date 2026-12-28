"use client";

import { useDoaReader } from "@/hooks/use-doa-reader";

import { DoaReaderToolbar } from "./doa-reader-toolbar";
import { DoaReadingCard } from "./doa-reading-card";
import { DoaActions } from "./doa-actions";

import type { Doa } from "@/types/doa";

interface DoaDetailProps {
  doa: Doa;
}

export function DoaDetail({
  doa,
}: DoaDetailProps) {
  const reader = useDoaReader([doa]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">

      <DoaReaderToolbar
        title={doa.judul}
        backHref="/doa"
        settings={reader.settings}
        onSettingsChange={reader.updateSettings}
        onResetSettings={reader.resetSettings}
      />

      <DoaReadingCard
        doa={doa}
        index={0}
        settings={reader.settings}
      />

      <DoaActions doa={doa} />

      <p className="text-center text-xs text-muted-foreground">
        Data doa disediakan oleh Ahmad Sanusi Open API.
      </p>

    </div>
  );
}
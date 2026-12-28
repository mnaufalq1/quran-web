import { BookOpenText, Info } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";

import type { Doa, DoaReaderSettings } from "@/types/doa";

import { getArabicFont } from "@/config/arabic-fonts";

import { DoaReadingNote } from "./doa-reading-note";

import { Badge } from "@/components/ui/badge";

import { getDzikirTarget } from "@/lib/dzikir-utils";

interface DoaReadingCardProps {
  doa: Doa;
  index: number;
  settings: DoaReaderSettings;
}

export function DoaReadingCard({ doa, index, settings }: DoaReadingCardProps) {
  const arabicFont = getArabicFont(settings.arabicFont);
  const repetition = getDzikirTarget(doa);
  return (
    <Card>
      <CardHeader>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-lg leading-relaxed">{doa.judul}</CardTitle>

          {repetition !== null && (
            <Badge variant="secondary" className="shrink-0 tabular-nums">
              {repetition}x
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Petunjuk Bacaan */}
        <DoaReadingNote doa={doa} />

        {/* Arabic Text */}
        {doa.arab ? (
          <div
            lang="ar"
            dir="rtl"
            className="whitespace-pre-wrap break-words font-normal"
            style={{
              fontFamily: arabicFont.fontFamily,
              fontSize: settings.arabicFontSize,
              lineHeight: settings.arabicLineHeight,
              textAlign: settings.arabicTextAlign,
            }}
          >
            {doa.arab}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Teks Arab belum tersedia.
          </p>
        )}

        {/* Latin Text */}
        {settings.showLatin && doa.latin && (
          <p className="whitespace-pre-wrap text-sm italic leading-relaxed text-muted-foreground md:text-base">
            {doa.latin}
          </p>
        )}

        {/* Translation */}
        {settings.showTranslation && doa.terjemah && (
          <>
            <Separator />

            <div className="space-y-2">
              <h3 className="text-sm font-semibold">Terjemahan</h3>

              <p className="whitespace-pre-wrap text-sm leading-relaxed md:text-base">
                {doa.terjemah}
              </p>
            </div>
          </>
        )}

        {/* Benefits */}
        {settings.showBenefits && doa.fawaid && (
          <div className="space-y-3 rounded-xl border bg-muted/40 p-4">
            <div className="flex items-center gap-2">
              <Info className="size-4 text-primary" />

              <h3 className="text-sm font-semibold">Fawaid & Keutamaan</h3>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
              {doa.fawaid}
            </p>
          </div>
        )}

        {/* Source */}
        {settings.showSource && doa.sumber && (
          <>
            <Separator />

            <div className="flex items-start gap-2">
              <BookOpenText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

              <div className="space-y-1">
                <h3 className="text-xs font-medium">Sumber</h3>

                <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {doa.sumber}
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

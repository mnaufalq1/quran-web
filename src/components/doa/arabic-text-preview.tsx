import {
  getArabicFont,
} from "@/config/arabic-fonts";

import type {
  DoaReaderSettings,
} from "@/types/doa";

interface ArabicTextPreviewProps {
  settings: DoaReaderSettings;
}

export function ArabicTextPreview({
  settings,
}: ArabicTextPreviewProps) {
  const font = getArabicFont(
    settings.arabicFont
  );

  return (
    <div className="space-y-3 rounded-lg border bg-muted/30 p-3">
      <p className="text-xs font-medium text-muted-foreground">
        Preview teks Arab
      </p>

      <div
        dir="rtl"
        lang="ar"
        className="break-words font-normal"
        style={{
          fontFamily: font.fontFamily,
          fontSize: settings.arabicFontSize,
          lineHeight: settings.arabicLineHeight,
          textAlign: settings.arabicTextAlign,
        }}
      >
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {font.name}
      </p>
    </div>
  );
}
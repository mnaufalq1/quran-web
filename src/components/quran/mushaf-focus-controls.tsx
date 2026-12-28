
"use client";

import {
  Focus,
  Minimize,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface MushafFocusControlsProps {
  onExitFocus: () => void;
  onExitFullscreen: () => void;
  disabled?: boolean;
}

export function MushafFocusControls({
  onExitFocus,
  onExitFullscreen,
  disabled = false,
}: MushafFocusControlsProps) {
  return (
    <div
      role="group"
      aria-label="Kontrol mode fokus"
      className="
        mushaf-focus-controls
        flex items-center justify-between
        gap-2
      "
    >
      {/* Focus indicator */}
      <div className="flex items-center gap-2">
        <Focus className="size-4 text-muted-foreground" />

        <span className="text-xs text-muted-foreground">
          Mode Fokus
        </span>
      </div>

      {/* Exit actions */}
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={onExitFocus}
          aria-label="Keluar mode fokus"
          title="Keluar mode fokus (G)"
        >
          <Focus className="size-4" />

          <span className="hidden sm:inline">
            Keluar fokus
          </span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={onExitFullscreen}
          aria-label="Kembali ke mode normal"
          title="Keluar fullscreen (F / Esc)"
        >
          <Minimize className="size-4" />
        </Button>
      </div>
    </div>
  );
}

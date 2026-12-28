"use client";

import Link from "next/link";

import { ArrowLeft, Settings2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { ArabicFontSelector } from "./arabic-font-selector";

import { ArabicTextPreview } from "./arabic-text-preview";

import type { DoaReaderSettings } from "@/types/doa";

interface DoaReaderToolbarProps {
  title: string;
  backHref: string;

  settings: DoaReaderSettings;

  onSettingsChange: (value: Partial<DoaReaderSettings>) => void;

  onResetSettings: () => void;
}

export function DoaReaderToolbar({
  title,
  backHref,
  settings,
  onSettingsChange,
  onResetSettings,
}: DoaReaderToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <Button asChild variant="outline" size="icon" className="shrink-0">
          <Link href={backHref} aria-label="Kembali">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold md:text-xl">{title}</h1>

          <p className="text-xs text-muted-foreground">Doa & Dzikir Reader</p>
        </div>
      </div>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Pengaturan bacaan">
            <Settings2 className="size-4" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="max-h-[75dvh] w-[min(22rem,calc(100vw-2rem))] space-y-5 overflow-y-auto"
        >
          <div>
            <h3 className="font-semibold">Pengaturan Bacaan</h3>

            <p className="text-xs text-muted-foreground">
              Sesuaikan kenyamanan membaca.
            </p>
          </div>

          <Separator />

          <ArabicFontSelector
            value={settings.arabicFont}
            onChange={(arabicFont) =>
              onSettingsChange({
                arabicFont,
              })
            }
          />

          <ArabicTextPreview settings={settings} />

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Ukuran teks Arab</Label>

              <span className="text-sm text-muted-foreground">
                {settings.arabicFontSize}px
              </span>
            </div>

            <Slider
              aria-label="Ukuran teks Arab"
              min={24}
              max={64}
              step={2}
              value={[settings.arabicFontSize]}
              onValueChange={([value]) =>
                onSettingsChange({
                  arabicFontSize: value,
                })
              }
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Jarak antarbaris</Label>

              <span className="text-sm text-muted-foreground">
                {settings.arabicLineHeight.toFixed(1)}
              </span>
            </div>

            <Slider
              aria-label="Jarak antarbaris Arab"
              min={1.8}
              max={3}
              step={0.1}
              value={[settings.arabicLineHeight]}
              onValueChange={([value]) =>
                onSettingsChange({
                  arabicLineHeight: value,
                })
              }
            />
          </div>

          <div className="space-y-3">
            <Label>Perataan teks Arab</Label>

            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                aria-pressed={settings.arabicTextAlign === "right"}
                variant={
                  settings.arabicTextAlign === "right" ? "default" : "outline"
                }
                onClick={() =>
                  onSettingsChange({
                    arabicTextAlign: "right",
                  })
                }
              >
                Rata kanan
              </Button>

              <Button
                size="sm"
                aria-pressed={settings.arabicTextAlign === "center"}
                variant={
                  settings.arabicTextAlign === "center" ? "default" : "outline"
                }
                onClick={() =>
                  onSettingsChange({
                    arabicTextAlign: "center",
                  })
                }
              >
                Rata tengah
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="show-latin">Tampilkan latin</Label>

              <Switch
                id="show-latin"
                checked={settings.showLatin}
                onCheckedChange={(checked) =>
                  onSettingsChange({
                    showLatin: checked,
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-translation">Tampilkan terjemahan</Label>

              <Switch
                id="show-translation"
                checked={settings.showTranslation}
                onCheckedChange={(checked) =>
                  onSettingsChange({
                    showTranslation: checked,
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-source">Tampilkan sumber</Label>

              <Switch
                id="show-source"
                checked={settings.showSource}
                onCheckedChange={(checked) =>
                  onSettingsChange({
                    showSource: checked,
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-benefits">Tampilkan fawaid</Label>

              <Switch
                id="show-benefits"
                checked={settings.showBenefits}
                onCheckedChange={(checked) =>
                  onSettingsChange({
                    showBenefits: checked,
                  })
                }
              />
            </div>
          </div>

          <Separator />

          <Button
            variant="outline"
            className="w-full"
            onClick={onResetSettings}
          >
            <RotateCcw className="mr-2 size-4" />
            Reset pengaturan
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}

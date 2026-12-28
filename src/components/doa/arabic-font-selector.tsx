"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";

import {
  ARABIC_FONTS,
} from "@/config/arabic-fonts";

import type {
  ArabicFont,
} from "@/config/arabic-fonts";

interface ArabicFontSelectorProps {
  value: ArabicFont;
  onChange: (value: ArabicFont) => void;
}

export function ArabicFontSelector({
  value,
  onChange,
}: ArabicFontSelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="arabic-font">
        Font bahasa Arab
      </Label>

      <Select
        value={value}
        onValueChange={(value) => {
          const font = ARABIC_FONTS.find(
            (item) => item.id === value
          );

          if (font) {
            onChange(font.id);
          }
        }}
      >
        <SelectTrigger
          id="arabic-font"
          className="w-full"
        >
          <SelectValue placeholder="Pilih font" />
        </SelectTrigger>

        <SelectContent>
          {ARABIC_FONTS.map((font) => (
            <SelectItem
              key={font.id}
              value={font.id}
            >
              {font.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
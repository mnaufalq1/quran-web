"use client";

import { useSyncExternalStore } from "react";

import { ARABIC_FONTS } from "@/config/arabic-fonts";

import {
  DEFAULT_DOA_READER_SETTINGS,
} from "@/config/doa-reader-settings";

import type { DoaReaderSettings } from "@/types/doa";

const STORAGE_KEY =
  "quranweb:doa-reader-settings:v1";

const STORAGE_EVENT =
  "quranweb:doa-reader-settings-update";

const DEFAULT_SNAPSHOT = JSON.stringify(
  DEFAULT_DOA_READER_SETTINGS
);

let memorySnapshot: string | null = null;

function subscribe(callback: () => void) {
  function handleStorage(event: StorageEvent) {
    if (
      event.key === STORAGE_KEY ||
      event.key === null
    ) {
      memorySnapshot = null;
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);

  window.addEventListener(
    STORAGE_EVENT,
    callback
  );

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      STORAGE_EVENT,
      callback
    );
  };
}

function getSnapshot(): string {
  if (memorySnapshot !== null) {
    return memorySnapshot;
  }

  try {
    return (
      localStorage.getItem(STORAGE_KEY) ??
      DEFAULT_SNAPSHOT
    );
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

function parseSettings(
  raw: string
): DoaReaderSettings {
  const defaults = DEFAULT_DOA_READER_SETTINGS;

  try {
    const data = JSON.parse(raw) as Partial<DoaReaderSettings>;

    const font = ARABIC_FONTS.find(
      (item) => item.id === data.arabicFont
    );

    return {
      arabicFont:
        font?.id ?? defaults.arabicFont,

      arabicFontSize:
        typeof data.arabicFontSize === "number" &&
        Number.isFinite(data.arabicFontSize)
          ? Math.min(
              64,
              Math.max(24, data.arabicFontSize)
            )
          : defaults.arabicFontSize,

      arabicLineHeight:
        typeof data.arabicLineHeight === "number" &&
        Number.isFinite(data.arabicLineHeight)
          ? Math.min(
              3,
              Math.max(1.8, data.arabicLineHeight)
            )
          : defaults.arabicLineHeight,

      arabicTextAlign:
        data.arabicTextAlign === "center"
          ? "center"
          : "right",

      showLatin:
        typeof data.showLatin === "boolean"
          ? data.showLatin
          : defaults.showLatin,

      showTranslation:
        typeof data.showTranslation === "boolean"
          ? data.showTranslation
          : defaults.showTranslation,

      showSource:
        typeof data.showSource === "boolean"
          ? data.showSource
          : defaults.showSource,

      showBenefits:
        typeof data.showBenefits === "boolean"
          ? data.showBenefits
          : defaults.showBenefits,
    };
  } catch {
    return defaults;
  }
}

function saveSettings(settings: DoaReaderSettings) {
  const snapshot = JSON.stringify(settings);

  try {
    localStorage.setItem(
      STORAGE_KEY,
      snapshot
    );

    memorySnapshot = null;
  } catch {
    memorySnapshot = snapshot;
  }

  window.dispatchEvent(
    new Event(STORAGE_EVENT)
  );
}

export function useDoaReaderSettings() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const settings = parseSettings(snapshot);

  function updateSettings(
    value: Partial<DoaReaderSettings>
  ) {
    const previous = parseSettings(
      getSnapshot()
    );

    saveSettings({
      ...previous,
      ...value,
    });
  }

  function resetSettings() {
    saveSettings({
      ...DEFAULT_DOA_READER_SETTINGS,
    });
  }

  return {
    settings,
    updateSettings,
    resetSettings,
  };
}
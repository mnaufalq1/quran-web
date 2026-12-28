"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import type { CSSProperties } from "react";

import {
  DEFAULT_MUSHAF_THEME,
  getMushafTheme,
  MUSHAF_THEMES,
  type MushafThemeId,
} from "@/lib/mushaf-themes";

const STORAGE_KEY = "quranweb-mushaf-settings";

const CHANGE_EVENT = "quranweb:mushaf-settings-change";

const SERVER_SNAPSHOT = "__quranweb_server_snapshot__";

export interface MushafSettings {
  theme: MushafThemeId;
  textureEnabled: boolean;
  textureIntensity: number;
  ornamentEnabled: boolean;
  spineEnabled: boolean;
  shadowEnabled: boolean;
  flipEnabled: boolean;
}

export const DEFAULT_MUSHAF_SETTINGS: MushafSettings = {
  theme: DEFAULT_MUSHAF_THEME,
  textureEnabled: true,
  textureIntensity: 12,
  ornamentEnabled: true,
  spineEnabled: true,
  shadowEnabled: true,
  flipEnabled: true,
};

// Validate theme ID
function isThemeId(value: unknown): value is MushafThemeId {
  return MUSHAF_THEMES.some((theme) => theme.id === value);
}

// Normalize settings
function normalizeSettings(data: Partial<MushafSettings>): MushafSettings {
  return {
    theme: isThemeId(data.theme) ? data.theme : DEFAULT_MUSHAF_THEME,

    textureEnabled:
      typeof data.textureEnabled === "boolean" ? data.textureEnabled : true,

    textureIntensity:
      typeof data.textureIntensity === "number" &&
      Number.isFinite(data.textureIntensity)
        ? Math.min(30, Math.max(0, data.textureIntensity))
        : 12,

    ornamentEnabled:
      typeof data.ornamentEnabled === "boolean" ? data.ornamentEnabled : true,

    spineEnabled:
      typeof data.spineEnabled === "boolean" ? data.spineEnabled : true,

    shadowEnabled:
      typeof data.shadowEnabled === "boolean" ? data.shadowEnabled : true,

    flipEnabled:
      typeof data.flipEnabled === "boolean" ? data.flipEnabled : true,
  };
}

// Parse LocalStorage data
function parseSettings(snapshot: string | null): MushafSettings {
  if (!snapshot || snapshot === SERVER_SNAPSHOT) {
    return DEFAULT_MUSHAF_SETTINGS;
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);

    if (typeof parsed !== "object" || parsed === null) {
      return DEFAULT_MUSHAF_SETTINGS;
    }

    return normalizeSettings(parsed as Partial<MushafSettings>);
  } catch {
    return DEFAULT_MUSHAF_SETTINGS;
  }
}

// Get current LocalStorage snapshot
function getSnapshot(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Server snapshot for Next.js hydration
function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

// Subscribe to LocalStorage changes
function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };

  const handleChange = () => callback();

  window.addEventListener("storage", handleStorage);

  window.addEventListener(CHANGE_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleStorage);

    window.removeEventListener(CHANGE_EVENT, handleChange);
  };
}

// Save settings
function saveSettings(settings: MushafSettings) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore unavailable storage.
  }
}

// Main Hook
export function useMushafTheme() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // Read settings from external store
  const settings = useMemo(() => parseSettings(snapshot), [snapshot]);

  // Update settings
  const updateSettings = useCallback((updates: Partial<MushafSettings>) => {
    const current = parseSettings(getSnapshot());

    const next = normalizeSettings({
      ...current,
      ...updates,
    });

    saveSettings(next);
  }, []);

  // Reset settings
  const resetSettings = useCallback(() => {
    saveSettings(DEFAULT_MUSHAF_SETTINGS);
  }, []);

  // Active theme
  const theme = getMushafTheme(settings.theme);

  // CSS variables
  const themeStyle = useMemo(
    () =>
      ({
        "--mushaf-paper": theme.paper,
        "--mushaf-paper-edge": theme.paperEdge,
        "--mushaf-border": theme.border,
        "--mushaf-gold": theme.gold,
        "--mushaf-ink": theme.ink,
        "--mushaf-cover": theme.cover,
      }) as CSSProperties,
    [theme],
  );

  return {
    settings,
    theme,
    themeStyle,
    hydrated: snapshot !== SERVER_SNAPSHOT,
    updateSettings,
    resetSettings,
  };
}

"use client";

import { useEffect, useRef, useState } from "react";

import { RotateCcw, Palette, Check } from "lucide-react";

import { MUSHAF_THEMES } from "@/lib/mushaf-themes";

import type { MushafSettings } from "@/hooks/use-mushaf-theme";

interface MushafThemeSelectorProps {
  settings: MushafSettings;
  onSettingsChange: (updates: Partial<MushafSettings>) => void;
  onReset: () => void;
}

export function MushafThemeSelector({
  settings,
  onSettingsChange,
  onReset,
}: MushafThemeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    // Close menu with Escape
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleReset = () => {
    onReset();
  };

  return (
    <div ref={containerRef} className="relative z-40">
      {/* Trigger Button */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mushaf-theme-menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          flex cursor-pointer items-center
          gap-2 rounded-lg border px-3 py-2
          text-sm transition-colors
          hover:bg-muted
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-ring
        "
      >
        <Palette size={16} />
        Tema & Tampilan
        <span
          className={`
            transition-transform duration-200
            ${isOpen ? "rotate-180" : ""}
          `}
        >
          ▾
        </span>
      </button>

      {/* Theme Dropdown */}
      {isOpen && (
        <div
          id="mushaf-theme-menu"
          aria-label="Pengaturan Mushaf"
          className="
            absolute right-0 top-full z-50
            mt-2 w-[min(340px,calc(100vw-2rem))]
            rounded-xl border bg-background
            p-4 shadow-xl
            animate-in fade-in-0 zoom-in-95
            duration-150
          "
        >
          {/* Header */}
          <div className="mb-4">
            <h3 className="font-semibold">Pengaturan Mushaf</h3>

            <p className="text-xs text-muted-foreground">
              Sesuaikan tampilan membaca Al-Qur&apos;an.
            </p>
          </div>

          {/* Theme Selection */}
          <div className="mb-5">
            <h4 className="mb-3 text-sm font-medium">Tema Mushaf</h4>

            <div className="grid grid-cols-2 gap-2">
              {MUSHAF_THEMES.map((theme) => {
                const active = settings.theme === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onSettingsChange({
                        theme: theme.id,
                      })
                    }
                    className={`
                      rounded-lg border p-2
                      text-left transition-colors
                      ${
                        active
                          ? "border-primary bg-primary/5"
                          : "hover:bg-muted"
                      }
                    `}
                  >
                    {/* Color Preview */}
                    <div
                      className="
                        mb-2 flex h-14 gap-1
                        rounded-md border p-1
                      "
                      style={{
                        backgroundColor: theme.paper,
                        borderColor: theme.border,
                      }}
                    >
                      <div
                        className="flex-1 rounded-sm border"
                        style={{
                          borderColor: theme.gold,
                        }}
                      />

                      <div
                        className="w-1 rounded-full"
                        style={{
                          backgroundColor: theme.border,
                        }}
                      />

                      <div
                        className="flex-1 rounded-sm border"
                        style={{
                          borderColor: theme.gold,
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-medium">{theme.name}</span>

                      {active && <Check size={14} className="text-primary" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Effects */}
          <div className="space-y-3 border-t pt-4">
            <h4 className="text-sm font-medium">Efek Visual</h4>

            <label className="flex items-center justify-between text-sm">
              Tekstur kertas
              <input
                type="checkbox"
                checked={settings.textureEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    textureEnabled: e.target.checked,
                  })
                }
              />
            </label>

            {settings.textureEnabled && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Intensitas tekstur</span>

                  <span>{settings.textureIntensity}%</span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={settings.textureIntensity}
                  onChange={(e) =>
                    onSettingsChange({
                      textureIntensity: Number(e.target.value),
                    })
                  }
                  className="w-full accent-primary"
                  aria-label="Intensitas tekstur kertas"
                />
              </div>
            )}

            <label className="flex items-center justify-between text-sm">
              Ornamen mushaf
              <input
                type="checkbox"
                checked={settings.ornamentEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    ornamentEnabled: e.target.checked,
                  })
                }
              />
            </label>

            <label className="flex items-center justify-between text-sm">
              Lipatan tengah buku
              <input
                type="checkbox"
                checked={settings.spineEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    spineEnabled: e.target.checked,
                  })
                }
              />
            </label>

            <label className="flex items-center justify-between text-sm">
              Bayangan buku
              <input
                type="checkbox"
                checked={settings.shadowEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    shadowEnabled: e.target.checked,
                  })
                }
              />
            </label>

            <label className="flex items-center justify-between text-sm">
              Animasi membalik halaman
              <input
                type="checkbox"
                checked={settings.flipEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    flipEnabled: e.target.checked,
                  })
                }
              />
            </label>
          </div>

          {/* Reset */}
          <button
            type="button"
            onClick={handleReset}
            className="
              mt-5 flex w-full items-center
              justify-center gap-2 rounded-lg
              border px-3 py-2 text-sm
              transition-colors hover:bg-muted
            "
          >
            <RotateCcw size={14} />
            Reset pengaturan
          </button>
        </div>
      )}
    </div>
  );
}

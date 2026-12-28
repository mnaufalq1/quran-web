"use client";

import { Monitor, Moon, RotateCcw, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useMushafTheme } from "@/hooks/use-mushaf-theme";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { MUSHAF_THEMES } from "@/lib/mushaf-themes";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  { id: "light", label: "Terang", icon: Sun },
  { id: "dark", label: "Gelap", icon: Moon },
  { id: "system", label: "Sistem", icon: Monitor },
] as const;

export function SettingsView() {
  const { theme, setTheme } = useTheme();
  const { settings, updateSettings, resetSettings } = useMushafTheme();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Pengaturan</h1>
        <p className="text-sm text-muted-foreground">
          Sesuaikan tampilan aplikasi dan preferensi membaca Al-Qur&apos;an.
        </p>
      </div>

      {/* Tampilan Aplikasi */}
      <Card>
        <CardHeader>
          <CardTitle>Tampilan Aplikasi</CardTitle>
          <CardDescription>
            Pilih tema warna untuk antarmuka QuranWeb.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {THEME_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.id;

              return (
                <Button
                  key={option.id}
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                  className="flex h-auto flex-col gap-2 py-4"
                  onClick={() => setTheme(option.id)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{option.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tampilan Mushaf */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>Tampilan Mushaf</CardTitle>
            <CardDescription>
              Atur tema kertas, tekstur, dan efek visual saat membaca Al-Qur&apos;an.
            </CardDescription>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetSettings}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Tema Kertas Mushaf */}
          <div className="space-y-3">
            <p className="text-sm font-medium">Tema Kertas</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {MUSHAF_THEMES.map((mushafTheme) => {
                const isSelected = settings.theme === mushafTheme.id;

                return (
                  <button
                    key={mushafTheme.id}
                    type="button"
                    onClick={() => updateSettings({ theme: mushafTheme.id })}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-3 text-left transition-colors",
                      isSelected
                        ? "border-[var(--quran-primary)] bg-[var(--quran-primary)]/10"
                        : "hover:bg-accent"
                    )}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border"
                      style={{ backgroundColor: mushafTheme.paper }}
                    />
                    <span className="text-sm font-medium">
                      {mushafTheme.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Preferensi Visual */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Tekstur Kertas</p>
                <p className="text-xs text-muted-foreground">
                  Tampilkan tekstur serat kertas pada halaman mushaf.
                </p>
              </div>
              <Switch
                checked={settings.textureEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ textureEnabled: checked })
                }
              />
            </div>

            {settings.textureEnabled && (
              <div className="space-y-2 pl-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Intensitas Tekstur</span>
                  <span>{settings.textureIntensity}%</span>
                </div>
                <Slider
                  min={0}
                  max={30}
                  step={1}
                  value={[settings.textureIntensity]}
                  onValueChange={([value]) =>
                    updateSettings({ textureIntensity: value })
                  }
                />
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Ornamen Halaman</p>
                <p className="text-xs text-muted-foreground">
                  Tampilkan bingkai ornamen di sekeliling halaman mushaf.
                </p>
              </div>
              <Switch
                checked={settings.ornamentEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ ornamentEnabled: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Garis Lipatan Buku</p>
                <p className="text-xs text-muted-foreground">
                  Tampilkan efek lipatan tengah pada tampilan dua halaman.
                </p>
              </div>
              <Switch
                checked={settings.spineEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ spineEnabled: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Bayangan Halaman</p>
                <p className="text-xs text-muted-foreground">
                  Tambahkan bayangan lembut untuk kedalaman visual mushaf.
                </p>
              </div>
              <Switch
                checked={settings.shadowEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ shadowEnabled: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Animasi Balik Halaman</p>
                <p className="text-xs text-muted-foreground">
                  Aktifkan transisi animasi saat berpindah halaman.
                </p>
              </div>
              <Switch
                checked={settings.flipEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ flipEnabled: checked })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tentang Aplikasi */}
      <Card>
        <CardHeader>
          <CardTitle>Tentang Aplikasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p className="font-semibold">{APP_NAME}</p>
          <p className="text-muted-foreground">{APP_DESCRIPTION}</p>
          <p className="pt-1 text-xs text-muted-foreground">Versi 0.1.0</p>
        </CardContent>
      </Card>
    </div>
  );
}


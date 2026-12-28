"use client";

import { useState } from "react";

import { Copy, Share2, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { Doa } from "@/types/doa";
import { getDoaReadingNote } from "@/lib/dzikir-utils";

interface DoaActionsProps {
  doa: Doa;
}

type CopyMode = "all" | "arab" | "latin" | "translation";

export function DoaActions({ doa }: DoaActionsProps) {
  const [message, setMessage] = useState("");

  const [copied, setCopied] = useState<CopyMode | null>(null);

  function getFullText() {
    const note = getDoaReadingNote(doa);

    return [
      doa.judul,

      note.repetition !== undefined ? `Dibaca ${note.repetition} kali` : null,

      doa.arab,
      doa.latin,
      doa.terjemah,

      note.catatan ? `Catatan: ${note.catatan}` : null,

      doa.fawaid ? `Keutamaan: ${doa.fawaid}` : null,

      doa.sumber ? `Sumber: ${doa.sumber}` : null,

      note.sumber ? `Sumber petunjuk bacaan: ${note.sumber}` : null,

      "QuranWeb",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  async function handleCopy(mode: CopyMode) {
    let text = "";

    switch (mode) {
      case "arab":
        text = doa.arab ?? "";
        break;

      case "latin":
        text = doa.latin ?? "";
        break;

      case "translation":
        text = doa.terjemah ?? "";
        break;

      default:
        text = getFullText();
    }

    if (!text.trim()) {
      setMessage("Teks tidak tersedia.");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);

      setCopied(mode);
      setMessage("Teks berhasil disalin.");
    } catch {
      setCopied(null);
      setMessage("Gagal menyalin teks.");
    }
  }

  async function handleShare() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: doa.judul,
          text: getFullText(),
          url: window.location.href,
        });

        setMessage("Doa berhasil dibagikan.");
      } else {
        await navigator.clipboard.writeText(
          `${getFullText()}\n\n${window.location.href}`,
        );

        setMessage("Teks dan tautan berhasil disalin.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      setMessage("Gagal membagikan doa.");
    }
  }

  return (
    <div className="space-y-3 rounded-xl border p-4">
      <h3 className="text-sm font-semibold">Salin & Bagikan</h3>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={() => handleCopy("all")}>
          {copied === "all" ? (
            <Check className="mr-2 size-4" />
          ) : (
            <Copy className="mr-2 size-4" />
          )}
          Salin semua
        </Button>

        <Button
          variant="outline"
          disabled={!doa.arab}
          onClick={() => handleCopy("arab")}
        >
          <Copy className="mr-2 size-4" />
          Salin Arab
        </Button>

        <Button
          variant="outline"
          disabled={!doa.latin}
          onClick={() => handleCopy("latin")}
        >
          <Copy className="mr-2 size-4" />
          Salin latin
        </Button>

        <Button
          variant="outline"
          disabled={!doa.terjemah}
          onClick={() => handleCopy("translation")}
        >
          <Copy className="mr-2 size-4" />
          Salin arti
        </Button>
      </div>

      <Button className="w-full" onClick={handleShare}>
        <Share2 className="mr-2 size-4" />
        Bagikan doa
      </Button>

      {message && (
        <p role="status" className="text-center text-xs text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  );
}

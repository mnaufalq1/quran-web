import type { Metadata } from "next";

import { SettingsView } from "@/components/settings/settings-view";

export const metadata: Metadata = {
  title: "Pengaturan | QuranWeb",
  description: "Atur tampilan aplikasi dan preferensi membaca Al-Qur'an.",
};

export default function SettingsPage() {
  return <SettingsView />;
}


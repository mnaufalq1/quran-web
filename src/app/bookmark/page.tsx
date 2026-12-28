import type { Metadata } from "next";

import { BookmarkView } from "@/components/bookmark/bookmark-view";

export const metadata: Metadata = {
  title: "Bookmark | QuranWeb",
  description: "Daftar halaman Al-Qur'an yang telah Anda tandai.",
};

export default function BookmarkPage() {
  return <BookmarkView />;
}


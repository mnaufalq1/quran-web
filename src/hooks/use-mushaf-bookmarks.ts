
"use client";

import {
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

import { TOTAL_QURAN_PAGES } from "@/lib/constants";

import {
  MUSHAF_BOOKMARK_STORAGE_KEY,
  type MushafBookmark,
} from "@/lib/mushaf-bookmarks";

const CHANGE_EVENT =
  "quranweb:mushaf-bookmarks-change";

const EMPTY_SNAPSHOT = "[]";

let memorySnapshot: string | null = null;

function isValidPage(page: unknown): page is number {
  return (
    typeof page === "number" &&
    Number.isInteger(page) &&
    page >= 1 &&
    page <= TOTAL_QURAN_PAGES
  );
}

function getSnapshot(): string {
  if (typeof window === "undefined") {
    return EMPTY_SNAPSHOT;
  }

  if (memorySnapshot !== null) {
    return memorySnapshot;
  }

  try {
    return (
      window.localStorage.getItem(
        MUSHAF_BOOKMARK_STORAGE_KEY,
      ) ?? EMPTY_SNAPSHOT
    );
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function parseBookmarks(
  snapshot: string,
): MushafBookmark[] {
  try {
    const parsed: unknown = JSON.parse(snapshot);

    if (!Array.isArray(parsed)) return [];

    const bookmarks = new Map<
      number,
      MushafBookmark
    >();

    for (const item of parsed) {
      if (
        !item ||
        typeof item !== "object" ||
        !isValidPage(item.page) ||
        typeof item.createdAt !== "string" ||
        !Number.isFinite(Date.parse(item.createdAt))
      ) {
        continue;
      }

      bookmarks.set(item.page, {
        id: `page-${item.page}`,
        page: item.page,
        createdAt: item.createdAt,
      });
    }

    return [...bookmarks.values()];
  } catch {
    return [];
  }
}

function subscribe(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === MUSHAF_BOOKMARK_STORAGE_KEY ||
      event.key === null
    ) {
      memorySnapshot = null;
      callback();
    }
  };

  window.addEventListener(
    "storage",
    handleStorage,
  );

  window.addEventListener(
    CHANGE_EVENT,
    callback,
  );

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage,
    );

    window.removeEventListener(
      CHANGE_EVENT,
      callback,
    );
  };
}

function saveBookmarks(
  bookmarks: MushafBookmark[],
) {
  const snapshot = JSON.stringify(bookmarks);

  try {
    window.localStorage.setItem(
      MUSHAF_BOOKMARK_STORAGE_KEY,
      snapshot,
    );

    memorySnapshot = null;
  } catch {
    // Keep bookmarks available for this session
    // when LocalStorage is unavailable.
    memorySnapshot = snapshot;
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useMushafBookmarks() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const bookmarks = useMemo(
    () =>
      parseBookmarks(snapshot).sort(
        (a, b) =>
          Date.parse(b.createdAt) -
          Date.parse(a.createdAt),
      ),
    [snapshot],
  );

  const isBookmarked = useCallback(
    (page: number) =>
      bookmarks.some(
        (bookmark) => bookmark.page === page,
      ),
    [bookmarks],
  );

  const addBookmark = useCallback(
    (page: number) => {
      if (!isValidPage(page)) return;

      const current = parseBookmarks(getSnapshot());

      if (
        current.some(
          (bookmark) => bookmark.page === page,
        )
      ) {
        return;
      }

      saveBookmarks([
        ...current,
        {
          id: `page-${page}`,
          page,
          createdAt: new Date().toISOString(),
        },
      ]);
    },
    [],
  );

  const removeBookmark = useCallback(
    (page: number) => {
      const current = parseBookmarks(getSnapshot());

      saveBookmarks(
        current.filter(
          (bookmark) => bookmark.page !== page,
        ),
      );
    },
    [],
  );

  const toggleBookmark = useCallback(
    (page: number) => {
      if (!isValidPage(page)) return;

      const current = parseBookmarks(getSnapshot());

      const exists = current.some(
        (bookmark) => bookmark.page === page,
      );

      if (exists) {
        removeBookmark(page);
      } else {
        addBookmark(page);
      }
    },
    [addBookmark, removeBookmark],
  );

  const clearBookmarks = useCallback(() => {
    saveBookmarks([]);
  }, []);

  return {
    bookmarks,
    bookmarkCount: bookmarks.length,
    isBookmarked,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    clearBookmarks,
  };
}

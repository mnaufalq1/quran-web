
"use client";

import {
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

import { TOTAL_QURAN_PAGES } from "@/lib/constants";

import {
  MUSHAF_LAST_READ_STORAGE_KEY,
  type MushafLastRead,
} from "@/lib/mushaf-last-read";

import type { ReadingMode } from "./use-mushaf-reader";

const CHANGE_EVENT =
  "quranweb:mushaf-last-read-change";

const SERVER_SNAPSHOT =
  "__quranweb_last_read_server__";

let memorySnapshot: string | null = null;

function getSnapshot(): string {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }

  if (memorySnapshot !== null) {
    return memorySnapshot;
  }

  try {
    return (
      window.localStorage.getItem(
        MUSHAF_LAST_READ_STORAGE_KEY,
      ) ?? "null"
    );
  } catch {
    return "null";
  }
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

function parseLastRead(
  snapshot: string,
): MushafLastRead | null {
  if (snapshot === SERVER_SNAPSHOT) {
    return null;
  }

  try {
    const data = JSON.parse(snapshot);

    if (!data || typeof data !== "object") {
      return null;
    }

    if (
      !Number.isInteger(data.page) ||
      data.page < 1 ||
      data.page > TOTAL_QURAN_PAGES
    ) {
      return null;
    }

    if (
      data.readingMode !== "single" &&
      data.readingMode !== "double"
    ) {
      return null;
    }

    if (
      typeof data.updatedAt !== "string" ||
      !Number.isFinite(Date.parse(data.updatedAt))
    ) {
      return null;
    }

    const page =
      data.readingMode === "double" &&
      data.page % 2 === 0
        ? data.page - 1
        : data.page;

    return {
      page,
      readingMode: data.readingMode,
      updatedAt: data.updatedAt,
    };
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === MUSHAF_LAST_READ_STORAGE_KEY ||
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

function writeLastRead(
  data: MushafLastRead | null,
) {
  const snapshot = JSON.stringify(data);

  try {
    if (data === null) {
      window.localStorage.removeItem(
        MUSHAF_LAST_READ_STORAGE_KEY,
      );
    } else {
      window.localStorage.setItem(
        MUSHAF_LAST_READ_STORAGE_KEY,
        snapshot,
      );
    }

    memorySnapshot = null;
  } catch {
    memorySnapshot = snapshot;
  }

  window.dispatchEvent(
    new Event(CHANGE_EVENT),
  );
}

export function useMushafLastRead() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const lastRead = useMemo(
    () => parseLastRead(snapshot),
    [snapshot],
  );

  const saveLastRead = useCallback(
    (
      page: number,
      readingMode: ReadingMode,
    ) => {
      if (!Number.isFinite(page)) return;

      if (
        readingMode !== "single" &&
        readingMode !== "double"
      ) {
        return;
      }

      const validPage = Math.max(
        1,
        Math.min(
          TOTAL_QURAN_PAGES,
          Math.trunc(page),
        ),
      );

      const normalizedPage =
        readingMode === "double" &&
        validPage % 2 === 0
          ? validPage - 1
          : validPage;

      const current =
        parseLastRead(getSnapshot());

      // Avoid unnecessary storage writes
      if (
        current?.page === normalizedPage &&
        current?.readingMode === readingMode
      ) {
        return;
      }

      writeLastRead({
        page: normalizedPage,
        readingMode,
        updatedAt: new Date().toISOString(),
      });
    },
    [],
  );

  const clearLastRead = useCallback(() => {
    writeLastRead(null);
  }, []);

  const getLastRead = useCallback(() => {
    return parseLastRead(getSnapshot());
  }, []);

  return {
    lastRead,
    hasLastRead: lastRead !== null,
    hydrated: snapshot !== SERVER_SNAPSHOT,
    saveLastRead,
    clearLastRead,
    getLastRead,
  };
}

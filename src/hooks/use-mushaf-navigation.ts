
"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  searchSurahs,
  searchJuz,
  getSurahsByPages,
  getJuzByPages,
} from "@/lib/quran-navigation";

export type NavigationTab = "surah" | "juz";

export function useMushafNavigation(
  visiblePages: number[],
) {
  const [isOpen, setIsOpen] = useState(false);

  const [activeTab, setActiveTab] =
    useState<NavigationTab>("surah");

  const [query, setQuery] = useState("");

  const filteredSurahs = useMemo(
    () => searchSurahs(query),
    [query],
  );

  const filteredJuz = useMemo(
    () => searchJuz(query),
    [query],
  );

  const currentSurahs = useMemo(
    () => getSurahsByPages(visiblePages),
    [visiblePages],
  );

  const currentJuz = useMemo(
    () => getJuzByPages(visiblePages),
    [visiblePages],
  );

  const changeTab = useCallback(
    (tab: NavigationTab) => {
      setActiveTab(tab);
      setQuery("");
    },
    [],
  );

  const openNavigation = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeNavigation = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  const toggleNavigation = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    activeTab,
    query,
    setQuery,
    filteredSurahs,
    filteredJuz,
    currentSurahs,
    currentJuz,
    changeTab,
    openNavigation,
    closeNavigation,
    toggleNavigation,
  };
}

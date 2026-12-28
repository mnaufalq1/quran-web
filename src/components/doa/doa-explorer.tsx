"use client";

import { useState, useMemo } from "react";

import { Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useDebounce } from "@/hooks/use-debounce";

import { DoaSearch } from "./doa-search";
import { DoaListCard } from "./doa-list-card";
import { DoaEmptyState } from "./doa-empty-state";

import type { DoaListItem } from "@/types/doa";

interface DoaExplorerProps {
  items: DoaListItem[];
}

export function DoaExplorer({
  items,
}: DoaExplorerProps) {
  const [query, setQuery] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const debouncedQuery = useDebounce(query, 300);

  const isSearching = query !== debouncedQuery;

  const categories = useMemo(() => {
    const map = new Map<string, string>();

    items.forEach((item) => {
      map.set(
        item.categorySlug,
        item.categoryName
      );
    });

    return Array.from(map, ([slug, name]) => ({
      slug,
      name,
    }));
  }, [items]);

  const filteredItems = useMemo(() => {
    const keyword = debouncedQuery
      .trim()
      .toLowerCase();

    return items.filter((item) => {
      const matchCategory =
        selectedCategory === "all" ||
        item.categorySlug === selectedCategory;

      const searchableText = [
        item.judul,
        item.arab,
        item.latin,
        item.terjemah,
        item.sumber,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchQuery =
        !keyword ||
        searchableText.includes(keyword);

      return matchCategory && matchQuery;
    });
  }, [
    items,
    debouncedQuery,
    selectedCategory,
  ]);

  function resetFilters() {
    setQuery("");
    setSelectedCategory("all");
  }

  return (
    <div className="space-y-6">

      {/* Search */}
      <DoaSearch
        value={query}
        onChange={setQuery}
      />

      {/* Category Filter */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Filter className="size-4" />
          Filter kategori
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={
              selectedCategory === "all"
                ? "default"
                : "outline"
            }
            onClick={() =>
              setSelectedCategory("all")
            }
          >
            Semua
          </Button>

          {categories.map((category) => (
            <Button
              key={category.slug}
              size="sm"
              variant={
                selectedCategory === category.slug
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setSelectedCategory(category.slug)
              }
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Result Header */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">
          {query
            ? "Hasil Pencarian"
            : "Daftar Doa"}
        </h2>

        <span
          aria-live="polite"
          className="text-sm text-muted-foreground"
        >
          {isSearching
            ? "Mencari..."
            : `${filteredItems.length} bacaan`}
        </span>
      </div>

      {/* Results */}
      {filteredItems.length === 0 ? (
        <DoaEmptyState
          onReset={resetFilters}
        />
      ) : (
        <div
          aria-busy={isSearching}
          className="space-y-3"
        >
          {filteredItems.map((doa, index) => (
            <DoaListCard
              key={`${doa.categorySlug}-${doa.id ?? index}`}
              doa={doa}
            />
          ))}
        </div>
      )}

      {/* Search Information */}
      {debouncedQuery && !isSearching && (
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Search className="size-3.5" />

          Hasil pencarian untuk
          &quot;{debouncedQuery}&quot;
        </div>
      )}

    </div>
  );
}
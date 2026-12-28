"use client";

import { CategoryError } from "@/components/doa/category-error";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({
  reset,
}: ErrorPageProps) {
  return <CategoryError reset={reset} />;
}
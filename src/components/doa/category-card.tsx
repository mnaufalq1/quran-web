import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";

import {
  doaCategoryConfig,
  defaultCategoryConfig,
} from "@/config/doa-categories";

import type { DoaCategory } from "@/types/doa";

interface CategoryCardProps {
  category: DoaCategory;
  basePath: "/dzikir" | "/doa";
}

export function CategoryCard({
  category,
  basePath,
}: CategoryCardProps) {
  const config =
    doaCategoryConfig[category.slug] ??
    defaultCategoryConfig;

  const Icon = config.icon;

  return (
    <Link
      href={`${basePath}/${encodeURIComponent(category.slug)}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div
              className={cn(
                "flex size-12 items-center justify-center rounded-xl",
                config.backgroundClassName
              )}
            >
              <Icon
                className={cn(
                  "size-6",
                  config.iconClassName
                )}
              />
            </div>

            <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-2">
          <CardTitle className="text-lg">
            {category.nama}
          </CardTitle>

          <CardDescription className="leading-relaxed">
            {config.description}
          </CardDescription>
        </CardContent>

        <CardFooter className="border-t pt-4">
          <div className="flex w-full items-center justify-between text-sm font-medium text-primary">
            <span>Mulai membaca</span>

            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
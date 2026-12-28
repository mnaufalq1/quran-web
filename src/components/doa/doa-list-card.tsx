import Link from "next/link";

import {
  BookOpenText,
  ChevronRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { DoaListItem } from "@/types/doa";

interface DoaListCardProps {
  doa: DoaListItem;
}

export function DoaListCard({
  doa,
}: DoaListCardProps) {
  const content = (
    <Card className="gap-0 p-4 transition-all duration-200 group-hover:border-primary/40 group-hover:bg-muted/30">

      <div className="flex items-center gap-4">

        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <BookOpenText className="size-5 text-primary" />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <h3 className="font-semibold leading-relaxed">
            {doa.judul}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              {doa.categoryName}
            </Badge>

            {doa.sumber && (
              <span className="text-xs text-muted-foreground">
                {doa.sumber}
              </span>
            )}
          </div>

          {doa.terjemah && (
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {doa.terjemah}
            </p>
          )}
        </div>

        <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />

      </div>
    </Card>
  );

  if (doa.id === undefined || doa.id === null) {
    return (
      <Link
        href={`/doa/${encodeURIComponent(doa.categorySlug)}`}
        className="group block rounded-xl"
      >
        {content}
      </Link>
    );
  }

  return (
    <Link
      href={`/doa/detail/${encodeURIComponent(String(doa.id))}`}
      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  );
}
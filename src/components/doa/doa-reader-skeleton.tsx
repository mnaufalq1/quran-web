import { Skeleton } from "@/components/ui/skeleton";

export function DoaReaderSkeleton() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6">

      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-lg" />

        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-3 w-28" />
        </div>

        <Skeleton className="size-10 rounded-lg" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-2 w-full" />
      </div>

      <div className="space-y-6 rounded-xl border p-6">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-lg" />
          <Skeleton className="h-6 w-40" />
        </div>

        <div className="space-y-4">
          <Skeleton className="ml-auto h-10 w-4/5" />
          <Skeleton className="ml-auto h-10 w-full" />
          <Skeleton className="ml-auto h-10 w-3/5" />
        </div>

        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />

        <div className="space-y-3 border-t pt-6">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>

      <Skeleton className="h-16 w-full rounded-xl" />
    </div>
  );
}
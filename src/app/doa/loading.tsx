import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-6 md:px-6 md:py-8">

      <div className="flex items-center gap-4">
        <Skeleton className="size-12 rounded-xl" />

        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-52" />
        </div>
      </div>

      <Skeleton className="h-12 w-full rounded-lg" />

      <div className="flex gap-2">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-24" />
      </div>

      <div className="space-y-3">
        {Array.from({ length: 6 }).map(
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-xl border p-4"
            >
              <Skeleton className="size-11 rounded-xl" />

              <div className="flex-1 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          )
        )}
      </div>

    </main>
  );
}
import { Skeleton } from "@/components/ui/skeleton";

export const ResearchSkeleton = () => {
  return (
    <section aria-label="Loading publications" className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-9 w-44 rounded-lg" />
        <Skeleton className="h-4 w-96 max-w-full rounded-md" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-border/80 p-5 md:p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <Skeleton className="h-5 w-44 rounded-full" />
              <Skeleton className="h-4 w-24 rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-6 w-5/6 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>

            <div className="pt-3 border-t border-border/80 flex items-center justify-between">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-8 w-40 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

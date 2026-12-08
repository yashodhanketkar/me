import { Skeleton } from "@/components/ui/skeleton";

export const ProjectSkeleton = () => {
  return (
    <section aria-label="Loading projects" className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-9 w-36 rounded-lg" />
        <Skeleton className="h-4 w-80 max-w-full rounded-md" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProjectSkeletonCard />
        <ProjectSkeletonCard />
        <ProjectSkeletonCard />
        <ProjectSkeletonCard />
      </div>
    </section>
  );
};

export const ProjectSkeletonCard = () => {
  return (
    <div className="rounded-xl border border-border/80 p-5 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-6 w-44 rounded-md" />
        <Skeleton className="h-4 w-20 rounded-md" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-4/5 rounded-md" />
      </div>

      <div className="pt-3 border-t border-border/80 flex items-center justify-between">
        <Skeleton className="h-4 w-20 rounded-md" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  );
};

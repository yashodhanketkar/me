import { useParams } from "react-router-dom";
import { ErrorMessage } from "@/common/error";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetResearchQuery } from "@/context/services/researchService";
import { ResearchDetails } from "./card";

const ResearchDetailPage = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useGetResearchQuery(id as string, {
    skip: !id,
  });

  if (!id) return <ErrorMessage custom="Research id not found." />;
  if (isLoading) return <ResearchDetailSkeleton />;
  if (isError) return <ErrorMessage />;
  if (!data) return <ErrorMessage custom="Research details not found." />;

  return <ResearchDetails research={data} />;
};

const ResearchDetailSkeleton = () => (
  <div aria-label="Loading publication details" className="max-w-3xl mx-auto px-6 py-12 space-y-8">
    <Skeleton className="h-4 w-36 rounded-md" />
    <div className="rounded-2xl border border-border/80 p-6 md:p-8 space-y-6">
      <div className="space-y-4 border-b border-border/80 pb-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-44 rounded-full" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
        <Skeleton className="h-8 w-5/6 rounded-lg" />
        <Skeleton className="h-4 w-1/2 rounded-md" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-4 w-40 rounded-md" />
          <Skeleton className="h-8 w-32 rounded-lg" />
        </div>
      </div>
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-20 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
      </div>
    </div>
  </div>
);

export default ResearchDetailPage;

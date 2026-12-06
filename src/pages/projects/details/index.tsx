import { useParams } from "react-router-dom";
import { ErrorMessage } from "@/common/error";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProjectQuery } from "@/context/services/projectService";
import { ProjectDetails } from "./card";

const ProjectDetailPage = () => {
  const { id } = useParams();

  const { data, isError, isLoading } = useGetProjectQuery(id as string, {
    skip: !id,
  });

  if (isLoading) return <ProjectDetailSkeleton />;
  if (isError || !data) return <ErrorMessage />;
  return <ProjectDetails projectWork={data} />;
};

const ProjectDetailSkeleton = () => (
  <div aria-label="Loading project details" className="max-w-3xl mx-auto px-6 py-12 space-y-8">
    <Skeleton className="h-4 w-32 rounded-md" />
    <div className="rounded-2xl border border-border/80 p-6 md:p-8 space-y-6">
      <div className="space-y-3 border-b border-border/80 pb-6">
        <Skeleton className="h-8 w-64 rounded-lg" />
        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
      </div>
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-24 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
      </div>
    </div>
  </div>
);

export default ProjectDetailPage;

import { ErrorMessage } from "@/common/error";
import { useGetResearchsQuery } from "@/context/services/researchService";
import { ResearchCard } from "./card";
import { ResearchSkeleton } from "./skeleton";
import { BreadcrumbGen } from "@/components/breadcrumbGen";

const ResearchPage = () => {
  const { data, isLoading, isError } = useGetResearchsQuery(undefined, {
    selectFromResult: ({ data, isLoading, isError }) => ({
      data,
      isLoading,
      isError,
    }),
  });

  if (isLoading) return <ResearchSkeleton />;
  if (isError) return <ErrorMessage />;
  if (!data?.length) return <ErrorMessage custom="No research found." />;

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <BreadcrumbGen items={[{ title: "Home", url: "/" }, { title: "Publications" }]} />
      <div className="mb-8">
        <h1 className="text-3xl font-medium tracking-tight text-foreground">Publications</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Past peer-reviewed papers and conference publications in machine learning, healthcare
          decision systems, and automation.
        </p>
      </div>

      <div className="space-y-4">
        {data.map((researchWork) => (
          <ResearchCard research={researchWork} key={researchWork.id} />
        ))}
      </div>
    </section>
  );
};

export default ResearchPage;

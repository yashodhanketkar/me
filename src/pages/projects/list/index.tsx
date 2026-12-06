import { ErrorMessage } from "@/common/error";
import { useGetProjectsQuery } from "@/context/services/projectService";
import { ProjectCard } from "./card";
import { ProjectSkeleton } from "./skeleton";
import { BreadcrumbGen } from "@/components/breadcrumbGen";

const ProjectPage = () => {
  const { data, isLoading, isError } = useGetProjectsQuery(undefined, {
    selectFromResult: ({ data, isLoading, isError }) => ({
      data,
      isLoading,
      isError,
    }),
  });

  if (isLoading) return <ProjectSkeleton />;
  if (isError) return <ErrorMessage />;
  if (!data?.length) return <ErrorMessage custom="No projects found." />;

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <BreadcrumbGen items={[{ title: "Home", url: "/" }, { title: "Projects" }]} />
      <div className="mb-8">
        <h1 className="text-3xl font-medium tracking-tight text-foreground">Projects</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Selected web engineering builds, security tooling, and open-source repositories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((project) => (
          <ProjectCard projectWork={project} key={project.id} />
        ))}
      </div>
    </section>
  );
};

export default ProjectPage;

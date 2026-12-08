import { useGetProjectsQuery } from "@/lib/services/projectService";
import { useGetResearchsQuery } from "@/lib/services/researchService";

import { FeaturedElement } from "./wrapper";

export const Projects = () => {
  const { data, isError, isLoading } = useGetProjectsQuery();
  return <FeaturedElement data={data} isError={isError} isLoading={isLoading} name="PROJECTS" />;
};

export const Research = () => {
  const { data, isError, isLoading } = useGetResearchsQuery();
  return (
    <FeaturedElement data={data} isError={isError} isLoading={isLoading} name="PUBLICATIONS" />
  );
};

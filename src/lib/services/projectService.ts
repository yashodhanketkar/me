import { useZustandQuery } from "@/hooks/useZustandQuery";
import { type Project } from "@/config/type";

export const useGetProjectsQuery = () => useZustandQuery<Project[]>("/api/project");
export const useGetProjectQuery = (id: string) =>
  useZustandQuery<Project>(`/api/project/${id}`, !id);

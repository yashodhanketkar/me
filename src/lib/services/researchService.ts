import { useZustandQuery } from "@/hooks/useZustandQuery";
import { type Research } from "@/config/type";

export const useGetResearchsQuery = () => useZustandQuery<Research[]>("/api/publication");
export const useGetResearchQuery = (id: string) =>
  useZustandQuery<Research>(`/api/publication/${id}`, !id);

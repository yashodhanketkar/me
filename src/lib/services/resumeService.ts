import { useZustandQuery } from "@/hooks/useZustandQuery";
import type { Education, Experience, Skill, Social } from "@/config/type";

export const useGetSkillsQuery = () => useZustandQuery<Skill[]>("/api/skill");

export const useGetEducationsQuery = () => useZustandQuery<Education[]>("/api/education");

export const useGetExperiencesQuery = () => useZustandQuery<Experience[]>("/api/experience");

export const useGetSocialsQuery = () => useZustandQuery<Social[]>("/api/social");

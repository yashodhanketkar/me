import { useMemo } from "react";
import { Wrench } from "lucide-react";
import { ErrorMessage } from "@/components/common/error";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSkillsQuery } from "@/lib/services/resumeService";

type SkillMap = Record<string, string[]>;
type SkillItem = {
  category: keyof SkillMap;
  name: string;
};

export const ResumeSkills = () => {
  const { data, isError, isLoading } = useGetSkillsQuery();

  const skillGroups = useMemo(() => {
    if (!data) return [];

    const groups = data.reduce((acc, { category, name }: SkillItem) => {
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(name);
      return acc;
    }, {} as SkillMap);

    return Object.entries(groups);
  }, [data]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-24 rounded-md" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 rounded-md" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !data) return <ErrorMessage />;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Wrench className="h-4 w-4 text-amber-700 dark:text-emerald-400" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillGroups.map(([category, skills]) => (
          <div
            key={category}
            className="rounded-xl border border-border/80 bg-background/40 p-4 space-y-2.5"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-md font-normal text-xs bg-muted/70 text-foreground"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

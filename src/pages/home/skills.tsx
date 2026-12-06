import { Badge } from "@/components/ui/badge";
import { useGetSkillsQuery } from "@/context/services/resumeService";
import { PlaceHolder, SectionCollapsible } from "./wrapper";

export const Skills = () => {
  const { data, isLoading, isError } = useGetSkillsQuery();

  if (isLoading) return <PlaceHolder holderFor="Skills" />;
  if (isError || !data?.length) return null;

  return (
    <SectionCollapsible name="Skills" count={data.length} defaultOpen={false}>
      <div className="flex flex-wrap gap-2 rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm p-4">
        {data.map((skill) => (
          <Badge
            key={skill.id}
            variant="outline"
            className="rounded-lg bg-background/80 px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors hover:border-amber-500/50 dark:hover:border-emerald-500/50 hover:text-foreground"
          >
            {skill.name}
          </Badge>
        ))}
      </div>
    </SectionCollapsible>
  );
};

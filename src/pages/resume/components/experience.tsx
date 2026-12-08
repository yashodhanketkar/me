import { Briefcase } from "lucide-react";
import { ErrorMessage } from "@/components/common/error";
import { Skeleton } from "@/components/ui/skeleton";
import type { Experience } from "@/config/type";
import { useGetExperiencesQuery } from "@/lib/services/resumeService";

const ExperienceWrapper = ({ company, description, end, name, start }: Experience) => {
  return (
    <div className="group rounded-xl border border-border/80 bg-background/40 p-4 md:p-5 space-y-2 transition-colors hover:border-amber-500/40 dark:hover:border-emerald-500/40">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-base md:text-lg font-medium tracking-tight text-foreground capitalize">
            {name}
          </h3>
          <p className="text-sm font-medium text-amber-700 dark:text-emerald-400">{company}</p>
        </div>

        <span className="font-mono text-xs text-muted-foreground">
          {start} — {end}
        </span>
      </div>

      {description && (
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
};

export const ResumeExperience = () => {
  const { data: experienceList, isLoading, isError } = useGetExperiencesQuery();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-32 rounded-md" />
        <Skeleton className="h-28 w-full rounded-xl" />
        <Skeleton className="h-28 w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !experienceList) return <ErrorMessage />;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Briefcase className="h-4 w-4 text-amber-700 dark:text-emerald-400" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Experience
        </h2>
      </div>

      <div className="space-y-3">
        {experienceList.map((exp) => (
          <ExperienceWrapper key={exp.id} {...exp} />
        ))}
      </div>
    </section>
  );
};

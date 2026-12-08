import { GraduationCap } from "lucide-react";
import { ErrorMessage } from "@/components/common/error";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Education } from "@/config/type";
import { useGetEducationsQuery } from "@/lib/services/resumeService";

const EducationWrapper = ({ degree, end, grades, heading, unviersity }: Education) => {
  return (
    <div className="rounded-xl border border-border/80 bg-background/40 p-4 md:p-5 space-y-2 transition-colors hover:border-amber-500/40 dark:hover:border-emerald-500/40">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base md:text-lg font-medium tracking-tight text-foreground">
            {degree}
          </h3>
          <p className="text-sm text-muted-foreground">{unviersity}</p>
        </div>

        <div className="flex items-center gap-2">
          {grades && (
            <Badge
              variant="outline"
              className="rounded-full border-amber-500/30 dark:border-emerald-500/30 bg-amber-500/10 dark:bg-emerald-500/10 text-amber-700 dark:text-emerald-400 font-mono text-xs"
            >
              {grades}
            </Badge>
          )}
          <span className="font-mono text-xs text-muted-foreground">{end}</span>
        </div>
      </div>

      {heading && (
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 max-w-[65ch]">
          {heading}
        </p>
      )}
    </div>
  );
};

export const ResumeEducation = () => {
  const { data: educationList, isLoading, isError } = useGetEducationsQuery();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-32 rounded-md" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !educationList) return <ErrorMessage />;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <GraduationCap className="h-4 w-4 text-amber-700 dark:text-emerald-400" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Education
        </h2>
      </div>

      <div className="space-y-3">
        {educationList.map((edu) => (
          <EducationWrapper key={edu.id} {...edu} />
        ))}
      </div>
    </section>
  );
};

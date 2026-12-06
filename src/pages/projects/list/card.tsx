import { useMemo } from "react";
import { DateTime } from "luxon";
import { Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/config/type";

export const ProjectCard = ({ projectWork }: { projectWork: Project }) => {
  const start = useMemo(() => {
    const dt = DateTime.fromFormat(projectWork.start, "dd/MM/yyyy");
    return dt.isValid ? dt.year : "Unknown";
  }, [projectWork.start]);

  const end = useMemo(() => {
    const dt = DateTime.fromFormat(projectWork.end, "dd/MM/yyyy");
    return dt.isValid ? dt.year : "Ongoing";
  }, [projectWork.end]);

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm p-5 transition-all",
        "hover:border-amber-500/50 dark:hover:border-emerald-500/50 hover:shadow-sm",
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              to={`${projectWork.id}`}
              className="inline-flex items-center gap-1 text-lg font-medium tracking-tight text-card-foreground group-hover:text-amber-700 dark:group-hover:text-emerald-400 transition-colors truncate"
            >
              <span className="truncate">{projectWork.name}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
            </Link>

            {projectWork.featured && (
              <span
                title="Featured Project"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 dark:bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-emerald-400"
              >
                <Star className="h-3 w-3 fill-current" />
              </span>
            )}
          </div>

          <span className="shrink-0 font-mono text-xs text-muted-foreground pt-1">
            {start} — {end}
          </span>
        </div>

        <p
          title={projectWork.description}
          className="mt-2.5 text-sm leading-relaxed text-muted-foreground line-clamp-2"
        >
          {projectWork.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-border/80 flex items-center justify-between">
        <Link
          to={`${projectWork.id}`}
          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          View details →
        </Link>

        {projectWork.source && (
          <a
            href={projectWork.source}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${projectWork.name} source code`}
            title="View Source on GitHub"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-8 gap-1.5 rounded-lg text-xs",
            )}
          >
            <img src="/images/logo/github.svg" alt="GitHub" className="h-3.5 w-3.5 dark:invert" />
            <span>Source</span>
          </a>
        )}
      </div>
    </article>
  );
};

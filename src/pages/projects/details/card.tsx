import { useMemo } from "react";
import { DateTime } from "luxon";
import { ArrowUpRight, Calendar, ExternalLink, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/config/type";
import { BreadcrumbGen } from "@/components/breadcrumbGen";

export const ProjectDetails = ({ projectWork }: { projectWork: Project }) => {
  const start = useMemo(() => {
    const dt = DateTime.fromFormat(projectWork.start, "dd/MM/yyyy");
    return dt.isValid ? dt.year : "Unknown";
  }, [projectWork.start]);

  const end = useMemo(() => {
    const dt = DateTime.fromFormat(projectWork.end, "dd/MM/yyyy");
    return dt.isValid ? dt.year : "Ongoing";
  }, [projectWork.end]);

  return (
    <article className="max-w-5xl mx-auto px-6 py-12">
      <BreadcrumbGen
        items={[
          { title: "Home", url: "/" },
          { title: "Projects", url: "/projects" },
          { title: projectWork.name },
        ]}
      />

      <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-sm p-6 md:p-8 space-y-6 mt-8">
        <header className="space-y-3 border-b border-border/80 pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground capitalize">
              {projectWork.name}
            </h1>

            {projectWork.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 dark:bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-emerald-400">
                <Star className="h-3 w-3 fill-current" />
                <span>Featured</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {start} — {end}
              </span>
            </div>

            {projectWork.source && (
              <a
                href={projectWork.source}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 gap-2 rounded-lg text-xs",
                )}
              >
                <img
                  src="/images/logo/github.svg"
                  alt="GitHub"
                  className="h-3.5 w-3.5 dark:invert"
                />
                <span>View Source</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            )}
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Overview
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-foreground/90 whitespace-pre-line">
            {projectWork.description}
          </p>
        </section>

        {projectWork.links && projectWork.links.length > 0 && (
          <section className="space-y-3 border-t border-border/80 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              External Links &amp; References
            </h2>
            <ul className="space-y-2">
              {projectWork.links.map((link, i) => (
                <li key={link}>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/60 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-amber-500/50 dark:hover:border-emerald-500/50 hover:text-foreground"
                  >
                    <span className="truncate font-mono text-xs">
                      <span className="mr-2 text-amber-700 dark:text-emerald-400 font-semibold">
                        [{i + 1}]
                      </span>
                      {link}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
};

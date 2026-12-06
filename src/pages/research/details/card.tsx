import { useMemo } from "react";
import { DateTime } from "luxon";
import { ArrowLeft, ArrowUpRight, BookOpen, Calendar, FileText, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Research } from "@/config/type";
import { BreadcrumbGen } from "@/components/breadcrumbGen";

export const ResearchDetails = ({ research }: { research: Research }) => {
  const year = useMemo(() => {
    const dt = DateTime.fromFormat(research.date, "MM, yyyy");
    return dt.isValid ? dt.year : research.date;
  }, [research.date]);

  const cleanDoi = useMemo(
    () => research.doi?.replace(/^https?:\/\/doi\.org\//i, "").trim(),
    [research.doi],
  );

  const abstractText = research.abstract || research.description;

  return (
    <article className="max-w-5xl mx-auto px-6 py-12">
      <BreadcrumbGen
        items={[
          { title: "Home", url: "/" },
          { title: "Publications", url: "/research" },
          { title: cleanDoi },
        ]}
      />
      <div className="mb-8">
        <Link
          to="/research"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Publications</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-sm p-6 md:p-8 space-y-6">
        <header className="space-y-4 border-b border-border/80 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="rounded-full border-amber-500/30 dark:border-emerald-500/30 bg-amber-500/10 dark:bg-emerald-500/10 text-amber-700 dark:text-emerald-400 font-medium text-xs"
            >
              <BookOpen className="mr-1.5 h-3 w-3" />
              {research.journal}
            </Badge>

            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{year}</span>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground capitalize leading-snug">
            {research.name}
          </h1>

          {research.authors?.length > 0 && (
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Users className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{research.authors.join(", ")}</span>
            </div>
          )}

          {cleanDoi && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="break-all">DOI: {cleanDoi}</span>
              </div>

              <a
                href={`https://doi.org{cleanDoi}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 gap-1.5 rounded-lg text-xs",
                )}
              >
                <span>Read Publication</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </div>
          )}
        </header>

        {abstractText && (
          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Abstract
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-foreground/90 whitespace-pre-line">
              {abstractText}
            </p>
          </section>
        )}
      </div>
    </article>
  );
};

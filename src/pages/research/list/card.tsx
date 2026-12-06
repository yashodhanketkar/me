import { memo, useMemo } from "react";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Research } from "@/config/type";

export const ResearchCard = memo(({ research }: { research: Research }) => {
  const formattedAuthors = useMemo(() => research.authors.join(", "), [research.authors]);

  const formattedDate = useMemo(() => research.date.toLowerCase(), [research.date]);

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm p-5 md:p-6 transition-all",
        "hover:border-amber-500/50 dark:hover:border-emerald-500/50 hover:shadow-sm",
      )}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant="outline"
            className="rounded-full border-amber-500/30 dark:border-emerald-500/30 bg-amber-500/10 dark:bg-emerald-500/10 text-amber-700 dark:text-emerald-400 font-medium text-xs"
          >
            <BookOpen className="mr-1.5 h-3 w-3" />
            {research.journal}
          </Badge>

          <span className="font-mono text-xs capitalize text-muted-foreground">
            {formattedDate}
          </span>
        </div>

        <div>
          <Link
            to={research.id}
            className="inline-flex items-start gap-1.5 text-lg md:text-xl font-medium tracking-tight text-card-foreground capitalize group-hover:text-amber-700 dark:group-hover:text-emerald-400 transition-colors"
          >
            <span>{research.name}</span>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
          </Link>

          <p className="mt-1 text-xs md:text-sm text-muted-foreground">{formattedAuthors}</p>
        </div>

        <p
          title={research.description}
          className="text-sm leading-relaxed text-muted-foreground line-clamp-2"
        >
          {research.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-border/80 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={research.id}
          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Read abstract →
        </Link>

        {research.doi && (
          <a
            href={`https://doi.org{research.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`DOI ${research.doi}`}
            title={`Open DOI: ${research.doi}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-8 max-w-full gap-1.5 rounded-lg font-mono text-xs",
            )}
          >
            <span className="truncate">DOI: {research.doi}</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
          </a>
        )}
      </div>
    </article>
  );
});

ResearchCard.displayName = "ResearchCard";

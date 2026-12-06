import { useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { Project, Research } from "@/config/type";

type Featured = Project | Research;

type Props<T extends Featured> = {
  data: T[] | undefined;
  isError: boolean;
  isLoading: boolean;
  name: string;
  defaultOpen?: boolean;
};

export const SectionCollapsible = ({
  name,
  count,
  defaultOpen = false,
  children,
}: {
  name: string;
  count?: number;
  defaultOpen?: boolean;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="max-w-3xl mx-auto px-6 py-4">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm px-4 py-3 text-left transition-colors hover:border-amber-500/40 dark:hover:border-emerald-500/40 hover:bg-muted/50">
          <div className="flex items-center gap-2.5">
            <ChevronRight
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:text-amber-600 dark:group-hover:text-emerald-400",
                open && "rotate-90",
              )}
            />
            <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {name}
            </span>
          </div>

          {typeof count === "number" && (
            <span className="rounded-full bg-amber-500/15 dark:bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-emerald-400">
              {count}
            </span>
          )}
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-3">{children}</CollapsibleContent>
      </Collapsible>
    </section>
  );
};

export const FeaturedElement = <T extends Featured>({
  data,
  isError,
  isLoading,
  name,
  defaultOpen = false,
}: Props<T>) => {
  if (isLoading) return <PlaceHolder holderFor={name} />;
  if (isError || !data?.length) return null;

  const featured = data.filter((item) => item.featured);
  if (!featured.length) return null;

  return (
    <SectionCollapsible name={name} count={featured.length} defaultOpen={defaultOpen}>
      <div className="grid grid-cols-1 gap-3">
        {featured.map((item) => (
          <div
            key={item.id}
            className="group rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm p-4 transition-all hover:border-amber-500/50 dark:hover:border-emerald-500/50"
          >
            <h3 className="text-base font-medium text-card-foreground group-hover:text-amber-700 dark:group-hover:text-emerald-400 transition-colors">
              {item.name}
            </h3>
            {item.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </SectionCollapsible>
  );
};

export const PlaceHolder = ({ holderFor }: { holderFor: string }) => {
  return (
    <div aria-label={`Loading ${holderFor}`} className="max-w-3xl mx-auto px-6 py-4">
      <div className="flex items-center justify-between rounded-xl border border-border/60 px-4 py-3">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-5 w-8 rounded-full" />
      </div>
    </div>
  );
};

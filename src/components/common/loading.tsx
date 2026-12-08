import { Loader2 } from "lucide-react";

export const LoadingMessage = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3 px-6 text-center"
    >
      <Loader2 className="h-6 w-6 animate-spin text-amber-700 dark:text-emerald-400" />
      <p className="text-sm font-medium text-muted-foreground">Content is loading, please wait!</p>
    </div>
  );
};

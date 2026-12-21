import { AlertCircle } from "lucide-react";

export const ErrorMessage = ({ custom }: { custom?: string }) => {
  const message = custom ?? "Something went wrong, please try again later!";

  return (
    <div
      role="alert"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3 px-6 text-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
        <AlertCircle className="h-5 w-5" />
      </div>
      <p className="max-w-md text-sm font-medium text-muted-foreground">{message}</p>
    </div>
  );
};

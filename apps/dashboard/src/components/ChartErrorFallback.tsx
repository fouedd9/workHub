import type { FallbackProps } from "react-error-boundary";
import { Button } from "@workhub/ui";

export default function ChartErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps) {
  // Ton code ici
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";
  return (
    <div className=" bg-amber-100 shadow-lg shadow-cyan-500/20 p-8 flex  w-xs h-fit flex-col items-center justify-center gap-6">
      <h2 className="text-3xl font-bold">Chart unavailable</h2>

      <p className="text-gray-500">{message}</p>

      <Button onClick={() => resetErrorBoundary()} variant="primary">
        Try againd
      </Button>
    </div>
  );
}

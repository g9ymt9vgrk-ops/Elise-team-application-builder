"use client";

import { useEffect } from "react";

// Baseline error boundary: a render error inside a route shows a recoverable screen
// instead of a blank page. `reset` re-renders the segment without a full reload.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      role="alert"
      className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <h1 className="text-balance text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="max-w-md text-pretty text-muted-foreground">
        An unexpected error interrupted this page. You can try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Try again
      </button>
    </main>
  );
}

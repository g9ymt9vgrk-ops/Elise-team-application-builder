import Link from "next/link";

// Baseline 404 so a mistyped URL never lands on Next's unstyled default. The design
// pass may restyle it; keep a visible way back home.
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-balance text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-md text-pretty text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Back to home
      </Link>
    </main>
  );
}

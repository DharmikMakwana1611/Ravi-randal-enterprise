export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div
          className="size-10 animate-spin rounded-full border-2 border-border border-t-accent"
          role="status"
          aria-label="Loading"
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Loading
        </p>
      </div>
    </div>
  );
}

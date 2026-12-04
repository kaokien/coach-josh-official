export default function BlueprintLoading() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      {/* Skeleton Nav */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4 md:px-12">
        <div className="h-7 w-36 animate-pulse rounded-lg bg-[var(--bg-subtle)]" />
        <div className="h-9 w-24 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
      </div>

      {/* Skeleton Content Area */}
      <div className="mx-auto max-w-4xl px-6 py-16 md:px-12">
        <div className="mb-4 h-12 w-[60%] animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
        <div className="mb-12 h-5 w-[40%] animate-pulse rounded bg-[var(--bg-subtle)]" />

        <div className="space-y-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="h-4 w-full animate-pulse rounded bg-[var(--bg-subtle)]" />
              <div className="h-4 w-[90%] animate-pulse rounded bg-[var(--bg-subtle)]" />
              <div className="h-4 w-[80%] animate-pulse rounded bg-[var(--bg-subtle)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

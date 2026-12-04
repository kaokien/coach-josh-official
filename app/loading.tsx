export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      {/* Skeleton Nav */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4 md:px-12">
        <div className="h-7 w-36 animate-pulse rounded-lg bg-[var(--bg-subtle)]" />
        <div className="hidden md:flex gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-4 w-20 animate-pulse rounded bg-[var(--bg-subtle)]" />
          ))}
        </div>
        <div className="h-9 w-24 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
      </div>

      {/* Skeleton Hero */}
      <div className="relative min-h-[70vh] px-6 py-24 md:px-16 max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <div className="mb-6 h-6 w-52 animate-pulse rounded-full bg-[#c9a747]/15" />
          <div className="mb-4 h-16 w-[75%] animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
          <div className="mb-8 h-16 w-[55%] animate-pulse rounded-xl bg-[#c9a747]/15" />
          <div className="mb-3 h-5 w-[85%] animate-pulse rounded bg-[var(--bg-subtle)]" />
          <div className="mb-8 h-5 w-[65%] animate-pulse rounded bg-[var(--bg-subtle)]" />
          <div className="flex gap-4">
            <div className="h-12 w-40 animate-pulse rounded-full bg-[#c9a747]/25" />
            <div className="h-12 w-40 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Scholarships — Hunter" };

export default function ScholarshipsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Scholarships</h1>
        <p className="text-muted-foreground">
          Matched opportunities based on your profile and success patterns.
        </p>
      </div>

      {/* Filter tabs placeholder */}
      <div className="flex gap-2">
        {["All", "Best Match", "Deadline Soon", "Applied"].map((tab) => (
          <button
            key={tab}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-accent first:bg-primary first:text-primary-foreground first:border-primary"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Scholarship cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-card p-5 space-y-3 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="h-4 w-32 rounded bg-muted animate-pulse" />
              <div className="h-5 w-16 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center px-2">
                95% match
              </div>
            </div>
            <div className="h-3 w-full rounded bg-muted animate-pulse" />
            <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
            <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
              <span>Deadline: TBD</span>
              <span>$0,000</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

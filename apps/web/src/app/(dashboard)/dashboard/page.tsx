import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — Hunter" };

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Your Roadmap</h1>
        <p className="text-muted-foreground">
          Track your scholarship journey with a personalized Scrum-board.
        </p>
      </div>

      {/* Scrum board columns placeholder */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {["Backlog", "In Progress", "Review", "Done"].map((col) => (
          <div
            key={col}
            className="rounded-xl border border-border bg-card p-4 space-y-3 min-h-[400px]"
          >
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {col}
            </h2>
            <div className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground text-center">
              Tasks will appear here
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

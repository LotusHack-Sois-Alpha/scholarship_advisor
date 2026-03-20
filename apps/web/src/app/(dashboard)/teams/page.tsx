import type { Metadata } from "next";

export const metadata: Metadata = { title: "Teams — Hunter" };

export default function TeamsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Extracurricular Teams</h1>
        <p className="text-muted-foreground">
          Collaborate with compatible candidates to strengthen your application profiles.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* My Teams */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-semibold">My Teams</h2>
          <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            You haven&apos;t joined any teams yet.
            <br />
            Browse suggested teams below.
          </div>
        </div>

        {/* Suggested Teams */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-semibold">Suggested Teams</h2>
          <div className="space-y-3">
            {[
              { name: "STEM Research Group", members: 4, match: "92%" },
              { name: "Community Leaders", members: 6, match: "87%" },
              { name: "Arts & Culture Initiative", members: 3, match: "81%" },
            ].map((team) => (
              <div
                key={team.name}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div>
                  <p className="text-sm font-medium">{team.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {team.members} members
                  </p>
                </div>
                <span className="text-xs font-medium text-primary">
                  {team.match} fit
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Profile — Hunter" };

export default function ProfilePage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Student Profile</h1>
        <p className="text-muted-foreground">
          Your academic profile, activities, and development roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile summary */}
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-1">
          <h2 className="mb-4 font-semibold">Profile Summary</h2>
          <div className="space-y-3">
            {["GPA", "Grade Level", "Field of Interest", "Target Schools"].map(
              (field) => (
                <div key={field} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{field}</span>
                  <span className="font-medium text-muted-foreground/50">—</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Checklist */}
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Profile Checklist</h2>
          <div className="space-y-2">
            {[
              "Complete academic information",
              "Add extracurricular activities",
              "Upload recommendation letters",
              "Write personal statement",
              "Set scholarship targets",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"
              >
                <div className="h-4 w-4 rounded border border-border" />
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

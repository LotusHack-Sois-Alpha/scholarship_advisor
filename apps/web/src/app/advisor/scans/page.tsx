import type { Metadata } from "next";
import { FileStack, ListChecks, Sparkles } from "lucide-react";
import { StudentProfileScanForm } from "@/components/forms/student-profile-scan-form";

export const metadata: Metadata = {
  title: "Profile Scans | Hunter",
  description:
    "Upload multiple student documents and generate an actionable scholarship profile analysis.",
};

const highlights = [
  {
    icon: FileStack,
    title: "Multiple uploads",
    description:
      "Combine resumes, essays, transcripts, activity sheets, and consultant notes in one review.",
  },
  {
    icon: Sparkles,
    title: "Clear strengths and gaps",
    description:
      "Generate readable explanations that show what is already working and where the profile is thin.",
  },
  {
    icon: ListChecks,
    title: "Actionable next steps",
    description:
      "Turn the analysis into concrete tasks the student can complete to improve future applications.",
  },
];

export default function ProfileScansPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[radial-gradient(circle_at_top_left,_rgba(8,145,178,0.12),_transparent_38%),linear-gradient(180deg,_#f8fafc_0%,_#eef6ff_100%)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
          <div className="space-y-5">
            <span className="inline-flex rounded-full border border-cyan-200 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 backdrop-blur">
              Student profile scanner
            </span>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Upload student materials and turn them into a scholarship
                improvement plan.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                This workflow sends the submitted profile information to OpenAI,
                surfaces clear strengths and weaknesses, and recommends the next
                tasks a student should complete to build a stronger application.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/80 bg-white/80 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-cyan-50 p-3 text-cyan-700">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <StudentProfileScanForm />
      </div>
    </div>
  );
}

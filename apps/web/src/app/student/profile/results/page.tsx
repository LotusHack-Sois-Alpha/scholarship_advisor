import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertCircle,
  BadgeDollarSign,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  MapPin,
  Settings,
  Zap,
} from "lucide-react";
import { StudentProfileRadarCard } from "@/components/views/student-profile-radar-card";

export const metadata = {
  title: "Profile Results - Student Dashboard",
};

const insightRows = [
  {
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
    label: "Transcripts Verified",
    value: "Done",
    valueClass: "text-emerald-700",
  },
  {
    icon: <AlertCircle className="h-4 w-4 text-red-600" />,
    label: "Recommendation Letters",
    value: "Missing 2",
    valueClass: "text-red-600",
  },
  {
    icon: <Zap className="h-4 w-4 text-cyan-700" />,
    label: "Filing Speed",
    value: "Top 10%",
    valueClass: "text-cyan-700",
  },
];

const recentMatches = [
  { name: "Global Leaders Grant", score: "98%" },
  { name: "STEM Innovators Fund", score: "92%" },
];

export default function StudentProfileResultsPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-2 lg:block">
          <div className="space-y-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <h2 className="text-2xl font-semibold leading-tight text-slate-900">
                Scholarship Journey
              </h2>
              <p className="mt-3 text-sm font-semibold text-slate-700">
                Profile Strength: 85%
              </p>
              <div className="mt-2 h-2 rounded-full bg-slate-200">
                <div className="h-full w-[85%] rounded-full bg-emerald-700" />
              </div>
            </div>

            <nav className="space-y-1">
              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100">
                <ClipboardList className="h-4 w-4" />
                Tasks
              </button>
              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100">
                <Bookmark className="h-4 w-4" />
                Saved Scholarships
              </button>
              <button className="flex w-full items-center gap-2 rounded-lg bg-blue-100 px-3 py-2 text-left text-sm font-semibold text-blue-700">
                <Settings className="h-4 w-4" />
                Account Settings
              </button>
            </nav>

            <Card className="border-blue-100 bg-blue-50 shadow-none">
              <CardContent className="space-y-3 p-4">
                <p className="text-xs font-semibold text-blue-700">
                  Maximize your potential
                </p>
                <Button className="h-8 w-full bg-blue-700 text-xs font-semibold hover:bg-blue-800">
                  Upgrade to Premium
                </Button>
              </CardContent>
            </Card>
          </div>
        </aside>

        <section className="space-y-6 lg:col-span-7">
          <div className="space-y-3 pt-1">
            <Badge className="rounded-md bg-teal-100 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700 hover:bg-teal-100">
              Candidate Profile
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Your Scholarship Identity
            </h1>
            <p className="max-w-3xl text-lg text-slate-600">
              Let&apos;s refine your academic narrative. The more details you
              provide, the more precise our AI-matching becomes for top-tier
              awards.
            </p>
          </div>

          <StudentProfileRadarCard />

          <Card className="border-slate-200 bg-slate-50 shadow-none">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-slate-900 md:text-4xl">
                Mission & Future Vision
              </CardTitle>
              <CardDescription className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Quick Summary
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <blockquote className="rounded-xl bg-white p-4 text-sm italic leading-relaxed text-slate-700">
                "A dedicated honors student passionate about sustainable urban
                planning and community development. Seeking opportunities to
                bridge the gap between architectural innovation and
                environmental justice."
              </blockquote>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-100 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    <GraduationCap className="h-4 w-4" />
                    Target Degree
                  </div>
                  <p className="font-semibold text-slate-800">
                    Master of Science
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-200 bg-cyan-100 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700">
                    <MapPin className="h-4 w-4" />
                    Region Goal
                  </div>
                  <p className="font-semibold text-slate-800">European Union</p>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-100 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                    <BadgeDollarSign className="h-4 w-4" />
                    Funding Goal
                  </div>
                  <p className="font-semibold text-slate-800">$45,000 / yr</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <aside className="space-y-5 lg:col-span-3">
          <Card className="border-slate-200 bg-slate-50 shadow-none">
            <CardContent className="space-y-3 p-6">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-slate-200 border-t-emerald-700">
                <span className="text-3xl font-bold text-slate-900">85</span>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-emerald-700">
                  Strong
                </p>
                <p className="text-sm text-slate-500">
                  Profile Competitiveness
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50 shadow-none">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900">
                Profile Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {insightRows.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2"
                >
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <span className={`text-xs font-semibold ${item.valueClass}`}>
                    {item.value}
                  </span>
                </div>
              ))}

              <Button
                variant="outline"
                className="mt-2 w-full border-slate-200 bg-white text-blue-700 hover:bg-blue-50"
              >
                View Eligibility Analysis
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 bg-blue-700 text-white shadow-none">
            <CardHeader className="space-y-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                <CardTitle className="text-2xl font-bold">
                  Editorial Tip
                </CardTitle>
              </div>
              <CardDescription className="text-blue-100">
                "Committees look for storytelling. Instead of just listing
                &apos;Volunteer&apos;, describe the impact you made on a single
                individual."
              </CardDescription>
            </CardHeader>
            <CardContent>
              <button className="text-sm font-semibold text-blue-100 underline underline-offset-4">
                Read more strategies
              </button>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50 shadow-none">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900">
                Recent Matches
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentMatches.map((match) => (
                <div
                  key={match.name}
                  className="flex items-start gap-3 rounded-lg bg-white p-3"
                >
                  <div className="mt-1 h-8 w-8 rounded-md bg-slate-200" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-slate-800">
                      {match.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Match Score: {match.score}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 border-t border-slate-200 pt-10 sm:flex-row">
        <Button className="h-11 min-w-64 rounded-xl bg-blue-700 px-8 font-semibold hover:bg-blue-800">
          Finalize & Save Profile
        </Button>
        <Button
          variant="outline"
          className="h-11 min-w-52 rounded-xl border-slate-200 bg-white px-8 font-semibold text-blue-700 hover:bg-blue-50"
        >
          Export Resume (PDF)
        </Button>
      </div>
    </div>
  );
}

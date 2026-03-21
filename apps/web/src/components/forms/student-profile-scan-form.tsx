"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  ProfileScanFormState,
  submitStudentProfileScan,
} from "@/app/advisor/scans/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const initialProfileScanFormState: ProfileScanFormState = {
  status: "idle",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      className="w-full sm:w-auto"
      size="lg"
      type="submit"
      disabled={pending}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Scanning profile
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate profile analysis
        </>
      )}
    </Button>
  );
}

function priorityClasses(priority: "high" | "medium" | "low") {
  if (priority === "high") {
    return "border-red-200 bg-red-50 text-red-700";
  }

  if (priority === "medium") {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  return "border-emerald-200 bg-emerald-50 text-emerald-700";
}

export function StudentProfileScanForm() {
  const [state, formAction] = useFormState(
    submitStudentProfileScan,
    initialProfileScanFormState,
  );
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <Card className="border-white/80 bg-white/90 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.4)] backdrop-blur">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl text-slate-950">
            Student profile intake
          </CardTitle>
          <CardDescription className="text-sm leading-6 text-slate-600">
            Add the student context, then upload multiple supporting files for a
            single scholarship readiness review.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={formAction}
            className="space-y-6"
            encType="multipart/form-data"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studentName">Student name</Label>
                <Input
                  id="studentName"
                  name="studentName"
                  defaultValue="Avery Johnson"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradeLevel">Grade level</Label>
                <Input
                  id="gradeLevel"
                  name="gradeLevel"
                  defaultValue="Grade 12 / Incoming freshman"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetScholarships">Target scholarships</Label>
                <Input
                  id="targetScholarships"
                  name="targetScholarships"
                  defaultValue="Fulbright, merit scholarships, STEM awards"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="intendedMajors">Intended majors</Label>
                <Input
                  id="intendedMajors"
                  name="intendedMajors"
                  defaultValue="Computer science, public policy"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background">Student background</Label>
              <Textarea
                id="background"
                name="background"
                defaultValue="Summarize academic performance, extracurriculars, awards, volunteer work, and current application goals."
                rows={5}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultantNotes">Consultant notes</Label>
              <Textarea
                id="consultantNotes"
                name="consultantNotes"
                defaultValue="Add any context about deadlines, weak areas, or the strategy you want the analysis to consider."
                rows={4}
              />
            </div>

            <div className="space-y-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50/80 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <Label htmlFor="documents">Supporting documents</Label>
                  <p className="text-sm leading-6 text-slate-600">
                    Upload up to 5 files. PDF, DOC, DOCX, TXT, MD, and RTF are a
                    good fit for this first version.
                  </p>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  Multiple upload
                </Badge>
              </div>
              <Input
                id="documents"
                name="documents"
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.txt,.md,.rtf"
                onChange={(event) =>
                  setSelectedFiles(Array.from(event.target.files ?? []))
                }
              />
              {selectedFiles.length > 0 ? (
                <div className="grid gap-2 rounded-2xl bg-white p-4">
                  {selectedFiles.map((file) => (
                    <div
                      key={`${file.name}-${file.size}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-3 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-xl bg-cyan-50 p-2 text-cyan-700">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900">
                            {file.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Upload className="h-4 w-4 shrink-0 text-slate-400" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {state.message ? (
              <div
                className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${
                  state.status === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                }`}
              >
                {state.status === "error" ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <p>{state.message}</p>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-slate-500">
                The analysis focuses on readiness, gaps, and practical next
                steps for students and consultants.
              </p>
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-slate-950 text-white shadow-[0_20px_70px_-35px_rgba(2,6,23,0.8)]">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">Analysis output</CardTitle>
          <CardDescription className="text-slate-300">
            The generated review will explain what is strong, what is missing,
            and which tasks should happen next.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {state.analysis ? (
            <>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Summary
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-100">
                  {state.analysis.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    Strengths
                  </p>
                  <div className="mt-3 grid gap-3">
                    {state.analysis.strengths.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4"
                      >
                        <p className="text-sm font-semibold text-emerald-100">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-200">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                    Weaknesses
                  </p>
                  <div className="mt-3 grid gap-3">
                    {state.analysis.weaknesses.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4"
                      >
                        <p className="text-sm font-semibold text-amber-100">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-200">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                    Recommended actions
                  </p>
                  <div className="mt-3 grid gap-3">
                    {state.analysis.recommendedActions.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-white">
                            {item.title}
                          </p>
                          <span
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${priorityClasses(
                              item.priority,
                            )}`}
                          >
                            {item.priority}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-200">
                          {item.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-8 text-center">
              <div className="mx-auto inline-flex rounded-2xl bg-white/5 p-4 text-cyan-300">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                Waiting for a profile scan
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Submit the intake form and uploaded files to receive a
                structured analysis with strengths, weaknesses, and next-step
                tasks.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

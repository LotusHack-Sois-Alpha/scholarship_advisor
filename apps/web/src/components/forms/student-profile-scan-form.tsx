"use client";

import { useState, useEffect, useMemo } from "react";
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

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { TrendingUp, Save } from "lucide-react";
import { apiRequest } from "@/app/api/apiRequest";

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
      className="w-full sm:w-auto text-white"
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

function ProfileStrengthGauge({ score }: { score: number }) {
  const radius = 60;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative w-[140px] h-[80px] overflow-hidden">
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke="#10b981"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-end justify-center pb-1">
          <span className="text-3xl font-bold">{score}</span>
        </div>
      </div>
      <div className="text-center mt-2">
        <div className="text-xl font-semibold text-emerald-500">Strong</div>
        <div className="text-sm text-slate-400">Profile Competitiveness</div>
      </div>
    </div>
  );
}

export function StudentProfileScanForm({ initialData }: { initialData?: any }) {
  const [state, formAction] = useFormState(
    submitStudentProfileScan.bind(null, initialData?.uploadedFiles || []),
    initialProfileScanFormState,
  );
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  console.log('upload ', initialData.uploadedFiles)
  // Show previous analysis if available unless a new scan has completed
  const analysis = useMemo(() => {
    return (
      state.analysis ||
      (initialData?.aiAnalysisSummary
        ? {
            summary: initialData.aiAnalysisSummary,
            strengths: initialData.aiAnalysisStrengths || [],
            weaknesses: initialData.aiAnalysisWeaknesses || [],
            recommendedActions: initialData.aiAnalysisRecommendedActions || [],
            profileStrength: initialData.profileStrength,
            academicScore: initialData.academicScore,
            leadershipScore: initialData.leadershipScore,
            impactScore: initialData.impactScore,
            consistencyScore: initialData.consistencyScore,
            researchScore: initialData.researchScore,
            communicationScore: initialData.communicationScore,
          }
        : null)
    );
  }, [state.analysis, initialData]);

  const [editedAnalysis, setEditedAnalysis] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Sync edited analysis
  useEffect(() => {
    if (state.analysis) {
      setEditedAnalysis(state.analysis);
    } else if (analysis && !editedAnalysis) {
      setEditedAnalysis(analysis);
    }
  }, [state.analysis, analysis]);

  const handleAnalysisChange = (key: string, value: any) => {
    setEditedAnalysis({ ...editedAnalysis, [key]: value });
  };

  const handleItemChange = (
    key: string,
    index: number,
    field: string,
    value: string,
  ) => {
    const newItems = [...(editedAnalysis[key] || [])];
    if (typeof newItems[index] === "string") {
      newItems[index] = JSON.parse(newItems[index]);
    }
    newItems[index] = { ...newItems[index], [field]: value };
    handleAnalysisChange(key, newItems);
  };

  const saveAnalysis = async () => {
    try {
      setIsSaving(true);
      await apiRequest("/profile/me", {
        method: "POST",
        body: JSON.stringify({
          aiAnalysisSummary: editedAnalysis.summary,
          aiAnalysisStrengths: editedAnalysis.strengths.map((s: any) =>
            typeof s === "string" ? s : JSON.stringify(s),
          ),
          aiAnalysisWeaknesses: editedAnalysis.weaknesses.map((w: any) =>
            typeof w === "string" ? w : JSON.stringify(w),
          ),
          aiAnalysisRecommendedActions: editedAnalysis.recommendedActions.map(
            (a: any) => (typeof a === "string" ? a : JSON.stringify(a)),
          ),
          profileStrength:
            editedAnalysis.profileStrength ??
            analysis?.profileStrength ??
            initialData?.profileStrength,
          academicScore:
            editedAnalysis.academicScore ??
            analysis?.academicScore ??
            initialData?.academicScore,
          leadershipScore:
            editedAnalysis.leadershipScore ??
            analysis?.leadershipScore ??
            initialData?.leadershipScore,
          impactScore:
            editedAnalysis.impactScore ??
            analysis?.impactScore ??
            initialData?.impactScore,
          consistencyScore:
            editedAnalysis.consistencyScore ??
            analysis?.consistencyScore ??
            initialData?.consistencyScore,
          researchScore:
            editedAnalysis.researchScore ??
            analysis?.researchScore ??
            initialData?.researchScore,
          communicationScore:
            editedAnalysis.communicationScore ??
            analysis?.communicationScore ??
            initialData?.communicationScore,
        }),
      });
      setSaveMessage({ type: "success", text: "Analysis saved successfully!" });
    } catch (e) {
      setSaveMessage({ type: "error", text: "Failed to save analysis." });
    } finally {
      setIsSaving(false);
    }
  };

  // Derive scores safely
  const currentScores = editedAnalysis || analysis || initialData || {};
  const profileStrength = currentScores.profileStrength;
  const radarData = [
    { category: "Academic", score: currentScores.academicScore },
    { category: "Leadership", score: currentScores.leadershipScore },
    { category: "Impact", score: currentScores.impactScore },
    { category: "Consistency", score: currentScores.consistencyScore },
    { category: "Research", score: currentScores.researchScore },
    {
      category: "Communication",
      score: currentScores.communicationScore,
    },
  ];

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
                  placeholder="Full name"
                  defaultValue={initialData?.studentName}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradeLevel">Grade level</Label>
                <Input
                  id="gradeLevel"
                  name="gradeLevel"
                  placeholder="Grade 12 / Incoming freshman"
                  defaultValue={initialData?.gradeLevel}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetScholarships">Target scholarships</Label>
                <Input
                  id="targetScholarships"
                  name="targetScholarships"
                  placeholder="Fulbright, merit scholarships, STEM awards"
                  defaultValue={initialData?.targetScholarships}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="intendedMajors">Intended majors</Label>
                <Input
                  id="intendedMajors"
                  name="intendedMajors"
                  placeholder="Computer science, public policy"
                  defaultValue={initialData?.intendedMajors}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background">Student background</Label>
              <Textarea
                id="background"
                name="background"
                placeholder="Summarize academic performance, extracurriculars, awards, volunteer work, and current application goals."
                defaultValue={initialData?.background}
                rows={5}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultantNotes">Consultant notes</Label>
              <Textarea
                id="consultantNotes"
                name="consultantNotes"
                placeholder="Add any specific concerns, focus areas, or context you want the analysis to consider."
                defaultValue={initialData?.consultantNotes}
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
                <Badge variant="secondary" className="shrink-0 text-white">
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
              {/* Display already uploaded files if any */}
              {initialData?.uploadedFiles?.length > 0 &&
                selectedFiles.length === 0 && (
                  <div className="grid gap-2 rounded-2xl bg-white p-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                      Previously Uploaded Files
                    </p>
                    {initialData.uploadedFiles.map(
                      (fileStr: string, idx: number) => {
                        let filename = fileStr;
                        let base64Data = null;
                        let mimeType = "application/octet-stream";
                        try {
                          const parsed = JSON.parse(fileStr);
                          if (parsed.filename) {
                            filename = parsed.filename;
                            base64Data = parsed.base64Data;
                            mimeType = parsed.mimeType || mimeType;
                          }
                        } catch (e) {
                          // legacy string filename
                        }

                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-3 py-2"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="rounded-xl bg-cyan-50 p-2 text-cyan-700">
                                <FileText className="h-4 w-4" />
                              </div>
                              <div className="min-w-0 flex items-center gap-3">
                                <p className="truncate text-sm font-medium text-slate-900">
                                  {filename}
                                </p>
                                {base64Data && (
                                  <a
                                    href={`data:${mimeType};base64,${base64Data}`}
                                    download={filename}
                                    className="text-xs text-blue-600 hover:underline cursor-pointer"
                                  >
                                    Download
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      },
                    )}
                  </div>
                )}

              {/* Display currently selected files */}
              {selectedFiles.length > 0 ? (
                <div className="grid gap-2 rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                    Files to Upload
                  </p>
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
            Review and edit the generated analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {editedAnalysis ? (
            <>
              {/* Top Widgets: Gauge & Radar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                <div className="col-span-1 flex items-center justify-center">
                  <ProfileStrengthGauge score={profileStrength} />
                </div>
                <div className="col-span-2">
                  <ChartContainer
                    config={{ score: { label: "Score", color: "#10b981" } }}
                    className="flex-1 mx-auto max-h-[220px]"
                  >
                    <RadarChart
                      data={radarData}
                      margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
                    >
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent />}
                      />
                      <PolarAngleAxis
                        dataKey="category"
                        tick={{ fill: "#94a3b8", fontSize: 10 }}
                      />
                      <PolarGrid stroke="#334155" />
                      <Radar
                        dataKey="score"
                        fill="#10b981"
                        fillOpacity={0.3}
                        stroke="#10b981"
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ChartContainer>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Summary
                </p>
                <Textarea
                  className="bg-transparent border-white/20 text-slate-100 min-h-[100px]"
                  value={editedAnalysis.summary || ""}
                  onChange={(e) =>
                    handleAnalysisChange("summary", e.target.value)
                  }
                />
              </div>

              <div className="space-y-4">
                {editedAnalysis.strengths?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                      Strengths
                    </p>
                    <div className="mt-3 grid gap-3">
                      {editedAnalysis.strengths.map((item: any, i: number) => {
                        const parsed =
                          typeof item === "string" ? JSON.parse(item) : item;
                        return (
                          <div
                            key={i}
                            className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 space-y-2"
                          >
                            <Input
                              className="font-semibold text-emerald-100 bg-transparent border-emerald-400/30"
                              value={parsed.title || ""}
                              onChange={(e) =>
                                handleItemChange(
                                  "strengths",
                                  i,
                                  "title",
                                  e.target.value,
                                )
                              }
                            />
                            <Textarea
                              className="text-sm leading-6 text-slate-200 bg-transparent border-emerald-400/30 min-h-[80px]"
                              value={parsed.explanation || ""}
                              onChange={(e) =>
                                handleItemChange(
                                  "strengths",
                                  i,
                                  "explanation",
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <Separator className="bg-white/10" />

                {editedAnalysis.weaknesses?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                      Weaknesses
                    </p>
                    <div className="mt-3 grid gap-3">
                      {editedAnalysis.weaknesses.map((item: any, i: number) => {
                        const parsed =
                          typeof item === "string" ? JSON.parse(item) : item;
                        return (
                          <div
                            key={i}
                            className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 space-y-2"
                          >
                            <Input
                              className="font-semibold text-amber-100 bg-transparent border-amber-400/30"
                              value={parsed.title || ""}
                              onChange={(e) =>
                                handleItemChange(
                                  "weaknesses",
                                  i,
                                  "title",
                                  e.target.value,
                                )
                              }
                            />
                            <Textarea
                              className="text-sm leading-6 text-slate-200 bg-transparent border-amber-400/30 min-h-[80px]"
                              value={parsed.explanation || ""}
                              onChange={(e) =>
                                handleItemChange(
                                  "weaknesses",
                                  i,
                                  "explanation",
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <Separator className="bg-white/10" />

                {editedAnalysis.recommendedActions?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                      Recommended actions
                    </p>
                    <div className="mt-3 grid gap-3">
                      {editedAnalysis.recommendedActions.map(
                        (item: any, i: number) => {
                          const parsed =
                            typeof item === "string" ? JSON.parse(item) : item;
                          return (
                            <div
                              key={i}
                              className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <Input
                                  className="font-semibold text-white bg-transparent border-white/20 flex-1"
                                  value={parsed.title || ""}
                                  onChange={(e) =>
                                    handleItemChange(
                                      "recommendedActions",
                                      i,
                                      "title",
                                      e.target.value,
                                    )
                                  }
                                />
                              </div>
                              <Textarea
                                className="text-sm leading-6 text-slate-200 bg-transparent border-white/20 min-h-[80px]"
                                value={parsed.rationale || ""}
                                onChange={(e) =>
                                  handleItemChange(
                                    "recommendedActions",
                                    i,
                                    "rationale",
                                    e.target.value,
                                  )
                                }
                              />
                            </div>
                          );
                        },
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                {saveMessage ? (
                  <p
                    className={`text-sm font-medium ${
                      saveMessage.type === "success"
                        ? "text-emerald-400"
                        : "text-red-400"
                    }`}
                  >
                    {saveMessage.text}
                  </p>
                ) : (
                  <div />
                )}
                <Button
                  onClick={saveAnalysis}
                  disabled={isSaving}
                  size="lg"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white border-0 w-full sm:w-auto"
                >
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save Analysis
                </Button>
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

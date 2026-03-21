"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  FileText,
  Upload,
  User,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type ProfileFormState = {
  fullName: string;
  email: string;
  phone: string;
  gpa: string;
  intendedMajor: string;
  educationLevel: string;
  volunteerHours: string;
  achievements: string;
  mission: string;
};

const initialState: ProfileFormState = {
  fullName: "",
  email: "",
  phone: "",
  gpa: "",
  intendedMajor: "",
  educationLevel: "High School Senior",
  volunteerHours: "",
  achievements: "",
  mission: "",
};

function isPdf(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export default function StudentProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProfileFormState>(initialState);

  const onFileSelected = (file: File | null) => {
    if (!file) return;
    if (!isPdf(file)) {
      setError("Only PDF resume files are accepted.");
      return;
    }
    setError(null);
    setResumeFile(file);
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    onFileSelected(file);
  };

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    if (!resumeFile) {
      setError("Please upload your resume as a PDF before continuing.");
      return;
    }

    if (!formData.fullName || !formData.email || !formData.gpa || !formData.intendedMajor) {
      setError("Please complete all required fields.");
      return;
    }

    setError(null);
    sessionStorage.setItem(
      "studentProfileDraft",
      JSON.stringify({
        ...formData,
        resumeFileName: resumeFile.name,
        resumeSize: resumeFile.size,
      })
    );
    router.push("/student/profile/results");
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <Card className="border-slate-200 bg-slate-50 shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl font-bold text-slate-900 md:text-3xl">
            <User className="h-5 w-5 text-blue-700" />
            Student Profile Intake
          </CardTitle>
          <CardDescription className="text-slate-600">
            Enter your personal and academic data, then upload a PDF resume to generate
            your scholarship profile results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Full Name *</label>
                <Input
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="e.g. Alex Chen"
                  className="h-11 bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Email *</label>
                <Input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="e.g. alex@email.com"
                  className="h-11 bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Phone Number</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. +1 555 012 3456"
                  className="h-11 bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Cumulative GPA *</label>
                <Input
                  required
                  value={formData.gpa}
                  onChange={(e) => setFormData((prev) => ({ ...prev, gpa: e.target.value }))}
                  placeholder="e.g. 3.92"
                  className="h-11 bg-white"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-blue-800">Intended Major *</label>
                <Input
                  required
                  value={formData.intendedMajor}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, intendedMajor: e.target.value }))
                  }
                  placeholder="e.g. Biomedical Engineering"
                  className="h-11 bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Current Education Level</label>
                <select
                  value={formData.educationLevel}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, educationLevel: e.target.value }))
                  }
                  className="flex h-11 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option>High School Senior</option>
                  <option>Undergraduate</option>
                  <option>Graduate</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-blue-800">Volunteer Hours</label>
                <Input
                  value={formData.volunteerHours}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, volunteerHours: e.target.value }))
                  }
                  placeholder="Total hours"
                  className="h-11 bg-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-blue-800">Notable Achievements</label>
              <textarea
                value={formData.achievements}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, achievements: e.target.value }))
                }
                placeholder="List awards, competitions, projects, and leadership highlights..."
                className="min-h-24 w-full rounded-md border border-input bg-white px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-blue-800">Mission Statement</label>
              <textarea
                value={formData.mission}
                onChange={(e) => setFormData((prev) => ({ ...prev, mission: e.target.value }))}
                placeholder="Share your long-term goals and impact vision..."
                className="min-h-24 w-full rounded-md border border-input bg-white px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-blue-800">Resume Upload (PDF) *</label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "cursor-pointer rounded-xl border-2 border-dashed bg-white p-6 text-center transition-colors",
                  isDragging ? "border-blue-600 bg-blue-50" : "border-slate-300 hover:border-blue-500"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)}
                />
                <Upload className="mx-auto mb-3 h-7 w-7 text-blue-700" />
                <p className="text-sm font-medium text-slate-700">
                  Drag and drop your resume PDF here, or click to browse
                </p>
                <p className="mt-1 text-xs text-slate-500">Max recommended file size: 5MB</p>
              </div>

              {resumeFile ? (
                <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <FileText className="h-4 w-4" />
                    <span className="font-medium">{resumeFile.name}</span>
                    <span className="text-xs text-emerald-600">
                      ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    className="rounded p-1 text-emerald-700 hover:bg-emerald-100"
                    onClick={() => setResumeFile(null)}
                    aria-label="Remove uploaded resume"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>

            {error ? (
              <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                onClick={() => {
                  setFormData(initialState);
                  setResumeFile(null);
                  setError(null);
                }}
              >
                Reset
              </Button>
              <Button type="submit" className="bg-blue-700 font-semibold hover:bg-blue-800">
                Generate Profile Results
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

"use server";

import { apiRequest } from "@/app/api/apiRequest";

const MAX_FILE_COUNT = 5;
const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;

export interface ProfileScanAnalysisItem {
  title: string;
  explanation: string;
}

export interface ProfileScanActionItem {
  title: string;
  rationale: string;
  priority: "high" | "medium" | "low";
}

export interface ProfileScanAnalysis {
  summary: string;
  strengths: ProfileScanAnalysisItem[];
  weaknesses: ProfileScanAnalysisItem[];
  recommendedActions: ProfileScanActionItem[];
  profileStrength?: number;
  academicScore?: number;
  leadershipScore?: number;
  impactScore?: number;
  consistencyScore?: number;
  researchScore?: number;
  communicationScore?: number;
}

export interface ProfileScanFormState {
  status: "idle" | "success" | "error";
  message?: string;
  analysis?: ProfileScanAnalysis;
}

function getStringField(formData: FormData, key: string) {
  return formData.get(key)?.toString().trim() ?? "";
}

function isFileEntry(value: FormDataEntryValue): value is File {
  return value instanceof File;
}

export async function submitStudentProfileScan(
  existingFilesInfo: string[],
  _previousState: ProfileScanFormState,
  formData: FormData,
): Promise<ProfileScanFormState> {
  const studentName = getStringField(formData, "studentName");
  const gradeLevel = getStringField(formData, "gradeLevel");
  const targetScholarships = getStringField(formData, "targetScholarships");
  const intendedMajors = getStringField(formData, "intendedMajors");
  const background = getStringField(formData, "background");
  const consultantNotes = getStringField(formData, "consultantNotes");

  const files = existingFilesInfo
    .map((fileStr) => {
      try {
        return JSON.parse(fileStr);
      } catch (e) {
        return {
          filename: fileStr,
          mimeType: "application/octet-stream",
          base64Data: "",
          size: 0,
        };
      }
    });


  if (!studentName) {
    return {
      status: "error",
      message: "Student name is required.",
    };
  }

  if (files.length > MAX_FILE_COUNT) {
    return {
      status: "error",
      message: `You can upload up to ${MAX_FILE_COUNT} files per scan.`,
    };
  }

  try {
    const newUploads = await Promise.all(
      files.map(async (file) => {
        if (file.size > MAX_FILE_SIZE_BYTES) {
          throw new Error(`${file.name || file.filename} exceeds the 4 MB file limit.`);
        }

        return {
          filename: file.name || file.filename,
          mimeType: file.type || file.mimeType || "application/octet-stream",
          base64Data: file.base64Data,
          size: file.size,
        };
      }),
    );

    console.log('upload ', newUploads)
    const uploads = [...newUploads];

    const response = await apiRequest<{ analysis: ProfileScanAnalysis }>(
      "/profile-scans",
      {
        method: "POST",
        body: JSON.stringify({
          studentName,
          gradeLevel,
          targetScholarships,
          intendedMajors,
          background,
          consultantNotes,
          uploads,
        }),
      },
    );

    return {
      status: "success",
      message: "Profile scan complete.",
      analysis: response.analysis,
    };
  } catch (error) {
    console.log(error);
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Unable to complete the profile scan.",
    };
  }
}
export async function saveProfileAnalysis(formData: FormData) {
  const summary = formData.get("summary")?.toString() || "";
  const strengths = formData
    .getAll("strength")
    .map((s) => JSON.parse(s.toString()));
  const weaknesses = formData
    .getAll("weakness")
    .map((w) => JSON.parse(w.toString()));
  const recommendedActions = formData
    .getAll("recommendedAction")
    .map((a) => JSON.parse(a.toString()));

  try {
    await apiRequest("/profile/me", {
      method: "POST",
      body: JSON.stringify({
        aiAnalysisSummary: summary,
        aiAnalysisStrengths: strengths,
        aiAnalysisWeaknesses: weaknesses,
        aiAnalysisRecommendedActions: recommendedActions,
      }),
    });
    return { status: "success", message: "Analysis saved successfully." };
  } catch (err) {
    return {
      status: "error",
      message: err instanceof Error ? err.message : "Error saving analysis.",
    };
  }
}

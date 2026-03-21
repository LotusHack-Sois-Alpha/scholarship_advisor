"use server";

import { apiRequest } from "@/app/api/apiRequest";
import { revalidatePath } from "next/cache";

export interface StudentProfileFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

function getStringField(formData: FormData, key: string) {
  return formData.get(key)?.toString().trim() ?? "";
}

function isFileEntry(value: FormDataEntryValue): value is File {
  return value instanceof File;
}

export async function submitStudentProfile(
  _previousState: StudentProfileFormState,
  formData: FormData,
): Promise<StudentProfileFormState> {
  const studentName = getStringField(formData, "studentName");
  const gradeLevel = getStringField(formData, "gradeLevel");
  const targetScholarships = getStringField(formData, "targetScholarships");
  const intendedMajors = getStringField(formData, "intendedMajors");
  const background = getStringField(formData, "background");

  const files = formData
    .getAll("documents")
    .filter(isFileEntry)
    .filter((file) => file.size > 0);

  if (!studentName) {
    return {
      status: "error",
      message: "Student name is required.",
    };
  }

  const uploadedFiles = files.map((file) => file.name);

  try {
    await apiRequest("/profile/me", {
      method: "POST",
      body: JSON.stringify({
        studentName,
        gradeLevel,
        targetScholarships,
        intendedMajors,
        background,
        ...(uploadedFiles.length > 0 && { uploadedFiles }),
      }),
    });

    revalidatePath("/student/profiles");

    return {
      status: "success",
      message: "Profile saved successfully.",
    };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Unable to save profile.",
    };
  }
}

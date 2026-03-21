import { apiRequest } from "@/app/api/apiRequest";
import { StudentProfileScanForm } from "@/components/forms/student-profile-scan-form";

export default async function StudentProfilesPage() {
  let profileData: any = null;

  try {
    profileData = await apiRequest("/profile/me");
  } catch (err) {
    console.error("Failed to fetch student profile", err);
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Student Profile Scan
        </h1>
        <p className="text-muted-foreground">
          Analyze a student's profile strengths and weaknesses based on uploaded
          documents.
        </p>
      </div>

      <StudentProfileScanForm initialData={profileData} />
    </div>
  );
}

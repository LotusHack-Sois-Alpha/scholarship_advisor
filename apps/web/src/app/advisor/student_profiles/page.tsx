import { StudentProfileScanForm } from "@/components/forms/student-profile-scan-form";

export default function StudentProfilesPage() {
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

      <StudentProfileScanForm />
    </div>
  );
}

import { apiRequest } from "@/app/api/apiRequest";
import { StudentProfileForm } from "@/components/forms/student-profile-form";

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
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">
          Submit your profile details and background to receive a comprehensive scholarship readiness review.
        </p>
      </div>

      <StudentProfileForm initialData={profileData} />
    </div>
  );
}


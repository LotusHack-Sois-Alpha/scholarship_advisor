import { MainNavbar } from "@/components/layout/main-navbar";
import { auth } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="flex flex-1 flex-col overflow-hidden">
        <MainNavbar role="student" />
        <main className="flex-1 overflow-y-auto p-6 pt-24">{children}</main>
      </div>
    </div>
  );
}

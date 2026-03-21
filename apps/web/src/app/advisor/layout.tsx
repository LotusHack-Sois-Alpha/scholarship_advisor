import { AdvisorNavbar } from "@/components/layout/advisor-navbar";
import { MainNavbar } from "@/components/layout/main-navbar";

export default function AdvisorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <MainNavbar role="advisor" />
      <div className="flex flex-1 overflow-hidden pt-16">
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

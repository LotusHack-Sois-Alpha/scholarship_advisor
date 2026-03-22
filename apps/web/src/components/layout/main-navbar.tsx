"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

type NavLink = {
  href: string;
  label: string;
};

interface MainNavbarProps {
  role: "student" | "advisor";
}

export function MainNavbar({ role }: MainNavbarProps) {
  const pathname = usePathname();

  const studentLinks: NavLink[] = [
    { href: "/student", label: "Dashboard" },
    { href: "/student/profiles", label: "Profile" },
    { href: "/student/roadmap", label: "Roadmap" },
    { href: "/student/events", label: "Events" },
    { href: "/student/universities", label: "University" },
  ];

  const advisorLinks: NavLink[] = [
    { href: "/advisor", label: "Dashboard" },
    { href: "/advisor/student_profiles", label: "Student Profiles" },
    { href: "/advisor/roadmap", label: "Roadmap" },
    { href: "/advisor/events", label: "Events" },
    { href: "/advisor/universities", label: "University" },
  ];

  const links = role === "student" ? studentLinks : advisorLinks;

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-none border-b border-slate-100 dark:border-slate-800">
      <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
        <Link 
          href={role === "student" ? "/student" : "/advisor"} 
          className="text-xl font-bold tracking-tighter text-blue-900 dark:text-blue-100 font-headline"
        >
          Uni Hunter
        </Link>
        
        <nav className="hidden md:flex flex-1 justify-center items-center gap-8 font-manrope text-sm font-medium tracking-tight">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            // Exact match for dashboard to avoid matching all subroutes
            const isDashboard = link.href === "/student" || link.href === "/advisor";
            const actuallyActive = isDashboard ? pathname === link.href : isActive;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-blue-600 dark:hover:text-blue-300",
                  actuallyActive 
                    ? "text-blue-700 dark:text-blue-400 font-bold border-b-2 border-blue-700 dark:border-blue-400 pb-1"
                    : "text-slate-600 dark:text-slate-400"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative group hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4 transition-colors group-focus-within:text-primary" />
            <Input
              className="pl-9 h-9 w-32 md:w-48 lg:w-64 bg-surface-container-low border-none focus-visible:ring-1 focus-visible:ring-primary rounded-full transition-all"
              placeholder="Search..."
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full text-blue-700">
              <span className="material-symbols-outlined absolute opacity-0">account_circle</span>
              <User className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full text-slate-500 hover:text-red-500 hover:bg-red-50"
              onClick={() => signOut()}
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

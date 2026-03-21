import Link from "next/link";
import { Bell, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdvisorNavbar({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-white", className)}>
      <div className="flex h-16 items-center px-6">
        <div className="mr-8 flex items-center">
          <Link href="/advisor" className="flex items-center space-x-2">
            <span className="font-bold text-xl text-blue-800">Scholarly Editorial</span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          <Link 
            href="/advisor" 
            className="transition-colors hover:text-foreground/80 text-blue-600 border-b-2 border-blue-600 h-16 flex items-center"
          >
            Dashboard
          </Link>
          <Link href="/advisor/mentees" className="transition-colors hover:text-foreground/80 text-muted-foreground flex items-center h-16">
            Mentees
          </Link>
          <Link href="/advisor/scans" className="transition-colors hover:text-foreground/80 text-muted-foreground flex items-center h-16">
            Profile Scans
          </Link>
          <Link href="/advisor/roadmaps" className="transition-colors hover:text-foreground/80 text-muted-foreground flex items-center h-16">
            Roadmap Builder
          </Link>
          <Link href="/advisor/events" className="transition-colors hover:text-foreground/80 text-muted-foreground flex items-center h-16">
            Events
          </Link>
          <Link href="/advisor/universities" className="transition-colors hover:text-foreground/80 text-muted-foreground flex items-center h-16">
            Universities
          </Link>
        </nav>
        <div className="ml-auto flex items-center space-x-5">
          <button className="text-slate-500 hover:text-slate-700 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <button className="text-slate-500 hover:text-slate-700 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
          <div className="h-8 w-8 rounded-full bg-teal-500 flex items-center justify-center text-white cursor-pointer">
            <User className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}

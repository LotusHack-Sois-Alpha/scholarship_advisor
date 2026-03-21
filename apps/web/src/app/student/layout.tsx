import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-none border-b border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
          <div className="text-xl font-bold tracking-tighter text-blue-900 dark:text-blue-100 font-headline">
            Scholarship Advisor
          </div>
          <nav className="hidden md:flex items-center gap-8 font-manrope text-sm font-medium tracking-tight">
            <Link
              className="text-blue-700 dark:text-blue-400 font-bold border-b-2 border-blue-700 dark:border-blue-400 pb-1"
              href="#"
            >
              Dashboard
            </Link>
            <Link
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              href="#"
            >
              Profile
            </Link>
            <Link
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              href="#"
            >
              Roadmap
            </Link>
            <Link
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              href="/student/events"
            >
              Events
            </Link>
            <Link
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              href="/student/universities"
            >
              Universities
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm transition-colors group-focus-within:text-primary">
                search
              </span>
              <Input
                className="pl-9 h-9 w-32 md:w-48 lg:w-64 bg-surface-container-low border-none focus-visible:ring-1 focus-visible:ring-primary rounded-full"
                placeholder="Search..."
              />
            </div>
            <Button variant="ghost" size="icon" className="rounded-full text-blue-700">
              <span className="material-symbols-outlined">account_circle</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="pt-24 pb-12 px-8 max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Dashboard Content */}
        <main className="md:col-span-12 lg:col-span-12 space-y-10">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="w-full py-8 px-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-4">
          <span className="font-inter text-xs text-slate-500 dark:text-slate-400">
            © 2024 Scholarship Advisor. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a
              className="font-inter text-xs text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
              href="#"
            >
              Support
            </a>
            <a
              className="font-inter text-xs text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-inter text-xs text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
              href="#"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Shell */}
      <div className="md:hidden fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-slate-100 flex justify-around items-center py-3 z-50">
        <a className="flex flex-col items-center gap-1 text-blue-700" href="#">
          <span className="material-symbols-outlined icon-fill">grid_view</span>
          <span className="text-[10px] font-bold">Dashboard</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <span className="material-symbols-outlined">explore</span>
          <span className="text-[10px]">Explore</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <span className="material-symbols-outlined">bookmark</span>
          <span className="text-[10px]">Saved</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px]">Profile</span>
        </a>
      </div>
    </div>
  );
}

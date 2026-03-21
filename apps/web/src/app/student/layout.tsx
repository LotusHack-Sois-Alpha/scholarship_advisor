import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { MainNavbar } from "@/components/layout/main-navbar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      <MainNavbar role="student" />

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

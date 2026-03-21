import React from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";

export default function StudentDashboard() {
  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-blue-900 mb-2">
            Welcome back, Alex.
          </h1>
          <p className="text-on-surface-variant text-lg">
            You have <span className="text-primary font-bold">3 priority tasks</span> requiring
            your attention today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-outline border-outline/20">
            Application Season: Fall 2024
          </Badge>
        </div>
      </section>

      {/* Personalized Tasks Bento Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-blue-900 font-headline">
            Immediate Priorities
          </h2>
          <Button variant="link" className="text-primary font-bold p-0 h-auto">
            View all tasks
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* High Priority Task */}
          <Card className="md:col-span-2 relative overflow-hidden group bg-white py-8 shadow-advisor border-none">
            <div className="absolute top-0 right-0 p-4">
              <Badge variant="destructive" className="bg-error-container text-on-error-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter border-none">
                High Priority
              </Badge>
            </div>
            <CardHeader className="pb-2">
              <span className="material-symbols-outlined text-primary mb-4 text-4xl icon-fill">
                description
              </span>
              <CardTitle className="text-xl font-bold text-blue-900 font-headline">
                Draft Personal Statement
              </CardTitle>
              <CardDescription className="text-on-surface-variant text-sm max-w-md">
                Your top-match scholarship (STEM Excellence Fund) requires a 500-word statement.
                Our AI advisor has prepared a template for you.
              </CardDescription>
            </CardHeader>
            <CardFooter className="pt-6 flex items-center gap-4">
              <Button className="px-6 h-10 bg-primary text-on-primary rounded-xl font-bold text-sm hover:opacity-90 transition-opacity border-none">
                Resume Draft
              </Button>
              <span className="text-xs text-outline">Est. time: 45 mins</span>
            </CardFooter>
          </Card>

          {/* Medium Priority Task */}
          <Card className="bg-surface-container-lowest shadow-advisor flex flex-col group border-none py-8">
            <CardHeader className="pb-4">
              <div className="mb-4">
                <Badge variant="secondary" className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter border-none">
                  Required
                </Badge>
              </div>
              <span className="material-symbols-outlined text-secondary mb-4 text-3xl">mail</span>
              <CardTitle className="text-lg font-bold text-blue-900 font-headline">
                Request Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-on-surface-variant text-xs">
                Send formal requests to your 2 selected referees for the Global Leaders Grant.
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button variant="outline" className="w-full h-10 border-outline-variant hover:bg-surface-container text-primary font-bold text-sm rounded-lg">
                Send Invites
              </Button>
            </CardFooter>
          </Card>

          {/* Small Task / Info Card */}
          <Card className="bg-surface-container-low rounded-xl flex flex-col border-none py-8 shadow-none">
            <CardHeader>
              <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">
                verified
              </span>
              <CardTitle className="text-lg font-bold text-blue-900 font-headline">
                Verify SAT Scores
              </CardTitle>
              <CardDescription className="text-on-surface-variant text-xs">
                Official scores needed for 4 of your saved scholarships.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="link" className="text-sm font-bold text-blue-700 h-auto p-0 flex items-center gap-1 group">
                Upload documents
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Button>
            </CardFooter>
          </Card>

          {/* Goals & Progress Card */}
          <Card className="md:col-span-2 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl text-white flex flex-col md:flex-row gap-8 border-none p-8 py-8 shadow-md ring-0">
            <div className="flex-1 flex flex-col">
              <CardTitle className="text-xl font-bold mb-2 font-headline text-white">Summer 2024 Goals</CardTitle>
              <CardDescription className="text-blue-100/80 text-sm mb-6">
                You're on track to submit 12 applications by August. You've completed 5 so far!
              </CardDescription>
              <div className="mt-auto flex items-center gap-4 text-sm font-bold">
                <div className="flex -space-x-3">
                  <Avatar className="w-8 h-8 border-2 border-blue-800 bg-tertiary flex items-center justify-center ring-0">
                    <AvatarFallback className="bg-tertiary text-white"><span className="material-symbols-outlined text-xs">check</span></AvatarFallback>
                  </Avatar>
                  <Avatar className="w-8 h-8 border-2 border-blue-800 bg-tertiary flex items-center justify-center ring-0">
                    <AvatarFallback className="bg-tertiary text-white"><span className="material-symbols-outlined text-xs">check</span></AvatarFallback>
                  </Avatar>
                  <Avatar className="w-8 h-8 border-2 border-blue-800 bg-slate-400 flex items-center justify-center ring-0">
                    <AvatarFallback className="bg-slate-400 text-white text-[10px]">6+</AvatarFallback>
                  </Avatar>
                </div>
                <span>5 / 12 Submissions</span>
              </div>
            </div>
            <div className="w-px bg-white/10 hidden md:block self-stretch"></div>
            <div className="flex-1 space-y-4 flex flex-col justify-center">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-blue-200">
                <span>Overall Progress</span>
                <span>42%</span>
              </div>
              <Progress value={42} className="h-2 bg-white/10" />
              <p className="text-[11px] text-blue-200 italic">
                "Efficiency is doing things right; effectiveness is doing the right things."
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Upcoming Deadlines & Recently Completed */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Deadlines List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-blue-900 font-headline">
              Upcoming Deadlines
            </h2>
            <span className="material-symbols-outlined text-slate-400">event</span>
          </div>
          <div className="space-y-4">
            {[
              { date: "14", month: "JUN", title: "National Merit Scholarship", sub: "Final Essay Submission", left: "3 days left", variant: "error" },
              { date: "22", month: "JUN", title: "Tech Innovators Award", sub: "Project Portfolio Update", left: "11 days left", variant: "primary" },
              { date: "05", month: "JUL", title: "Community Service Grant", sub: "Hours Verification Form", left: "Upcoming", variant: "tertiary" },
              { date: "07", month: "AUG", title: "Charity Event", sub: "Volunteer for 10 hours", left: "Upcoming", variant: "tertiary" }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-all cursor-pointer group">
                <div className={cn(
                  "flex flex-col items-center justify-center min-w-[50px] py-2 bg-surface-container rounded-lg border-b-4",
                  item.variant === "error" ? "border-error" : item.variant === "primary" ? "border-primary" : "border-tertiary"
                )}>
                  <span className="text-[10px] font-bold uppercase text-outline">{item.month}</span>
                  <span className="text-xl font-extrabold text-blue-900">{item.date}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant mb-1">{item.sub}</p>
                  <Badge variant="outline" className={cn(
                    "text-[10px] h-5 font-bold px-2 py-0 border-none",
                    item.variant === "error" ? "bg-error-container text-on-error-container" :
                    item.variant === "primary" ? "bg-secondary-container text-on-secondary-container" :
                    "bg-tertiary-container text-on-tertiary-container"
                  )}>
                    {item.left}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">more_vert</span>
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Completed */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-blue-900 font-headline">
            Recently Completed
          </h2>
          <Card className="bg-surface-container-low rounded-xl p-2 border-none shadow-none">
            {[
              { title: "Profile Assessment", time: "Completed yesterday at 4:30 PM", pts: "+150 pts" },
              { title: "Referee List Finalized", time: "Completed 3 days ago", pts: "+50 pts" },
              { title: "Academic Transcript Upload", time: "Completed 4 days ago", pts: "+200 pts" }
            ].map((item, i, arr) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-4",
                i !== arr.length - 1 && "border-b border-surface-container-highest"
              )}>
                <div className="w-10 h-10 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center">
                  <span className="material-symbols-outlined icon-fill">check_circle</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 text-sm">{item.title}</h4>
                  <p className="text-[11px] text-slate-500">{item.time}</p>
                </div>
                <span className="text-xs font-bold text-tertiary">{item.pts}</span>
              </div>
            ))}
          </Card>
          <Card className="bg-surface-container p-6 rounded-xl border-none shadow-none flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-outline mb-1 uppercase tracking-tight">
                Total Points Earned
              </p>
              <h3 className="text-2xl font-extrabold text-blue-900">2,450</h3>
            </div>
            <Button variant="outline" className="bg-white text-primary text-xs font-bold px-4 h-9 rounded-lg shadow-sm border-none">
              View Leaderboard
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import { 
  BarChart, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  ClipboardList, 
  Clock, 
  Download, 
  HelpCircle, 
  LayoutDashboard, 
  LogOut, 
  Plus, 
  Search, 
  Settings, 
  TrendingUp, 
  Users 
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Mock Data ---

const STATS = [
  {
    title: "ACTIVE MENTEES",
    value: "42",
    subtext: "+5 this month",
    icon: Users,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
    trendText: "text-green-600",
  },
  {
    title: "PENDING REQUESTS",
    value: "12",
    subtext: "Requires immediate review",
    icon: ClipboardList,
    iconColor: "text-teal-600",
    iconBg: "bg-teal-100",
    trendText: "text-slate-500",
  },
  {
    title: "SUCCESS RATE",
    value: "78%",
    subtext: "",
    icon: CheckCircle2,
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
    isProgress: true,
  },
];

const SUCCESS_FACTORS = [
  {
    title: "VOLUNTEERING HOURS",
    correlation: "92% CORRELATION",
    desc: "High consistency in Tier-1 Mentees",
    bgClass: "bg-slate-200/50",
    textClass: "text-blue-800 font-medium",
  },
  {
    title: "REFERENCE STRENGTH",
    correlation: "85% CORRELATION",
    desc: "Strong impact on STEM scholarships",
    bgClass: "bg-teal-50",
    textClass: "text-teal-800 font-medium",
  },
  {
    title: "SAT SCORE (1500+)",
    correlation: "64% CORRELATION",
    desc: "Critical baseline for Merit awards",
    bgClass: "bg-slate-100",
    textClass: "text-slate-600",
  },
];

const QUICK_FILTERS = ["All Targets", "Fulbright", "Rhodes", "STEM Excellence"];

const EDITORIAL_QUEUE = [
  {
    name: "Elena Vance",
    task: "Fulbright Roadmap Update",
    avatar: "EV",
    badgeText: "2h left",
    badgeClass: "bg-red-100 text-red-600",
  },
  {
    name: "Marcus Wright",
    task: "New Profile Scan Ready",
    avatar: "MW",
    badgeText: "New",
    badgeClass: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Sarah Chen",
    task: "Reference Letter Draft",
    avatar: "SC",
    badgeText: "Done",
    isCheck: true,
  },
];

const MASTERLIST = [
  {
    initials: "EV",
    name: "Elena Vance",
    joined: "Joined 4 months ago",
    target: "Fulbright Scholar Program",
    status: "ON TRACK",
    statusColor: "bg-green-600",
    progress: 85,
    progressColor: "bg-green-800",
    avatarBg: "bg-blue-100 text-blue-700",
  },
  {
    initials: "MW",
    name: "Marcus Wright",
    joined: "Joined 1 month ago",
    target: "Rhodes Trust",
    status: "DRAFTING",
    statusColor: "bg-cyan-400",
    progress: 40,
    progressColor: "bg-cyan-800",
    avatarBg: "bg-cyan-100 text-cyan-700",
  },
  {
    initials: "SC",
    name: "Sarah Chen",
    joined: "Joined 8 months ago",
    target: "National Science Foundation",
    status: "CRITICAL",
    statusColor: "bg-red-200 text-red-700",
    progress: 95,
    progressColor: "bg-red-600",
    avatarBg: "bg-red-100 text-red-700",
  },
];

export default function AdvisorDashboard() {
  const [activeTab, setActiveTab] = useState("Active Mentees");

  return (
    <div className="flex flex-1 h-full min-h-[calc(100vh-4rem)] bg-[#F8F9FA]">
      

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
          </div>
          
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {STATS.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold tracking-wider text-slate-500">{stat.title}</span>
                <div className={cn("p-2 rounded-lg", stat.iconBg)}>
                  <stat.icon className={cn("w-5 h-5", stat.iconColor)} />
                </div>
              </div>
              <div className="flex items-end space-x-3">
                <h3 className="text-4xl font-bold text-slate-900">{stat.value}</h3>
              </div>
              <div className="mt-2 h-5">
                {stat.isProgress ? (
                  <div className="w-full h-2 bg-slate-200 mt-3 rounded-full overflow-hidden flex">
                    <div className="w-[78%] bg-green-800 h-full rounded-l-full"></div>
                  </div>
                ) : (
                  <span className={cn("text-sm font-semibold flex items-center", stat.trendText)}>
                    {stat.title === "ACTIVE MENTEES" && <TrendingUp className="w-4 h-4 mr-1 inline" />}
                    {stat.subtext}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Success Factor */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Success Factor Correlation</h3>
                <p className="text-sm text-slate-500">Common traits found in successful applications</p>
              </div>
              <BarChart className="text-slate-400 w-5 h-5" />
            </div>
            
            <div className="space-y-6">
              {SUCCESS_FACTORS.map((factor, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold tracking-wider text-slate-500">
                    <span>{factor.title}</span>
                    <span>{factor.correlation}</span>
                  </div>
                  <div className="w-full flex h-10 bg-slate-100 rounded-lg overflow-hidden">
                    <div className={cn("h-full px-4 flex items-center w-[85%]", factor.bgClass)}>
                      <span className={cn("text-sm", factor.textClass)}>{factor.desc}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Filters & Queue */}
          <div className="space-y-6 flex flex-col">
            {/* Filters */}
            <div className="bg-slate-100/50 p-6 rounded-2xl border border-slate-100">
              <div className="flex items-center space-x-2 mb-4 text-xs font-bold tracking-wider text-slate-500">
                <LayoutDashboard className="w-4 h-4" />
                <span>QUICK FILTERS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_FILTERS.map((f, i) => (
                  <button 
                    key={f}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-semibold transition-colors",
                      i === 0 ? "bg-[#0052C8] text-white" : "bg-white text-slate-700 hover:bg-slate-50 border shadow-sm"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Queue */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-1">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900">Editorial Queue</h3>
                <button className="text-xs font-bold text-[#0052C8] hover:underline">View All</button>
              </div>
              <div className="space-y-5">
                {EDITORIAL_QUEUE.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-semibold text-slate-600 text-sm">
                        {item.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.task}</p>
                      </div>
                    </div>
                    {item.isCheck ? (
                      <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center text-white">
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                    ) : (
                      <span className={cn("text-[10px] font-bold px-2 py-1 rounded", item.badgeClass)}>
                        {item.badgeText}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Masterlist */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Mentee Activity Masterlist</h3>
              <p className="text-sm text-slate-500">Detailed breakdown of current scholarship progress across all cohorts.</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search mentees..." 
                  className="pl-9 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm w-[250px] focus:outline-none focus:ring-2 focus:ring-[#0052C8]/20 focus:bg-white transition-all"
                />
              </div>
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8F9FA]/50 text-slate-500 text-xs font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">MENTEE NAME</th>
                  <th className="px-6 py-4">SCHOLARSHIP TARGET</th>
                  <th className="px-6 py-4">STATUS</th>
                  <th className="px-6 py-4">TIMELINE PROGRESS</th>
                  <th className="px-6 py-4 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MASTERLIST.map((mentee, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs", mentee.avatarBg)}>
                          {mentee.initials}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{mentee.name}</p>
                          <p className="text-xs text-slate-500">{mentee.joined}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">{mentee.target}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-bold px-2.5 py-1 rounded-full text-white tracking-wide",
                        mentee.statusColor,
                        mentee.status === "CRITICAL" && "bg-red-100" // Override for text-red-700 logic
                      )}>
                        {mentee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3 max-w-[150px]">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", mentee.progressColor)} 
                            style={{ width: `${mentee.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-600 w-8">{mentee.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600">
                        {/* More actions icon or empty space based on design */}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

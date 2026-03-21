"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Calendar, Users, MapPin, Clock, ArrowRight, Bookmark, Filter, Search, Globe, ChevronDown, Check, LayoutGrid, Compass, Zap, Building2, Plus } from "lucide-react";
import Image from "next/image";

interface EventsPageProps {
  role: "student" | "advisor";
}

export function EventsPage({ role }: EventsPageProps) {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="flex h-full bg-slate-50/50">
      <div className="flex-1 flex justify-center overflow-y-auto w-full">
        <div className="w-full flex flex-col space-y-10">
          
          {/* Header */}
          <div className="max-w-4xl">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Discovery Events</h1>
            <p className="text-slate-600 text-lg">
              Workshops, competitions, and networking sessions curated to boost your scholarship profile and academic journey.
            </p>
          </div>

          {/* Recommended for You */}
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-bold text-blue-900">Recommended for You</h2>
              <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 border border-slate-100">
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>Based <strong className="text-slate-800">on your</strong> profile</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Featured Large Card */}
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row h-full">
                {/* Image side */}
                <div className="md:w-1/2 bg-slate-100 relative min-h-[240px] flex items-center justify-center border-r border-slate-100">
                  <Badge className="absolute top-4 left-4 bg-blue-700 hover:bg-blue-800 text-white border-none font-bold text-[10px] px-3 py-1 tracking-wider uppercase rounded-md shadow-sm">
                    HIGH PRIORITY
                  </Badge>
                  <Image 
                    src="/images/ivy-league.jpg" 
                    alt="Workshop preview" 
                    fill 
                    className="object-cover"
                    priority // Add priority prop for the large featured image above the fold
                  />
                </div>
                {/* Content side */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between self-stretch bg-white">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                        Workshop
                      </Badge>
                      <span className="text-slate-500 text-sm font-semibold flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        Oct 24, 2024
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight">Ivy League Essay Mastery: Strategic Narrative Writing</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Join former admissions officers for a deep dive into crafting narratives that stand out in elite scholarship applications.
                    </p>
                  </div>
                  
                  {role === "advisor" && (
                    <div className="mt-4 mb-2">
                       <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-2">
                         <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=1" /></Avatar>
                         <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=2" /></Avatar>
                         <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=3" /></Avatar>
                         <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">+4</div>
                       </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 pt-6 mt-auto">
                    <Button className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold h-12 rounded-xl shadow-sm">
                      <Users className="w-4 h-4 mr-2" />
                      Join Team
                    </Button>
                    <Button variant="outline" className="w-12 h-12 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 p-0 flex items-center justify-center shrink-0">
                      <Bookmark className="w-5 h-5 fill-current opacity-80" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Secondary Featured Card */}
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col h-full">
                <div className="space-y-4">
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 border-none font-bold text-[11px] px-3 py-1 rounded-md shadow-sm w-fit">
                    Competition
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900 leading-tight">Global STEM Innovation Challenge</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Partner with peers globally to solve sustainable energy problems. Top prize: $10,000 scholarship.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-2 gap-y-1 items-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Skills:</span>
                    <span className="text-xs font-bold text-blue-700">Research</span>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className="text-xs font-bold text-blue-700">Leadership</span>
                  </div>
                </div>

                {role === "advisor" && (
                    <div className="mt-4 mb-2">
                       <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-2">
                         <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=4" /></Avatar>
                         <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=5" /></Avatar>
                       </div>
                    </div>
                )}

                <div className="mt-auto pt-6">
                  <Button variant="outline" className="w-full h-12 rounded-xl border-slate-200 text-blue-700 font-bold hover:bg-blue-50/50 shadow-sm">
                    Show Interest
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant={activeTab === 'all' ? 'default' : 'secondary'} 
                  onClick={() => setActiveTab('all')}
                  className={cn(
                    "rounded-full px-6 font-bold h-10 shadow-sm",
                    activeTab === 'all' 
                      ? "bg-blue-800 text-white hover:bg-blue-900" 
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200 border-none"
                  )}
                >
                  All Events
                </Button>
                <Button 
                  variant={activeTab === 'workshops' ? 'default' : 'secondary'} 
                  onClick={() => setActiveTab('workshops')}
                  className={cn(
                    "rounded-full px-6 font-bold h-10 shadow-sm",
                    activeTab === 'workshops' 
                      ? "bg-blue-800 text-white hover:bg-blue-900" 
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200 border-none"
                  )}
                >
                  Workshops
                </Button>
                <Button 
                  variant={activeTab === 'competitions' ? 'default' : 'secondary'} 
                  onClick={() => setActiveTab('competitions')}
                  className={cn(
                    "rounded-full px-6 font-bold h-10 shadow-sm",
                    activeTab === 'competitions' 
                      ? "bg-blue-800 text-white hover:bg-blue-900" 
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200 border-none"
                  )}
                >
                  Competitions
                </Button>
                <Button 
                  variant={activeTab === 'webinars' ? 'default' : 'secondary'} 
                  onClick={() => setActiveTab('webinars')}
                  className={cn(
                    "rounded-full px-6 font-bold h-10 shadow-sm",
                    activeTab === 'webinars' 
                      ? "bg-blue-800 text-white hover:bg-blue-900" 
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200 border-none"
                  )}
                >
                  Webinars
                </Button>
              </div>
              
              <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer px-2">
                <Filter className="w-4 h-4" />
                Sort by: Date
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Event Card 1 */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700">
                    <Zap className="w-5 h-5" />
                  </div>
                  <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                    Nov 12
                  </Badge>
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2 leading-tight">Ethics in AI Symposium</h4>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-2">
                  A virtual gathering of researchers discussing the future of algorithmic fairness and data privacy.
                </p>

                {role === "advisor" && (
                    <div className="mb-4">
                       <p className="text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-1.5">
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=6" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=7" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=8" /></Avatar>
                       </div>
                    </div>
                )}
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Online
                  </span>
                  <button className="text-sm font-bold text-blue-700 flex items-center gap-1 hover:text-blue-800">
                    Details <ArrowRight className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
              </div>

              {/* Event Card 2 */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-700">
                    <Globe className="w-5 h-5" />
                  </div>
                  <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                    Dec 05
                  </Badge>
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2 leading-tight">Model United Nations: Global Summit</h4>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-2">
                  Develop diplomatic skills and resolve international conflicts in this competitive...
                </p>
                
                {role === "advisor" && (
                    <div className="mb-4">
                       <p className="text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-1.5">
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=9" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=10" /></Avatar>
                       </div>
                    </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Online
                  </span>
                  <button className="text-sm font-bold text-blue-700 hover:text-blue-800">
                    Join Team
                  </button>
                </div>
              </div>

              {/* Event Card 3 */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                    Nov 20
                  </Badge>
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2 leading-tight">Rhodes Scholarship Q&A</h4>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-2">
                  An exclusive session with past winners about the interview process and preparation.
                </p>
                
                {role === "advisor" && (
                    <div className="mb-4">
                       <p className="text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-1.5">
                         <div className="text-[10px] text-slate-400 italic">No students yet</div>
                       </div>
                    </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Limited Seats
                  </span>
                  <Button className="h-8 px-4 bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold rounded-lg shadow-sm">
                    Register
                  </Button>
                </div>
              </div>

              {/* Event Card 4 */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                    <span className="material-symbols-outlined text-[20px]">calculate</span>
                  </div>
                  <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                    Tomorrow
                  </Badge>
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2 leading-tight">Math Olympiad Prep Intensive</h4>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-2">
                  Advanced problem-solving techniques for regional mathematics competitions.
                </p>
                
                {role === "advisor" && (
                    <div className="mb-4">
                       <p className="text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-1.5">
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=11" /></Avatar>
                       </div>
                    </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    2.5 Hours
                  </span>
                  <button className="text-sm font-bold text-blue-700 hover:text-blue-800">
                    Interest
                  </button>
                </div>
              </div>

              {/* Event Card 5 */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-700">
                    <Users className="w-5 h-5" />
                  </div>
                  <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-none font-bold text-[11px] px-3 py-1 rounded-md">
                    Dec 15
                  </Badge>
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2 leading-tight">Community Leadership Mixer</h4>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-2">
                  Connect with NGO founders and student leaders to find impactful volunteer opportunities.
                </p>
                
                {role === "advisor" && (
                    <div className="mb-4">
                       <p className="text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Interested Students</p>
                       <div className="flex -space-x-1.5">
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=12" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=13" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=14" /></Avatar>
                         <Avatar className="w-6 h-6 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/100?img=15" /></Avatar>
                       </div>
                    </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    In-Person
                  </span>
                  <button className="text-sm font-bold text-blue-700 hover:text-blue-800">
                    Details
                  </button>
                </div>
              </div>

              {/* Event Card 6 (Propose Card) */}
              <div className="bg-slate-50/80 rounded-3xl p-6 hover:bg-slate-100/80 transition-colors border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center h-[240px] cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-200">
                  <Plus className="w-6 h-6" />
                </div>
                <h4 className="text-[17px] font-bold text-slate-900 mb-2">Propose an Event</h4>
                <p className="text-slate-500 text-xs px-4">
                  Starting a study group or competition? Share it with the community.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

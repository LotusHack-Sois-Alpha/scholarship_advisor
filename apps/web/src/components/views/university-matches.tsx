"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

interface UniversityMatchesProps {
  role: "student" | "advisor";
}

export function UniversityMatches({ role }: UniversityMatchesProps) {
  const [selectedStudent, setSelectedStudent] = useState("Alex Johnson");

  const students = ["Alex Johnson", "Sarah Williams", "Michael Chen", "Emily Davis"];

  return (
    <div className="flex h-full min-h-[calc(100vh-80px)] bg-slate-50/50">
      {/* Main Content Area */}
      <div className="flex-1 flex justify-center p-8 overflow-y-auto">
        <div className="w-full flex flex-col space-y-8">
          
          {/* Top Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-700 uppercase mb-2">Curated for you</p>
              <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">University Matches</h1>
              <p className="text-slate-600 text-base max-w-2xl">
                We've identified 12 high-probability matches based on your academic excellence and community leadership profile.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="h-10 px-5 bg-white border-slate-200 text-slate-700 font-bold hover:bg-slate-50 shadow-sm">
                <span className="material-symbols-outlined mr-2 text-[18px]">tune</span>
                Filters
              </Button>
              <Button className="h-10 px-5 bg-blue-900 hover:bg-blue-950 text-white font-bold shadow-sm">
                <span className="material-symbols-outlined mr-2 text-[18px]">sort</span>
                Sort by Match
              </Button>
            </div>
          </div>

          {/* Consultant Student Filter Banner */}
          {role === "advisor" && (
            <Card className="bg-blue-50/50 border-blue-100 shadow-sm">
              <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <span className="material-symbols-outlined">person_search</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-blue-900">Viewing Student Matches</h3>
                    <p className="text-xs text-blue-700">Select a student from your roster to view their university matches.</p>
                  </div>
                </div>
                <div className="relative w-full sm:w-[250px]">
                  <select 
                    className="h-10 w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                  >
                    {students.map((student) => (
                      <option key={student} value={student}>{student}</option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-2.5 pointer-events-none text-slate-400">
                    expand_more
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Content Split Layout */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Quick Filters */}
            <div className="w-full lg:w-[280px] flex-shrink-0 space-y-6">
              
              {/* Filter Card */}
              <Card className="border-none shadow-[0px_4px_20px_-4px_rgba(0,0,0,0.05)] bg-surface-container-low rounded-2xl overflow-hidden">
                <CardHeader className="pb-4 pt-6 px-6">
                  <CardTitle className="text-lg font-bold text-slate-900">Quick Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 px-6 pb-6">
                  
                  {/* Field of Study */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Institution Type</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200 px-3 py-1 font-bold border-none rounded-lg cursor-pointer">Public</Badge>
                      <Badge variant="outline" className="bg-white text-slate-700 px-3 py-1 font-bold border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Private</Badge>
                      <Badge variant="outline" className="bg-white text-slate-700 px-3 py-1 font-bold border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Liberal Arts</Badge>
                      <Badge variant="outline" className="bg-white text-slate-700 px-3 py-1 font-bold border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Research</Badge>
                    </div>
                  </div>

                  {/* Program Focus */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Program Focus</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-4 h-4 rounded-[4px] border border-slate-300 flex items-center justify-center bg-blue-700 border-blue-700">
                          <span className="material-symbols-outlined text-white text-[12px] font-bold">check</span>
                        </div>
                        <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">STEM</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-4 h-4 rounded-[4px] border border-slate-300 flex items-center justify-center bg-white"></div>
                        <span className="text-sm border-slate-300 text-slate-700 group-hover:text-slate-900">Business</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-4 h-4 rounded-[4px] border border-slate-300 flex items-center justify-center bg-white"></div>
                        <span className="text-sm text-slate-700 group-hover:text-slate-900">Pre-Med</span>
                      </label>
                    </div>
                  </div>

                  {/* Deadline */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Admissions Cycle</h4>
                    <div className="relative">
                      <select className="w-full appearance-none bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                        <option>Early Action 2024</option>
                        <option>Early Decision</option>
                        <option>Regular Decision</option>
                        <option>Rolling Admissions</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-400 pointer-events-none text-[20px]">
                        expand_more
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Boost Your Odds Card */}
              <Card className="border-none shadow-md bg-blue-900 text-white rounded-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-800 rounded-full blur-2xl opacity-50 -mr-10 -mt-10 pointer-events-none"></div>
                <CardContent className="p-6 relative z-10 space-y-4">
                  <h3 className="font-bold text-lg leading-tight">Boost Your Odds</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">
                    Completing your community service log will increase your match accuracy by 15%.
                  </p>
                  <Button className="w-full bg-white text-blue-900 hover:bg-blue-50 font-bold h-10 rounded-lg">
                    Update Profile
                  </Button>
                </CardContent>
              </Card>

            </div>

            {/* Right Column: Cards List */}
            <div className="flex-1 space-y-6">
              
              {/* Match Card 1 */}
              <Card className="border-none shadow-[0px_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden relative bg-white group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 bg-emerald-700 text-white flex flex-col items-center justify-center px-4 py-2 rounded-bl-xl font-bold z-10 shadow-sm">
                  <span className="text-[10px] uppercase tracking-wider text-emerald-100 mb-0.5">Match Score</span>
                  <span className="text-xl leading-none">98%</span>
                </div>
                <CardContent className="p-8 pb-6 flex flex-col md:flex-row gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-[#E0F2FE] text-[#0284C7] hover:bg-[#E0F2FE] border-none font-bold text-[10px] px-2.5 py-1 tracking-wider uppercase rounded-md">
                        STEM EXCELLENCE
                      </Badge>
                      <span className="text-slate-500 text-xs font-semibold flex items-center">
                        <span className="material-symbols-outlined text-[14px] mr-1">schedule</span>
                        EA Due in 14 days
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Stanford University</h2>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tuition Rate</p>
                        <p className="text-blue-700 font-bold text-lg">$62,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acceptance Rate</p>
                        <p className="text-slate-900 font-medium text-sm">3.9%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                        <p className="text-slate-900 font-medium text-sm">Stanford, CA</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 justify-center min-w-[140px]">
                    <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold h-11 rounded-lg shadow-sm">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="w-full border-slate-200 hover:bg-slate-50 text-blue-700 h-11 rounded-lg">
                      <span className="material-symbols-outlined icon-fill">bookmark</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Match Card 2 */}
              <Card className="border-none shadow-[0px_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden relative bg-white group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 bg-slate-200 text-slate-700 flex flex-col items-center justify-center px-4 py-2 rounded-bl-xl font-bold z-10">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Match Score</span>
                  <span className="text-xl leading-none">84%</span>
                </div>
                <CardContent className="p-8 pb-6 flex flex-col md:flex-row gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none font-bold text-[10px] px-2.5 py-1 tracking-wider uppercase rounded-md">
                        COMMUNITY FOCUS
                      </Badge>
                      <span className="text-slate-500 text-xs font-semibold flex items-center">
                        <span className="material-symbols-outlined text-[14px] mr-1">schedule</span>
                        RD Due in 42 days
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">University of Michigan</h2>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tuition Rate</p>
                        <p className="text-blue-700 font-bold text-lg">$35,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acceptance Rate</p>
                        <p className="text-slate-900 font-medium text-sm">17.7%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                        <p className="text-slate-900 font-medium text-sm">Ann Arbor, MI</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 justify-center min-w-[140px]">
                    <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold h-11 rounded-lg shadow-sm">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="w-full border-slate-200 hover:bg-slate-50 text-blue-700 h-11 rounded-lg">
                      <span className="material-symbols-outlined icon-fill">bookmark</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Match Card 3 */}
              <Card className="border-none shadow-[0px_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden relative bg-white group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 bg-red-100 text-red-700 flex flex-col items-center justify-center px-4 py-2 rounded-bl-xl font-bold z-10 border-b border-l border-red-200">
                  <span className="text-[10px] uppercase tracking-wider text-red-600 mb-0.5 flex flex-row items-center gap-1"><span className="material-symbols-outlined text-[12px] font-bold">warning</span> CLOSES TODAY</span>
                </div>
                <CardContent className="p-8 pb-6 flex flex-col md:flex-row gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-teal-100 text-teal-800 hover:bg-teal-100 border-none font-bold text-[10px] px-2.5 py-1 tracking-wider uppercase rounded-md">
                        WOMEN IN TECH
                      </Badge>
                      <span className="text-red-600 text-xs font-bold flex items-center">
                        <span className="material-symbols-outlined text-[14px] mr-1">timer</span>
                        Final 8 hours
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Carnegie Mellon University</h2>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tuition Rate</p>
                        <p className="text-blue-700 font-bold text-lg">$64,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acceptance Rate</p>
                        <p className="text-slate-900 font-medium text-sm">11%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                        <p className="text-slate-900 font-medium text-sm">Pittsburgh, PA</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 justify-center min-w-[140px]">
                    <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold h-11 rounded-lg shadow-sm">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="w-full border-slate-200 hover:bg-slate-50 text-blue-700 h-11 rounded-lg">
                      <span className="material-symbols-outlined icon-fill">bookmark</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Load More */}
              <div className="flex justify-center pt-4 pb-12">
                <Button variant="secondary" className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-8 h-12 rounded-full">
                  Load More Results
                  <span className="material-symbols-outlined ml-2 text-[20px]">expand_more</span>
                </Button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

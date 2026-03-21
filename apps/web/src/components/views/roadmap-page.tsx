"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Bot, ChevronDown, CheckCircle2, Circle, MoreHorizontal } from "lucide-react";

interface RoadmapPageProps {
  role: "student" | "advisor";
}

export function RoadmapPage({ role }: RoadmapPageProps) {
  const [selectedStudent, setSelectedStudent] = useState("Alex Johnson");
  const students = ["Alex Johnson", "Sarah Williams", "Michael Chen", "Emily Davis"];

  return (
    <div className="flex bg-slate-50/50 min-h-screen">
      <div className="flex-1 overflow-y-auto py-6">
        <div className="mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Roadmap Builder</h1>
              <p className="text-slate-600 text-base mt-2">
                Strategic multi-year path for Ivy League applications.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="h-10 px-4 bg-white border-slate-200 text-slate-700 font-bold hover:bg-slate-50 shadow-advisor rounded-lg">
                <Plus className="w-4 h-4 mr-2 text-blue-700" />
                Add Manual Activity
              </Button>
              <Button className="h-10 px-4 bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-advisor rounded-lg">
                <Bot className="w-4 h-4 mr-2" />
                AI Update Roadmap
              </Button>
            </div>
          </div>

          {/* Consultant Student Filter Banner */}
          {role === "advisor" && (
            <Card className="bg-blue-50/50 border-blue-100 shadow-advisor rounded-2xl">
              <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <span className="material-symbols-outlined">person_search</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-blue-900">Viewing Student Roadmap</h3>
                    <p className="text-xs text-blue-700">Select a student from your roster to view their roadmap.</p>
                  </div>
                </div>
                <div className="relative w-full sm:w-[250px]">
                  <select 
                    className="h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-advisor"
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                  >
                    {students.map((student) => (
                      <option key={student} value={student}>{student}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 pointer-events-none text-slate-400" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Main Layout */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Content */}
            <div className="flex-1 space-y-8">
              
              {/* Strategic Milestones */}
              <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-white">
                <CardContent className="">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-[#3b5bdb] rounded-full"></div>
                      <h2 className="text-[26px] font-bold text-slate-900 leading-none">Strategic Milestones</h2>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="border border-slate-200 rounded-full px-5 py-2">
                        <span className="text-[11px] font-bold text-[#7d8699] uppercase tracking-widest">36 Months Total</span>
                      </div>
                      <div className="bg-[#3b5bdb] hover:bg-blue-700 transition-colors rounded-full px-5 py-2 cursor-default">
                        <span className="text-[11px] font-bold text-white uppercase tracking-widest">5 Tasks Remaining</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Graphic */}
                  <div className="relative pt-6 pb-2 w-full">
                    
                    {/* Horizontal Dotted Line */}
                    <div className="absolute top-20 left-8 right-6 h-[2px] border-t-2 border-dotted border-slate-200" />
                    
                    <div className="flex justify-between items-end gap-2 relative z-10 w-full mb-6">
                      
                      {/* Year 1 */}
                      <div className="flex-[2] flex flex-col items-center">
                        <div className="mb-6 text-center -translate-x-12">
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                           <span className="block text-xl font-black text-slate-800 leading-none mt-1">1</span>
                        </div>
                        <div className="flex w-full gap-2">
                           <div className="flex-1 flex flex-col items-center">
                             <div className="w-2.5 h-2.5 rounded-full bg-[#408c5c] mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#4b9e69] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Assessment</div>
                           </div>
                           <div className="flex-1 flex flex-col items-center">
                             <div className="w-2.5 h-2.5 rounded-full bg-[#408c5c] mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#4b9e69] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Foundation</div>
                           </div>
                        </div>
                      </div>

                      {/* Year 2 */}
                      <div className="flex-[2] flex flex-col items-center">
                        <div className="mb-6 text-center">
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                           <span className="block text-xl font-black text-slate-800 leading-none mt-1">2</span>
                        </div>
                        <div className="flex w-full gap-2">
                           <div className="flex-1 flex flex-col items-center relative">
                             <div className="w-2.5 h-2.5 rounded-full bg-[#3b5bdb] mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#3b5bdb] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider ring-4 ring-[#eef0fc]">
                               Launch
                             </div>
                             <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-[#3b5bdb] rounded-full"></div>
                           </div>
                           <div className="flex-1 flex flex-col items-center">
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#7cb4b4] text-[#4d7b7b] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Deep-dive</div>
                           </div>
                        </div>
                      </div>

                      {/* Year 3 + Completion Dot */}
                      <div className="flex-[3] flex flex-col items-center relative">
                        <div className="mb-6 text-center -translate-x-14">
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                           <span className="block text-xl font-black text-slate-800 leading-none mt-1">3</span>
                        </div>
                        <div className="flex w-full gap-2 relative">
                           <div className="flex-1 flex flex-col items-center">
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Leadership</div>
                           </div>
                           <div className="flex-1 flex flex-col items-center">
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Test Prep</div>
                           </div>
                           <div className="flex-[1.1] flex flex-col items-center relative">
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white"></div>
                             <div className="w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider">Submission</div>
                             
                             <div className="absolute top-[-51px] text-[11px] font-extrabold text-[#408c5c] uppercase tracking-widest">Complete</div>
                           </div>
                        </div>
                      </div>

                    </div>
                    
                    {/* Legend */}
                    <div className="flex gap-6 mt-10 ml-2">
                      <div className="flex items-center gap-2">
                        <div className="w-[11px] h-[11px] rounded-full bg-[#408c5c]"></div>
                        <span className="text-[13px] font-medium text-[#7d8699]">Completed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-[11px] h-[11px] rounded-full bg-[#3b5bdb] ring-4 ring-[#eef0fc] ml-1"></div>
                        <span className="text-[13px] font-medium text-[#7d8699] ml-1">Active</span>
                      </div>
                      <div className="flex items-center gap-2 ml-1">
                        <div className="w-[11px] h-[11px] rounded-full bg-[#cbd5e1]"></div>
                        <span className="text-[13px] font-medium text-[#7d8699]">Upcoming</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tasks List */}
              <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-white pb-4">
                <CardHeader className="px-8 pb-4 flex flex-row items-center justify-between border-b border-slate-100">
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-900 mb-2">Phase II: Extracurricular Launch Tasks</CardTitle>
                    <p className="text-slate-600 text-sm">Active Milestone: Building key impact initiatives</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Filter By Status:</span>
                    <div className="bg-slate-100 p-1 rounded-lg flex">
                        <button className="px-4 py-1.5 bg-white shadow-advisor rounded-md text-sm font-bold text-slate-800">All</button>
                        <button className="px-4 py-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800">Pending</button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left py-4 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Task Name</th>
                        <th className="text-left py-4 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest min-w-[100px]">Timeline</th>
                        <th className="text-left py-4 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Priority</th>
                        <th className="text-left py-4 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Weight</th>
                        <th className="text-left py-4 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Task 1 */}
                      <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-5 px-8">
                            <p className="text-base font-bold text-slate-900">Summer Research Internship</p>
                            <p className="text-sm text-slate-500 mt-1">STEM focus, University of Chicago</p>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">Jun 2025</span></td>
                        <td className="py-5 px-4">
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none text-[10px] uppercase font-bold px-2 py-0.5 rounded">High</Badge>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">85pts</span></td>
                        <td className="py-5 px-8">
                            <span className="flex items-center gap-2 text-sm font-bold text-teal-700">
                                <div className="w-2 h-2 rounded-full bg-teal-500"></div> In Progress
                            </span>
                        </td>
                      </tr>
                      {/* Task 2 */}
                      <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-5 px-8">
                            <p className="text-base font-bold text-slate-900">Math Olympiad Nationals</p>
                            <p className="text-sm text-slate-500 mt-1">Competitive achievement tracking</p>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">Feb 2025</span></td>
                        <td className="py-5 px-4">
                            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none text-[10px] uppercase font-bold px-2 py-0.5 rounded">Medium</Badge>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">50pts</span></td>
                        <td className="py-5 px-8">
                            <span className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Completed
                            </span>
                        </td>
                      </tr>
                      {/* Task 3 */}
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-5 px-8">
                            <p className="text-base font-bold text-slate-900">Community Leadership Project</p>
                            <p className="text-sm text-slate-500 mt-1">Local literacy program for youth</p>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">Sep 2025</span></td>
                        <td className="py-5 px-4">
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none text-[10px] uppercase font-bold px-2 py-0.5 rounded">Low</Badge>
                        </td>
                        <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">30pts</span></td>
                        <td className="py-5 px-8">
                            <span className="flex items-center gap-2 text-sm font-bold text-slate-500">
                                <div className="w-2 h-2 rounded-full bg-slate-300"></div> Not Started
                            </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="flex justify-center pt-4 pb-2 border-t border-slate-100 mx-8">
                      <Button variant="ghost" className="text-blue-700 font-bold hover:bg-blue-50 hover:text-blue-800 h-10 px-4 rounded-lg">
                          View All Launch Phase Tasks (12) <ChevronDown className="w-4 h-4 ml-1" />
                      </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="w-full lg:w-[320px] space-y-6 flex-shrink-0">
               {/* Project Health */}
               <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-blue-700 text-white relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-2xl opacity-50 -mr-10 -mt-10 pointer-events-none"></div>
                  <CardContent className="px-8 relative z-10">
                      <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-2">Project Health</p>
                      <h3 className="text-2xl font-bold mb-4 leading-tight">Ahead of Schedule</h3>
                      
                      <div className="flex items-start gap-3">
                          <div className="mt-1 shrink-0">
                              <span className="material-symbols-outlined text-blue-200">trending_up</span>
                          </div>
                          <p className="text-sm text-blue-100 leading-relaxed">
                              You have completed 42% of all roadmap tasks 3 months faster than average.
                          </p>
                      </div>
                  </CardContent>
               </Card>
               
               {/* Competitiveness Index */}
               <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-white">
                  <CardContent className="px-8 flex flex-col gap-4">
                     <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-slate-900 leading-tight">Competitiveness Index</h3>
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                           <span className="material-symbols-outlined text-[18px]">speed</span>
                        </div>
                     </div>

                     <div className="relative w-36 h-36 mx-auto">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          {/* Background Circle */}
                          <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="transparent" />
                          {/* Progress Circle (75%) */}
                          <circle cx="50" cy="50" r="40" stroke="#1d4ed8" strokeWidth="10" fill="transparent" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                           <span className="block text-xl font-extrabold text-slate-900">75%</span>
                           <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Tier 1 Prob.</span>
                        </div>
                     </div>

                     <div className="text-center">
                         <h4 className="text-emerald-700 font-bold text-sm">Strong Candidate Profile</h4>
                     </div>

                     <div className="bg-teal-50 rounded-xl p-4 border border-teal-100 text-center">
                         <p className="text-teal-800 text-xs leading-relaxed">
                             <span className="font-bold">Insight:</span> Completing the Summer Research Internship will boost this by +8%.
                         </p>
                     </div>
                  </CardContent>
               </Card>

               {/* Strategic Goals */}
               <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-white">
                  <CardContent className="px-8">
                     <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Strategic Goals</h3>
                        <div className="w-8 h-8 flex items-center justify-center text-blue-700">
                           <span className="material-symbols-outlined text-[20px]">target</span>
                        </div>
                     </div>

                     <div className="space-y-4 mb-6">
                         <div className="flex items-center gap-4">
                             <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                                 <span className="material-symbols-outlined text-slate-600 text-[20px]">school</span>
                             </div>
                             <div>
                                 <h4 className="text-sm font-bold text-slate-900">Harvard University</h4>
                                 <p className="text-xs text-slate-500 mt-0.5">Primary Dream School</p>
                             </div>
                         </div>
                         <div className="flex items-center gap-4">
                             <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                                 <span className="material-symbols-outlined text-emerald-600 text-[20px]">science</span>
                             </div>
                             <div>
                                 <h4 className="text-sm font-bold text-slate-900">Bio-Engineering</h4>
                                 <p className="text-xs text-slate-500 mt-0.5">Intended Major</p>
                             </div>
                         </div>
                     </div>

                     <Button variant="outline" className="w-full border-dashed border-2 border-slate-200 text-slate-500 font-bold hover:bg-slate-50 hover:border-slate-300 rounded-xl h-11">
                         + Modify Objectives
                     </Button>
                  </CardContent>
               </Card>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

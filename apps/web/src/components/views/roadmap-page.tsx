"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Bot, ChevronDown, CheckCircle2, Circle, MoreHorizontal, Loader2 } from "lucide-react";

interface RoadmapPageProps {
  role: "student" | "advisor";
}

// Ensure your .env provides NEXT_PUBLIC_API_URL, fallback to localhost:4000 or the correct dev port
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// --- Types ---
interface Task {
  id: string;
  taskName: string;
  description: string;
  date: string;
  priority: "high" | "medium" | "low";
  weight: number;
  status: "not_started" | "in_progress" | "completed";
}

interface Phase {
  phase: number;
  phaseName: string;
  tasks: Task[];
}

interface RoadmapResponse {
  phases: Phase[];
}

export function RoadmapPage({ role }: RoadmapPageProps) {
  // Hardcoded for now, ideal app would fetch actual lists of students
  const students = [
    { id: "edd8a71e-bd29-4314-ba5a-829c3fbf4662", name: "Alex Johnson" },
  ];
  
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0].id);
  const [roadmap, setRoadmap] = useState<RoadmapResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activePhaseFilter, setActivePhaseFilter] = useState<"All" | "Pending">("All");
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedPhaseIndex(null);
    const cachedRoadmap = sessionStorage.getItem(`roadmap_${selectedStudentId}`);
    if (cachedRoadmap) {
      try {
        setRoadmap(JSON.parse(cachedRoadmap));
      } catch (e) {
        console.error("Failed to parse cached roadmap", e);
        setRoadmap(null);
      }
    } else {
      setRoadmap(null);
    }
  }, [selectedStudentId]);

  const handleAiUpdate = async () => {
    if (!selectedStudentId) return;
    setIsGenerating(true);
    setSelectedPhaseIndex(null);
    try {
      const res = await fetch(`${API_URL}/roadmap/generate/${selectedStudentId}`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Failed to generate roadmap");
      const data = await res.json();
      setRoadmap(data.roadmap);
      sessionStorage.setItem(`roadmap_${selectedStudentId}`, JSON.stringify(data.roadmap));
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Helper getters
  const totalTasks = roadmap?.phases.flatMap((p) => p.tasks).length || 0;
  const completedTasks = roadmap?.phases.flatMap((p) => p.tasks).filter((t) => t.status === "completed").length || 0;
  const remainingTasks = totalTasks - completedTasks;
  const completionPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const currentPhaseIndex = roadmap ? roadmap.phases.findIndex((p) => p.tasks.some((t) => t.status !== "completed")) : 0;
  const activePhaseIndex = selectedPhaseIndex !== null ? selectedPhaseIndex : (currentPhaseIndex === -1 ? 0 : currentPhaseIndex);
  const activePhase = roadmap?.phases[activePhaseIndex];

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
              <Button variant="outline" className="h-10 px-4 bg-white border-slate-200 text-slate-700 font-bold hover:bg-slate-50 shadow-advisor rounded-lg" disabled={isGenerating}>
                <Plus className="w-4 h-4 mr-2 text-blue-700" />
                Add Manual Activity
              </Button>
              <Button 
                onClick={handleAiUpdate}
                disabled={isGenerating}
                className="h-10 px-4 bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-advisor rounded-lg"
              >
                {isGenerating ? (
                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                   <Bot className="w-4 h-4 mr-2" />
                )}
                {isGenerating ? "Generating..." : "AI Update Roadmap"}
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
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                  >
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>{student.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 pointer-events-none text-slate-400" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Main Layout */}
          {!roadmap || roadmap.phases.length === 0 ? (
            <Card className="border-none shadow-advisor rounded-3xl overflow-hidden bg-white">
              <CardContent className="py-24 flex flex-col items-center justify-center text-center">
                {isGenerating ? (
                  <>
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500 mb-4" />
                    <p className="text-slate-500 font-medium">Generating your personalized roadmap...</p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                      <Bot className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Roadmap Generated</h3>
                    <p className="text-slate-500 max-w-sm">Click "AI Update Roadmap" to create a personalized multi-year timeline based on your profile and goals.</p>
                  </>
                )}
              </CardContent>
            </Card>
          ) : (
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
                        <span className="text-[11px] font-bold text-white uppercase tracking-widest">{remainingTasks} Tasks Remaining</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Graphic */}
                  <div className="relative pt-6 pb-2 w-full">
                    <div className="absolute top-20 left-8 right-6 h-[2px] border-t-2 border-dotted border-slate-200" />
                    <div className="flex justify-between items-end gap-2 relative z-10 w-full mb-6">
                      
                      {/* Year 1 */}
                      <div className="flex-[2] flex flex-col items-center">
                        <div className="mb-6 text-center -translate-x-12">
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                           <span className="block text-xl font-black text-slate-800 leading-none mt-1">1</span>
                        </div>
                        <div className="flex w-full gap-2">
                           <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(0)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-[#408c5c] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#4b9e69] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 0 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Assessment</div>
                           </div>
                           <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(1)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-[#408c5c] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#4b9e69] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 1 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Foundation</div>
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
                           <div className="flex-1 flex flex-col items-center relative cursor-pointer group" onClick={() => setSelectedPhaseIndex(2)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-[#3b5bdb] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#3b5bdb] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 2 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "ring-4 ring-[#eef0fc] hover:opacity-90"}`}>
                               Launch
                             </div>
                             <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-[#3b5bdb] rounded-full"></div>
                           </div>
                           <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(3)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#7cb4b4] text-[#4d7b7b] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 3 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Deep-dive</div>
                           </div>
                        </div>
                      </div>

                      {/* Year 3 */}
                      <div className="flex-[3] flex flex-col items-center relative">
                        <div className="mb-6 text-center -translate-x-14">
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                           <span className="block text-xl font-black text-slate-800 leading-none mt-1">3</span>
                        </div>
                        <div className="flex w-full gap-2 relative">
                           <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(4)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 4 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Leadership</div>
                           </div>
                           <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(5)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 5 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Test Prep</div>
                           </div>
                           <div className="flex-[1.1] flex flex-col items-center relative cursor-pointer group" onClick={() => setSelectedPhaseIndex(6)}>
                             <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                             <div className={`w-full bg-[#cbd5e1] text-[#919bad] text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 6 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Submission</div>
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
                    <CardTitle className="text-2xl font-bold text-slate-900 mb-2">Phase {activePhase?.phase || 1}: {activePhase?.phaseName || "Assessment"} Tasks</CardTitle>
                    <p className="text-slate-600 text-sm">Active Milestone tasks generated for your profile</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Filter By Status:</span>
                    <div className="bg-slate-100 p-1 rounded-lg flex">
                        <button 
                           onClick={() => setActivePhaseFilter("All")}
                           className={`px-4 py-1.5 shadow-advisor rounded-md text-sm font-bold ${activePhaseFilter === 'All' ? 'bg-white text-slate-800' : 'text-slate-500 hover:text-slate-800'}`}>All</button>
                        <button 
                           onClick={() => setActivePhaseFilter("Pending")}
                           className={`px-4 py-1.5 shadow-advisor rounded-md text-sm font-bold ${activePhaseFilter === 'Pending' ? 'bg-white text-slate-800' : 'text-slate-500 hover:text-slate-800'}`}>Pending</button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {isGenerating ? (
                    <div className="py-20 flex justify-center items-center">
                      <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                    </div>
                  ) : (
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
                        {activePhase?.tasks.filter(t => activePhaseFilter === "All" || t.status !== "completed").map((task) => (
                           <tr key={task.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                             <td className="py-5 px-8">
                                 <p className="text-base font-bold text-slate-900">{task.taskName}</p>
                                 <p className="text-sm text-slate-500 mt-1">{task.description}</p>
                             </td>
                             <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">{task.date}</span></td>
                             <td className="py-5 px-4">
                                 <Badge className={`border-none text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                                   task.priority === "high" ? "bg-red-100 text-red-700 hover:bg-red-100" :
                                   task.priority === "medium" ? "bg-blue-100 text-blue-700 hover:bg-blue-100" :
                                   "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                                 }`}>
                                   {task.priority}
                                 </Badge>
                             </td>
                             <td className="py-5 px-4"><span className="text-sm font-bold text-slate-800">{task.weight}pts</span></td>
                             <td className="py-5 px-8">
                                 <span className={`flex items-center gap-2 text-sm font-bold ${
                                     task.status === "completed" ? "text-emerald-700" :
                                     task.status === "in_progress" ? "text-teal-700" : "text-slate-500"
                                 }`}>
                                     <div className={`w-2 h-2 rounded-full ${
                                       task.status === "completed" ? "bg-emerald-500" :
                                       task.status === "in_progress" ? "bg-teal-500" : "bg-slate-300"
                                     }`}></div> 
                                     {task.status.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}
                                 </span>
                             </td>
                           </tr>
                        ))}
                        {activePhase?.tasks.length === 0 && (
                          <tr><td colSpan={5} className="py-8 text-center text-slate-500">No tasks in this phase.</td></tr>
                        )}
                      </tbody>
                    </table>
                  )}
                  <div className="flex justify-center pt-4 pb-2 border-t border-slate-100 mx-8">
                      <Button variant="ghost" className="text-blue-700 font-bold hover:bg-blue-50 hover:text-blue-800 h-10 px-4 rounded-lg">
                          View All Phase Tasks <ChevronDown className="w-4 h-4 ml-1" />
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
          )}

        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Bot, ChevronDown, CheckCircle2, Circle, MoreHorizontal, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

interface Student {
  id: string;
  name: string;
  targetSchools: string[] | null;
  targetProgram: string | null;
}

export function RoadmapPage({ role }: RoadmapPageProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [studentProfile, setStudentProfile] = useState<Student | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activePhaseFilter, setActivePhaseFilter] = useState<"All" | "Pending">("All");
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditingObjectives, setIsEditingObjectives] = useState(false);
  const [editObjectives, setEditObjectives] = useState({
    targetSchool: "",
    targetProgram: "",
  });

  const [newTask, setNewTask] = useState({
    taskName: "",
    description: "",
    date: "", // "YYYY-MM" from input type="month"
    priority: "medium" as Task["priority"],
    weight: 0,
  });

  const [requestStatus, setRequestStatus] = useState<"none" | "pending">("none");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch(`${API_URL}/profile`);
        if (res.ok) {
          const data = await res.json();
          setStudents(data);
          if (data.length > 0) {
            setSelectedStudentId(data[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to fetch students", err);
      }
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    if (!selectedStudentId) return;
    
    // Fetch profile
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/profile/${selectedStudentId}`);
        if (res.ok) {
          const data = await res.json();
          setStudentProfile(data);
          setEditObjectives({
            targetSchool: (data.targetSchools && data.targetSchools[0]) || "",
            targetProgram: data.targetProgram || "",
          });
        }
      } catch (err) {
        console.error("Failed to fetch student profile", err);
      }
    };

    // Fetch roadmap
    const fetchRoadmap = async () => {
      try {
        const res = await fetch(`${API_URL}/roadmap/${selectedStudentId}`);
        if (res.ok) {
          const data = await res.json();
          const fetchedRoadmap = data.roadmap;
          if (fetchedRoadmap && fetchedRoadmap.phases && fetchedRoadmap.phases.length > 0) {
            setRoadmap(fetchedRoadmap);
            sessionStorage.setItem(`roadmap_${selectedStudentId}`, JSON.stringify(fetchedRoadmap));
            return;
          }
        }
      } catch (err) {
        console.error("Failed to fetch roadmap from server", err);
      }

      // Fallback to session storage if server has no info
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
    };

    fetchProfile();
    fetchRoadmap();
    setSelectedPhaseIndex(null);
  }, [selectedStudentId]);

  const handleAiUpdate = async () => {
    if (!selectedStudentId) return;
    setIsGenerating(true);
    setSelectedPhaseIndex(null);
    try {
      const res = await fetch(`${API_URL}/roadmap/generate/${selectedStudentId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ currentRoadmap: roadmap }),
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

  const [isSavingRoadmap, setIsSavingRoadmap] = useState(false);

  const handleManualSave = async () => {
    if (!selectedStudentId || !roadmap) return;
    setIsSavingRoadmap(true);
    try {
      const res = await fetch(`${API_URL}/roadmap/${selectedStudentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ roadmap }),
      });
      if (!res.ok) throw new Error("Failed to save roadmap");
      const data = await res.json();
      setRoadmap(data.roadmap);
      sessionStorage.setItem(`roadmap_${selectedStudentId}`, JSON.stringify(data.roadmap));
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingRoadmap(false);
    }
  };

  // Helper getters
  const allTasks = roadmap?.phases.flatMap((p) => p.tasks) || [];
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((t) => t.status === "completed").length;
  const remainingTasksCount = totalTasks - completedTasks;
  const completionPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // New Competitiveness Index Calculation
  // 1 low = 1%, 1 medium = 2%, 1 high = 3% (assumed for consistency)
  const calculateCompetitiveness = () => {
    if (!roadmap) return 0;
    const remainingTasks = allTasks.filter((t) => t.status !== "completed");
    let deduction = 0;
    remainingTasks.forEach(task => {
      if (task.priority === "low") deduction += 1;
      else if (task.priority === "medium") deduction += 2;
      else if (task.priority === "high") deduction += 3;
    });
    return Math.max(0, 100 - deduction);
  };

  const competitivenessIndex = calculateCompetitiveness();

  const getTierInfo = (index: number) => {
    if (index >= 75) return { tier: "Tier 1 Prob.", comment: "Strong Candidate Profile", color: "text-emerald-700", stroke: "#10b981" };
    if (index >= 60) return { tier: "Tier 2 Prob.", comment: "Competitive Candidate Profile", color: "text-blue-700", stroke: "#3b82f6" };
    if (index >= 45) return { tier: "Tier 3 Prob.", comment: "Developing Candidate Profile", color: "text-indigo-700", stroke: "#6366f1" };
    return { tier: "Tier 4 Prob.", comment: "Early Stage Profile", color: "text-slate-500", stroke: "#94a3b8" };
  };

  const tierInfo = getTierInfo(competitivenessIndex);

  const handleStatusChange = (taskId: string, newStatus: Task["status"]) => {
    if (!roadmap || !taskId) return;

    const updatedPhases = roadmap.phases.map((phase) => ({
      ...phase,
      tasks: phase.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ),
    }));

    const updatedRoadmap = { ...roadmap, phases: updatedPhases };
    setRoadmap(updatedRoadmap);
    sessionStorage.setItem(`roadmap_${selectedStudentId}`, JSON.stringify(updatedRoadmap));
  };

  const handleAddTask = () => {
    if (!roadmap || activePhaseIndex === null) return;
    if (!newTask.taskName || !newTask.date) return;

    // Convert "YYYY-MM" to "MMM YYYY"
    const [year, month] = newTask.date.split('-');
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedDate = `${monthNames[parseInt(month) - 1]} ${year}`;

    const taskToAdd: Task = {
      id: Math.random().toString(36).substring(2, 11),
      taskName: newTask.taskName,
      description: newTask.description,
      date: formattedDate,
      priority: newTask.priority,
      weight: newTask.weight,
      status: "not_started",
    };

    const updatedPhases = roadmap.phases.map((phase, idx) => {
      if (idx === activePhaseIndex) {
        return {
          ...phase,
          tasks: [...phase.tasks, taskToAdd],
        };
      }
      return phase;
    });

    const updatedRoadmap = { ...roadmap, phases: updatedPhases };
    setRoadmap(updatedRoadmap);
    sessionStorage.setItem(`roadmap_${selectedStudentId}`, JSON.stringify(updatedRoadmap));
    setIsAddModalOpen(false);
    setNewTask({
      taskName: "",
      description: "",
      date: "",
      priority: "medium",
      weight: 0,
    });
  };

  const monthOrder: Record<string, number> = {
    "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
    "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
  };

  const parseDateToComparable = (dateStr: string) => {
    if (!dateStr) return 0;
    const parts = dateStr.split(' ');
    if (parts.length < 2) return 0;
    const mIdx = monthOrder[parts[0]] ?? 0;
    const yNum = parseInt(parts[1]) || 0;
    return yNum * 12 + mIdx;
  };

  const handleUpdateObjectives = async () => {
    if (!selectedStudentId) return;
    try {
      const res = await fetch(`${API_URL}/profile/${selectedStudentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          targetSchools: [editObjectives.targetSchool],
          targetProgram: editObjectives.targetProgram,
        }),
      });

      if (!res.ok) throw new Error("Failed to update profile");
      const updated = await res.json();
      setStudentProfile(updated);
      setIsEditingObjectives(false);
      
      // Update students list as well to keep names consistent if they change (though they didn't here)
      setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
    } catch (err) {
      console.error(err);
    }
  };

  const currentPhaseIndex = roadmap ? roadmap.phases.findIndex((p) => p.tasks.some((t) => t.status !== "completed")) : 0;
  const activePhaseIndex = selectedPhaseIndex !== null ? selectedPhaseIndex : (currentPhaseIndex === -1 ? 0 : currentPhaseIndex);
  const activePhase = roadmap?.phases[activePhaseIndex];

  return (
    <div className="flex bg-slate-50/50 min-h-screen pb-10">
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
              {role === "advisor" && roadmap && (
                <Button 
                  onClick={handleManualSave}
                  disabled={isSavingRoadmap}
                  variant="outline" 
                  className="h-10 px-4 bg-white border-slate-200 text-slate-700 font-bold hover:bg-slate-50 shadow-advisor rounded-lg" 
                >
                  {isSavingRoadmap ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2 text-emerald-600" />
                  )}
                  {isSavingRoadmap ? "Saving..." : "Save Changes"}
                </Button>
              )}
              {role === "advisor" && (
                <>
                  <Button 
                    onClick={() => setIsAddModalOpen(true)}
                    variant="outline" 
                    className="h-10 px-4 bg-white border-slate-200 text-slate-700 font-bold hover:bg-slate-50 shadow-advisor rounded-lg" 
                    disabled={isGenerating || !roadmap}
                  >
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
                    {isGenerating ? "Generating..." : (roadmap ? "AI Regenerate Roadmap" : "AI Generate Roadmap")}
                  </Button>
                </>
              )}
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
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Content */}
            <div className="flex-1 space-y-8">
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
                        {role === "advisor" ? (
                          <p className="text-slate-500 max-w-sm">Click "AI Generate Roadmap" to create a personalized multi-year timeline based on your profile and goals.</p>
                        ) : (
                          <div className="flex flex-col items-center gap-4">
                            <p className="text-slate-500 max-w-sm">You do not have a roadmap yet. Please request one from your advisor.</p>
                            <Button 
                              onClick={() => setRequestStatus("pending")}
                              disabled={requestStatus === "pending"}
                              className={`h-12 px-6 ${requestStatus === 'pending' ? 'bg-slate-100 text-slate-500' : 'bg-blue-700 text-white hover:bg-blue-800'} font-bold rounded-xl shadow-lg transition-all`}
                            >
                              {requestStatus === "pending" ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Pending response from advisor
                                </>
                              ) : "Request for Roadmap"}
                            </Button>
                          </div>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <>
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
                          <span className="text-[11px] font-bold text-white uppercase tracking-widest">{remainingTasksCount} Tasks Remaining</span>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Graphic */}
                    <div className="relative pt-6 pb-2 w-full">
                      <div className="absolute top-20 left-8 right-6 h-[2px] border-t-2 border-dotted border-slate-200" />
                      <div className="flex justify-between items-end gap-2 relative z-10 w-full mb-6">
                        
                        {/* Year 1 */}
                        <div className="flex-[3] flex flex-col items-center">
                          <div className="mb-6 text-center">
                             <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                             <span className="block text-xl font-black text-slate-800 leading-none mt-1">{new Date().getFullYear()}</span>
                          </div>
                          <div className="flex w-full gap-2">
                             {/* Phase 0: Assessment */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(0)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#10b981] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 0 ? "ring-2 ring-offset-2 ring-emerald-500 shadow-md scale-105" : "hover:opacity-90"}`}>Assessment</div>
                             </div>
                             {/* Phase 1: Foundation */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(1)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#3b82f6] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 1 ? "ring-2 ring-offset-2 ring-blue-500 shadow-md scale-105" : "hover:opacity-90"}`}>Foundation</div>
                             </div>
                             {/* Phase 2: Launch */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(2)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#6366f1] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#6366f1] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 2 ? "ring-2 ring-offset-2 ring-indigo-500 shadow-md scale-105" : "hover:opacity-90"}`}>Launch</div>
                             </div>
                          </div>
                        </div>

                        {/* Year 2 */}
                        <div className="flex-[2] flex flex-col items-center">
                          <div className="mb-6 text-center">
                             <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                             <span className="block text-xl font-black text-slate-800 leading-none mt-1">{new Date().getFullYear() + 1}</span>
                          </div>
                          <div className="flex w-full gap-2 px-4">
                             {/* Phase 3: Deep-dive */}
                             <div className="flex-1 flex flex-col items-center relative cursor-pointer group" onClick={() => setSelectedPhaseIndex(3)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#a855f7] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#a855f7] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 3 ? "ring-2 ring-offset-2 ring-purple-500 shadow-md scale-105" : "hover:opacity-90"}`}>Deep-dive</div>
                             </div>
                             {/* Phase 4: Leadership */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(4)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#ec4899] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#ec4899] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 4 ? "ring-2 ring-offset-2 ring-pink-500 shadow-md scale-105" : "hover:opacity-90"}`}>Leadership</div>
                             </div>
                          </div>
                        </div>

                        {/* Year 3 */}
                        <div className="flex-[2] flex flex-col items-center relative">
                          <div className="mb-6 text-center">
                             <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Year</span>
                             <span className="block text-xl font-black text-slate-800 leading-none mt-1">{new Date().getFullYear() + 2}</span>
                          </div>
                          <div className="flex w-full gap-2">
                             {/* Phase 5: Test Prep */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(5)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#f97316] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#f97316] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 5 ? "ring-2 ring-offset-2 ring-orange-500 shadow-md scale-105" : "hover:opacity-90"}`}>Test Prep</div>
                             </div>
                             {/* Phase 6: Submission */}
                             <div className="flex-1 flex flex-col items-center cursor-pointer group" onClick={() => setSelectedPhaseIndex(6)}>
                               <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] mb-3 relative z-10 ring-4 ring-white group-hover:scale-110 transition-transform"></div>
                               <div className={`w-full bg-[#f59e0b] text-white text-[10px] font-bold text-center py-3.5 rounded-[10px] uppercase tracking-wider transition-all ${activePhaseIndex === 6 ? "ring-2 ring-offset-2 ring-amber-500 shadow-md scale-105" : "hover:opacity-90"}`}>Submission</div>
                             </div>
                          </div>
                        </div>

                      </div>
                      
                      {/* Phase Badge */}
                      <div className="flex gap-4 mt-8 ml-2">
                        <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">7 Strategic Milestones</p>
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
                          {(activePhase?.tasks || [])
                            .filter(t => activePhaseFilter === "All" || t.status !== "completed")
                            .sort((a, b) => parseDateToComparable(a.date) - parseDateToComparable(b.date))
                            .map((task) => (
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
                                   <div className="flex items-center gap-2">
                                       <div className={`w-2 h-2 rounded-full shrink-0 ${
                                           task.status === "completed" ? "bg-emerald-500" :
                                           task.status === "in_progress" ? "bg-teal-500" : "bg-slate-300"
                                       }`}></div> 
                                       <select
                                          value={task.status}
                                          onChange={(e) => handleStatusChange(task.id, e.target.value as Task["status"])}
                                          className={`bg-transparent border-none p-0 pr-6 text-sm font-bold focus:ring-0 cursor-pointer transition-colors hover:bg-slate-100/50 rounded px-1 ${
                                              task.status === "completed" ? "text-emerald-700" :
                                              task.status === "in_progress" ? "text-teal-700" : "text-slate-500"
                                          }`}
                                          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right center', backgroundSize: '12px' }}
                                       >
                                           <option value="not_started">Not Started</option>
                                           <option value="in_progress">In Progress</option>
                                           <option value="completed">Completed</option>
                                       </select>
                                   </div>
                                </td>
                             </tr>
                          ))}
                          {activePhase?.tasks.length === 0 && (
                            <tr><td colSpan={5} className="py-8 text-center text-slate-500">No tasks in this phase.</td></tr>
                          )}
                        </tbody>
                      </table>
                    )}
                  </CardContent>
                </Card>
              </>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="w-full lg:w-[320px] space-y-6 flex-shrink-0">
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
                          {/* Progress Circle */}
                          <circle 
                            cx="50" 
                            cy="50" 
                            r="40" 
                            stroke={tierInfo.stroke} 
                            strokeWidth="10" 
                            fill="transparent" 
                            strokeDasharray="251.2" 
                            strokeDashoffset={251.2 - (251.2 * competitivenessIndex) / 100} 
                            strokeLinecap="round" 
                            className="transition-all duration-500 ease-in-out"
                          />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                           <span className="block text-xl font-extrabold text-slate-900">{competitivenessIndex}%</span>
                           <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{tierInfo.tier}</span>
                        </div>
                     </div>

                     <div className="text-center">
                         <h4 className={`${tierInfo.color} font-bold text-sm`}>{tierInfo.comment}</h4>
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

                     {isEditingObjectives ? (
                        <div className="space-y-4 mb-6">
                            <div className="space-y-1">
                                <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target School</Label>
                                <Input 
                                    value={editObjectives.targetSchool} 
                                    onChange={(e) => setEditObjectives({...editObjectives, targetSchool: e.target.value})}
                                    placeholder="e.g. Harvard University"
                                    className="h-9 text-sm"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Program</Label>
                                <Input 
                                    value={editObjectives.targetProgram} 
                                    onChange={(e) => setEditObjectives({...editObjectives, targetProgram: e.target.value})}
                                    placeholder="e.g. Bio-Engineering"
                                    className="h-9 text-sm"
                                />
                            </div>
                            <div className="flex gap-2 pt-2">
                                <Button size="sm" variant="outline" className="flex-1 text-xs h-8" onClick={() => setIsEditingObjectives(false)}>Cancel</Button>
                                <Button size="sm" className="flex-1 bg-blue-700 text-white text-xs h-8" onClick={handleUpdateObjectives}>Save</Button>
                            </div>
                        </div>
                     ) : (
                        <>
                        <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-slate-600 text-[20px]">school</span>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900">{studentProfile?.targetSchools?.[0] || "No School Set"}</h4>
                                    <p className="text-xs text-slate-500 mt-0.5">Primary Dream School</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-emerald-600 text-[20px]">science</span>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900">{studentProfile?.targetProgram || "No Program Set"}</h4>
                                    <p className="text-xs text-slate-500 mt-0.5">Intended Major</p>
                                </div>
                            </div>
                        </div>

                        {role === "advisor" && (
                          <Button 
                              onClick={() => setIsEditingObjectives(true)}
                              variant="outline" 
                              className="w-full border-dashed border-2 border-slate-200 text-slate-500 font-bold hover:bg-slate-50 hover:border-slate-300 rounded-xl h-11"
                          >
                              + Modify Objectives
                          </Button>
                        )}
                        </>
                     )}
                  </CardContent>
               </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <Card className="w-full max-w-[480px] border-none shadow-2xl rounded-xl overflow-hidden bg-white animate-in fade-in zoom-in duration-200">
            <CardHeader className="px-10 pt-10 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700">
                        <Plus className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-slate-900">Add Manual Activity</CardTitle>
                </div>
                <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-slate-500 text-sm mt-1">Add a strategic personal milestone to track for {activePhase?.phaseName}.</p>
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="taskName" className="text-sm font-bold text-slate-700">Activity Title</Label>
                <Input 
                  id="taskName" 
                  placeholder="e.g. Science Fair Research Project" 
                  className="h-12 border-slate-200 rounded-md focus:ring-blue-500 focus-visible:ring-blue-500"
                  value={newTask.taskName} 
                  onChange={(e) => setNewTask({...newTask, taskName: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-bold text-slate-700">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe the goals and key outcomes of this activity..." 
                  className="min-h-[100px] border-slate-200 rounded-md focus:ring-blue-500 focus-visible:ring-blue-500"
                  value={newTask.description} 
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})} 
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-sm font-bold text-slate-700">Target Timeline</Label>
                  <Input 
                      id="date" 
                      type="month" 
                      className="h-12 border-slate-200 rounded-md focus:ring-blue-500 focus-visible:ring-blue-500"
                      value={newTask.date} 
                      onChange={(e) => setNewTask({...newTask, date: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-sm font-bold text-slate-700">Priority Level</Label>
                  <select 
                      id="priority" 
                      className="h-12 w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer" 
                      value={newTask.priority} 
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                  <div className="flex justify-between items-center mr-1">
                      <Label htmlFor="weight" className="text-sm font-bold text-slate-700">Impact Weight</Label>
                      <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{newTask.weight} pts</span>
                  </div>
                <Input 
                  id="weight" 
                  type="number" 
                  min="0" 
                  max="100" 
                  className="h-12 border-slate-200 rounded-md focus:ring-blue-500 focus-visible:ring-blue-500"
                  value={newTask.weight} 
                  onChange={(e) => setNewTask({...newTask, weight: parseInt(e.target.value) || 0})} 
                />
              </div>
              <div className="flex gap-4 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1 rounded-2xl h-12 font-bold border-slate-200 text-slate-600 hover:bg-slate-50 transition-all border-2" 
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-blue-700 hover:bg-blue-800 text-white rounded-2xl h-12 font-bold shadow-lg shadow-blue-200 transition-all" 
                  onClick={handleAddTask}
                  disabled={!newTask.taskName || !newTask.date}
                >
                  Add Milestone
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

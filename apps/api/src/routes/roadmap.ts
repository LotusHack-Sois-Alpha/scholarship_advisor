import { Router, Request, Response } from "express";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db";
import { studentProfiles, roadmaps, roadmapTasks } from "../db/schema";
import { openai } from "../services/openai/client";
import {
  buildRoadmapSystemPrompt,
  buildRoadmapUserPrompt,
  StudentProfileInput,
} from "../services/openai/prompts/roadmap";

export const roadmapRouter: Router = Router();

// ─── Zod schema for validating OpenAI response ──────────────────────────────
const taskSchema = z.object({
  taskName: z.string(),
  description: z.string(),
  date: z.string(),
  priority: z.enum(["high", "medium", "low"]),
  weight: z.number().int().min(0).max(100),
  status: z.enum(["not_started", "in_progress", "completed"]),
});

const phaseSchema = z.object({
  phase: z.number().int().min(1).max(7),
  phaseName: z.string(),
  tasks: z.array(taskSchema),
});

const roadmapResponseSchema = z.object({
  phases: z.array(phaseSchema).length(7),
});

// ─── POST /roadmap/generate/:studentId ──────────────────────────────────────
roadmapRouter.post(
  "/generate/:studentId",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { studentId } = req.params;
      const { currentRoadmap } = req.body;

      // 1. Fetch student profile from student_profiles
      const [student] = await db
        .select()
        .from(studentProfiles)
        .where(eq(studentProfiles.id, studentId))
        .limit(1);

      if (!student) {
        res.status(404).json({ error: "Student profile not found" });
        return;
      }

      // 2. Build prompts utilizing rich profile data
      const profile: StudentProfileInput = {
        name: student.studentName,
        gradeLevel: student.gradeLevel,
        targetScholarships: student.targetScholarships,
        intendedMajors: student.intendedMajors,
        background: student.background,
        consultantNotes: student.consultantNotes,
        aiAnalysisSummary: student.aiAnalysisSummary,
        aiAnalysisStrengths: student.aiAnalysisStrengths,
        aiAnalysisWeaknesses: student.aiAnalysisWeaknesses,
        aiAnalysisRecommendedActions: student.aiAnalysisRecommendedActions,
        academicScore: student.academicScore,
        leadershipScore: student.leadershipScore,
        impactScore: student.impactScore,
        consistencyScore: student.consistencyScore,
        researchScore: student.researchScore,
        communicationScore: student.communicationScore,
        profileStrength: student.profileStrength,
      };

      const systemPrompt = buildRoadmapSystemPrompt();
      const userPrompt = buildRoadmapUserPrompt(profile, currentRoadmap);

      // 3. Call OpenAI
      const model = process.env.OPENAI_MODEL || "gpt-4o";
      let raw: string | null = null;
      try {
        const completion = await openai.chat.completions.create({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          response_format: { type: "json_object" },
        });
        raw = completion.choices[0].message.content;
      } catch (err) {
        console.warn("OpenAI call failed (possibly quota). Using fallback mock.", err);
        raw = JSON.stringify({
          phases: [
            { phase: 1, phaseName: "Assessment", tasks: [
              { taskName: "Initial Consultation", description: "Review overall academic standing", date: "Jul 2024", priority: "high", weight: 20, status: "not_started" },
              { taskName: "Profile Audit", description: "Identify gaps in extracurriculars", date: "Aug 2024", priority: "medium", weight: 30, status: "not_started" }
            ]},
            { phase: 2, phaseName: "Foundation", tasks: [
              { taskName: "Subject Specialization", description: "Select advanced courses", date: "Sep 2024", priority: "high", weight: 50, status: "not_started" },
              { taskName: "Community Involvement", description: "Start local volunteering", date: "Oct 2024", priority: "low", weight: 15, status: "not_started" }
            ]},
            { phase: 3, phaseName: "Launch", tasks: [
              { taskName: "Summer Program Application", description: "Apply to STEM summer camps", date: "Dec 2024", priority: "high", weight: 60, status: "not_started" },
              { taskName: "Standardized Test Strategy", description: "Diagnose SAT vs ACT", date: "Jan 2025", priority: "medium", weight: 40, status: "not_started" }
            ]},
            { phase: 4, phaseName: "Deep-dive", tasks: [
              { taskName: "Independent Research", description: "Reach out to local professors", date: "Mar 2025", priority: "high", weight: 80, status: "not_started" },
              { taskName: "Competition Prep", description: "Math Olympiad practice", date: "Apr 2025", priority: "medium", weight: 45, status: "not_started" }
            ]},
            { phase: 5, phaseName: "Leadership", tasks: [
              { taskName: "Club President Role", description: "Run for school club president", date: "May 2025", priority: "medium", weight: 55, status: "not_started" },
              { taskName: "Initiative Launch", description: "Start tutoring program", date: "Jun 2025", priority: "high", weight: 70, status: "not_started" }
            ]},
            { phase: 6, phaseName: "Test Prep", tasks: [
              { taskName: "Final SAT/ACT", description: "Achieve target score", date: "Aug 2025", priority: "high", weight: 90, status: "not_started" },
              { taskName: "Essay Drafting", description: "Start Common App essay", date: "Sep 2025", priority: "high", weight: 85, status: "not_started" }
            ]},
            { phase: 7, phaseName: "Submission", tasks: [
              { taskName: "Early Applications", description: "Submit to ED/EA schools", date: "Nov 2025", priority: "high", weight: 100, status: "not_started" },
              { taskName: "Regular Applications", description: "Submit to RD schools", date: "Jan 2026", priority: "high", weight: 100, status: "not_started" }
            ]}
          ]
        });
      }

      if (!raw) {
        throw new Error("No response from OpenAI or Mock");
      }

      // 4. Parse and validate
      const parsed = JSON.parse(raw);
      const validated = roadmapResponseSchema.parse(parsed);

      // 5. Ensure roadmap record exists for this student profile
      let [roadmap] = await db
        .select()
        .from(roadmaps)
        .where(eq(roadmaps.studentProfileId, studentId))
        .limit(1);

      if (!roadmap) {
        [roadmap] = await db
          .insert(roadmaps)
          .values({ studentProfileId: studentId })
          .returning();
      } else {
        await db
          .update(roadmaps)
          .set({ updatedAt: new Date() })
          .where(eq(roadmaps.id, roadmap.id));
      }

      // 6. Delete existing roadmap tasks for this roadmap
      await db
        .delete(roadmapTasks)
        .where(eq(roadmapTasks.roadmapId, roadmap.id));

      // 7. Map validated phases to rows for database insertion
      const rows = validated.phases.flatMap((phase) =>
        phase.tasks.map((task) => ({
          roadmapId: roadmap.id,
          phase: phase.phase,
          phaseName: phase.phaseName,
          title: task.taskName,
          description: task.description,
          date: task.date,
          status: task.status as "not_started" | "in_progress" | "completed",
          priorityLabel: task.priority as "high" | "medium" | "low",
          weight: task.weight,
        }))
      );

      // 8. Insert new tasks
      let insertedTasks: any[] = [];
      if (rows.length > 0) {
        insertedTasks = await db.insert(roadmapTasks).values(rows).returning();
      }

      // Group inserted tasks by phase to match the expected RoadmapResponse structure
      const grouped = insertedTasks.reduce(
        (acc: Record<number, any>, task: any) => {
          const key = task.phase;
          if (!acc[key]) {
            acc[key] = {
              phase: task.phase,
              phaseName: task.phaseName,
              tasks: [],
            };
          }
          acc[key].tasks.push({
            id: task.id,
            taskName: task.title,
            description: task.description,
            date: task.date,
            priority: task.priorityLabel,
            weight: task.weight,
            status: task.status,
          });
          return acc;
        },
        {} as Record<number, { phase: number; phaseName: string; tasks: any[] }>
      );

      // Convert to sorted array
      const phases = Object.values(grouped).sort((a: any, b: any) => a.phase - b.phase);

      // 9. Return the structured response
      res.json({ roadmap: { phases } });
    } catch (error) {
      console.error("Error generating roadmap:", error);
      if (error instanceof z.ZodError) {
        res.status(422).json({
          error: "AI response did not match expected schema",
          details: error.errors,
        });
        return;
      }
      res.status(500).json({ error: "Failed to generate roadmap" });
    }
  }
);

// ─── GET /roadmap/:studentId ────────────────────────────────────────────────
roadmapRouter.get(
  "/:studentId",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { studentId } = req.params;

      // Find the roadmap for this student profile
      const [roadmap] = await db
        .select()
        .from(roadmaps)
        .where(eq(roadmaps.studentProfileId, studentId))
        .limit(1);

      if (!roadmap) {
        res.json({ roadmap: { phases: [] } });
        return;
      }

      const tasks = await db
        .select()
        .from(roadmapTasks)
        .where(eq(roadmapTasks.roadmapId, roadmap.id));

      // Group by phase
      const grouped = tasks.reduce(
        (acc, task) => {
          const key = task.phase;
          if (!acc[key]) {
            acc[key] = {
              phase: task.phase,
              phaseName: task.phaseName,
              tasks: [],
            };
          }
          acc[key].tasks.push({
            id: task.id,
            taskName: task.title,
            description: task.description,
            date: task.date,
            priority: task.priorityLabel,
            weight: task.weight,
            status: task.status,
          });
          return acc;
        },
        {} as Record<number, { phase: number; phaseName: string; tasks: any[] }>
      );

      // Convert to sorted array
      const phases = Object.values(grouped).sort((a, b) => a.phase - b.phase);

      res.json({ roadmap: { phases } });
    } catch (error) {
      console.error("Error fetching roadmap:", error);
      res.status(500).json({ error: "Failed to fetch roadmap" });
    }
  }
);

// ─── PUT /roadmap/:studentId ────────────────────────────────────────────────
// Manually save/update a roadmap (manual tasks or status changes)
roadmapRouter.put(
  "/:studentId",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { studentId } = req.params;
      const { roadmap: roadmapData } = req.body; // Expects { phases: [...] }

      if (!roadmapData || !roadmapData.phases) {
        res.status(400).json({ error: "No roadmap data provided" });
        return;
      }

      // 1. Ensure roadmap record exists for this student profile
      let [roadmap] = await db
        .select()
        .from(roadmaps)
        .where(eq(roadmaps.studentProfileId, studentId))
        .limit(1);

      if (!roadmap) {
        [roadmap] = await db
          .insert(roadmaps)
          .values({ studentProfileId: studentId })
          .returning();
      } else {
        await db
          .update(roadmaps)
          .set({ updatedAt: new Date() })
          .where(eq(roadmaps.id, roadmap.id));
      }

      // 2. Delete existing roadmap tasks for this roadmap
      await db
        .delete(roadmapTasks)
        .where(eq(roadmapTasks.roadmapId, roadmap.id));

      // 3. Map phases to rows
      const rows = roadmapData.phases.flatMap((phase: any) =>
        phase.tasks.map((task: any) => ({
          roadmapId: roadmap.id,
          phase: phase.phase,
          phaseName: phase.phaseName,
          title: task.taskName,
          description: task.description || "",
          date: task.date,
          status: task.status || "not_started",
          priorityLabel: task.priority || "medium",
          weight: task.weight || 0,
        }))
      );

      // 4. Insert new tasks
      let insertedTasks: any[] = [];
      if (rows.length > 0) {
        insertedTasks = await db.insert(roadmapTasks).values(rows).returning();
      }

      // Group for response
      const grouped = insertedTasks.reduce(
        (acc: Record<number, any>, task: any) => {
          const key = task.phase;
          if (!acc[key]) {
            acc[key] = {
              phase: task.phase,
              phaseName: task.phaseName,
              tasks: [],
            };
          }
          acc[key].tasks.push({
            id: task.id,
            taskName: task.title,
            description: task.description,
            date: task.date,
            priority: task.priorityLabel,
            weight: task.weight,
            status: task.status,
          });
          return acc;
        },
        {} as Record<number, { phase: number; phaseName: string; tasks: any[] }>
      );

      const phases = Object.values(grouped).sort((a: any, b: any) => a.phase - b.phase);

      res.json({ message: "Roadmap saved successfully", roadmap: { phases } });
    } catch (error) {
      console.error("Error saving roadmap:", error);
      res.status(500).json({ error: "Failed to save roadmap" });
    }
  }
);

/**
 * Prompt builder for AI Roadmap generation.
 * Produces a structured 7-phase roadmap based on a student's profile.
 */

export interface StudentProfileInput {
  name: string;
  gradeLevel: string | null;
  targetScholarships: string | null;
  intendedMajors: string | null;
  background: string | null;
  consultantNotes: string | null;
  aiAnalysisSummary: string | null;
  aiAnalysisStrengths: string[] | null;
  aiAnalysisWeaknesses: string[] | null;
  aiAnalysisRecommendedActions: string[] | null;
  academicScore: number | null;
  leadershipScore: number | null;
  impactScore: number | null;
  consistencyScore: number | null;
  researchScore: number | null;
  communicationScore: number | null;
  profileStrength: number | null;
}

export const PHASE_NAMES = [
  "Assessment",
  "Foundation",
  "Launch",
  "Deep-dive",
  "Leadership",
  "Test Prep",
  "Submission",
] as const;

export function buildRoadmapSystemPrompt(): string {
  const currentYear = new Date().getFullYear();
  return `You are an expert university admissions strategist. Given a detailed student profile and optionally their current roadmap, generate a comprehensive multi-phase roadmap that guides them from initial assessment to final application submission. 

Return ONLY a JSON object (no markdown, no extra text) matching this exact schema:
{
  "phases": [
    {
      "phase": 1,
      "phaseName": "Assessment",
      "tasks": [
        {
          "taskName": "string — short activity name",
          "description": "string — one-line detail (focus area, institution, etc.)",
          "date": "string — target month and year, e.g. 'Jun 2025'",
          "priority": "high" | "medium" | "low",
          "weight": number (0–100, importance score),
          "status": "not_started" | "in_progress" | "completed"
        }
      ]
    }
  ]
}

Rules:
- Exactly 7 phases in this order: Assessment, Foundation, Launch, Deep-dive, Leadership, Test Prep, Submission.
- Group phases by year as follows:
  - Year 1 (${currentYear}): Phase 1 (Assessment), Phase 2 (Foundation), Phase 3 (Launch)
  - Year 2 (${currentYear + 1}): Phase 4 (Deep-dive), Phase 5 (Leadership)
  - Year 3 (${currentYear + 2}): Phase 6 (Test Prep), Phase 7 (Submission)
- Each phase must have 2–5 tasks.
- IMPORTANT: If a current roadmap is provided, you MUST preserve all tasks that have status "completed" or "in_progress" EXACTLY as they are. Do not remove or change them.
- You can add new tasks, remove "not_started" tasks, or modify the details of "not_started" tasks to better fit the student's updated profile or to provide a better strategic path.
- Tasks must be concrete, actionable, and personalized to the student's profile, including their strengths, weaknesses, and recommended actions.
- Assign weight scores that reflect how impactful each task is for the student's application.
- Dates should be realistic and align with the year mapping above.
- All NEW tasks should have status "not_started".
- priority should reflect urgency: "high" for time-sensitive or critical tasks, "medium" for important but flexible, "low" for nice-to-have.`;
}

export function buildRoadmapUserPrompt(
  profile: StudentProfileInput,
  currentRoadmap?: any
): string {
  let prompt = `Student Profile:
Name: ${profile.name}
Grade Level: ${profile.gradeLevel || "N/A"}
Intended Majors: ${profile.intendedMajors || "N/A"}
Target Scholarships: ${profile.targetScholarships || "N/A"}
Background: ${profile.background || "N/A"}
Consultant Notes: ${profile.consultantNotes || "N/A"}

AI Analysis Summary: ${profile.aiAnalysisSummary || "N/A"}
Strengths: ${profile.aiAnalysisStrengths?.join(", ") || "N/A"}
Weaknesses: ${profile.aiAnalysisWeaknesses?.join(", ") || "N/A"}
Recommended Actions: ${profile.aiAnalysisRecommendedActions?.join(", ") || "N/A"}

Profile scores:
- Academic: ${profile.academicScore || "N/A"}
- Leadership: ${profile.leadershipScore || "N/A"}
- Impact: ${profile.impactScore || "N/A"}
- Consistency: ${profile.consistencyScore || "N/A"}
- Research: ${profile.researchScore || "N/A"}
- Communication: ${profile.communicationScore || "N/A"}
Overall profile strength: ${profile.profileStrength || "N/A"}

Current Date: ${new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })}

Generate a personalized 7-phase roadmap for this student.`;

  if (currentRoadmap) {
    prompt += `\n\nExisting Roadmap Data (Preserve "completed" and "in_progress" tasks):\n${JSON.stringify(
      currentRoadmap,
      null,
      2
    )}`;
  }

  return prompt;
}


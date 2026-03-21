import { Router, Request, Response } from "express";
import { openai } from "../services/openai/client";

import { eq } from "drizzle-orm";
import { db } from "../db";
import { studentProfiles } from "../db/schema";

export const profileScansRouter: Router = Router();

profileScansRouter.post(
  "/",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        studentName,
        gradeLevel,
        targetScholarships,
        intendedMajors,
        background,
        consultantNotes,
        extractedText,
      } = req.body;

      const systemPrompt = `You are an expert scholarship advisor. You have been given a student profile and optional supplementary documents.
Analyze the material and provide a detailed review of the student's profile for scholarship applications.
Return ONLY a JSON object exactly matching this schema, with no markdown formatting or extra text:
{
  "summary": "md",
  "strengths": [{ "title": "md", "explanation": "md" }],
  "weaknesses": [{ "title": "md", "explanation": "md" }],
  "recommendedActions": [{ "title": "md", "rationale": "md", "priority": "high|medium|low" }],
  "profileStrength": {int},
  "academicScore": {int},
  "leadershipScore": {int},
  "impactScore": {int},
  "consistencyScore": {int},
  "researchScore": {int},
  "communicationScore": {int}
}
The scores should be integers out of 100 based on the student's profile.`;

      const userPrompt = `Student Profile:
Name: ${studentName || "N/A"}
Grade Level: ${gradeLevel || "N/A"}
Intended Majors: ${intendedMajors || "N/A"}
Target Scholarships: ${targetScholarships || "N/A"}

Background:
${background || "N/A"}

Consultant Notes:
${consultantNotes || "N/A"}

Supplementary Documents Content:
${extractedText || "None provided"}
`;

      // 3. Call OpenAI
      const model = "gpt-4o";
      let output: string | null = null;
      try {
        const completion = await openai.chat.completions.create({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          response_format: { type: "json_object" },
        });
        output = completion.choices[0].message.content;
      } catch (err) {
        console.warn("OpenAI call failed in profile-scan. Using fallback mock.", err);
        output = JSON.stringify({
          summary: "This is a mock analysis based on your input. It appears the AI service is currently unavailable.",
          strengths: [
            { title: "Academic Foundation", explanation: "Strong base in current subjects." },
            { title: "Engagement", explanation: "Active participation in designated areas." }
          ],
          weaknesses: [
            { title: "Standardized Testing", explanation: "Opportunities to optimize test scores." },
            { title: "Community Service", explanation: "Room for more documented impact hours." }
          ],
          recommendedActions: [
            { title: "Research Summer Programs", rationale: "Boost specialized profile depth.", priority: "medium" },
            { title: "Secure Internships", rationale: "Gain real-world professional context.", priority: "high" }
          ],
          profileStrength: 75,
          academicScore: 82,
          leadershipScore: 68,
          impactScore: 70,
          consistencyScore: 85,
          researchScore: 60,
          communicationScore: 78
        });
      }

      if (!output) {
        throw new Error("No response from OpenAI or Mock");
      }

      const jsonResponse = JSON.parse(output);
      res.json({ analysis: jsonResponse });
    } catch (error) {
      console.error("Error processing profile scan:", error);
      res.status(500).json({ error: "Failed to process profile scan" });
    }
  },
);

/** GET /profile-scans (List all or specific) */
profileScansRouter.get("/", async (req, res, next) => {
  try {
    const allProfiles = await db.select().from(studentProfiles);
    res.json(allProfiles);
  } catch (err) {
    next(err);
  }
});

/** POST /profile/me (Create or Update MVP single user) */
profileScansRouter.post("/me", async (req, res, next) => {
  try {
    const data = req.body;

    const [existing] = await db.select().from(studentProfiles).limit(1);

    if (existing) {
      const [updated] = await db
        .update(studentProfiles)
        .set(data)
        .where(eq(studentProfiles.id, existing.id))
        .returning();
      res.json(updated);
    } else {
      const [inserted] = await db
        .insert(studentProfiles)
        .values(data)
        .returning();
      res.json(inserted);
    }
  } catch (err) {
    next(err);
  }
});

import { Router, Request, Response } from "express";
import { openai } from "../services/openai/client";
import pdfParse from "pdf-parse";

import { eq } from "drizzle-orm";
import { db } from "../db";

export const profileScansRouter: Router = Router();

profileScansRouter.post(
  "/",
  async (req: Request, res: Response): Promise<void> => {
    try {
      let {
        studentName,
        gradeLevel,
        targetScholarships,
        intendedMajors,
        background,
        consultantNotes,
        extractedText,
        uploads,
      } = req.body;

      if (uploads && Array.isArray(uploads)) {
        for (const upload of uploads) {
          try {
            if (upload.mimeType === "application/pdf" && upload.base64Data) {
              const buffer = Buffer.from(upload.base64Data, "base64");
              const pdfData = await pdfParse(buffer);
              extractedText =
                (extractedText ? extractedText + "\n\n" : "") +
                `--- Content from ${upload.filename} ---\n` +
                pdfData.text;
            }
          } catch (err) {
            console.error(`Error parsing PDF ${upload.filename}:`, err);
          }
        }
      }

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

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
      });

      const output = completion.choices[0].message.content;

      console.log("output:", output);
      if (!output) {
        throw new Error("No response from OpenAI");
      }

      const jsonResponse = JSON.parse(output);
      res.json({ analysis: jsonResponse });
    } catch (error) {
      console.error("Error processing profile scan:", error);
      res.status(500).json({ error: "Failed to process profile scan" });
    }
  },
);
import { studentProfiles } from "../db/schema";

/** GET /profile/me (MVP single user) */
profileScansRouter.get("", async (req, res, next) => {
  try {
    // For MVP, we just get the first profile in the database
    const [row] = await db.select().from(studentProfiles).limit(1);

    if (!row) {
      res.json(null); // Return empty if none exists
      return;
    }
    res.json(row);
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

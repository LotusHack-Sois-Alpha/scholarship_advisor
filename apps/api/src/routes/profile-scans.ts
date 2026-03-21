import { Router, Request, Response } from "express";
import { openai } from "../services/openai/client";
import pdfParse from "pdf-parse";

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
        uploads,
      } = req.body;

      console.log(
        "upload in route",
        uploads?.map((u: any) => u.filename),
      );
      let extractedText = "";
      if (uploads && Array.isArray(uploads)) {
        for (const upload of uploads) {
          try {
            const buffer = Buffer.from(upload.base64Data, "base64");

            // Handle PDF specifically
            if (
              upload.mimeType === "application/pdf" ||
              upload.filename.endsWith(".pdf")
            ) {
              const pdfData = await pdfParse(buffer);
              extractedText += `\n\n--- Document: ${upload.filename} ---\n${pdfData.text}`;
            }
            // Fall back to attempting to read any text file or octet-stream from windows
            else if (
              upload.mimeType.startsWith("text/") ||
              upload.mimeType === "application/rtf" ||
              upload.mimeType === "application/octet-stream"
            ) {
              const text = buffer.toString("utf-8");
              extractedText += `\n\n--- Document: ${upload.filename} ---\n${text}`;
            }
          } catch (err) {
            console.error(`Failed to parse file: ${upload.filename}`, err);
          }
        }
      }
      console.log("extrac text length ", extractedText);

      const systemPrompt = `You are an expert scholarship advisor. You have been given a student profile and optional supplementary documents. 
Analyze the material and provide a detailed review of the student's profile for scholarship applications. 
Return ONLY a JSON object exactly matching this schema, with no markdown formatting or extra text:
{
  "summary": "...",
  "strengths": [{ "title": "...", "explanation": "..." }],
  "weaknesses": [{ "title": "...", "explanation": "..." }],
  "recommendedActions": [{ "title": "...", "rationale": "...", "priority": "high" | "medium" | "low" }]
}`;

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
